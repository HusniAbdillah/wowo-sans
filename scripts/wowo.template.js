/* Wowo Sans: pengubah teks. Dibuat otomatis oleh scripts/build_font.py dari lexicon.json dan
   scripts/wowo.template.js, jadi edit kedua file itu, bukan file ini.
   Aturannya sama dengan yang ada di dalam font, jadi teks yang disalin sama dengan yang terlihat.

   WowoSans.convert(teks, { themes, panggung, label })  -> string
   WowoSans.segments(teks, { themes, panggung })         -> [{ t, c }]  (c: "kata", "tanda", atau false)
*/
(function (root) {
  var DATA = __DATA__;
  var LABEL = "(Teks parodi gaya pidato, dibuat dengan Wowo Sans. Bukan ucapan asli.)";
  var EDGE_L = "(?<![\\p{L}\\p{N}-])", EDGE_R = "(?![\\p{L}\\p{N}-])";
  function esc(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }
  function active(opts) {
    if (opts && opts.themes) return opts.themes;
    return DATA.themes.filter(function (t) { return t.bawaan; }).map(function (t) { return t.id; });
  }
  // ganti kata di bagian yang belum diganti saja
  function applyWords(parts, words) {
    if (!words.length) return parts;
    var map = {};
    words.forEach(function (w) { map[w[0]] = w[1]; });
    var keys = Object.keys(map).sort(function (a, b) { return b.length - a.length; });
    var re = new RegExp(EDGE_L + "(?:" + keys.map(esc).join("|") + ")" + EDGE_R, "gu");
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
  function segments(text, opts) {
    opts = opts || {};
    var on = active(opts);
    var words = DATA.words.filter(function (w) { return on.indexOf(w[2]) >= 0; });
    var parts = [{ t: text, c: false }];
    // seperti di font: frasa dua kata dulu, baru kata tunggal
    parts = applyWords(parts, words.filter(function (w) { return w[3]; }));
    parts = applyWords(parts, words.filter(function (w) { return !w[3]; }));
    if (opts.panggung && DATA.panggung) {
      var pm = {};
      DATA.panggung.dari_ke.forEach(function (x) { pm[x[0]] = x[1]; });
      var pre = new RegExp("\\." + EDGE_R + "|[!?]", "gu");
      parts = parts.map(function (p) {
        return p.c ? p : { t: p.t.replace(pre, function (m) { return pm[m]; }), c: false };
      });
    }
    var punct = DATA.punct.filter(function (p) { return on.indexOf(p[2]) >= 0; });
    if (punct.length) {
      var map = {};
      punct.forEach(function (p) { map[p[0]] = p[1]; });
      var cls = "[" + punct.map(function (p) { return esc(p[0]); }).join("") + "]";
      var re = new RegExp(cls + "(?!" + cls + ")", "g");
      var out = [];
      parts.forEach(function (p) {
        if (p.c) { out.push(p); return; }
        var last = 0, m;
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
