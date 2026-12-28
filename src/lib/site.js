// Bantuan bersama untuk halaman Wowo Sans: daftar halaman, escape HTML,
// localStorage yang aman, dan pilihan tema/acara yang dipakai semua halaman.
import W from "./wowo.mjs";

export const REPO = "https://github.com/HusniAbdillah/wowo-sans";

export const PAGES = [
  { id: "index", href: "/", label: "Podium" },
  { id: "tema", href: "/tema", label: "Tema dan acara" },
  { id: "kamus", href: "/kamus", label: "Kamus" },
  { id: "cara-kerja", href: "/cara-kerja", label: "Cara kerja" },
  { id: "pasang", href: "/pasang", label: "Pasang" },
];

export const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

export const store = {
  get(k, d) {
    try { const v = JSON.parse(localStorage.getItem(k)); return v ?? d; } catch (e) { return d; }
  },
  set(k, v) {
    try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {}
  },
};

/** Pilihan tema bawaan yang menyala dan acara yang dipilih, dari localStorage. */
export function state() {
  const base = W.themes.filter((t) => t.bawaan).map((t) => t.id);
  const on = store.get("wowo-tema", base).filter((id) => base.includes(id));
  let acara = store.get("wowo-acara", "umum");
  if (acara !== "umum" && !W.themes.some((t) => t.acara && t.id === acara)) acara = "umum";
  return { on, acara };
}

/** Teks versi pidato sebagai HTML, kata yang diganti diberi garis gelombang. */
export const wavy = (text, opts) =>
  W.segments(text, opts).map((s) => (s.c ? `<span class="w">${esc(s.t)}</span>` : esc(s.t))).join("");

export { W };
