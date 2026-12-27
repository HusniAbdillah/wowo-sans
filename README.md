# Wowo Sans

Font parodi yang mengubah tampilan ketikanmu jadi gaya pidato berapi-api. Kamu ketik "halo guys, jujur aja gue capek banget", font menggambar "Saudara-saudara sekalian saudara-saudara sekalian, saya terus terang saja saya lelah, tapi pantang menyerah sekali, sekali", lengkap dengan garis gelombang merah di bawah kata yang diganti.

> **Teks parodi gaya bicara, bukan ucapan asli siapa pun.** Yang ditiru hanya cara bicara (sapaan, ritme, pengulangan, seruan). Tidak ada hinaan, kata kasar, atau pernyataan kebijakan yang dikarang.

| Kamu ketik | Font menampilkan |
|---|---|
| halo guys | Saudara-saudara sekalian saudara-saudara sekalian |
| pokoknya ini penting banget! | saya katakan di sini ini sangat penting, ini sangat penting sekali, sekali! Setuju? Setuju! |
| itu bohong | itu omon-omon |
| anjir keren banget | waduh! luar biasa, sangat-sangat luar biasa |
| maaf telat | eh, sorry, sorry telat |
| lu mau makan apa? | saudara-saudara mau makan apa? Betul enggak? |
| dah ya, bye | saya kira itu dari saya ya, saya kira itu dari saya |

## Cara kerjanya

Seperti font yang mengubah `->` jadi panah, Wowo Sans memakai aturan GSUB (substitusi glyph) di dalam font. Teksmu tidak berubah, hanya gambarnya.

1. Tiap kata pemicu di `lexicon.json` jadi satu ligature tak terlihat, tapi hanya kalau kata itu berdiri sendiri. "kaya" diganti, "kayangan" tidak, "bener-bener" juga tidak.
2. Ligature itu dipecah jadi huruf-huruf versi Wowo yang membawa garis gelombang merah (tabel warna COLR).
3. `!` dan `?` terakhir di kalimat dapat tambahan "Setuju? Setuju!" dan "Betul enggak?".

Ada 8 tema, masing-masing fitur font sendiri. Semuanya nyala lewat `calt`.

| Fitur | Tema | Contoh |
|---|---|---|
| ss01 | Sapaan hadirin | halo → Saudara-saudara sekalian, gue → saya |
| ss02 | Penegasan dan pengulangan | jujur → saya terus terang saja, penting → sangat penting, ini sangat penting |
| ss03 | Tanya-jawab dengan hadirin | bener → betul enggak? betul!, kan → iya kan?, tanda `!` dan `?` |
| ss04 | Luar biasa | keren → luar biasa, inovasi → groundbreaking |
| ss05 | Bangsa yang kaya raya | kaya → kaya raya, korupsi → kebocoran, kebocoran |
| ss06 | Omon-omon | bohong → omon-omon, janji → janji, bukan omon-omon |
| ss07 | Eh, sorry, sorry | maaf dan kata kasar → eh, sorry, sorry |
| ss08 | Penutup pidato | makasih → terima kasih, saudara-saudara. sekali lagi, terima kasih |

Riset gaya bicaranya, lengkap dengan sumber, ada di [docs/riset-gaya-pidato.md](docs/riset-gaya-pidato.md).

## Pakai

**Mac dan Windows:** unduh [public/fonts/WowoSans.ttf](public/fonts/WowoSans.ttf), klik dua kali, Install, lalu pilih "Wowo Sans".

**Website:**

```css
@font-face { font-family: "Wowo Sans"; src: url("WowoSans.woff2") format("woff2"); }
.pidato { font-family: "Wowo Sans", sans-serif; }

/* hanya tema tertentu, misalnya Sapaan dan Omon-omon */
.pidato-pilih { font-feature-settings: "calt" 0, "ss01" 1, "ss06" 1; }
```

Font hanya mengubah tampilan, jadi kalau disalin yang terbawa tetap kata asli. Untuk mengubah teksnya sungguhan, pakai `public/wowo.js`:

```js
WowoSans.convert("jujur aja gue capek");                 // semua tema
WowoSans.convert("halo guys", { themes: ["sapaan"] });   // tema tertentu
WowoSans.convert("makasih", { label: true });            // tambah label parodi
```

## Halaman demo

Situsnya statis, semua ada di `public/`: `index.html`, `wowo.js`, dan `fonts/`. Untuk Vercel, impor repo ini dan biarkan pengaturan default: `vercel.json` sudah mengarahkan output ke `public`, tanpa build. Bisa juga dicoba lokal:

```sh
python3 -m http.server -d public 8000
```

## Ubah kamusnya

Edit `lexicon.json`, lalu:

```sh
pip install fonttools brotli uharfbuzz
python3 src/build.py      # lexicon.json -> public/fonts/WowoSans.ttf, .woff2, public/wowo.js
python3 test/test.py      # font dan wowo.js harus memberi hasil yang sama (butuh node)
```

Aturan menulis kamus:

- Output huruf kecil, kecuali nama diri. Kalau pemicunya diketik Kapital atau HURUF BESAR, output ikut.
- Pemicu tidak boleh dobel antar tema.
- Bercanda soal gaya, bukan menyerang orangnya: tanpa hinaan, julukan, fitnah, atau angka dan kebijakan karangan.

## Kredit dan lisensi

- Huruf dari [Inter](https://github.com/rsms/inter) oleh The Inter Project Authors, SIL Open Font License 1.1. Wowo Sans adalah turunan Inter dan juga berlisensi [OFL 1.1](public/fonts/OFL.txt).
- Ide font pengganti kata terinspirasi dari [Sopan Sans](https://github.com/clarsbyte/sopan-sans). Kode di repo ini ditulis sendiri dan jauh lebih sederhana: aturan kata biasa, tanpa model.
- Tidak memakai foto, lambang negara, atau logo partai.
