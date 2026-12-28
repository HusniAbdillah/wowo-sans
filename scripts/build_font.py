"""Bangun Wowo Sans dari lexicon.json.

Cara kerjanya mirip Sopan Sans (https://github.com/clarsbyte/sopan-sans), tapi
kodenya ditulis ulang dan jauh lebih sederhana: tidak ada model, hanya aturan
GSUB biasa.

1. Inter (SIL OFL) di-instance ke ketebalan tebal dan dipangkas ke huruf Latin.
2. Tiap kata pemicu diganti satu glyph tak terlihat lewat ligature, tapi hanya
   kalau ia berdiri sebagai kata utuh (tidak ditempel huruf di kiri/kanannya).
3. Glyph tak terlihat itu lalu dipecah jadi huruf-huruf versi "Wowo" (`a.w`,
   `B.w`, ...). Huruf versi Wowo digambar dengan garis gelombang merah di bawahnya
   lewat tabel COLR, jadi kelihatan mana yang diganti.
4. Tiap tema jadi fitur ssXX sendiri. Tema bawaan (ss01-ss08) juga masuk `calt`
   yang nyala otomatis. Tema acara (ss10-ss12) dan Naik Panggung (ss09) hanya
   nyala kalau fiturnya dipilih.

Ikut dibuat: public/wowo.js (pengubah teks untuk browser) dan src/lib/wowo.mjs
(versi modul yang sama untuk halaman Astro). Aturannya sama dengan font.

Jalankan dari folder proyek:  python3 scripts/build_font.py
Butuh: pip install fonttools brotli
"""
import json
import math
import re
import unicodedata
from pathlib import Path

from fontTools import subset
from fontTools.colorLib.builder import buildCOLR, buildCPAL
from fontTools.feaLib.builder import addOpenTypeFeaturesFromString
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.ttLib import TTFont
from fontTools.ttLib.tables._g_l_y_f import Glyph
from fontTools.varLib import instancer

ROOT = Path(__file__).resolve().parent.parent
OUT_DIR = ROOT / "public" / "fonts"
VERSION = "1.000"
WEIGHT, OPSZ = 700, 32
RED = (0xD6, 0x1F, 0x2C)          # garis gelombang merah
OUTPUT_CHARS = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ ,.!?-'"


# ------------------------------------------------------------------ aturan
def surfaces(trigger):
    """Bentuk ketikan yang dikenali: kecil, Kapital, Kapital Tiap Kata, BESAR."""
    lc = trigger.lower()
    tc = lc[:1].upper() + lc[1:]
    each = " ".join(w[:1].upper() + w[1:] for w in lc.split(" "))
    each = "-".join(p[:1].upper() + p[1:] if i else p for i, p in enumerate(each.split("-")))
    forms = {lc: "lc", tc: "tc", each: "tc", lc.upper(): "uc"}
    return forms


def styled(out, case):
    if case == "uc":
        return out.upper()
    if case == "tc":
        return out[:1].upper() + out[1:]
    return out


VOWELS = "aeiou"
MERGE_CASES = [("lc", "lc"), ("tc", "lc"), ("tc", "tc"), ("uc", "uc")]
PARTIKEL = ["dong", "sih", "deh", "nih", "ya", "yah", "kok", "lho", "loh", "lah", "tuh", "aja"]


def partikel_forms():
    """Kata penyerta beserta bentuk dipanjangkan huruf terakhirnya (yaa, dongg)."""
    return [w + w[-1] * k for w in PARTIKEL for k in (0, 1, 2)]


def stretched(t):
    """Huruf yang dipanjangkan saat mengetik santai: bangett, bangettt, bangeeet, makasiiih.

    Hanya huruf terakhir (2 sampai 4 kali) dan, kalau kata terakhir berakhir huruf mati,
    huruf hidup terakhirnya (2 sampai 3 kali)."""
    out = []
    last = t[-1]
    if not last.isalpha():
        return out
    out += [t + last * k for k in (1, 2, 3)]
    word = t.split(" ")[-1]
    if last not in VOWELS and len(word) >= 3:
        i = max(t.rfind(v) for v in VOWELS)
        if i >= len(t) - len(word):
            out += [t[:i + 1] + t[i] * k + t[i + 1:] for k in (1, 2)]
    return out


def out_words(text):
    return re.findall(r"[a-z]+(?:-[a-z]+)*", text.lower())


