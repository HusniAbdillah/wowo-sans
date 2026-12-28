"""Buat subset Archivo untuk situs: hanya rentang sumbu dan huruf yang dipakai.

Archivo (SIL OFL 1.1) dimuat dari situs sendiri, bukan Google Fonts, supaya tidak
ada koneksi ke server lain dan file fontnya kecil.

Jalankan:  python3 scripts/build_archivo.py   (butuh: pip install fonttools brotli)
"""
from pathlib import Path

from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "source" / "archivo" / "Archivo[wdth,wght].ttf"
OUT = ROOT / "public" / "fonts" / "archivo"

# Situs memakai berat 400 sampai 800, dan lebar 62 (judul), 75 (sorakan) dan 100 (teks).
font = instancer.instantiateVariableFont(TTFont(SRC), {"wght": (400, 800), "wdth": (62, 100)})

opts = subset.Options()
opts.flavor = "woff2"
opts.layout_features = ["kern", "liga", "calt", "mark", "mkmk", "ccmp", "locl", "tnum"]
opts.name_IDs = ["*"]
opts.notdef_outline = True
sub = subset.Subsetter(opts)
# Latin dasar dan Latin-1, tanda kutip, pisah, elipsis, kali, panah, bullet
unicodes = list(range(0x20, 0x7F)) + list(range(0xA0, 0x100)) + [0x2013, 0x2014, 0x2018, 0x2019, 0x201C, 0x201D, 0x2022, 0x2026, 0x2192, 0x00D7]
sub.populate(unicodes=unicodes)
sub.subset(font)
OUT.mkdir(parents=True, exist_ok=True)
font.flavor = "woff2"
font.save(OUT / "Archivo.woff2")
(OUT / "OFL.txt").write_text((ROOT / "source" / "archivo" / "OFL.txt").read_text())
print(f"{(OUT / 'Archivo.woff2').stat().st_size // 1024} KB -> {OUT / 'Archivo.woff2'}")
