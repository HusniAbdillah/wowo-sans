// Daftar kamus per tema sebagai HTML. Dipakai saat build (pilihan bawaan) dan di browser
// (pencarian dan pilihan tersimpan), jadi keduanya selalu sama.
import { W, esc } from "./site.js";

export function kamusHtml(q, st) {
  let n = 0;
  const html = W.themes.map((t) => {
    const seen = new Map();
    W.words.forEach(([from, to, theme, , auto]) => {
      // variasi huruf dipanjangkan (bangettt) dibuat otomatis, tidak perlu didaftar
      if (theme !== t.id || auto) return;
      if (!seen.has(to)) seen.set(to, []);
      seen.get(to).push(from);
    });
    const rows = [...seen].filter(([to, froms]) => !q || to.includes(q) || froms.some((f) => f.includes(q)));
    n += rows.reduce((a, [, f]) => a + f.length, 0);
    if (!rows.length) return "";
    const label = t.acara ? (t.id === st.acara ? "acara, dipilih" : "acara") : (st.on.includes(t.id) ? t.tag : t.tag + ", mati");
    return `<section class="tema" id="k-${t.id}"><h2 class="h3">${esc(t.nama)} <small>${label}</small></h2><div class="kh"><span>Kamu ketik</span><span>Jadi</span></div>` +
      rows.map(([to, froms]) => `<div class="row"><span class="from">${esc(froms.join(", "))}</span><span>${esc(to)}</span></div>`).join("") + `</section>`;
  }).join("");
  return { html: html || `<p class="empty">Kata itu belum ada di kamus. Tambahkan sendiri di lexicon.json.</p>`, n };
}

export const defaultState = () => ({ on: W.themes.filter((t) => t.bawaan).map((t) => t.id), acara: "umum" });
