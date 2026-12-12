"""Rebuild surface-tiles.bin.z from CC0 scans and original detail maps.

Requires NumPy and Pillow. Pass a cache directory for the original downloads.
"""
import io
import json
import sys
from pathlib import Path
from urllib.request import Request, urlopen
from zipfile import ZipFile
from zlib import compress

import numpy as np
from PIL import Image

SIZE = 256
ROOT = Path(__file__).resolve().parent


def fetch(cache, filename, url):
    path = cache / filename
    if not path.exists():
        with urlopen(Request(url, headers={"User-Agent": "Skoki2027/1.0 (https://github.com/DanielWolf91/skoki-2027)"}), timeout=30) as response:
            path.write_bytes(response.read())
    return path.read_bytes()


def maps(cache, asset):
    if asset == "Fabric030":
        url = "https://ambientcg.com/get?file=Fabric030_1K-JPG.zip"
        with ZipFile(io.BytesIO(fetch(cache, "Fabric030.zip", url))) as archive:
            return [archive.read(f"Fabric030_1K-JPG_{name}.jpg")
                    for name in ("Color", "NormalGL", "Roughness")]
    url = f"https://api.polyhaven.com/files/{asset}"
    catalog = json.loads(fetch(cache, f"{asset}.json", url))
    return [fetch(cache, f"{asset}-{name}", catalog[key]["1k"][fmt]["url"])
            for name, key, fmt in (("color", "Diffuse", "jpg"),
                                   ("normal", "nor_gl", "png"),
                                   ("rough", "Rough", "jpg"))]


def read(data, channels, size):
    with Image.open(io.BytesIO(data)) as image:
        image = image.convert(channels).transpose(Image.Transpose.FLIP_TOP_BOTTOM)
        return np.asarray(image.resize((size, size), Image.Resampling.LANCZOS),
                          dtype=np.float32) / 255


def center(values, spread):
    return (values - values.mean()) * spread / max(.035, values.std())


def pack(x, y, roughness, tone):
    # Neutral-centered linear channels, optimized for repeated detail.
    fields = np.stack((x, y, roughness, tone), axis=-1)
    codes = np.clip(16 + np.rint(fields*15), 0, 31).astype(np.uint8)
    return codes.transpose(2, 0, 1)


def scanned(cache, asset, size=SIZE):
    color, normal, roughness = maps(cache, asset)
    rgb = read(color, "RGB", size)
    linear = np.where(rgb <= .04045, rgb / 12.92, ((rgb + .055) / 1.055)**2.4)
    luminance = linear @ [.2126, .7152, .0722]
    slopes = read(normal, "RGB", size) * 2 - 1
    return pack(slopes[:, :, 0], slopes[:, :, 1],
                center(read(roughness, "L", size), .24), center(luminance, .29))


def ice():
    y, x = np.indices((SIZE, SIZE)) * (2*np.pi/SIZE)
    # Fine longitudinal cuts over denser cloudy bands of ice.
    score = 2*x + 19*y + .13*np.sin(x*2)
    cutting = np.maximum(0, np.cos(score))**12 * np.cos(x*7+y*41)
    clouds = np.sin(x*3+y*5)*np.sin(x*5-y*8) + .35*np.cos(x*8+y*11)
    return pack(.028*np.sin(x*8+y*11), .33*np.sin(score) + .10*cutting,
                .41*cutting + .24*clouds, .20*cutting + .34*clouds)


def main(cache):
    cache.mkdir(parents=True, exist_ok=True)
    # Layer order matches surfaceLayers in surfaces3d.mjs.
    layers = ("snow_02", "snow_floor", "ice", "rough_concrete",
              "wood_planks_grey", "metal_plate", "Fabric030",
              "pine_bark", "rock_face", "snow_01", "oak_wood_planks")
    data = [ice() if layer == "ice" else scanned(cache, layer) for layer in layers]
    packed = b"".join(tile.tobytes() for tile in data)
    (ROOT / "surface-tiles.bin.z").write_bytes(compress(packed, level=9))

    # Metal, rubber, cast concrete and flexible panel covers in venue material order.
    venue = ("blue_metal_plate", "rubber_tiles", "rough_concrete", "leather_white")
    surfaces = b"".join(scanned(cache, key, 1024).tobytes() for key in venue)
    (ROOT / "venue-tiles.bin.z").write_bytes(compress(surfaces, level=7))


if __name__ == "__main__":
    main(Path(sys.argv[1]) if len(sys.argv) > 1 else Path("/tmp/skoki-surface-sources"))
