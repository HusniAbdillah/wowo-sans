/* Wowo Sans: menu, penutup dan penyimpanan pilihan yang dipakai semua halaman.
   Dimuat tepat setelah <nav class="top" data-page="...">, jadi menu langsung terisi. */
(function () {
  var GH = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0016 8c0-4.42-3.58-8-8-8z"/></svg>';
  var REPO = "https://github.com/HusniAbdillah/wowo-sans";
  var PAGES = [["index", "index.html", "Podium"], ["tema", "tema.html", "Tema dan acara"], ["kamus", "kamus.html", "Kamus"], ["cara-kerja", "cara-kerja.html", "Cara kerja"], ["pasang", "pasang.html", "Pasang"]];

  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  var store = {
    get: function (k, d) { try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };

  /* pilihan tema dan acara, sama untuk semua halaman */
  function state() {
    var W = window.WowoSans;
    var base = W.themes.filter(function (t) { return t.bawaan; }).map(function (t) { return t.id; });
    var on = store.get("wowo-tema", base).filter(function (id) { return base.indexOf(id) >= 0; });
    var acara = store.get("wowo-acara", "umum");
    if (acara !== "umum" && !W.themes.some(function (t) { return t.acara && t.id === acara; })) acara = "umum";
    return { on: on, acara: acara };
  }

  var nav = document.querySelector("nav.top");
  if (nav) {
    var cur = nav.getAttribute("data-page");
    nav.innerHTML =
      '<a class="brand cond" href="index.html"><img src="icons/favicon.svg" alt="" width="34" height="34">Wowo Sans</a>' +
      '<button type="button" class="menu-btn" aria-expanded="false" aria-controls="links">Menu</button>' +
      '<div class="links" id="links">' +
      PAGES.filter(function (p) { return p[0] !== "index"; }).map(function (p) {
        return '<a href="' + p[1] + '"' + (p[0] === cur ? ' aria-current="page"' : "") + ">" + p[2] + "</a>";
      }).join("") +
      '<a class="gh" href="' + REPO + '">' + GH + "GitHub</a></div>";
    var btn = nav.querySelector(".menu-btn"), links = nav.querySelector(".links");
    function close() { links.classList.remove("open"); btn.setAttribute("aria-expanded", "false"); btn.textContent = "Menu"; }
    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      var open = !links.classList.contains("open");
      links.classList.toggle("open", open); btn.setAttribute("aria-expanded", open); btn.textContent = open ? "Tutup" : "Menu";
    });
    document.addEventListener("click", function (e) { if (!nav.contains(e.target)) close(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
  }
  var bunting = document.getElementById("bunting");
  if (bunting) {
    var s = "";
    for (var i = 0; i < 30; i++) s += '<path d="M' + i * 40 + ' 0h40l-20 36z" fill="' + (i % 2 ? "#fff" : "#560910") + '"/>';
    bunting.innerHTML = s + '<path d="M0 1H1200" stroke="#fff" stroke-width="2"/>';
  }

  function footer() {
    var f = document.querySelector("footer[data-big]");
    if (!f) return;
    // Kalimat besar di penutup diubah lewat wowo.js, bukan lewat font: browser memotong baris
    // berdasarkan teks yang diketik, jadi frasa pengganti yang panjang bisa patah di tengah kata.
    var big = f.getAttribute("data-big"), W = window.WowoSans;
    var bigHtml = W ? W.segments(big).map(function (s) { return s.c ? '<span class="w">' + esc(s.t) + "</span>" : esc(s.t); }).join("") : esc(big);
    f.innerHTML = '<div class="wrap"><p class="big">' + bigHtml + "</p>" +
      '<div class="fgrid"><div><p>Wowo Sans adalah karya parodi. Semua teks yang dihasilkan adalah parodi gaya bicara, bukan ucapan asli siapa pun.</p></div>' +
      '<div><p>Huruf dari <a href="https://github.com/rsms/inter">Inter</a>, lisensi <a href="fonts/OFL.txt">SIL OFL 1.1</a></p>' +
      '<p>Terinspirasi <a href="https://github.com/context-dot-dev/slopsans">Slop Sans</a> dan <a href="https://sopansans.clarissabuilds.com">Sopan Sans</a></p></div>' +
      "<div>" + PAGES.map(function (p) { return '<p><a href="' + p[1] + '">' + p[2] + "</a></p>"; }).join("") +
      '<p><a href="' + REPO + '">Kode di GitHub</a></p></div></div></div>';
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", footer); else footer();

  window.WowoSite = { esc: esc, store: store, state: state, REPO: REPO, GH: GH };
})();
