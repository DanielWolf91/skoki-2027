"""Read local glTF 2.0 containers and core accessors without third-party modules."""

import base64
import binascii
import json
import struct
from pathlib import Path
from urllib.parse import unquote, unquote_to_bytes, urlsplit


class AssetError(ValueError):
    """Invalid or unsupported asset data."""


class DecoderRequired(AssetError):
    """The source needs an extension decoder for this check."""


FORMATS = {
    5120: ("b", 1, 127), 5121: ("B", 1, 255), 5122: ("h", 2, 32767),
    5123: ("H", 2, 65535), 5125: ("I", 4, 4294967295), 5126: ("f", 4, None),
}
SHAPES = {
    "SCALAR": (1, 1), "VEC2": (1, 2), "VEC3": (1, 3), "VEC4": (1, 4),
    "MAT2": (2, 2), "MAT3": (3, 3), "MAT4": (4, 4),
}


def get(records, index, label):
    if type(index) is not int or not 0 <= index < len(records):
        raise AssetError(f"{label}: invalid index {index!r}")
    return records[index]


def bytes_at(data, start, length, label):
    if type(start) is not int or type(length) is not int or start < 0 or length < 0 or start + length > len(data):
        raise AssetError(f"{label}: bytes outside the declared range")
    return data[start:start + length]


def read_uri(root, uri):
    if uri.startswith("data:"):
        header, separator, payload = uri.partition(",")
        if not separator:
            raise AssetError("Invalid data URI")
        try:
            decoded = unquote_to_bytes(payload)
            return base64.b64decode(decoded, validate=True) if header.endswith(";base64") else decoded
        except (ValueError, binascii.Error) as error:
            raise AssetError("Invalid base64 data URI") from error
    address = urlsplit(uri)
    filename = Path(unquote(address.path))
    if address.scheme or address.netloc or not address.path or filename.is_absolute():
        raise AssetError(f"A local relative resource URI is required: {uri}")
    return (root / filename).read_bytes()


