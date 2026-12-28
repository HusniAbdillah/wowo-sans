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
  var cache = {};
  function compile(on) {
    var key = on.slice().sort().join(",");
    if (cache[key]) return cache[key];
    var words = DATA.words.filter(function (w) { return on.indexOf(w[2]) >= 0; });
    function build(list) {
      if (!list.length) return null;
      var map = {};
      list.forEach(function (w) { map[w[0]] = w[1]; });
      var keys = Object.keys(map).sort(function (a, b) { return b.length - a.length; });
      return { map: map, re: new RegExp(EDGE_L + "(?:" + keys.map(esc).join("|") + ")" + EDGE_R, "gu") };
    }
    var punct = DATA.punct.filter(function (p) { return on.indexOf(p[2]) >= 0; });
    var pmap = null, pre = null;
    if (punct.length) {
      pmap = {};
      punct.forEach(function (p) { pmap[p[0]] = p[1]; });
      var cls = "[" + punct.map(function (p) { return esc(p[0]); }).join("") + "]";
      pre = new RegExp(cls + "(?!" + cls + ")", "g");
    }
    return (cache[key] = {
      multi: build(words.filter(function (w) { return w[3]; })),
      single: build(words.filter(function (w) { return !w[3]; })),
      pmap: pmap, pre: pre
    });
  }
  // ganti kata di bagian yang belum diganti saja
  function applyWords(parts, c) {
    if (!c) return parts;
    var map = c.map, re = c.re;
    var out = [];
    parts.forEach(function (p) {
      if (p.c) { out.push(p); return; }
      var last = 0, m;
      re.lastIndex = 0;
      while ((m = re.exec(p.t))) {
        if (m.index > last) out.push({ t: p.t.slice(last, m.index), c: false });
        out.push({ t: map[m[0]], c: "kata", dari: m[0] });
        last = m.index + m[0].length;
      }
      if (last < p.t.length) out.push({ t: p.t.slice(last), c: false });
    });
    return out;
  }
  var PANG_RE = new RegExp("\\." + EDGE_R + "|[!?]", "gu"), PANG_MAP = null;
  function segments(text, opts) {
    opts = opts || {};
    var c = compile(active(opts));
    var parts = [{ t: text, c: false }];
    // seperti di font: frasa dua kata dulu, baru kata tunggal
    parts = applyWords(parts, c.multi);
    parts = applyWords(parts, c.single);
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
  var api = { convert: convert, segments: segments, themes: DATA.themes, words: DATA.words, panggung: DATA.panggung, label: LABEL };
  if (typeof module !== "undefined" && module.exports) module.exports = api; else root.WowoSans = api;
})(this);
