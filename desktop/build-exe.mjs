#!/usr/bin/env node
import {execFileSync} from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const desktopDir = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(desktopDir, '..');
const stageDir = path.join(desktopDir, 'dist');
const outDir = path.join(desktopDir, 'dist-exe');

const versionInfo = JSON.parse(
  fs.readFileSync(path.join(repoRoot, 'work', 'podmuch', 'version.json'), 'utf8')
);
const versionStr = `${versionInfo.major}.${versionInfo.minor}.${versionInfo.patch}`;

if (!process.argv.includes('--skip-web') && !fs.existsSync(path.join(repoRoot, 'game-assets'))) {
  execFileSync(process.execPath, [path.join(repoRoot, 'build.cjs'), '--pages'], {
    cwd: repoRoot,
    stdio: 'inherit',
  });
}

// 1. Stage all built GitHub Pages game files for Go embed.FS
fs.rmSync(stageDir, {recursive: true, force: true});
fs.mkdirSync(stageDir, {recursive: true});

const rootAssets = [
  'index.html',
  'sw.js',
  'manifest.webmanifest',
  'multiplayer-config.json',
  'records.json',
  'apple-touch-icon.png',
  'icon-192.png',
  'icon-512.png',
];

for (const rel of rootAssets) {
  const src = path.join(repoRoot, rel);
  if (fs.existsSync(src)) {
    fs.copyFileSync(src, path.join(stageDir, rel));
  }
}

const gameAssetsSrc = path.join(repoRoot, 'game-assets');
if (!fs.existsSync(gameAssetsSrc)) {
  throw new Error('Brak katalogu game-assets/. Uruchom najpierw npm run build:pages.');
}
fs.cpSync(gameAssetsSrc, path.join(stageDir, 'game-assets'), {recursive: true});

// 2. Generate multi-resolution PNG frames for Windows .ico from icon-512.png
const iconSrc = path.join(repoRoot, 'icon-512.png');
const icoSizes = [256, 64, 48, 32, 16];
const pyResize = `
import io, json, struct, sys, zlib
src_path, out_json = sys.argv[1], sys.argv[2]
sizes = [256, 64, 48, 32, 16]
try:
    from PIL import Image
    im = Image.open(src_path).convert("RGBA")
    frames = []
    for s in sizes:
        buf = io.BytesIO()
        im.resize((s, s), Image.Resampling.LANCZOS).save(buf, format="PNG", optimize=True)
        frames.append({"size": s, "hex": buf.getvalue().hex()})
except Exception:
    # Pure-Python fallback PNG RGBA decoder + box downsampler
    raw = open(src_path, "rb").read()
    pos = 8
    w = h = 0
    idat = bytearray()
    while pos < len(raw):
        ln, ctype = struct.unpack(">I4s", raw[pos:pos+8])
        chunk = raw[pos+8:pos+8+ln]
        pos += 12 + ln
        if ctype == b"IHDR":
            w, h, bd, ct = struct.unpack(">IIBB", chunk[:10])
        elif ctype == b"IDAT":
            idat.extend(chunk)
    decomp = zlib.decompress(bytes(idat))
    stride = w * 4
    px = bytearray(w * h * 4)
    i = 0
    for y in range(h):
        f = decomp[i]; i += 1
        row = bytearray(decomp[i:i+stride]); i += stride
        prev = px[(y-1)*stride:y*stride] if y > 0 else bytes(stride)
        for x in range(stride):
            a = row[x-4] if x >= 4 else 0
            b = prev[x]
            c = prev[x-4] if x >= 4 else 0
            if f == 1: row[x] = (row[x] + a) & 255
            elif f == 2: row[x] = (row[x] + b) & 255
            elif f == 3: row[x] = (row[x] + ((a + b) >> 1)) & 255
            elif f == 4:
                p = a + b - c
                pa, pb, pc = abs(p - a), abs(p - b), abs(p - c)
                pr = a if (pa <= pb and pa <= pc) else (b if pb <= pc else c)
                row[x] = (row[x] + pr) & 255
        px[y*stride:(y+1)*stride] = row
    def encode_png(sw, sh, rgba):
        def ch(t, d):
            return struct.pack(">I", len(d)) + t + d + struct.pack(">I", zlib.crc32(t + d) & 0xffffffff)
        rows = bytearray()
        for y in range(sh):
            rows.append(0)
            rows.extend(rgba[y*sw*4:(y+1)*sw*4])
        return b"\\x89PNG\\r\\n\\x1a\\n" + ch(b"IHDR", struct.pack(">IIBBBBB", sw, sh, 8, 6, 0, 0, 0)) + ch(b"IDAT", zlib.compress(bytes(rows), 9)) + ch(b"IEND", b"")
    frames = []
    for s in sizes:
        out = bytearray(s * s * 4)
        step = max(1, w // s)
        for y in range(s):
            for x in range(s):
                r = g = b = a = cnt = 0
                for dy in range(step):
                    sy = min(h - 1, y * w // s + dy)
                    for dx in range(step):
                        sx = min(w - 1, x * w // s + dx)
                        off = (sy * w + sx) * 4
                        r += px[off]; g += px[off+1]; b += px[off+2]; a += px[off+3]; cnt += 1
                doff = (y * s + x) * 4
                out[doff] = r // cnt; out[doff+1] = g // cnt; out[doff+2] = b // cnt; out[doff+3] = a // cnt
        frames.append({"size": s, "hex": encode_png(s, s, out).hex()})
with open(out_json, "w") as f:
    json.dump(frames, f)
`;

