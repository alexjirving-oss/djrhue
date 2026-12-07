"""Export DJ RHUE media-pack photos into public/photos for the site."""

from __future__ import annotations

import os
import shutil
from pathlib import Path

from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parents[1]
SRC = ROOT / "_incoming" / "media-pack"
OUT = ROOT / "public" / "photos"
DOCS = ROOT / "public" / "docs"
ARCHIVE = ROOT / "_incoming" / "pre-update-archives" / "photos"


def save_web(src: Path, dest: Path, max_side: int = 2400, quality: int = 84) -> None:
    im = Image.open(src)
    im = ImageOps.exif_transpose(im)
    if src.suffix.lower() == ".png":
        im = im.convert("RGBA")
    else:
        im = im.convert("RGB")

    w, h = im.size
    scale = min(1.0, max_side / max(w, h))
    if scale < 1:
        im = im.resize((int(w * scale), int(h * scale)), Image.Resampling.LANCZOS)

    dest.parent.mkdir(parents=True, exist_ok=True)
    if dest.suffix.lower() in {".jpg", ".jpeg"}:
        if im.mode == "RGBA":
            bg = Image.new("RGB", im.size, (0, 0, 0))
            bg.paste(im, mask=im.split()[-1])
            im = bg
        im.save(dest, "JPEG", quality=quality, optimize=True)
    else:
        if im.mode == "RGBA":
            im.save(dest, "PNG", optimize=True)
        else:
            im.convert("RGB").save(dest, "JPEG", quality=quality, optimize=True)

    print(f"{dest.name:32} {im.size[0]:4}x{im.size[1]:<4} {dest.stat().st_size // 1024}kb")


def archive_existing(names: list[str]) -> None:
    ARCHIVE.mkdir(parents=True, exist_ok=True)
    for name in names:
        src = OUT / name
        if src.exists():
            dest = ARCHIVE / name
            shutil.copy2(src, dest)
            print(f"archived {name}")


def main() -> None:
    perf_map = [
        ("1DJ_RHUE_BLACK_GOLD.JPG", "hero-black-gold.jpg", 2400, 84),
        ("2DJ_RHUE_X_DJ_BUNJY.JPG", "perf-bunjy.jpg", 2400, 84),
        ("3DJ_RHUE_CDJ-3000.JPG", "perf-cdj.jpg", 2400, 84),
        ("4DJ_RHUE_WHITE_SHIRT.JPG", "perf-white.jpg", 2400, 84),
        ("5DJ_RHUE_X_ENZO.PNG", "perf-enzo.jpg", 2400, 84),
        ("6DJ_RHUE_MALTA.PNG", "perf-malta.jpg", 2400, 84),
        ("7DJ_RHUE_WHITE_SHIRT_CLOSE_UP.JPG", "perf-white-close.jpg", 2400, 84),
        ("8DJ_RHUE_TRINIDAD_FLAG.PNG", "perf-trinidad.jpg", 2400, 84),
        ("9DJ_RHUE_MANOEL_ISLAND.PNG", "perf-manoel.jpg", 2400, 84),
        # Newer performance shots
        ("DJ_RHUE_CLUB.jpg", "perf-club.jpg", 2400, 84),  # weekend photographer
        ("DJ_RHUE_CLUB77.png", "perf-club77.jpg", 2400, 84),
        ("DJ_RHUE_FOUR-ACES.png", "perf-four-aces.jpg", 2400, 84),
        ("DJ_RHUE_QUBE.png", "perf-qube.jpg", 2400, 84),
        ("DJ_RHUE_RADIO.png", "perf-radio.jpg", 2400, 84),
        ("DJ_RHUE_SURFSIDE.png", "perf-surfside.jpg", 2400, 84),
    ]

    press_map = [
        ("1_DJ_RHUE_HEADPHONES.png", "press-headphones-1.jpg", 2000, 82),
        ("2_DJ_RHUE_GUN.png", "press-gun.jpg", 2000, 82),
        ("3_DJ_RHUE_SIDE.png", "press-side.jpg", 2000, 82),
        ("4_DJ_RHUE_HEADPHONES.png", "press-headphones-2.jpg", 2000, 82),
        ("5_DJ_RHUE_FULL.png", "press-full.jpg", 2000, 82),
        ("DJ_RHUE_FRONT_ACTION_SHOT.png", "press-front-action.jpg", 2000, 82),
        ("DJ_RHUE_FULL_BODY.png", "press-full-body.jpg", 2000, 82),
        ("DJ_RHUE_SIDE_SHOT.png", "press-side-shot.jpg", 2000, 82),
    ]

    all_dest = [d for _, d, *_ in perf_map + press_map]
    archive_existing(all_dest)

    for src_name, dest_name, max_side, quality in perf_map:
        save_web(
            SRC / "4. PERFORMANCE PHOTOS" / src_name,
            OUT / dest_name,
            max_side,
            quality,
        )

    for src_name, dest_name, max_side, quality in press_map:
        save_web(
            SRC / "5. PRESS PHOTOS" / src_name,
            OUT / dest_name,
            max_side,
            quality,
        )

    # Historic site convention: press-side was mirrored for framing.
    side = Image.open(OUT / "press-side.jpg")
    side = side.transpose(Image.Transpose.FLIP_LEFT_RIGHT)
    side.save(OUT / "press-side.jpg", "JPEG", quality=82, optimize=True)
    print("flipped press-side.jpg")

    bio_src = SRC / "2. OFFICIAL BIOGRAPHY" / "DJ_RHUE_BIOGRAPHY.1.pdf"
    bio_dest = DOCS / "DJ_RHUE_BIOGRAPHY.1.pdf"
    if bio_src.exists():
        DOCS.mkdir(parents=True, exist_ok=True)
        shutil.copy2(bio_src, bio_dest)
        print(f"copied {bio_dest.name}")

    print("done")


if __name__ == "__main__":
    os.chdir(ROOT)
    main()
