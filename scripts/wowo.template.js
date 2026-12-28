/* Wowo Sans: pengubah teks. Dibuat otomatis oleh scripts/build_font.py dari lexicon.json dan
   scripts/wowo.template.js, jadi edit kedua file itu, bukan file ini.
   Aturannya sama dengan yang ada di dalam font, jadi teks yang disalin sama dengan yang terlihat.

   WowoSans.convert(teks, { themes, panggung, label })  -> string
   WowoSans.segments(teks, { themes, panggung })         -> [{ t, c }]  (c: "kata", "tanda", atau false)
*/
(function (root) {
  var DATA = __DATA__;
  var LABEL = "(parodi · Wowo Sans)";
  var EDGE_L = "(?<![\\p{L}\\p{N}-])", EDGE_R = "(?![\\p{L}\\p{N}-])";
  function esc(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }
  function active(opts) {
    if (opts && opts.themes) return opts.themes;
    return DATA.themes.filter(function (t) { return t.bawaan; }).map(function (t) { return t.id; });
  }
  // Peta kata dan regex untuk satu set tema dibuat sekali lalu disimpan, karena
  // dipanggil di setiap ketukan tombol dan regex ratusan kata mahal untuk dibuat.
  // Daftar kata disusun sekali di sini dari lexicon yang ringkas, dengan aturan yang sama
  // seperti scripts/build_font.py: bentuk huruf (kecil, Kapital, Kapital Tiap Kata, BESAR)
  // dan variasi huruf yang dipanjangkan (bangettt, bangeeet).
  var VOWELS = "aeiou", WORD = /[\p{L}\p{N}-]+/gu;
  function cap(w) { return w.charAt(0).toUpperCase() + w.slice(1); }
  function styled(out, k) { return k === "uc" ? out.toUpperCase() : k === "tc" ? cap(out) : out; }
  function surfaces(t) {
    var each = t.split(" ").map(cap).join(" ").split("-").map(function (p, i) { return i ? cap(p) : p; }).join("-");
    var f = {};
    f[t] = "lc"; f[cap(t)] = "tc"; f[each] = "tc"; f[t.toUpperCase()] = "uc";
    return f;
  }
  function stretched(t) {
    var out = [], last = t.charAt(t.length - 1);
    if (!/\p{L}/u.test(last)) return out;
    for (var k = 1; k <= 3; k++) out.push(t + last.repeat(k));
    var word = t.split(" ").pop();
    if (VOWELS.indexOf(last) < 0 && word.length >= 3) {
      var i = Math.max.apply(null, VOWELS.split("").map(function (v) { return t.lastIndexOf(v); }));
      if (i >= t.length - word.length)
        for (k = 1; k <= 2; k++) out.push(t.slice(0, i + 1) + t.charAt(i).repeat(k) + t.slice(i + 1));
    }
    return out;
  }
  var RULES = [], WORDS = [], seen = {};
  DATA.rules.forEach(function (r) {
    r[2].forEach(function (d) { RULES.push({ theme: DATA.themes[r[0]].id, o: r[1], jadi: DATA.outs[r[1]], dari: d, all: [d] }); seen[d] = 1; });
  });
  RULES.forEach(function (r) {
    // huruf dipanjangkan hanya untuk pemicu satu kata, sama seperti di font
    if (r.dari.indexOf(" ") < 0) stretched(r.dari).forEach(function (v) { if (!seen[v]) { seen[v] = 1; r.all.push(v); } });
    r.all.forEach(function (v, i) { WORDS.push([v, r.jadi, r.theme, r.dari.indexOf(" ") >= 0, i > 0]); });
  });
  // Peta per tema dan per jenis (frasa dua kata atau lebih, lalu kata tunggal), dibuat sekali.
  var MAPS = {};
  RULES.forEach(function (r) {
    var key = r.theme + (r.dari.indexOf(" ") >= 0 ? "|m" : "|s");
    var m = MAPS[key] || (MAPS[key] = { map: {}, words: 1 });
    r.all.forEach(function (v, i) {
      // variasi huruf dipanjangkan: kecil, Kapital di depan, BESAR (sama seperti di font)
      var forms = i ? {} : surfaces(v);
      if (i) { forms[v] = "lc"; forms[cap(v)] = "tc"; forms[v.toUpperCase()] = "uc"; }
      Object.keys(forms).forEach(function (f) { m.map[f] = { kind: forms[f], jadi: r.jadi, o: r.o }; });
      m.words = Math.max(m.words, v.split(/[^\p{L}\p{N}-]+/u).length);
    });
  });
  // Seperti di font: frasa dulu, lalu kata tunggal; di tiap tahap tema diproses sesuai
  // urutannya di lexicon, dan di satu posisi yang dipilih pemicu terpanjang.
  var cache = {};
  function compile(on) {
    var key = on.slice().sort().join(",");
    if (cache[key]) return cache[key];
    var steps = [];
    ["|m", "|s"].forEach(function (kind) {
      DATA.themes.forEach(function (t) { if (on.indexOf(t.id) >= 0 && MAPS[t.id + kind]) steps.push(MAPS[t.id + kind]); });
    });
    var punct = DATA.punct.filter(function (p) { return on.indexOf(p[2]) >= 0; });
    var pmap = null, pre = null;
    if (punct.length) {
      pmap = {};
      punct.forEach(function (p) { pmap[p[0]] = p[1]; });
      var cls = "[" + punct.map(function (p) { return esc(p[0]); }).join("") + "]";
      pre = new RegExp(cls + "(?!" + cls + ")", "g");
    }
    return (cache[key] = { steps: steps, pmap: pmap, pre: pre });
  }
  // ganti kata di bagian yang belum diganti saja
  function applyWords(parts, step) {
    var out = [];
    parts.forEach(function (p) {
      if (p.c) { out.push(p); return; }
      var toks = [], m;
      WORD.lastIndex = 0;
      while ((m = WORD.exec(p.t))) toks.push([m.index, m.index + m[0].length]);
      var last = 0, i = 0;
      while (i < toks.length) {
        // bentuk ketikan harus persis (kecil, Kapital, Kapital Tiap Kata, BESAR), seperti
        // ligature di font; yang terpanjang menang
        var hit = null;
        for (var n = Math.min(step.words, toks.length - i); n >= 1 && !hit; n--) {
          var s = p.t.slice(toks[i][0], toks[i + n - 1][1]), e = step.map[s];
          if (e) hit = { n: n, s: s, e: e };
        }
        if (!hit) { i++; continue; }
        if (toks[i][0] > last) out.push({ t: p.t.slice(last, toks[i][0]), c: false });
        out.push({ t: styled(hit.e.jadi, hit.e.kind), c: "kata", dari: hit.s, o: hit.e.o, k: hit.e.kind });
        last = toks[i + hit.n - 1][1];
        i += hit.n;
      }
      if (last < p.t.length) out.push({ t: p.t.slice(last), c: false });
    });
    return out;
  }
  // Seperti di font: hasil berdampingan dari tema yang sama dan saling memuat digabung
  // (dua putaran, bentuk huruf ikut hasil pertama), lalu
  // tanda baca yang diketik tepat setelah hasil berakhiran ! ? . ditelan.
  var GABUNG = {};
  DATA.gabung.forEach(function (g) { GABUNG[g[0] + "," + g[1]] = g[2]; });
  function merge(parts) {
    var out = [], i = 0;
    while (i < parts.length) {
      var a = parts[i], sep = parts[i + 1], b = parts[i + 2];
      var ok = a && b && a.c === "kata" && b.c === "kata" && sep && !sep.c && (sep.t === " " || sep.t === ", ") &&
        DATA.gabung_bentuk.indexOf(a.k + b.k) >= 0;
      var w = ok ? GABUNG[a.o + "," + b.o] : undefined;
      if (w === undefined) { out.push(a); i++; continue; }
      out.push({ t: styled(DATA.outs[w], a.k), c: "kata", dari: a.dari + sep.t + b.dari, o: w, k: a.k });
      i += 3;
    }
    return out;
  }
  // Seperti di font: kata penyerta ("dong", "sih", "ya", juga "yaa") tepat setelah hasil
  // berakhiran ! ? . atau kata penyerta ("gitu loh") ditelan, sebelum penggabungan, dalam bentuk kecil, Kapital atau BESAR.
  var PART = {};
  (function () {
    var forms = [];
    DATA.partikel.forEach(function (w) { for (var k = 0; k <= 2; k++) forms.push(w + w.charAt(w.length - 1).repeat(k)); });
    var all = forms.concat(forms.map(cap), forms.map(function (w) { return w.toUpperCase(); }));
    PART.re = new RegExp("^ (?:" + all.join("|") + ")" + EDGE_R, "u");
  })();
  function particles(parts) {
    return parts.map(function (p, i) {
      var prev = parts[i - 1];
      if (p.c || !prev || prev.c !== "kata") return p;
      if (!/[!?.]$/.test(prev.t) && DATA.partikel.indexOf(prev.t.toLowerCase().split(" ").pop()) < 0) return p;
      var m = PART.re.exec(p.t);
      return m ? { t: p.t.slice(m[0].length), c: false } : p;
    }).filter(function (p) { return p.t.length; });
  }
  function absorb(parts) {
    return parts.map(function (p, i) {
      var prev = parts[i - 1];
      if (p.c || !prev || prev.c !== "kata" || !/[!?.]$/.test(prev.t) || !/^[,.!?]/.test(p.t)) return p;
      return { t: p.t.slice(1), c: false };
    });
  }
  var PANG_RE = new RegExp("\\." + EDGE_R + "|[!?]", "gu"), PANG_MAP = null;
  function segments(text, opts) {
    opts = opts || {};
    var c = compile(active(opts));
    var parts = [{ t: text, c: false }];
    // seperti di font: frasa dua kata dulu, baru kata tunggal
    c.steps.forEach(function (st) { parts = applyWords(parts, st); });
    parts = absorb(merge(merge(particles(parts.filter(function (p) { return p.t.length; })))));
    if (opts.panggung && DATA.panggung) {
      if (!PANG_MAP) { PANG_MAP = {}; DATA.panggung.dari_ke.forEach(function (x) { PANG_MAP[x[0]] = x[1]; }); }
      parts = parts.map(function (p) {
        return p.c ? p : { t: p.t.replace(PANG_RE, function (m) { return PANG_MAP[m]; }), c: false };
      });
    }
    if (c.pre) {
      var re = c.pre, map = c.pmap, out = [];
      parts.forEach(function (p) {
        if (p.c) { out.push(p); return; }
        var last = 0, m;
        re.lastIndex = 0;
        while ((m = re.exec(p.t))) {
          if (m.index > last) out.push({ t: p.t.slice(last, m.index), c: false });
          out.push({ t: map[m[0]], c: "tanda", dari: m[0] });
          last = m.index + 1;
        }
        if (last < p.t.length) out.push({ t: p.t.slice(last), c: false });
      });
      parts = out;
    }
    return parts.filter(function (p) { return p.t.length; });
  }
  function convert(text, opts) {
    var t = segments(text, opts).map(function (p) { return p.t; }).join("");
    if (opts && opts.label && t.trim()) t += "\n\n" + LABEL;
    return t;
  }
  var api = { convert: convert, segments: segments, themes: DATA.themes, words: WORDS, panggung: DATA.panggung, label: LABEL };
  if (typeof module !== "undefined" && module.exports) module.exports = api; else root.WowoSans = api;
})(this);
