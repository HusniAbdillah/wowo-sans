<p align="center"><img src="public/icons/icon-192.png" width="96" height="96" alt="Wowo Sans logo"></p>

# Wowo Sans

A parody font that turns what you type into a fiery Indonesian podium speech. Type "halo guys, jujur aja gue capek banget" and the font draws "Saudara-saudara sekalian saudara-saudara sekalian, saya terus terang saja saya lelah, tapi pantang menyerah sekali, sekali", with a red squiggle under every word it swapped.

> **Parody of a speaking style.** Wowo Sans imitates a signature Indonesian podium speech style, the fiery kind you hear at rallies and state events (greetings to the crowd, call-and-response, repetition, exclamations). It contains no insults, no profanity, and no invented policy statements or numbers.

| You type | The font shows |
|---|---|
| halo guys | Saudara-saudara sekalian saudara-saudara sekalian |
| pokoknya ini penting banget! | saya katakan di sini ini sangat penting, ini sangat penting sekali, sekali! Setuju? Setuju! |
| itu bohong | itu omon-omon |
| anjir keren banget | waduh! luar biasa, sangat-sangat luar biasa |
| maaf telat | eh, sorry, sorry telat |
| lu mau makan apa? | saudara-saudara mau makan apa? Betul enggak? |
| dah ya, bye | saya kira itu dari saya ya, saya kira itu dari saya |

## How it works

Like fonts that turn `->` into an arrow, Wowo Sans keeps its substitution rules (OpenType GSUB) inside the font. Your text never changes, only how it is drawn. No app, no extension, no server.

1. The first and last letter of every word are swapped for marked copies that look identical. Each trigger word in `lexicon.json` then becomes one plain ligature from its marked first letter to its marked last letter, so it only matches a whole word: "kaya" is swapped, "kayangan" and "bener-bener" are not. The marks are removed again before kerning. Chat spellings and abbreviations (bgt, mksh, gatau) are listed as their own triggers, and stretched letters in one-word triggers (bangettt, makasiiih) are generated automatically, so the 1,249 triggers cover about 4,600 spellings.
2. The ligature is expanded into "Wowo" versions of the letters, which carry a red squiggle drawn with a COLR colour layer.
3. Neighbouring results from the same theme that repeat each other are merged ("boong, ngomong doang" gives "omon-omon, omon-omon, omon-omon" once, not four times), and a `,` `.` `!` or `?` typed right after a result that already ends in `!` `?` or `.` is dropped, together with a chat particle such as "dong", "sih" or "ya" ("gimana dong?" gives "bagaimana, saudara-saudara? bagaimana?").
4. The last `!` or `?` of a sentence gets "Setuju? Setuju!" or "Betul enggak?" added.

Every theme is its own font feature. The eight base themes are on by default through `calt`. The three occasions and Naik Panggung are opt-in.

| Feature | Theme | Example |
|---|---|---|
| ss01 | Greetings to the crowd | halo → Saudara-saudara sekalian, gue → saya |
| ss02 | Emphasis and repetition | jujur → saya terus terang saja, penting → sangat penting, ini sangat penting |
| ss03 | Call-and-response | bener → betul enggak? betul!, kan → iya kan?, plus `!` and `?` |
| ss04 | Luar biasa | keren → luar biasa, inovasi → groundbreaking |
| ss05 | A rich nation | kaya → kaya raya, korupsi → kebocoran, kebocoran |
| ss06 | Omon-omon | bohong → omon-omon, janji → janji, bukan omon-omon |
| ss07 | Eh, sorry, sorry | maaf and swear words → eh, sorry, sorry |
| ss08 | Closing | makasih → terima kasih, saudara-saudara. sekali lagi, terima kasih |
| ss09 | Naik Panggung (opt-in) | `.` → `!!`, `!` → `!!!`, `?` → `?!` |
| ss10 | Occasion: Campaign (opt-in) | menang → menang! kita pasti menang!, joget → joget dulu, saudara-saudara! |
| ss11 | Occasion: Cabinet meeting (opt-in) | rapat → sidang kabinet, deadline → tenggat waktu. ini perintah! |
| ss12 | Occasion: State address (opt-in) | hari ini → hari ini, saudara-saudara, hari ini |

The research behind the lexicon, with sources, is in [docs/riset-gaya-pidato.md](docs/riset-gaya-pidato.md) (in Indonesian).

## Use it

**Mac and Windows:** download [public/fonts/WowoSans.ttf](public/fonts/WowoSans.ttf), double-click it, choose Install, then pick "Wowo Sans" in any app. The red squiggle needs an app that supports colour fonts; elsewhere the words still change.

**On a website:**

```css
@font-face { font-family: "Wowo Sans"; src: url("WowoSans.woff2") format("woff2"); }
.speech { font-family: "Wowo Sans", sans-serif; }

/* only Greetings and Omon-omon, plus the Campaign occasion and Naik Panggung */
.speech-custom { font-feature-settings: "calt" 0, "ss01" 1, "ss06" 1, "ss10" 1, "ss09" 1; }
```

The font only changes how text looks, so copying gives you the original words. To change the actual text, use `public/wowo.js`, which follows the same rules:

```js
WowoSans.convert("jujur aja gue capek");                          // base themes
WowoSans.convert("rapat besok", { themes: ["kabinet"] });          // chosen themes only
WowoSans.convert("ayo!", { panggung: true, label: true });         // Naik Panggung, plus a parody label
WowoSans.segments("itu bohong");                                   // [{ t: "itu ", c: false }, { t: "omon-omon", c: "kata", dari: "bohong" }]
```

## The website