def merges(outs, themes):
    """Pasangan hasil yang digabung kalau berdampingan: dari tema yang sama, dan sama atau
    yang satu memuat yang lain kata demi kata (atau, lintas tema, hasil kedua diawali hasil
    pertama) ("omon-omon" dan "omon-omon, omon-omon,
    omon-omon"). Hasilnya yang lebih panjang, supaya pengulangan tidak menumpuk."""
    words = [out_words(o) for o in outs]

    def inside(big, small):
        n = len(small)
        return n > 0 and any(big[i:i + n] == small for i in range(len(big) - n + 1))

    pairs = []
    for a, wa in enumerate(words):
        for b, wb in enumerate(words):
            # beda tema: hanya kalau hasil kedua diawali hasil pertama ("saya" lalu
            # "saya dulu tentara, ...", jadi tidak "saya saya")
            prefix = len(wa) <= len(wb) and wb[:len(wa)] == wa
            if not (themes[a] & themes[b]) and not prefix:
                continue
            if a == b or prefix or inside(wb, wa) or inside(wa, wb):
                pairs.append((a, b, a if len(outs[a]) >= len(outs[b]) else b))
    return pairs


def load_rules():
    lex = json.loads((ROOT / "lexicon.json").read_text())
    rules, seen = [], set()
    for theme in lex["themes"]:
        for r in theme["rules"]:
            assert not set(r["jadi"]) - set(OUTPUT_CHARS), f"huruf di luar daftar: {r['jadi']}"
            for trig in r["dari"]:
                t = trig.lower()
                assert t not in seen, f"kata pemicu dobel: {t}"
                seen.add(t)
                rules.append({"theme": theme["id"], "tag": theme["tag"], "dari": t, "jadi": r["jadi"]})
    # variasi otomatis menyusul, dan tidak boleh menimpa pemicu yang ditulis di lexicon
    # (hanya untuk pemicu satu kata, supaya font tetap ringan)
    for r in rules:
        r["variasi"] = []
        for v in (stretched(r["dari"]) if " " not in r["dari"] else []):
            if v not in seen:
                seen.add(v)
                r["variasi"].append(v)
    return lex, rules


# ------------------------------------------------------------------ font dasar
def base_font():
    f = TTFont(ROOT / "source" / "Inter-var.ttf")
    f = instancer.instantiateVariableFont(f, {"wght": WEIGHT, "opsz": OPSZ})
    opts = subset.Options()
    opts.layout_features = ["kern", "mark", "mkmk"]
    opts.name_IDs = ["*"]
    opts.glyph_names = True
    opts.notdef_outline = True
    opts.drop_tables += ["STAT"]
    sub = subset.Subsetter(opts)
    uni = list(range(0x20, 0x7F)) + list(range(0xA0, 0x180)) + list(range(0x2010, 0x2027)) + [0x20AC, 0x2122]
    sub.populate(unicodes=uni)
    sub.subset(f)
    if "GSUB" in f:
        del f["GSUB"]
    return f