const tmpFramesPath = path.join(desktopDir, '.ico-frames.json');
execFileSync('python3', ['-c', pyResize, iconSrc, tmpFramesPath], {stdio: 'inherit'});
const iconFrames = JSON.parse(fs.readFileSync(tmpFramesPath, 'utf8')).map(f => ({
  size: f.size,
  data: Buffer.from(f.hex, 'hex'),
}));
fs.rmSync(tmpFramesPath, {force: true});

// Write desktop/skoki2027.ico
{
  const header = Buffer.alloc(6 + iconFrames.length * 16);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(iconFrames.length, 4);
  let dataOffset = header.length;
  iconFrames.forEach((frame, idx) => {
    const base = 6 + idx * 16;
    header.writeUInt8(frame.size >= 256 ? 0 : frame.size, base);
    header.writeUInt8(frame.size >= 256 ? 0 : frame.size, base + 1);
    header.writeUInt8(0, base + 2);
    header.writeUInt8(0, base + 3);
    header.writeUInt16LE(1, base + 4);
    header.writeUInt16LE(32, base + 6);
    header.writeUInt32LE(frame.data.length, base + 8);
    header.writeUInt32LE(dataOffset, base + 12);
    dataOffset += frame.data.length;
  });
  fs.writeFileSync(
    path.join(desktopDir, 'skoki2027.ico'),
    Buffer.concat([header, ...iconFrames.map(f => f.data)])
  );
}

// Build RT_GROUP_ICON (GRPICONDIR)
const groupIconData = (() => {
  const buf = Buffer.alloc(6 + iconFrames.length * 14);
  buf.writeUInt16LE(0, 0);
  buf.writeUInt16LE(1, 2);
  buf.writeUInt16LE(iconFrames.length, 4);
  iconFrames.forEach((frame, idx) => {
    const base = 6 + idx * 14;
    buf.writeUInt8(frame.size >= 256 ? 0 : frame.size, base);
    buf.writeUInt8(frame.size >= 256 ? 0 : frame.size, base + 1);
    buf.writeUInt8(0, base + 2);
    buf.writeUInt8(0, base + 3);
    buf.writeUInt16LE(1, base + 4);
    buf.writeUInt16LE(32, base + 6);
    buf.writeUInt32LE(frame.data.length, base + 8);
    buf.writeUInt16LE(idx + 1, base + 12);
  });
  return buf;
})();

