// @ts-check
import { defineConfig } from "astro/config";

// Situs statis. build.format "file" membuat tema.html dan seterusnya, lalu Vercel
// (cleanUrls di vercel.json) menyajikannya tanpa .html: /tema, /kamus, /cara-kerja, /pasang.
export default defineConfig({
  site: "https://wowo-sans.vercel.app",
  output: "static",
  trailingSlash: "never",
  // CSS ditanam langsung di halaman: tidak ada stylesheet yang menahan tampilan pertama
  build: { format: "file", inlineStylesheets: "always" },
  devToolbar: { enabled: false },
});
