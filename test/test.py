"""Uji Wowo Sans: bentuk teks dengan HarfBuzz, lalu bandingkan dengan public/wowo.js.

Jalankan:  python3 test/test.py   (butuh: pip install uharfbuzz fonttools, dan node)
"""
import json
import subprocess
import sys
from pathlib import Path

import uharfbuzz as hb
from fontTools.ttLib import TTFont

ROOT = Path(__file__).resolve().parent.parent
FONT = ROOT / "public" / "fonts" / "WowoSans.ttf"

SAMPLES = [
    "halo guys, gue mau ngomong sesuatu",
    "Pokoknya ini penting banget!",
    "jujur aja gue capek banget hari ini",
    "makasih ya kalian semua",
    "Terima kasih, bos",
    "itu bohong, bukan fakta",
    "anjir keren banget sih",
    "KEREN BANGET",
    "kayaknya kita harus hemat duit deh",
    "Indonesia kaya, bener kan?",
    "ayo semangat! jangan menyerah!!",
    "maaf telat, macet parah",
    "lu mau makan apa?",
    "makan kangkung di kayangan",
    "dah ya, bye",
    "omong kosong itu masalah besar",
    "eh ok sip",
    "Anjing gue lucu banget",
    "Bener-bener luar biasa",
    "rakyat kecil susah cari uang?!",
    "inovasi negara maju",
    "",
    "123 ok456 ok",
]


def shape_text(font_bytes, names, cmap_rev, text, features=None):
    face = hb.Face(font_bytes)
    font = hb.Font(face)
    buf = hb.Buffer()
    buf.add_str(text)
    buf.guess_segment_properties()
    hb.shape(font, buf, features or {})
    out = []
    for info in buf.glyph_infos:
        n = names[info.codepoint]
        base = n[:-2] if n.endswith(".w") else n
        if base not in cmap_rev:
            raise SystemExit(f"glyph tak terduga di hasil: {n!r} untuk {text!r}")
        out.append(cmap_rev[base])
    return "".join(out)


def main():
    tt = TTFont(FONT)
    names = tt.getGlyphOrder()
    cmap_rev = {}
    for u, g in sorted(tt.getBestCmap().items(), reverse=True):
        cmap_rev[g] = chr(u)
    data = FONT.read_bytes()
    js = subprocess.run(
        ["node", "-e", "const W=require(process.argv[1]);const s=JSON.parse(require('fs').readFileSync(0,'utf8'));"
         "process.stdout.write(JSON.stringify(s.map(t=>W.convert(t))))", str(ROOT / "public" / "wowo.js")],
        input=json.dumps(SAMPLES), capture_output=True, text=True, check=True)
    expected = json.loads(js.stdout)
    bad = 0
    for text, exp in zip(SAMPLES, expected):
        got = shape_text(data, names, cmap_rev, text)
        mark = "OK " if got == exp else "BEDA"
        bad += got != exp
        print(f"{mark} {text!r}\n     font: {got!r}" + ("" if got == exp else f"\n     js:   {exp!r}"))
    # tiap tema sendirian: calt mati, satu ssXX nyala, harus sama dengan wowo.js tema itu saja
    lex = json.loads((ROOT / "lexicon.json").read_text())
    for theme in lex["themes"]:
        js = subprocess.run(
            ["node", "-e", "const W=require(process.argv[1]);const s=JSON.parse(require('fs').readFileSync(0,'utf8'));"
             "process.stdout.write(JSON.stringify(s.map(t=>W.convert(t,{themes:[process.argv[2]]}))))",
             str(ROOT / "public" / "wowo.js"), theme["id"]],
            input=json.dumps(SAMPLES), capture_output=True, text=True, check=True)
        exp_t = json.loads(js.stdout)
        got_t = [shape_text(data, names, cmap_rev, t, {"calt": False, theme["tag"]: True}) for t in SAMPLES]
        diff = [(t, g, e) for t, g, e in zip(SAMPLES, got_t, exp_t) if g != e]
        bad += len(diff)
        print(f"tema {theme['tag']} {theme['id']}: {len(SAMPLES) - len(diff)}/{len(SAMPLES)} sama")
        for t, g, e in diff:
            print(f"   {t!r}\n     font: {g!r}\n     js:   {e!r}")
    print(f"\n{len(SAMPLES) - bad} dari {len(SAMPLES)} sama antara font dan wowo.js")
    sys.exit(1 if bad else 0)


if __name__ == "__main__":
    main()
