# Ikut menyumbang ke Wowo Sans

Terima kasih sudah mau ikut menambah kata. Wowo Sans hidup dari satu file, `lexicon.json`. Tiap baris di sana mengatur kata apa yang diganti dan jadi apa. Cara menyumbang ada dua:

- **Punya ide frasa tapi tidak mau ngoding:** buka [issue baru](https://github.com/HusniAbdillah/wowo-sans/issues/new/choose) dan pilih "Ide frasa". Tulis kata yang diketik dan mau jadi apa.
- **Mau langsung menambah sendiri:** edit `lexicon.json`, bangun ulang fontnya, jalankan tes, lalu kirim pull request (PR). Langkahnya di bawah.

[English version below.](#contributing-in-english)

## Aturan isi

Wowo Sans adalah parodi gaya bicara. Yang ditiru cara pidatonya, bukan orangnya.

- **Boleh:** sapaan ke hadirin, tanya-jawab sendiri, pengulangan, seruan, kata penegas, penutup pidato.
- **Tidak boleh:** hinaan, julukan untuk siapa pun, kata kasar di hasil, fitnah, dan kutipan karangan yang seolah-olah ucapan asli.
- **Tidak boleh:** angka, janji, program, atau kebijakan karangan. Font ini tidak menambahkan klaim ke kalimat orang.
- **Tidak boleh:** nama orang sungguhan, partai, atau lembaga di hasil penggantian.

PR yang melanggar aturan ini akan ditutup, selucu apa pun.

## Cara menambah frasa

### 1. Pilih temanya

Setiap tema adalah satu fitur font yang bisa dimatikan sendiri. Tema bawaan langsung menyala. Tema acara hanya menyala kalau dipilih.

| Fitur | `id` | Tema | Jenis |
| --- | --- | --- | --- |
| ss01 | `sapaan` | Sapaan hadirin | bawaan |
| ss02 | `penegasan` | Penegasan dan pengulangan | bawaan |
| ss03 | `interaksi` | Tanya-jawab dengan hadirin | bawaan |
| ss04 | `pujian` | Luar biasa | bawaan |
| ss05 | `bangsa` | Bangsa yang kaya raya | bawaan |
| ss06 | `omon` | Omon-omon | bawaan |
| ss07 | `sorry` | Eh, sorry, sorry | bawaan |
| ss08 | `penutup` | Penutup pidato | bawaan |
| ss10 | `kampanye` | Kampanye | acara |
| ss11 | `kabinet` | Rapat Kabinet | acara |
| ss12 | `kenegaraan` | Pidato Kenegaraan | acara |

ss09 adalah Naik Panggung. Ia tidak mengganti kata, hanya tanda baca, dan diatur di bagian `panggung`.

### 2. Tambah aturan di tema itu

Satu aturan berisi daftar kata pemicu (`dari`) dan hasilnya (`jadi`):

```json
{"dari": ["fakta", "data"], "jadi": "data, bukan omon-omon"}
```

Yang perlu diingat:

- **Satu pemicu, satu tempat.** Kata pemicu tidak boleh muncul dua kali, di tema mana pun. Pembangun font akan berhenti dengan pesan `kata pemicu dobel` kalau ada yang dobel.
- **Kata utuh saja.** Pemicu hanya diganti kalau berdiri sendiri. "kaya" diganti, "kayangan" tidak. Pemicu dua kata seperti "omong kosong" boleh.
- **Tulis pemicu dengan huruf kecil.** Versi Kapital dan HURUF BESAR ikut dikenali otomatis.
- **Jangan tulis huruf yang dipanjangkan.** "bangettt" dan "bangeeet" dibuat otomatis dari pemicu satu kata seperti "banget", dalam huruf kecil, Kapital di depan, dan HURUF BESAR. Singkatan dan ejaan santai (bgt, mksh, boong) tetap perlu ditulis sendiri.
- **Tulis hasil dengan huruf kecil,** kecuali nama diri seperti "Indonesia". Kalau pemicunya diketik Kapital atau HURUF BESAR, hasilnya ikut.
- **Jaga hasil tetap pendek.** Satu sampai dua frasa sudah cukup. Hasil yang panjang mudah terpotong di layar HP.
- **Tambahkan contoh ke tes.** Masukkan satu kalimat yang memakai kata barumu ke daftar `SAMPLES` di `test/test.py`. Kalimat chat biasa yang ingin ikut dicek bisa ditambahkan ke `test/kalimat-chat.txt`, satu per baris.

### 3. Bangun ulang dan tes

Butuh Python 3 dan Node 22 atau lebih baru.

```sh
pip install fonttools brotli uharfbuzz
npm run font     # lexicon.json -> font, wowo.js dan src/lib/wowo.mjs
npm test         # font dan wowo.js harus memberi hasil yang sama
```

Tes membandingkan font (lewat HarfBuzz) dengan `wowo.js` untuk semua contoh dan semua kombinasi tema. Hasil akhirnya harus "Semua cocok".

Kalau mau melihat situsnya:

```sh
npm install
npm run dev      # http://localhost:4321
```

### 4. Kirim PR

PR yang baik:

- Fokus pada satu tema atau satu ide.
- Menyertakan `lexicon.json`, file font yang dibangun ulang (`public/fonts/WowoSans.ttf` dan `.woff2`), `public/wowo.js`, `src/lib/wowo.mjs`, dan contoh baru di `test/test.py`.
- Menulis di deskripsi: kata yang diketik, hasilnya, dan dari mana gaya itu (misalnya potongan berita atau transkrip pidato).
- Sudah lolos `npm test`.

Template PR akan muncul otomatis dengan daftar periksa singkat.

## Hal lain

- Salah ketik, bug di situs, atau ide fitur juga boleh dikirim lewat issue.
- Kode di repo ini memakai lisensi MIT. Fontnya turunan Inter, jadi memakai SIL Open Font License 1.1. Dengan mengirim PR, kamu setuju sumbanganmu ikut lisensi itu.

---

## Contributing in English

Wowo Sans is driven by one file, `lexicon.json`. Each rule lists trigger words (`dari`) and what they become (`jadi`).

- **Idea without code:** open a [new issue](https://github.com/HusniAbdillah/wowo-sans/issues/new/choose) and pick "Ide frasa" (phrase idea).
- **Add it yourself:** add a rule to a theme in `lexicon.json`, add one sample sentence to `SAMPLES` in `test/test.py` (everyday chat lines go in `test/kalimat-chat.txt`), then run `npm run font` and `npm test` (needs `pip install fonttools brotli uharfbuzz` and Node 22+). Commit the lexicon, the rebuilt fonts, `public/wowo.js` and `src/lib/wowo.mjs`.

Rules: a trigger may appear only once across all themes, triggers match whole words only, stretched letters (bangettt) are generated for you, write triggers and outputs in lowercase (proper nouns excepted), keep outputs short. Joke about the speaking style, not the person: no insults, nicknames, slurs, defamation, real names, or made-up numbers, promises and policies.
