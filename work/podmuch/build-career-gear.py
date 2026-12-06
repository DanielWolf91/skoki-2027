import json
from pathlib import Path

import numpy as np
from PIL import Image, ImageColor

ROOT = Path(__file__).parent
SOURCE = Image.open(ROOT / "career-gear.webp").convert("RGBA")
FINISHES = json.loads((ROOT / "career-gear-finishes.json").read_text())
WIDTH, HEIGHT = 320, 170
COLS = 5


def product_frame(index, slot):
    frame = SOURCE.crop((index * 512, 0, (index + 1) * 512, 272))
    frame = frame.crop(frame.getchannel("A").getbbox())
    frame.thumbnail((304, 142 if slot == "skis" else 148), Image.Resampling.LANCZOS)
    return frame


def variant(frame, slot, colors):
    pixels = np.asarray(frame, dtype=np.float32) / 255
    rgb, alpha = pixels[..., :3], pixels[..., 3]
    light = rgb @ np.array([.2126, .7152, .0722])
    u = np.linspace(0, 1, frame.width)[None, :]
    v = np.linspace(0, 1, frame.height)[:, None]
    primary, accent = [np.array(ImageColor.getrgb(color)) / 255 for color in colors]
    if slot == "skis":
        stripes = (u < .16) | ((u > .63) & (u < .73)) | (u > .90)
        tint = np.where(stripes[..., None], accent, primary)
        painted = np.clip((light - .27) / .31, 0, 1)
    elif slot == "boots":
        yellow = rgb[..., 0] + rgb[..., 1] - 2 * rgb[..., 2]
        painted = np.clip((yellow - .09) / .48, 0, 1)
        stripes = (v < .48) | ((u - v * .35 > .43) & (u - v * .35 < .52))
        tint = np.where(stripes[..., None], accent, primary)
    else:
        cool = rgb[..., 2] - rgb[..., 0]
        painted = np.clip((light - .10) / .27, 0, 1)
        tint = np.where((cool + light > .65)[..., None], accent, primary)
    texture = np.maximum(0, light * (1.20 if slot == "skis" else 1.53))
    shaded = tint * texture[..., None] + np.maximum(0, light - .73)[..., None] * .53
    result = rgb * (1 - painted[..., None]) + shaded * painted[..., None]
    image = np.dstack((np.clip(result, 0, 1), alpha))
    return Image.fromarray(np.round(image * 255).astype(np.uint8))


def main():
    atlas = Image.new("RGBA", (WIDTH * COLS, HEIGHT * 6))
    ski_frames = [0, 1, 1, 1, 2, 3, 3, 3, 2, 3]
    for group, (slot, options) in enumerate(FINISHES.items()):
        for index, colors in enumerate(options):
            source_index = ski_frames[index] if slot == "skis" else 4 if slot == "boots" else 5
            image = variant(product_frame(source_index, slot), slot, colors)
            entry = group * 10 + index
            x, y = (entry % COLS) * WIDTH, (entry // COLS) * HEIGHT
            atlas.paste(image, (x + (WIDTH - image.width) // 2, y + (HEIGHT - image.height) // 2))
    atlas.save(ROOT / "career-gear-variants.webp", quality=89, method=6)


if __name__ == "__main__":
    main()
