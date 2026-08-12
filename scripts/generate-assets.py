#!/usr/bin/env python3
"""Generate sample 360 panoramas and download editorial lifestyle images."""
from __future__ import annotations

import math
import os
import struct
import urllib.request
import zlib
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
IMG = ROOT / "public" / "images"
TOUR = ROOT / "public" / "tour"
IMG.mkdir(parents=True, exist_ok=True)
TOUR.mkdir(parents=True, exist_ok=True)

UNSPLASH = {
    "hero.jpg": "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1920&q=80",
    "room-single.jpg": "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=1400&q=80",
    "room-double.jpg": "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1400&q=80",
    "room-triple.jpg": "https://images.unsplash.com/photo-1554995207-c18c203602cb?auto=format&fit=crop&w=1400&q=80",
    "life-work.jpg": "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?auto=format&fit=crop&w=1400&q=80",
    "life-relax.jpg": "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1400&q=80",
    "life-eat.jpg": "https://images.unsplash.com/photo-1556912173-46c336c7fd55?auto=format&fit=crop&w=1400&q=80",
    "life-connect.jpg": "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1400&q=80",
    "life-sleep.jpg": "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=1400&q=80",
    "cinematic.jpg": "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1920&q=80",
    "og.jpg": "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&h=630&q=80",
}


def download_images() -> None:
    opener = urllib.request.build_opener()
    opener.addheaders = [("User-Agent", "LiveinnSite/1.0")]
    urllib.request.install_opener(opener)
    for name, url in UNSPLASH.items():
        dest = IMG / name
        if dest.exists() and dest.stat().st_size > 20_000:
            print("skip", name)
            continue
        try:
            urllib.request.urlretrieve(url, dest)
            print("saved", name, dest.stat().st_size)
        except Exception as exc:
            print("fail", name, exc)


def write_png(path: Path, width: int, height: int, rgb: bytes) -> None:
    def chunk(tag: bytes, data: bytes) -> bytes:
        return struct.pack(">I", len(data)) + tag + data + struct.pack(">I", zlib.crc32(tag + data) & 0xFFFFFFFF)

    raw = b""
    row = width * 3
    for y in range(height):
        raw += b"\x00" + rgb[y * row : (y + 1) * row]
    png = b"\x89PNG\r\n\x1a\n"
    png += chunk(b"IHDR", struct.pack(">IIBBBBB", width, height, 8, 2, 0, 0, 0))
    png += chunk(b"IDAT", zlib.compress(raw, 6))
    png += chunk(b"IEND", b"")
    path.write_bytes(png)


def clamp(v: float) -> int:
    return max(0, min(255, int(v)))


def room_color(nx: float, ny: float, nz: float, palette: dict[str, tuple[int, int, int]]) -> tuple[int, int, int]:
    ax, ay, az = abs(nx), abs(ny), abs(nz)
    if ay >= ax and ay >= az:
        face = "ceil" if ny > 0 else "floor"
        u, v = (nx + 1) / 2, (nz + 1) / 2
    elif ax >= az:
        face = "east" if nx > 0 else "west"
        u, v = (nz + 1) / 2, (ny + 1) / 2
    else:
        face = "north" if nz > 0 else "south"
        u, v = (nx + 1) / 2, (ny + 1) / 2

    base = palette[face]
    grid = 0.08 if (int(u * 8) + int(v * 8)) % 2 == 0 else 0.0
    shade = 18 * math.sin(u * 12) * math.sin(v * 9) + grid * 20
    r, g, b = base
    # window on north wall
    if face == "north" and 0.28 < u < 0.72 and 0.38 < v < 0.82:
        sky = 140 + int(70 * v)
        return (sky, sky + 8, min(255, sky + 28))
    # door on west
    if face == "west" and 0.38 < u < 0.62 and v < 0.55:
        return palette["door"]
    return (clamp(r + shade), clamp(g + shade * 0.8), clamp(b + shade * 0.5))


