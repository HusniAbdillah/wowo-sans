// Gambar pratinjau link (Open Graph) 1200 x 630 untuk public/og.jpg.
// Jalankan sekali kalau desainnya berubah:
//   npm i --no-save @napi-rs/canvas && node scripts/og_image.mjs
import { createCanvas, GlobalFonts } from "@napi-rs/canvas";
import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const root = new URL("../", import.meta.url);
const at = (p) => fileURLToPath(new URL(p, root));
GlobalFonts.registerFromPath(at("source/archivo/Archivo[wdth,wght].ttf"), "Archivo");

const W = 1200, H = 630, c = createCanvas(W, H), g = c.getContext("2d");

// panggung merah
const bg = g.createRadialGradient(W / 2, 80, 40, W / 2, 260, 900);
bg.addColorStop(0, "#c8222d"); bg.addColorStop(0.45, "#a3101b"); bg.addColorStop(1, "#4a070d");
g.fillStyle = bg; g.fillRect(0, 0, W, H);
g.fillStyle = "rgba(0,0,0,.12)"; for (let x = 0; x < W; x += 46) g.fillRect(x, 0, 2, H);
for (const [x, rot] of [[-40, -0.32], [W + 40, 0.32]]) {
  g.save(); g.translate(x, -30); g.rotate(rot);
  const lg = g.createLinearGradient(0, 0, 0, 760); lg.addColorStop(0, "rgba(255,246,214,.26)"); lg.addColorStop(1, "rgba(255,246,214,0)");
  g.fillStyle = lg; g.beginPath(); g.moveTo(-26, 0); g.lineTo(26, 0); g.lineTo(260, 800); g.lineTo(-260, 800); g.closePath(); g.fill(); g.restore();
}
for (let i = 0; i < 31; i++) { g.fillStyle = i % 2 ? "#fff" : "#560910"; g.beginPath(); g.moveTo(i * 40, 0); g.lineTo(i * 40 + 40, 0); g.lineTo(i * 40 + 20, 34); g.closePath(); g.fill(); }

// logo: W putih dengan gelombang emas
function logo(x, y, s) {
  g.save(); g.translate(x, y); g.scale(s / 64, s / 64);
  g.fillStyle = "#8a0d17"; g.beginPath(); g.roundRect(0, 0, 64, 64, 15); g.fill();
  g.strokeStyle = "#fff"; g.lineWidth = 7.5; g.lineCap = "round"; g.lineJoin = "round";
  g.beginPath(); g.moveTo(13, 15); g.lineTo(22.5, 42); g.lineTo(32, 23); g.lineTo(41.5, 42); g.lineTo(51, 15); g.stroke();
  g.strokeStyle = "#f3c244"; g.lineWidth = 4.5; g.beginPath(); g.moveTo(13, 52.5);
  for (let i = 0; i < 4; i++) g.quadraticCurveTo(13 + i * 9 + 4.5, i % 2 ? 57.5 : 47.5, 13 + (i + 1) * 9, 52.5);
  g.stroke(); g.restore();
}
logo(72, 92, 76);
g.fillStyle = "#fff"; g.font = "800 84px Archivo"; g.fillText("Wowo Sans", 168, 158);
g.fillStyle = "#ffd9d9"; g.font = "500 30px Archivo"; g.fillText("Ketik apa saja, fontnya yang berpidato.", 74, 232);

// contoh
g.fillStyle = "rgba(255,255,255,.75)"; g.font = "500 30px Archivo"; g.fillText("halo guys", 74, 340);
const ex = "Saudara-saudara sekalian";
g.fillStyle = "#fff"; g.font = "800 72px Archivo"; g.fillText(ex, 74, 430);
const w = g.measureText(ex).width;
g.strokeStyle = "#f3c244"; g.lineWidth = 5; g.lineCap = "round"; g.beginPath();
for (let px = 0; px <= w; px += 2) { const py = 452 + Math.sin(px / 26 * Math.PI) * 5; px ? g.lineTo(74 + px, py) : g.moveTo(74, py); }
g.stroke();

g.fillStyle = "#f3c244"; g.font = "600 28px Archivo"; g.fillText("wowo-sans.vercel.app", 74, 560);
g.fillStyle = "rgba(255,255,255,.7)"; g.font = "500 24px Archivo";
const tag = "parodi gaya bicara"; g.fillText(tag, W - 74 - g.measureText(tag).width, 560);

writeFileSync(at("public/og.jpg"), c.toBuffer("image/jpeg", 86));
console.log("public/og.jpg");