def build():
    lex, rules = load_rules()
    font = base_font()
    cmap = font.getBestCmap()
    gname = {chr(u): g for u, g in cmap.items()}
    glyf, hmtx = font["glyf"], font["hmtx"]
    EM = font["head"].unitsPerEm
    new = []

    def empty(name):
        glyf.glyphs[name] = Glyph()
        hmtx[name] = (0, 0)
        new.append(name)
        return name

    # gelombang merah, satu per lebar huruf; tiap potong berisi gelombang utuh
    MID, AMP, PEN, WAVE = -0.27 * EM, 0.03 * EM, 0.055 * EM, 0.27 * EM
    waves = {}

    def wave(width):
        if width in waves:
            return waves[width]
        name = f"wave.{width}"
        n = max(1, round(width / WAVE))
        steps, lap = 10 * n, 0.01 * EM
        xs = [-lap + (width + 2 * lap) * i / steps for i in range(steps + 1)]
        y = lambda x: MID + AMP * math.sin(2 * math.pi * n * x / width)
        pen = TTGlyphPen(None)
        top = [(round(x), round(y(x) + PEN / 2)) for x in xs]
        bottom = [(round(x), round(y(x) - PEN / 2)) for x in reversed(xs)]
        pen.moveTo(top[0])
        for p in top[1:] + bottom:
            pen.lineTo(p)
        pen.closePath()
        g = pen.glyph()
        glyf.glyphs[name] = g
        g.recalcBounds(glyf)
        hmtx[name] = (0, g.xMin)
        new.append(name)
        waves[width] = name
        return name

    # huruf versi Wowo: bentuknya sama (komponen), tapi COLR menambah gelombang
    wowo, layers = {}, {}
    for ch in OUTPUT_CHARS:
        base = gname[ch]
        adv, lsb = hmtx[base]
        name = base + ".w"
        pen = TTGlyphPen(glyf)
        pen.addComponent(base, (1, 0, 0, 1, 0, 0))
        glyf.glyphs[name] = pen.glyph()
        glyf.glyphs[name].recalcBounds(glyf)
        hmtx[name] = (adv, lsb)
        new.append(name)
        layers[name] = [(wave(adv), 0), (base, 0xFFFF)]
        wowo[ch] = name

    # Penanda batas kata: salinan huruf (komponen, bentuk dan lebar sama) untuk huruf
    # pertama (.ini), terakhir (.fin) dan huruf tunggal (.iso) sebuah kata. Dengan ini
    # pemicu cukup jadi ligature biasa, tanpa aturan konteks per kata, jadi fontnya
    # jauh lebih kecil. Penanda dikembalikan ke huruf biasa sebelum GPOS (kerning).
    MARK_CHARS = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"
    marks = {}
    for ch in MARK_CHARS:
        base = gname[ch]
        for suf in ("ini", "fin", "iso"):
            name = f"{base}.{suf}"
            pen = TTGlyphPen(glyf)
            pen.addComponent(base, (1, 0, 0, 1, 0, 0))
            glyf.glyphs[name] = pen.glyph()
            glyf.glyphs[name].recalcBounds(glyf)
            hmtx[name] = hmtx[base]
            new.append(name)
            marks[(ch, suf)] = name

    # glyph perantara: satu per hasil (bukan per pemicu) x bentuk huruf, karena banyak
    # pemicu berbagi hasil yang sama ("bgt" dan "banget" sama-sama jadi "sekali, sekali")
    outputs = {}
    for r in rules:
        if r["jadi"] not in outputs:
            outputs[r["jadi"]] = len(outputs)
            for case in ("lc", "tc", "uc"):
                empty(f"wd{outputs[r['jadi']]}.{case}")
        r["id"] = outputs[r["jadi"]]
        r["forms"] = surfaces(r["dari"])
        # huruf dipanjangkan: kecil, Kapital di depan, atau BESAR semua (tanpa Kapital
        # Tiap Kata, supaya font tetap ringan)
        for v in r["variasi"]:
            r["forms"].update({v: "lc", v[:1].upper() + v[1:]: "tc", v.upper(): "uc"})

    # kata penyerta yang ditelan menjadi glyph kosong ini (kelas mark, jadi dilewati
    # oleh penggabungan dan penelan tanda baca)
    PZ = empty("wowo.partikel")

    font.setGlyphOrder(font.getGlyphOrder() + new)
    glyf.glyphOrder = font.getGlyphOrder()
    font["maxp"].numGlyphs = len(font.getGlyphOrder())
    gdef = font["GDEF"].table
    for g in new:
        gdef.GlyphClassDef.classDefs[g] = 3 if g == PZ else 1

    # ------------------------------------------------------------ fitur (fea)
    def marked(text):
        """Urutan glyph sebuah bentuk ketikan, dengan penanda di awal dan akhir tiap kata."""
        out, i = [], 0
        word = set(MARK_CHARS) | {"-"}
        while i < len(text):
            if text[i] not in word:
                out.append(gname[text[i]]); i += 1; continue
            j = i
            while j < len(text) and text[j] in word:
                j += 1
            run = text[i:j]
            for k, c in enumerate(run):
                if len(run) == 1:
                    out.append(marks[(c, "iso")])
                elif k == 0:
                    out.append(marks[(c, "ini")])
                elif k == len(run) - 1:
                    out.append(marks[(c, "fin")])
                else:
                    out.append(gname[c])
            i = j
        return " ".join(out)

    # huruf, angka dan tanda hubung dianggap bagian dari kata ("bener-bener" tidak diganti)
    letters = sorted({g for u, g in cmap.items() if unicodedata.category(chr(u))[0] in "LN" or chr(u) == "-"})
    letters += sorted(marks.values())
    T = [gname[c] for c in MARK_CHARS]
    fea = ["languagesystem DFLT dflt;", "languagesystem latn dflt;",
           f"@L = [{' '.join(letters)}];",
           f"@T = [{' '.join(T)}];",
           f"@T_INI = [{' '.join(marks[(c, 'ini')] for c in MARK_CHARS)}];",
           f"@T_FIN = [{' '.join(marks[(c, 'fin')] for c in MARK_CHARS)}];",
           f"@T_ISO = [{' '.join(marks[(c, 'iso')] for c in MARK_CHARS)}];",
           "lookup TO_INI { sub @T by @T_INI; } TO_INI;",
           "lookup TO_FIN { sub @T by @T_FIN; sub @T_INI by @T_ISO; } TO_FIN;",
           # awal kata: huruf yang tidak didahului huruf; akhir kata: tidak diikuti huruf
           "lookup WB_START { ignore sub @L @T'; sub @T' lookup TO_INI; } WB_START;",
           "lookup WB_END { ignore sub [@T @T_INI]' @L; sub [@T @T_INI]' lookup TO_FIN; } WB_END;"]

    ctx_lookups = {t["tag"]: [] for t in lex["themes"]}
    for multi in (True, False):
        for theme in lex["themes"]:
            group = [r for r in rules if r["theme"] == theme["id"] and ((" " in r["dari"]) == multi)]
            if not group:
                continue
            # Tiap bentuk ketikan langsung jadi satu ligature. Karena awal dan akhirnya
            # berpenanda, ligature hanya cocok untuk kata utuh ("kaya", bukan "kayangan").
            name = f"LIG_{theme['id']}_{'multi' if multi else 'single'}"
            body = [f"  sub {marked(s_)} by wd{r['id']}.{case};" for r in group for s_, case in r["forms"].items()]
            fea.append(f"lookup {name} {{\n" + "\n".join(body) + f"\n}} {name};")
            ctx_lookups[theme["tag"]].append(name)

    # Kata penyerta seperti "dong", "sih", "ya" setelah hasil yang berakhiran ! ? . ikut
    # ditelan ("bagaimana? dong?" jadi "bagaimana?"). Dijalankan selagi penanda kata masih
    # ada, jadi hanya kata utuh ("dongeng" tidak kena).
    # juga setelah hasil yang sudah berakhir kata penyerta ("gitu loh", bukan "gitu loh sih")
    ends = [k for o, k in outputs.items() if o[-1] in "!?." or o.split(" ")[-1] in PARTIKEL]
    sp = gname[" "]
    forms = partikel_forms()
    forms = sorted(set(forms + [w[:1].upper() + w[1:] for w in forms] + [w.upper() for w in forms]))
    lig = [f"  sub {sp} {marked(w)} by {PZ};" for w in forms]
    fea.append("lookup PART_LIG {\n" + "\n".join(lig) + "\n} PART_LIG;")
    wd_end = " ".join(f"wd{k}.{case}" for k in ends for case in ("lc", "tc", "uc"))
    fea.append(f"@WD_END = [{wd_end}];")
    lines = []
    for w in forms:
        seq = marked(w).split(" ")
        lines.append(f"  sub @WD_END {sp}' lookup PART_LIG " + " ".join(g + "'" for g in seq) + ";")
    fea.append("lookup PARTIKEL {\n" + "\n".join(lines) + "\n} PARTIKEL;")
    # lookup dijalankan menurut urutan definisinya, jadi penanda kata dilepas setelah ini
    fea.append("lookup WB_UNDO {\n  sub @T_INI by @T;\n  sub @T_FIN by @T;\n  sub @T_ISO by @T;\n} WB_UNDO;")

    # Hasil yang berdampingan (dipisah spasi atau koma-spasi) dan saling memuat digabung
    # jadi satu, dua kali supaya deretan tiga ikut rapi. Lalu tanda baca yang diketik
    # tepat setelah hasil yang sudah berakhir ! ? atau . ditelan, supaya tidak "?," atau "??".
    out_list = list(outputs)
    sp, cm = gname[" "], gname[","]
    lines = []
    out_themes = [{r["theme"] for r in rules if r["jadi"] == o} for o in out_list]
    for a, b, w in merges(out_list, out_themes):
        # bentuk huruf yang wajar berdampingan: kecil-kecil, Kapital di awal kalimat lalu
        # kecil, Kapital-Kapital, BESAR-BESAR; hasilnya ikut bentuk yang pertama
        for case, case_b in MERGE_CASES:
            for sep in (f"{cm} {sp}", sp):
                lines.append(f"  sub wd{a}.{case} {sep} wd{b}.{case_b} by wd{w}.{case};")
    for n in ("MERGE1", "MERGE2"):
        fea.append(f"lookup {n} {{\n  lookupflag IgnoreMarks;\n" + "\n".join(lines) + f"\n}} {n};")
    ends = [k for o, k in outputs.items() if o[-1] in "!?."]
    lines = [f"  sub wd{k}.{case} {gname[p_]} by wd{k}.{case};" for k in ends for case in ("lc", "tc", "uc") for p_ in ",.!?"]
    fea.append("lookup ABSORB {\n  lookupflag IgnoreMarks;\n" + "\n".join(lines) + "\n} ABSORB;")
    TIDY = ["PARTIKEL", "WB_UNDO", "MERGE1", "MERGE2", "ABSORB"]

    # Naik Panggung (ss09, tidak masuk calt): titik jadi "!!", "!" jadi "!!!", "?" jadi "?!".
    # Dipasang sebelum aturan tanda baca, supaya "!" terakhir tetap dapat "Setuju? Setuju!".
    pg = lex.get("panggung")
    if pg:
        outs = [f"  sub {gname[a]} by {' '.join(gname[c] for c in b)};" for a, b in pg["dari_ke"]]
        fea.append("lookup PANG_OUT {\n" + "\n".join(outs) + "\n} PANG_OUT;")
        lines = []
        for a, _ in pg["dari_ke"]:
            if a == ".":
                lines.append(f"  ignore sub {gname[a]}' @L;")
            lines.append(f"  sub {gname[a]}' lookup PANG_OUT;")
        fea.append("lookup PANG {\n" + "\n".join(lines) + "\n} PANG;")

    # tanda baca (tema interaksi): hanya tanda terakhir dalam satu deret !?!
    for theme in lex["themes"]:
        if theme.get("tanda_baca"):
            outs = [f"  sub {gname[p['dari']]} by {' '.join(wowo[c] for c in p['jadi'])};" for p in theme["tanda_baca"]]
            fea.append("lookup PUNCT_OUT {\n" + "\n".join(outs) + "\n} PUNCT_OUT;")
            marks = [gname[p["dari"]] for p in theme["tanda_baca"]]
            cls = f"[{' '.join(marks)}]"
            lines = [f"  ignore sub {m}' {cls};" for m in marks] + [f"  sub {m}' lookup PUNCT_OUT;" for m in marks]
            fea.append("lookup PUNCT {\n" + "\n".join(lines) + "\n} PUNCT;")
            ctx_lookups[theme["tag"]].append("PUNCT")

    outs = []
    for jadi, k in outputs.items():
        for case in ("lc", "tc", "uc"):
            outs.append(f"  sub wd{k}.{case} by {' '.join(wowo[c] for c in styled(jadi, case))};")
    fea.append("lookup OUT {\n" + "\n".join(outs) + "\n} OUT;")

    default = [t for t in lex["themes"] if t.get("bawaan", True)]
    all_lookups = [n for t in default for n in ctx_lookups[t["tag"]] if not n.endswith("_multi")]
    multi_first = [n for t in default for n in ctx_lookups[t["tag"]] if n.endswith("_multi")]
    WB = ["WB_START", "WB_END"]
    for theme in lex["themes"]:
        refs = "\n".join(f"  lookup {n};" for n in WB + ctx_lookups[theme["tag"]] + TIDY)
        fea.append(f"feature {theme['tag']} {{\n  featureNames {{ name \"Wowo: {theme['nama']}\"; }};\n{refs}\n  lookup OUT;\n}} {theme['tag']};")
    if pg:
        fea.append(f"feature {pg['tag']} {{\n  featureNames {{ name \"Wowo: {pg['nama']}\"; }};\n  lookup PANG;\n}} {pg['tag']};")
    refs = "\n".join(f"  lookup {n};" for n in WB + multi_first + all_lookups + TIDY)
    fea.append(f"feature calt {{\n{refs}\n  lookup OUT;\n}} calt;")
    fea_text = "\n".join(fea)
    (ROOT / "build").mkdir(exist_ok=True)
    (ROOT / "build" / "wowo.fea").write_text(fea_text)
    addOpenTypeFeaturesFromString(font, fea_text, tables=["GSUB"])

    # ------------------------------------------------------------ warna, metrik, nama
    font["COLR"] = buildCOLR(layers, version=0)
    font["CPAL"] = buildCPAL([[tuple(v / 255 for v in RED) + (1.0,)]])
    low = round(-(MID - AMP - PEN))
    font["hhea"].descent = min(font["hhea"].descent, -low)
    font["OS/2"].sTypoDescender = min(font["OS/2"].sTypoDescender, -low)
    font["OS/2"].usWinDescent = max(font["OS/2"].usWinDescent, low)
    font["OS/2"].usWeightClass = 400
    font["OS/2"].fsSelection = (font["OS/2"].fsSelection & ~0b1100001) | 0b1000000   # Regular
    font["head"].macStyle = 0
    font["head"].fontRevision = float(VERSION)
    font["post"].formatType = 2.0

    name = font["name"]
    name.names = [n for n in name.names if n.nameID < 256 and n.nameID not in (16, 17, 21, 22, 25)]
    for nid, val in {
        0: "Copyright 2020 The Inter Project Authors (https://github.com/rsms/inter). Wowo Sans changes 2026.",
        1: "Wowo Sans", 2: "Regular", 3: f"{VERSION};WOWO;WowoSans-Regular", 4: "Wowo Sans",
        5: f"Version {VERSION}", 6: "WowoSans-Regular",
        10: "Font parodi yang mengubah tampilan ketikan jadi gaya pidato yang berapi-api. Teks parodi, bukan ucapan asli. Berbasis Inter, terinspirasi Sopan Sans.",
        13: "This Font Software is licensed under the SIL Open Font License, Version 1.1.",
        14: "https://openfontlicense.org",
    }.items():
        name.setName(val, nid, 3, 1, 0x409)
        name.setName(val, nid, 1, 0, 0)
    for n in list(name.names):
        if n.nameID > 14 and n.nameID < 256:
            name.names.remove(n)

    OUT_DIR.mkdir(parents=True, exist_ok=True)
    font.save(OUT_DIR / "WowoSans.ttf")
    font.flavor = "woff2"
    font.save(OUT_DIR / "WowoSans.woff2")
    (OUT_DIR / "OFL.txt").write_text((ROOT / "source" / "OFL.txt").read_text())
    write_js(lex, rules)
    nv = sum(len(r["variasi"]) for r in rules)
    print(f"{len(rules)} kata pemicu (+{nv} variasi huruf dipanjangkan), {len(font.getGlyphOrder())} glyph -> {OUT_DIR}")