PALETTES = {
    "room": {
        "floor": (92, 74, 58),
        "ceil": (232, 224, 210),
        "north": (214, 204, 188),
        "south": (206, 196, 180),
        "east": (198, 186, 168),
        "west": (190, 178, 160),
        "door": (86, 62, 44),
    },
    "bathroom": {
        "floor": (170, 176, 178),
        "ceil": (236, 238, 236),
        "north": (210, 220, 222),
        "south": (200, 210, 212),
        "east": (194, 204, 206),
        "west": (188, 198, 200),
        "door": (90, 90, 92),
    },
    "kitchen": {
        "floor": (120, 110, 98),
        "ceil": (240, 236, 228),
        "north": (220, 210, 196),
        "south": (212, 202, 188),
        "east": (204, 194, 180),
        "west": (196, 186, 172),
        "door": (70, 58, 48),
    },
    "common-area": {
        "floor": (110, 88, 68),
        "ceil": (228, 220, 206),
        "north": (196, 178, 154),
        "south": (188, 170, 148),
        "east": (180, 162, 140),
        "west": (172, 154, 132),
        "door": (64, 48, 36),
    },
    "lobby": {
        "floor": (78, 70, 62),
        "ceil": (224, 218, 208),
        "north": (186, 176, 164),
        "south": (178, 168, 156),
        "east": (170, 160, 148),
        "west": (162, 152, 140),
        "door": (48, 40, 34),
    },
    "terrace": {
        "floor": (150, 148, 142),
        "ceil": (120, 150, 190),
        "north": (168, 176, 182),
        "south": (160, 168, 174),
        "east": (154, 162, 168),
        "west": (148, 156, 162),
        "door": (80, 70, 60),
    },
}


def make_pano(name: str, width: int = 2048, height: int = 1024) -> None:
    palette = PALETTES[name]
    pixels = bytearray(width * height * 3)
    i = 0
    for y in range(height):
        phi = (0.5 - y / height) * math.pi
        cos_phi = math.cos(phi)
        sin_phi = math.sin(phi)
        for x in range(width):
            theta = (x / width - 0.5) * 2 * math.pi
            dx = math.cos(phi) * math.sin(theta)
            dy = sin_phi
            dz = math.cos(phi) * math.cos(theta)
            # intersect unit cube [-1,1]
            t = 1e9
            nx = ny = nz = 0.0
            for sign, axis in ((1, 0), (-1, 0), (1, 1), (-1, 1), (1, 2), (-1, 2)):
                d = (dx, dy, dz)[axis]
                if abs(d) < 1e-8:
                    continue
                tt = sign / d
                if tt <= 0:
                    continue
                px = dx * tt
                py = dy * tt
                pz = dz * tt
                if abs(px) <= 1.001 and abs(py) <= 1.001 and abs(pz) <= 1.001 and tt < t:
                    t = tt
                    nx, ny, nz = px, py, pz
            r, g, b = room_color(nx, ny, nz, palette)
            # SAMPLE watermark band
            if 0.46 < y / height < 0.54:
                mix = 0.35
                r = clamp(r * (1 - mix) + 14 * mix)
                g = clamp(g * (1 - mix) + 13 * mix)
                b = clamp(b * (1 - mix) + 12 * mix)
            pixels[i] = r
            pixels[i + 1] = g
            pixels[i + 2] = b
            i += 3
        if y % 128 == 0:
            print(name, y)
    dest = TOUR / f"{name}.jpg"
    png = TOUR / f"{name}.png"
    write_png(png, width, height, bytes(pixels))
    # keep jpg name expected by the app; copy png bytes if no jpeg encoder
    dest.write_bytes(png.read_bytes())
    print("wrote", dest)


def main() -> None:
    download_images()
    for name in PALETTES:
        target = TOUR / f"{name}.jpg"
        if target.exists() and target.stat().st_size > 50_000:
            print("skip pano", name)
            continue
        make_pano(name)


if __name__ == "__main__":
    main()
