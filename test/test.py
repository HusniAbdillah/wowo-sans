"""Uji Wowo Sans: bentuk teks dengan HarfBuzz, lalu bandingkan dengan public/wowo.js.

Jalankan:  npm test   (atau python3 test/test.py; butuh: pip install uharfbuzz fonttools, dan node)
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
    "halo semua, jujur aja gue capek bangettt",
    "makasiiih yaa, mksh bgt bos!!",
    "Mksh Bgt Ya",
    "itu boong, ngomong doang",
    "halo semua, mau gak ikut?",
    "mau gak tau deh",
    "bener gak sih, masa sih?",
    "MAKASIH BANYAK, KEREN BGT",
    "sorry telat, macet parah dll",
    "gatau ah, terserah, typo lagi",
    "siap grak! siap pak, laporan beres",
    "Selamat pagi bapak ibu, hari ini kita bangkit",
    "deadline besok, error lagi, ayo meeting",
    "kenapa gimana di mana?",
    "let's go, gas poll, semangaat",
    "bAnGeT mAkAsIh",
    "anjir mantap jiwa, amazing",
    "temen2 sekalian, yth hadirin",
    "halo SEMUA guys, Bener GAK sih",
    "Halo Semua, Terima Kasih Banyak",
    "MAKASIIIH BANGETTT, Bangettt",
    "Bangettt keren, Makasiiih ya",
    "itu boong, ngomong doang, hoax, bohong",
    "gue jujur, kalian guys, bro",
    "kenapa? siap grak! presentasi, gue grogi.",
    "ayo! bocor. joget?! merdeka!!",
    "indonesia kaya, data hoax",
    "bro, besok gue ke dokter, gue jujur",
    "Indonesia kaya, BOHONG HOAX, Bohong hoax, bohong HOAX",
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
    "rapat besok ya, kerjakan laporan dan target. deadline jumat!",
    "pagi ini kita bersama, hari ini masa depan dunia.",
    "ayo joget, kita pasti menang! warga dukung kan?",
    "versi 1.5 sudah jadi... keren?!",
    "gimana dong? kenapa sih? gila sih, siap yaa",
    "Gimana Dong? KENAPA SIH? Waduh, siap! dongeng",
    "good morning semua, gimana kabarnya guys?",
    "kerjaan numpuk, deadline besok, tolong dong bantuin",
    "makasih ya udah bantu, yaudah gapapa",
    "besok gue ke dokter, mau rebahan aja",
]

# kalimat chat sehari-hari, diuji dengan fitur bawaan saja
CHAT = [l for l in (ROOT / "test" / "kalimat-chat.txt").read_text().splitlines() if l and not l.startswith("#")]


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
        if n == "wowo.partikel":      # kata penyerta yang ditelan, tidak tampil
            continue
        base = n[:-2] if n.endswith(".w") else n
        if base not in cmap_rev:
            raise SystemExit(f"glyph tak terduga di hasil: {n!r} untuk {text!r}")
        out.append(cmap_rev[base])
    return "".join(out)


def js_convert(opts, samples=None):
    """Panggil WowoSans.convert(teks, opts) di node untuk semua contoh."""
    # wowo.js dijalankan sebagai skrip biasa, sama seperti di browser
    code = ("const fs=require('fs'),vm=require('vm');const ctx={};"
            "vm.runInNewContext(fs.readFileSync(process.argv[1],'utf8'),ctx);const W=ctx.WowoSans;"
            "const o=JSON.parse(process.argv[2]);"
            "const s=JSON.parse(fs.readFileSync(0,'utf8'));"
            "process.stdout.write(JSON.stringify(s.map(t=>W.convert(t,o))))")
    r = subprocess.run(["node", "-e", code, str(ROOT / "public" / "wowo.js"), json.dumps(opts)],
                       input=json.dumps(samples or SAMPLES), capture_output=True, text=True, check=True)
    return json.loads(r.stdout)


def main():
    tt = TTFont(FONT)
    names = tt.getGlyphOrder()
    cmap_rev = {}
    for u, g in sorted(tt.getBestCmap().items(), reverse=True):
        cmap_rev[g] = chr(u)
    data = FONT.read_bytes()
    lex = json.loads((ROOT / "lexicon.json").read_text())
    default = [t["id"] for t in lex["themes"] if t.get("bawaan", True)]
    pg = lex["panggung"]["tag"]

    cases = [("bawaan (calt)", {}, {})]
    for t in lex["themes"]:
        cases.append((f"{t['tag']} {t['id']} sendiri", {"calt": False, t["tag"]: True}, {"themes": [t["id"]]}))
        if not t.get("bawaan", True):
            cases.append((f"calt + {t['tag']} {t['id']}", {t["tag"]: True}, {"themes": default + [t["id"]]}))
    cases.append((f"calt + {pg} naik panggung", {pg: True}, {"panggung": True}))
    cases.append((f"{pg} naik panggung saja", {"calt": False, pg: True}, {"themes": [], "panggung": True}))

    bad = 0
    for label, feats, opts in cases:
        exp = js_convert(opts)
        diff = []
        for text, e in zip(SAMPLES, exp):
            g = shape_text(data, names, cmap_rev, text, feats)
            if g != e:
                diff.append((text, g, e))
        bad += len(diff)
        print(f"{'OK  ' if not diff else 'BEDA'} {label}: {len(SAMPLES) - len(diff)}/{len(SAMPLES)}")
        for t, g, e in diff:
            print(f"     {t!r}\n       font: {g!r}\n       js:   {e!r}")
    diff = []
    for text, e in zip(CHAT, js_convert({}, CHAT)):
        g = shape_text(data, names, cmap_rev, text)
        if g != e:
            diff.append((text, g, e))
    bad += len(diff)
    print(f"{'OK  ' if not diff else 'BEDA'} kalimat chat sehari-hari (bawaan): {len(CHAT) - len(diff)}/{len(CHAT)}")
    for t, g, e in diff:
        print(f"     {t!r}\n       font: {g!r}\n       js:   {e!r}")
    print("\nContoh (bawaan):")
    for t, e in list(zip(SAMPLES, js_convert({})))[:6]:
        print(f"  {t!r}\n   -> {e!r}")
    print(f"\n{'Semua cocok' if not bad else str(bad) + ' beda'} antara font dan wowo.js ({len(cases)} kombinasi x {len(SAMPLES)} kalimat, plus {len(CHAT)} kalimat chat)")
    sys.exit(1 if bad else 0)


if __name__ == "__main__":
    main()
