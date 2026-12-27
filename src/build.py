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
4. Tiap tema jadi fitur ss01-ss08 sendiri, plus semuanya masuk `calt` yang nyala
   otomatis. Di CSS kamu bisa matikan `calt` lalu nyalakan tema satu per satu.

Ikut dibuat: public/wowo.js (pengubah teks untuk tombol salin, aturannya sama).

Jalankan dari folder proyek:  python3 src/build.py
Butuh: pip install fonttools brotli
"""
import json
import math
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


def load_rules():
    lex = json.loads((ROOT / "lexicon.json").read_text())
    rules, seen = [], set()
    for theme in lex["themes"]:
        for r in theme["rules"]:
            for trig in r["dari"]:
                t = trig.lower()
                assert t not in seen, f"kata pemicu dobel: {t}"
                seen.add(t)
                rules.append({"theme": theme["id"], "tag": theme["tag"], "dari": t, "jadi": r["jadi"]})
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

    # glyph perantara untuk tiap kata pemicu x bentuk huruf
    for i, r in enumerate(rules):
        r["id"] = i
        r["forms"] = surfaces(r["dari"])
        for case in ("lc", "tc", "uc"):
            empty(f"wd{i}.{case}")

    font.setGlyphOrder(font.getGlyphOrder() + new)
    glyf.glyphOrder = font.getGlyphOrder()
    font["maxp"].numGlyphs = len(font.getGlyphOrder())
    gdef = font["GDEF"].table
    for g in new:
        gdef.GlyphClassDef.classDefs[g] = 1

    # ------------------------------------------------------------ fitur (fea)
    def seq(text):
        return " ".join(gname[c] for c in text)

    def ctx(text):
        out = []
        for c in text:
            low, up = c.lower(), c.upper()
            if low != up and low in gname and up in gname:
                out.append(f"[{gname[low]} {gname[up]}]'")
            else:
                out.append(f"{gname[c]}'")
        return out

    # huruf, angka dan tanda hubung dianggap bagian dari kata ("bener-bener" tidak diganti)
    letters = sorted({g for u, g in cmap.items() if unicodedata.category(chr(u))[0] in "LN" or chr(u) == "-"})
    fea = ["languagesystem DFLT dflt;", "languagesystem latn dflt;",
           f"@L = [{' '.join(letters)}];"]

    for r in rules:
        body = [f"  sub {seq(s)} by wd{r['id']}.{case};" for s, case in r["forms"].items()]
        fea.append(f"lookup LIG{r['id']} {{\n" + "\n".join(body) + f"\n}} LIG{r['id']};")

    ctx_lookups = {t["tag"]: [] for t in lex["themes"]}
    for multi in (True, False):
        for theme in lex["themes"]:
            group = [r for r in rules if r["theme"] == theme["id"] and ((" " in r["dari"]) == multi)]
            if not group:
                continue
            group.sort(key=lambda r: -len(r["dari"]))
            name = f"CTX_{theme['id']}_{'multi' if multi else 'single'}"
            # per kata: dua aturan "jangan" (ada huruf di kiri/kanan), lalu aturan ganti.
            # Kata terpanjang dulu, supaya "cape" tidak menghalangi "capek".
            lines = []
            for r in group:
                m = ctx(r["dari"])
                lines.append(f"  ignore sub @L {' '.join(m)};")
                lines.append(f"  ignore sub {' '.join(m)} @L;")
                m[0] = m[0] + f" lookup LIG{r['id']}"
                lines.append(f"  sub {' '.join(m)};")
            fea.append(f"lookup {name} {{\n" + "\n".join(lines) + f"\n}} {name};")
            ctx_lookups[theme["tag"]].append(name)

    # tanda baca (tema interaksi): hanya tanda terakhir dalam satu deret !?!
    punct_tags = []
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
    for r in rules:
        for case in ("lc", "tc", "uc"):
            outs.append(f"  sub wd{r['id']}.{case} by {' '.join(wowo[c] for c in styled(r['jadi'], case))};")
    fea.append("lookup OUT {\n" + "\n".join(outs) + "\n} OUT;")

    all_lookups = [n for t in lex["themes"] for n in ctx_lookups[t["tag"]] if not n.endswith("_multi")]
    multi_first = [n for t in lex["themes"] for n in ctx_lookups[t["tag"]] if n.endswith("_multi")]
    for theme in lex["themes"]:
        refs = "\n".join(f"  lookup {n};" for n in ctx_lookups[theme["tag"]])
        fea.append(f"feature {theme['tag']} {{\n  featureNames {{ name \"Wowo: {theme['nama']}\"; }};\n{refs}\n  lookup OUT;\n}} {theme['tag']};")
    refs = "\n".join(f"  lookup {n};" for n in multi_first + all_lookups)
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
    print(f"{len(rules)} kata pemicu, {len(font.getGlyphOrder())} glyph -> {OUT_DIR}")


# ------------------------------------------------------------------ wowo.js
def write_js(lex, rules):
    table = []
    for r in rules:
        for s, case in r["forms"].items():
            table.append([s, styled(r["jadi"], case), r["theme"], " " in r["dari"]])
    data = {
        "themes": [{"id": t["id"], "tag": t["tag"], "nama": t["nama"]} for t in lex["themes"]],
        "words": table,
        "punct": [[p["dari"], p["jadi"], t["id"]] for t in lex["themes"] for p in t.get("tanda_baca", [])],
    }
    js = f"""/* Wowo Sans: pengubah teks. Dibuat otomatis oleh src/build.py dari lexicon.json, jangan diedit langsung.
   Aturannya sama dengan yang ada di dalam font, jadi teks yang disalin sama dengan yang terlihat. */