// Build RT_MANIFEST (Per-Monitor V2 DPI Awareness + Windows 10/11 support)
const manifestXml = Buffer.from(
  `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<assembly xmlns="urn:schemas-microsoft-com:asm.v1" manifestVersion="1.0" xmlns:asmv3="urn:schemas-microsoft-com:asm.v3">
  <assemblyIdentity version="${versionStr}.0" processorArchitecture="amd64" name="DanielWolf91.SKOKI2027" type="win32"/>
  <description>SKOKI 2027</description>
  <compatibility xmlns="urn:schemas-microsoft-com:compatibility.v1">
    <application>
      <supportedOS Id="{8e0f7a12-bfb3-4fe8-b9a5-48fd50a15a9a}"/>
    </application>
  </compatibility>
  <asmv3:application>
    <asmv3:windowsSettings>
      <dpiAware xmlns="http://schemas.microsoft.com/SMI/2005/WindowsSettings">true/pm</dpiAware>
      <dpiAwareness xmlns="http://schemas.microsoft.com/SMI/2016/WindowsSettings">PerMonitorV2</dpiAwareness>
    </asmv3:windowsSettings>
  </asmv3:application>
</assembly>`,
  'utf8'
);

// Build RT_VERSION (VS_VERSIONINFO)
function pad4(buf) {
  const rem = buf.length % 4;
  return rem === 0 ? buf : Buffer.concat([buf, Buffer.alloc(4 - rem)]);
}
function utf16z(str) {
  return Buffer.from(str + '\0', 'utf16le');
}
function versionNode(key, valueBuf, children, isText = false) {
  const keyBuf = utf16z(key);
  const headLen = 6 + keyBuf.length;
  const padHead = (4 - (headLen % 4)) % 4;
  const valAligned = valueBuf.length > 0 ? pad4(valueBuf) : Buffer.alloc(0);
  const body = Buffer.concat([
    Buffer.alloc(padHead),
    valueBuf,
    children.length && valueBuf.length ? Buffer.alloc(valAligned.length - valueBuf.length) : Buffer.alloc(0),
    ...children.map((c, i) => (i < children.length - 1 ? pad4(c) : c)),
  ]);
  const totalLen = headLen + body.length;
  const head = Buffer.alloc(6);
  head.writeUInt16LE(totalLen, 0);
  head.writeUInt16LE(isText ? valueBuf.length / 2 : valueBuf.length, 2);
  head.writeUInt16LE(isText ? 1 : 0, 4);
  return Buffer.concat([head, keyBuf, body]);
}

const versionResource = (() => {
  const fixed = Buffer.alloc(52);
  fixed.writeUInt32LE(0xfeef04bd, 0); // dwSignature
  fixed.writeUInt32LE(0x00010000, 4); // dwStrucVersion
  fixed.writeUInt32LE((versionInfo.major << 16) | (versionInfo.minor & 0xffff), 8);
  fixed.writeUInt32LE((versionInfo.patch << 16) | 0, 12);
  fixed.writeUInt32LE((versionInfo.major << 16) | (versionInfo.minor & 0xffff), 16);
  fixed.writeUInt32LE((versionInfo.patch << 16) | 0, 20);
  fixed.writeUInt32LE(0x3f, 24); // dwFileFlagsMask
  fixed.writeUInt32LE(0x0, 28); // dwFileFlags
  fixed.writeUInt32LE(0x00040004, 32); // VOS_NT_WINDOWS32
  fixed.writeUInt32LE(0x00000001, 36); // VFT_APP
  const strings = [
    ['CompanyName', 'DanielWolf91'],
    ['FileDescription', 'SKOKI 2027 - Skoki Narciarskie 3D'],
    ['FileVersion', `${versionStr}.0`],
    ['InternalName', 'SKOKI-2027'],
    ['OriginalFilename', 'SKOKI-2027-Windows-x64.exe'],
    ['ProductName', 'SKOKI 2027'],
    ['ProductVersion', versionStr],
  ].map(([k, v]) => versionNode(k, utf16z(v), [], true));
  const stringTable = versionNode('041504B0', Buffer.alloc(0), strings, true);
  const stringFileInfo = versionNode('StringFileInfo', Buffer.alloc(0), [stringTable], true);
  const transVal = Buffer.alloc(4);
  transVal.writeUInt16LE(0x0415, 0); // Polish
  transVal.writeUInt16LE(1200, 2); // UTF-16
  const varNode = versionNode('Translation', transVal, [], false);
  const varFileInfo = versionNode('VarFileInfo', Buffer.alloc(0), [varNode], true);
  return pad4(versionNode('VS_VERSION_INFO', fixed, [stringFileInfo, varFileInfo], false));
})();

