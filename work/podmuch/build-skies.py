"""Pack the upper hemisphere of two Poly Haven 4K Radiance maps for the sky shader."""
from pathlib import Path
import numpy as np
from PIL import Image
from urllib.request import urlretrieve

def hemisphere(path):
    width, height = 4096, 1024
    rgbe = np.empty((height, 4, width), dtype=np.uint8)
    with path.open('rb') as src:
        while src.readline().strip():
            pass
        if src.readline().strip() != b'-Y 2048 +X 4096':
            raise ValueError('Expected a 4K Radiance panorama')
        for row in rgbe:
            if src.read(4) != bytes([2, 2, 16, 0]):
                raise ValueError('Invalid RGBE scanline')
            for channel in row:
                x = 0
                while x < width:
                    count = src.read(1)[0]
                    if count > 128:
                        count -= 128
                        channel[x:x+count] = src.read(1)[0]
                    elif count:
                        channel[x:x+count] = np.frombuffer(src.read(count), dtype=np.uint8)
                    else:
                        raise ValueError('Empty RGBE run')
                    x += count
    linear = np.ldexp(rgbe[:, :3].astype(np.float32), rgbe[:, 3:4].astype(np.int16)-136)
    return linear.transpose(0, 2, 1)

for name in ['snow_field_puresky', 'qwantani_sunset_puresky']:
    path = Path('/tmp') / (name + '.hdr')
    if not path.exists():
        urlretrieve(f'https://dl.polyhaven.org/file/ph-assets/HDRIs/hdr/4k/{name}_4k.hdr', path)
    sky = hemisphere(path)
    sky *= .45 / np.median(sky[:, :, 1])
    print(name, np.unravel_index(sky[:,:,1].argmax(), sky.shape[:2]), sky.max())
    # Log encoding preserves detail through six stops of highlights above white.
    encoded = np.clip(np.log2(1 + sky * 16) * 25.5, 0, 255)
    Image.fromarray(encoded.round().astype(np.uint8)).save(Path(__file__).with_name(name+'.webp'), quality=95)