(function (root) {{
  var DATA = {json.dumps(data, ensure_ascii=False)};
  var LABEL = "\\n\\n(Teks parodi gaya pidato, dibuat dengan Wowo Sans. Bukan ucapan asli.)";
  function esc(s) {{ return s.replace(/[.*+?^${{}}()|[\\]\\\\]/g, "\\\\$&"); }}
  function pass(text, words) {{
    if (!words.length) return text;
    var map = {{}};
    words.forEach(function (w) {{ map[w[0]] = w[1]; }});
    var keys = Object.keys(map).sort(function (a, b) {{ return b.length - a.length; }});
    var re = new RegExp("(?<![\\\\p{{L}}\\\\p{{N}}-])(?:" + keys.map(esc).join("|") + ")(?![\\\\p{{L}}\\\\p{{N}}-])", "gu");
    return text.replace(re, function (m) {{ return map[m]; }});
  }}
  function convert(text, opts) {{
    opts = opts || {{}};
    var on = opts.themes || DATA.themes.map(function (t) {{ return t.id; }});
    var words = DATA.words.filter(function (w) {{ return on.indexOf(w[2]) >= 0; }});
    // seperti di font: frasa dua kata dulu, baru kata tunggal; yang sudah diganti diberi penanda supaya tidak diganti lagi
    var out = [], parts = [text];
    var SEP = "\\u0000";
    function protect(s) {{ return SEP + s.split("").join("\\u0001") + SEP; }}
    var multi = words.filter(function (w) {{ return w[3]; }}).map(function (w) {{ return [w[0], protect(w[1])]; }});
    var single = words.filter(function (w) {{ return !w[3]; }}).map(function (w) {{ return [w[0], protect(w[1])]; }});
    var t = pass(text, multi);
    t = t.split(SEP).map(function (chunk, i) {{ return i % 2 ? SEP + chunk + SEP : pass(chunk, single); }}).join("");
    var punct = DATA.punct.filter(function (p) {{ return on.indexOf(p[2]) >= 0; }});
    if (punct.length) {{
      var pm = {{}};
      punct.forEach(function (p) {{ pm[p[0]] = p[1]; }});
      var cls = "[" + punct.map(function (p) {{ return esc(p[0]); }}).join("") + "]";
      t = t.split(SEP).map(function (chunk, i) {{
        return i % 2 ? chunk : chunk.replace(new RegExp(cls + "(?!" + cls + ")", "g"), function (m) {{ return pm[m]; }});
      }}).join(SEP);
    }}
    t = t.split(SEP).join("").split("\\u0001").join("");
    if (opts.label && t.trim()) t += LABEL;
    return t;
  }}
  var api = {{ convert: convert, themes: DATA.themes, words: DATA.words, label: LABEL.trim() }};
  if (typeof module !== "undefined" && module.exports) module.exports = api; else root.WowoSans = api;
}})(this);
"""
    (ROOT / "public" / "wowo.js").write_text(js)


if __name__ == "__main__":
    build()