class Gltf:
    def __init__(self, path):
        self.path = Path(path)
        raw = self.path.read_bytes()
        self.binary = None
        if self.path.suffix.lower() == ".glb" or raw[:4] == b"glTF":
            if len(raw) < 20:
                raise AssetError("Truncated GLB header")
            magic, version, length = struct.unpack_from("<4sII", raw)
            if magic != b"glTF" or version != 2 or length != len(raw):
                raise AssetError("Invalid GLB 2.0 header or length")
            offset = 12
            json_chunk = None
            while offset < length:
                header = bytes_at(raw, offset, 8, "GLB chunk header")
                size, kind = struct.unpack("<I4s", header)
                if size % 4 or (offset == 12 and kind != b"JSON"):
                    raise AssetError("Invalid GLB chunk alignment or order")
                chunk = bytes_at(raw, offset + 8, size, "GLB chunk")
                if kind == b"JSON":
                    if json_chunk is not None:
                        raise AssetError("Duplicate GLB JSON chunk")
                    json_chunk = chunk
                elif kind == b"BIN\0":
                    if self.binary is not None:
                        raise AssetError("Duplicate GLB BIN chunk")
                    self.binary = chunk
                offset += 8 + size
            if json_chunk is None:
                raise AssetError("GLB has no JSON chunk")
            raw = json_chunk
        self.document = json.loads(raw.decode("utf-8"))
        if self.document.get("asset", {}).get("version") != "2.0":
            raise AssetError("Expected a glTF 2.0 asset")
        self._buffers = {}

    def buffer_view(self, index):
        view = get(self.document.get("bufferViews", []), index, "bufferView")
        extensions = view.get("extensions", {})
        for codec in ("EXT_meshopt_compression", "KHR_meshopt_compression"):
            if codec in extensions and codec in self.document.get("extensionsRequired", []):
                raise DecoderRequired(f"{codec} bufferView {index}")
        buffer_index = view["buffer"]
        if buffer_index not in self._buffers:
            buffer = get(self.document.get("buffers", []), buffer_index, "buffer")
            data = read_uri(self.path.parent, buffer["uri"]) if "uri" in buffer else self.binary
            if data is None or ("uri" not in buffer and buffer_index != 0):
                raise AssetError(f"Missing data for buffer {buffer_index}")
            self._buffers[buffer_index] = bytes_at(data, 0, buffer["byteLength"], "buffer")
        return bytes_at(self._buffers[buffer_index], view.get("byteOffset", 0), view["byteLength"], "bufferView")

    def accessor(self, index):
        return get(self.document.get("accessors", []), index, "accessor")

    def image(self, index):
        image = get(self.document.get("images", []), index, "image")
        if "bufferView" in image:
            return self.buffer_view(image["bufferView"])
        return read_uri(self.path.parent, image["uri"])

    def values(self, index):
        info = self.accessor(index)
        count = info["count"]
        if type(count) is not int or count < 1:
            raise AssetError(f"Accessor {index}: invalid count")
        code, width, maximum = FORMATS[info["componentType"]]
        columns, rows = SHAPES[info["type"]]
        column_bytes = ((width * rows + 3) // 4 * 4) if columns > 1 else width * rows
        offsets = [col * column_bytes + row * width for col in range(columns) for row in range(rows)]
        element = column_bytes * columns

        def decode(view_index, start, size, stride, fields, component):
            data = self.buffer_view(view_index)
            final = max(fields) + struct.calcsize(component)
            if stride < final or start < 0 or (size and start + (size - 1) * stride + final > len(data)):
                raise AssetError(f"Accessor {index}: elements outside the buffer view")
            fetch = struct.Struct("<" + component).unpack_from
            return [tuple(fetch(data, start + i * stride + field)[0] for field in fields) for i in range(size)]

        if "bufferView" in info:
            view_id = info["bufferView"]
            view = get(self.document.get("bufferViews", []), view_id, "bufferView")
            values = decode(view_id, info.get("byteOffset", 0), count, view.get("byteStride", element), offsets, code)
        else:
            values = [(0,) * len(offsets)] * count
        if "sparse" in info:
            sparse = info["sparse"]
            entries = sparse["count"]
            if not 1 <= entries <= count:
                raise AssetError(f"Accessor {index}: invalid sparse count")
            indices, overrides = sparse["indices"], sparse["values"]
            if indices["componentType"] not in (5121, 5123, 5125):
                raise AssetError(f"Accessor {index}: invalid sparse index type")
            index_code, index_width, _ = FORMATS[indices["componentType"]]
            targets = decode(indices["bufferView"], indices.get("byteOffset", 0), entries, index_width, [0], index_code)
            updated = decode(overrides["bufferView"], overrides.get("byteOffset", 0), entries, element, offsets, code)
            prior = -1
            for (target,), value in zip(targets, updated):
                if not prior < target < count:
                    raise AssetError(f"Accessor {index}: sparse indices out of range or order")
                values[target] = value
                prior = target
        if info.get("normalized"):
            if info["componentType"] not in (5120, 5121, 5122, 5123):
                raise AssetError(f"Accessor {index}: invalid normalized component type")
            values = [tuple(max(-1.0, value / maximum) for value in row) for row in values]
        return values


def image_size(data):
    """Read dimensions in common web texture headers without decoding pixels."""
    if data.startswith(b"\x89PNG\r\n\x1a\n") and len(data) >= 24 and data[12:16] == b"IHDR":
        return struct.unpack_from(">2I", data, 16)
    if data.startswith(b"\xabKTX 20\xbb\r\n\x1a\n") and len(data) >= 28:
        return struct.unpack_from("<2I", data, 20)
    if data[:4] == b"RIFF" and data[8:12] == b"WEBP":
        kind = data[12:16]
        if kind == b"VP8X" and len(data) >= 30:
            return tuple(int.from_bytes(data[i:i + 3], "little") + 1 for i in (24, 27))
        if kind == b"VP8L" and len(data) >= 25 and data[20] == 0x2f:
            bits = int.from_bytes(data[21:25], "little")
            return (bits & 16383) + 1, ((bits >> 14) & 16383) + 1
        if kind == b"VP8 " and len(data) >= 30 and data[23:26] == b"\x9d\x01\x2a":
            return tuple(value & 16383 for value in struct.unpack_from("<2H", data, 26))
    if data[:2] == b"\xff\xd8":
        offset = 2
        while offset + 4 <= len(data) and data[offset] == 255:
            marker = data[offset + 1]
            if marker == 255:
                offset += 1
                continue
            if marker in (0xd9, 0xda):
                break
            size = struct.unpack_from(">H", data, offset + 2)[0]
            if size < 2 or offset + 2 + size > len(data):
                break
            if marker in (0xc0, 0xc1, 0xc2, 0xc3, 0xc5, 0xc6, 0xc7, 0xc9, 0xca, 0xcb, 0xcd, 0xce, 0xcf) and size >= 7:
                height, width = struct.unpack_from(">2H", data, offset + 5)
                return width, height
            offset += 2 + size
    return None