// 3. Pack COFF x86_64 .syso (.rsrc) so `go build` embeds icon, DPI manifest & version metadata
function buildCoffSyso(resources) {
  // resources: sorted array of {typeId, items: sorted [{id, lang, data}]}
  const numTypes = resources.length;
  let totalItems = 0;
  for (const t of resources) totalItems += t.items.length;

  const rootDirSize = 16 + numTypes * 8;
  const typeDirsSize = numTypes * 16 + totalItems * 8;
  const langDirsSize = totalItems * (16 + 8);
  const dataEntriesOffset = rootDirSize + typeDirsSize + langDirsSize;
  const dataEntriesSize = totalItems * 16;

  let rawOffset = (dataEntriesOffset + dataEntriesSize + 7) & ~7;
  const dataOffsets = [];
  for (const t of resources) {
    for (const item of t.items) {
      dataOffsets.push(rawOffset);
      rawOffset = (rawOffset + item.data.length + 7) & ~7;
    }
  }

  const rsrc = Buffer.alloc(rawOffset);
  // Level 1: Root resource directory
  rsrc.writeUInt16LE(numTypes, 14);
  let typeDirCursor = rootDirSize;
  let langDirCursor = rootDirSize + typeDirsSize;
  let itemIdx = 0;
  const relocLocations = [];

  resources.forEach((t, tIdx) => {
    const rootEntry = 16 + tIdx * 8;
    rsrc.writeUInt32LE(t.typeId, rootEntry);
    rsrc.writeUInt32LE((0x80000000 | typeDirCursor) >>> 0, rootEntry + 4);

    // Level 2: Type directory
    rsrc.writeUInt16LE(t.items.length, typeDirCursor + 14);
    t.items.forEach((item, iIdx) => {
      const typeEntry = typeDirCursor + 16 + iIdx * 8;
      rsrc.writeUInt32LE(item.id, typeEntry);
      rsrc.writeUInt32LE((0x80000000 | langDirCursor) >>> 0, typeEntry + 4);

      // Level 3: Language directory
      rsrc.writeUInt16LE(1, langDirCursor + 14);
      const langEntry = langDirCursor + 16;
      rsrc.writeUInt32LE(item.lang, langEntry);
      const dataEntryPos = dataEntriesOffset + itemIdx * 16;
      rsrc.writeUInt32LE(dataEntryPos, langEntry + 4);

      // IMAGE_RESOURCE_DATA_ENTRY
      const rawPos = dataOffsets[itemIdx];
      rsrc.writeUInt32LE(rawPos, dataEntryPos); // OffsetToData (relocated by ADDR32NB)
      rsrc.writeUInt32LE(item.data.length, dataEntryPos + 4);
      item.data.copy(rsrc, rawPos);
      relocLocations.push(dataEntryPos);

      langDirCursor += 24;
      itemIdx++;
    });
    typeDirCursor += 16 + t.items.length * 8;
  });

  // COFF Header (20 bytes) + 1 Section Header (40 bytes) = 60 bytes
  const coffHeader = Buffer.alloc(20);
  const sectionHeader = Buffer.alloc(40);
  const rawPtr = 60;
  const relocPtr = rawPtr + rsrc.length;
  const relocs = Buffer.alloc(relocLocations.length * 10);
  relocLocations.forEach((vaddr, idx) => {
    const off = idx * 10;
    relocs.writeUInt32LE(vaddr, off); // VirtualAddress
    relocs.writeUInt32LE(0, off + 4); // SymbolTableIndex (.rsrc = 0)
    relocs.writeUInt16LE(0x0003, off + 8); // IMAGE_REL_AMD64_ADDR32NB
  });

  const symPtr = relocPtr + relocs.length;
  const symTable = Buffer.alloc(18);
  symTable.write('.rsrc', 0, 'ascii');
  symTable.writeUInt32LE(0, 8); // Value
  symTable.writeInt16LE(1, 12); // SectionNumber = 1
  symTable.writeUInt16LE(0, 14); // Type
  symTable.writeUInt8(3, 16); // IMAGE_SYM_CLASS_STATIC
  symTable.writeUInt8(0, 17); // NumberOfAuxSymbols

  const strTable = Buffer.alloc(4);
  strTable.writeUInt32LE(4, 0);

  coffHeader.writeUInt16LE(0x8664, 0); // IMAGE_FILE_MACHINE_AMD64
  coffHeader.writeUInt16LE(1, 2); // NumberOfSections
  coffHeader.writeUInt32LE(0, 4); // TimeDateStamp (deterministic)
  coffHeader.writeUInt32LE(symPtr, 8); // PointerToSymbolTable
  coffHeader.writeUInt32LE(1, 12); // NumberOfSymbols
  coffHeader.writeUInt16LE(0, 16); // SizeOfOptionalHeader
  coffHeader.writeUInt16LE(0x0004, 18); // IMAGE_FILE_LINE_NUMS_STRIPPED

  sectionHeader.write('.rsrc', 0, 'ascii');
  sectionHeader.writeUInt32LE(0, 8); // VirtualSize
  sectionHeader.writeUInt32LE(0, 12); // VirtualAddress
  sectionHeader.writeUInt32LE(rsrc.length, 16); // SizeOfRawData
  sectionHeader.writeUInt32LE(rawPtr, 20); // PointerToRawData
  sectionHeader.writeUInt32LE(relocPtr, 24); // PointerToRelocations
  sectionHeader.writeUInt32LE(0, 28); // PointerToLinenumbers
  sectionHeader.writeUInt16LE(relocLocations.length, 32); // NumberOfRelocations
  sectionHeader.writeUInt16LE(0, 34); // NumberOfLinenumbers
  sectionHeader.writeUInt32LE(0x40000040, 36); // IMAGE_SCN_CNT_INITIALIZED_DATA | IMAGE_SCN_MEM_READ

  return Buffer.concat([coffHeader, sectionHeader, rsrc, relocs, symTable, strTable]);
}