# ------------------------------------------------------------------ wowo.js
def write_js(lex, rules):
    # Ringkas: hanya isi lexicon. Bentuk huruf dan variasi dibuat ulang di wowo.js
    # dengan aturan yang sama seperti surfaces() dan stretched() di atas.
    ids = [t["id"] for t in lex["themes"]]
    outs = list(dict.fromkeys(r["jadi"] for r in rules))   # urutan sama dengan glyph wd di font
    data = {
        "themes": [{"id": t["id"], "tag": t["tag"], "nama": t["nama"], "bawaan": t.get("bawaan", True),
                    "acara": t.get("acara", False)} for t in lex["themes"]],
        "rules": [[ids.index(t["id"]), outs.index(r["jadi"]), [d.lower() for d in r["dari"]]] for t in lex["themes"] for r in t["rules"]],
        "outs": outs,
        "gabung": merges(outs, [{r["theme"] for r in rules if r["jadi"] == o} for o in outs]),
        "gabung_bentuk": [a + b for a, b in MERGE_CASES],
        "partikel": PARTIKEL,
        "punct": [[p["dari"], p["jadi"], t["id"]] for t in lex["themes"] for p in t.get("tanda_baca", [])],
        "panggung": lex.get("panggung"),
    }
    js = (ROOT / "scripts" / "wowo.template.js").read_text().replace("__DATA__", json.dumps(data, ensure_ascii=False))
    (ROOT / "public" / "wowo.js").write_text(js)
    # versi modul ES untuk halaman Astro: bungkus yang sama, diekspor sebagai default
    esm = ("// Dibuat otomatis oleh scripts/build_font.py, jangan diedit langsung.\n"
           "const module = { exports: {} };\n" + js.replace("})(this);", "})(globalThis);") +
           "\nexport default module.exports;\n")
    (ROOT / "src" / "lib").mkdir(parents=True, exist_ok=True)
    (ROOT / "src" / "lib" / "wowo.mjs").write_text(esm)


if __name__ == "__main__":
    build()