The site is built with [Astro](https://astro.build) as a static site with clean URLs:

- `/`: the podium. Type, pick an occasion, switch on Naik Panggung, ask the crowd "Betul? Betul!", watch the omon-omon meter, copy the text or make a 1080×1350 share card.
- `/tema`: switch themes on and off and choose the occasion. Choices are saved in the browser and used on the podium.
- `/kamus`: every trigger word, searchable.
- `/cara-kerja`: how it works, before-and-after examples, and the research.
- `/pasang`: install on a computer or a website.

```
src/
  pages/        one .astro file per page
  layouts/      Base.astro: <head>, favicon, footer
  components/   Nav, PageHead, Footer, Bunting, GitHubIcon
  lib/          site.js (shared helpers), wowo.mjs (generated by the font build)
  styles/       site.css
public/         fonts, icons, og.jpg, favicon.ico, robots.txt, site.webmanifest, wowo.js
scripts/        build_font.py, build_archivo.py, og_image.mjs and the wowo.js template
test/           test.py
```

Run it locally (Node 22.23 or newer):

```sh
npm install
npm run dev       # http://localhost:4321
npm run build     # static site in dist/
npm run preview   # serve the build
```

**Deploy on Vercel:** import this repository and keep the defaults. `vercel.json` builds with Astro, serves `dist/` with clean URLs, and permanently redirects old links such as `/tema.html` to `/tema`.

## Performance

The site is static and ships very little: about 160 KB of fonts (Wowo Sans with all its spellings at 110 KB, plus the Archivo subset), both self-hosted; Wowo Sans is preloaded only on the home page, where the podium needs it first, inlined CSS and one small script per page. Lists are rendered at build time, so pages don't shift while loading. On the podium, the converter caches its word lookup, only the parts of the page that changed are updated on each key, and the endless animations pause while they are off screen. Lighthouse (mobile) scores 99 to 100 for performance and 100 for accessibility, best practices and SEO on every page.

## Known limits

- Browsers break lines on the text you typed, not on what the font draws. A long replacement in a narrow column (for example "makasih" becoming a whole closing sentence on a phone) can be split in the middle of a word. The website therefore draws its big previews with `wowo.js`, which follows the same rules as the font, and uses the font itself where lines don't wrap.
- Each line is shaped on its own, and copying gives the original words. Use `wowo.js` or the Copy button for the converted text.

## Edit the lexicon

Edit `lexicon.json`, then rebuild and test:

```sh
pip install fonttools brotli uharfbuzz
npm run font     # lexicon.json -> WowoSans.ttf/.woff2, wowo.js and src/lib/wowo.mjs, plus the Archivo subset
npm test         # the font and wowo.js must agree on every sample (needs node)
```

Rules for the lexicon:

- Write outputs in lowercase except proper nouns. If a trigger is typed Capitalised or in CAPS, the output follows.
- A trigger may appear in only one theme.
- Joke about the speaking style, not the person: no insults, nicknames, defamation, or made-up numbers and policies.

Want to add phrases or suggest one without code? See [CONTRIBUTING.md](CONTRIBUTING.md).

## Inspired by

- [Slop Sans](https://github.com/context-dot-dev/slopsans), an OpenType font that underlines AI clichés as you type. The squiggle idea comes from here.
- [Sopan Sans](https://sopansans.clarissabuilds.com) ([source](https://github.com/clarsbyte/sopan-sans)), a font that swaps swear words for polite ones. Wowo Sans borrows the idea of replacing words inside a font. The code here is written from scratch and much simpler: plain word rules, no model.

## Credits and licence

- **Font:** letters from [Inter](https://github.com/rsms/inter) by The Inter Project Authors, SIL Open Font License 1.1. Wowo Sans is a derivative of Inter, so `WowoSans.ttf`, `WowoSans.woff2` and `source/` are also under the [OFL 1.1](LICENSE-OFL.txt).
- **Website font:** [Archivo](https://github.com/Omnibus-Type/Archivo) by The Archivo Project Authors, SIL Open Font License 1.1, served as a subset from `public/fonts/archivo/` with its licence.
- **Code:** the website, `wowo.js`, the build and test scripts and `lexicon.json` are under the [MIT License](LICENSE), © 2026 Husni Abdillah.
- No photos, state emblems, party logos or likenesses are used.

---

## Bahasa Indonesia

Wowo Sans adalah font parodi yang mengubah tampilan ketikanmu jadi gaya pidato berapi-api. Yang ditiru hanya cara bicaranya: sapaan "Saudara-saudara sekalian", tanya-jawab "Betul enggak? Betul!", pengulangan, "omon-omon", dan penutup "saya kira itu dari saya".

- **Pasang di komputer:** unduh `public/fonts/WowoSans.ttf`, klik dua kali, lalu Install.
- **Coba di browser:** buka https://wowo-sans.vercel.app, ketik apa saja di podium, pilih acara (Kampanye, Rapat Kabinet, Pidato Kenegaraan), nyalakan Naik Panggung, lalu salin teksnya atau bikin kartu share.
- **Tambah kata sendiri:** edit `lexicon.json`, jalankan `npm run font` dan `npm test`, lalu kirim PR. Panduan lengkapnya, termasuk cara mengusulkan frasa tanpa ngoding, ada di [CONTRIBUTING.md](CONTRIBUTING.md). Untuk situsnya: `npm install` lalu `npm run dev`.
- **Aturan main:** bercanda soal gaya, bukan menyerang orangnya. Tanpa hinaan, kata kasar, fitnah, atau angka dan kebijakan karangan.

Riset gaya bicaranya ada di [docs/riset-gaya-pidato.md](docs/riset-gaya-pidato.md).

Lisensi: fontnya SIL OFL 1.1 (turunan Inter), kodenya MIT. Lihat [LICENSE](LICENSE).