const sysoBuf = buildCoffSyso([
  {
    typeId: 3, // RT_ICON
    items: iconFrames.map((f, idx) => ({id: idx + 1, lang: 0x0415, data: f.data})),
  },
  {
    typeId: 14, // RT_GROUP_ICON
    items: [{id: 1, lang: 0x0415, data: groupIconData}],
  },
  {
    typeId: 16, // RT_VERSION
    items: [{id: 1, lang: 0x0415, data: versionResource}],
  },
  {
    typeId: 24, // RT_MANIFEST
    items: [{id: 1, lang: 0x0415, data: manifestXml}],
  },
]);
fs.writeFileSync(path.join(desktopDir, 'rsrc_windows_amd64.syso'), sysoBuf);

// 4. Cross-compile standalone 64-bit Windows GUI executable (.exe)
fs.mkdirSync(outDir, {recursive: true});
const outExe = path.join(outDir, 'SKOKI-2027-Windows-x64.exe');
execFileSync(
  'go',
  [
    'build',
    '-trimpath',
    '-ldflags=-H=windowsgui -s -w',
    '-o',
    outExe,
    '.',
  ],
  {
    cwd: desktopDir,
    stdio: 'inherit',
    env: {
      ...process.env,
      GOOS: 'windows',
      GOARCH: 'amd64',
      CGO_ENABLED: '0',
    },
  }
);

const stat = fs.statSync(outExe);
console.log(
  `Zbudowano Windows Desktop EXE (v${versionStr}): ${outExe} (${(stat.size / (1024 * 1024)).toFixed(2)} MB)`
);
