// Dibuat otomatis oleh scripts/build_font.py, jangan diedit langsung.
const module = { exports: {} };
/* Wowo Sans: pengubah teks. Dibuat otomatis oleh scripts/build_font.py dari lexicon.json dan
   scripts/wowo.template.js, jadi edit kedua file itu, bukan file ini.
   Aturannya sama dengan yang ada di dalam font, jadi teks yang disalin sama dengan yang terlihat.

   WowoSans.convert(teks, { themes, panggung, label })  -> string
   WowoSans.segments(teks, { themes, panggung })         -> [{ t, c }]  (c: "kata", "tanda", atau false)
*/
(function (root) {
  var DATA = {"themes": [{"id": "sapaan", "tag": "ss01", "nama": "Sapaan hadirin", "bawaan": true, "acara": false}, {"id": "penegasan", "tag": "ss02", "nama": "Penegasan dan pengulangan", "bawaan": true, "acara": false}, {"id": "interaksi", "tag": "ss03", "nama": "Tanya-jawab dengan hadirin", "bawaan": true, "acara": false}, {"id": "pujian", "tag": "ss04", "nama": "Luar biasa", "bawaan": true, "acara": false}, {"id": "bangsa", "tag": "ss05", "nama": "Bangsa yang kaya raya", "bawaan": true, "acara": false}, {"id": "omon", "tag": "ss06", "nama": "Omon-omon", "bawaan": true, "acara": false}, {"id": "sorry", "tag": "ss07", "nama": "Eh, sorry, sorry", "bawaan": true, "acara": false}, {"id": "penutup", "tag": "ss08", "nama": "Penutup pidato", "bawaan": true, "acara": false}, {"id": "kampanye", "tag": "ss10", "nama": "Kampanye", "bawaan": false, "acara": true}, {"id": "kabinet", "tag": "ss11", "nama": "Rapat Kabinet", "bawaan": false, "acara": true}, {"id": "kenegaraan", "tag": "ss12", "nama": "Pidato Kenegaraan", "bawaan": false, "acara": true}], "rules": [[0, "Saudara-saudara sekalian yang saya hormati", ["halo semua", "hai semua", "halo guys", "hai guys", "halo gaes", "hai gaes", "halo teman-teman", "hai kalian", "halo kalian", "halo bapak ibu"]], [0, "Saudara-saudara sekalian", ["halo", "hai", "hallo", "helo", "hello", "hi", "hey", "hei", "hay", "woi", "woy", "oi", "oy", "permisi", "hola", "haloo"]], [0, "selamat pagi, salam sejahtera bagi kita sekalian", ["selamat pagi"]], [0, "selamat siang, salam sejahtera bagi kita sekalian", ["selamat siang"]], [0, "selamat sore, salam sejahtera bagi kita sekalian", ["selamat sore"]], [0, "selamat malam, salam sejahtera bagi kita sekalian", ["selamat malam"]], [0, "saudara-saudara sekalian", ["guys", "gaes", "gais", "gaiss", "gengs", "geng", "teman-teman", "temen-temen", "kawan-kawan", "teman2", "temen2", "kawan2", "everyone", "everybody", "gaez", "guis"]], [0, "bapak-ibu sekalian yang saya hormati", ["bapak ibu", "bapak-bapak ibu-ibu", "bapak2 ibu2", "bapak dan ibu", "pak bu", "bapak-ibu"]], [0, "hadirin yang saya hormati, yang saya hormati", ["hadirin", "audiens", "penonton"]], [0, "yang saya hormati, yang saya hormati, yang saya hormati", ["yth", "yang terhormat"]], [0, "saudara-saudara", ["kalian", "kamu", "lu", "lo", "elu", "loe", "lw", "anda", "kau", "kmu", "kalean", "klian", "dikau"]], [0, "saudara", ["bro", "bos", "boss", "sis", "bestie", "bre", "bang", "mas", "mbak", "mba", "kak", "kakak", "cuy", "coy", "bray", "bund", "bun", "beb", "brader", "sist"]], [0, "saya", ["gue", "gw", "gua", "aku", "ak", "aq", "sy", "gwe", "ane", "aing", "ogut", "akuh"]], [1, "saya katakan di sini", ["pokoknya", "pkoknya", "pkknya", "pokokny", "pkonya"]], [1, "saya ulangi, saya ulangi", ["intinya", "intinya sih", "intinyaa"]], [1, "saya terus terang saja", ["jujur aja", "jujur saja", "jujur", "jjr", "jujurly", "jujur deh", "jujur sih", "terus terang", "jjur"]], [1, "ini serius ya, saya serius", ["serius", "srius", "seriusan", "srs", "sriusan", "serius nih"]], [1, "ini real lho, bukan omon-omon", ["beneran", "bneran", "bnran", "benerann", "sungguhan", "real", "rill", "ril", "asli", "aseli"]], [1, "saya katakan di sini, ini serius", ["sumpah", "suer", "swear", "demi apa", "sumpah demi apa"]], [1, "percaya sama saya", ["percaya", "prcy", "pcy", "percayalah", "percya", "percaya deh", "trust me"]], [1, "saya yakin, saya yakin", ["yakin", "ykin", "yakinn", "yakin deh"]], [1, "sangat penting, ini sangat penting", ["penting", "pntg", "pentg", "pentink", "penting bgt", "penting banget"]], [1, "sangat-sangat", ["sangat", "sgt", "amat"]], [1, "sekali, sekali", ["banget", "bgt", "bngt", "bgd", "bangt", "bnget", "bangetan", "pake banget", "pakai banget", "parah"]], [1, "banyak sekali", ["banyak", "byk", "bnyk", "banyk", "buanyak", "seabrek"]], [1, "hitung, hitung, hitung", ["hitung", "ngitung", "itung", "dihitung"]], [1, "kalau tidak salah", ["kayaknya", "kayanya", "keknya", "kyknya", "kykny", "kayakny", "kyanya", "kek nya", "kayak nya", "sepertinya", "spertinya", "mungkin", "mngkn", "mgkn", "kayaknyaa"]], [1, "saya kira, saya kira", ["menurutku", "menurut gue", "menurut aku", "menurut gw", "kurasa", "imo", "in my opinion", "i think"]], [1, "gitu loh", ["gitu", "gtu", "gituu", "gt"]], [1, "harus, kita harus", ["harus", "hrs", "kudu", "mesti", "musti"]], [1, "bukan! bukan!", ["bukan", "bkn", "bukann", "bukan kok"]], [1, "saya mengerti, saya mengerti", ["paham", "ngerti", "mengerti", "ngarti", "mudeng", "phm", "ngerti kok"]], [1, "dan sebagainya, dan sebagainya, dan sebagainya", ["dll", "dsb", "dst", "dan lain-lain", "dan lain lain", "dan sebagainya", "dkk", "etc", "etcetera", "dan seterusnya"]], [1, "sudah lah", ["terserah", "serah", "trsrh", "terserah deh", "terserah lah", "bodo amat", "bodoamat"]], [1, "saya enggak tahu kok", ["gatau", "gak tau", "ga tau", "gk tau", "nggak tau", "enggak tau", "gktau", "gatau deh", "tauk ah", "entah", "embuh", "ga tahu", "gak tahu", "nggak tahu", "idk"]], [1, "eh salah, saya ulangi", ["typo", "tipo", "salah ketik", "eh salah", "salah ngetik"]], [1, "saya mau memberi pengakuan", ["ngaku", "pengakuan", "confess", "ngaku aja"]], [1, "galak? tidak, sekarang sudah banyak becandanya", ["galak", "marah", "emosi", "ngamuk", "kesel", "kesal", "bete"]], [1, "tenang, tenang", ["tenang", "santai", "santuy", "selow", "slow", "chill", "kalem", "woles"]], [2, "benar enggak? benar! benar!", ["bener ga", "bener gak", "bener nggak", "bener kan", "bnr ga", "bnr gak", "benar tidak", "betul tidak", "bener enggak"]], [2, "betul enggak? betul!", ["bener", "benar", "bnr", "bner", "benr", "bnar"]], [2, "betul, betul!", ["betul", "btl", "betol", "betull"]], [2, "iya kan? benar enggak?", ["ya kan", "iya kan", "kan ya", "yakan", "iyakan"]], [2, "iya kan?", ["kan"]], [2, "benar atau tidak? benar atau tidak?", ["masa sih", "masak sih", "ah masa", "masa iya", "msa sih"]], [2, "setuju? setuju!", ["setuju", "stuju", "sttj", "oke", "ok", "okay", "okey", "okeh", "oce", "okee", "sip", "siip", "deal", "acc", "setujuu", "ok deh", "oke deh", "okedeh"]], [2, "ayo! silakan! saya siap!", ["ayo", "yuk", "yok", "ayok", "ayuk", "kuy", "gas", "gaskeun", "gaskan", "cus", "let's go", "lets go", "letsgo", "ayoo", "mari"]], [2, "siap! kok siapnya kurang tegas? siap!", ["siap grak", "siap gerak", "siap pak", "siap bos", "siap komandan", "siap ndan"]], [2, "siap! saya siap!", ["siap", "siapp", "siaap", "sip siap"]], [2, "mau? mau? mau enggak?", ["mau gak", "mau ga", "mau nggak", "mau enggak", "mau gk", "mau tidak"]], [2, "bisa? bisa! pasti bisa!", ["bisa gak", "bisa ga", "bisa nggak", "bisa enggak", "bisa gk", "bisa tidak"]], [2, "ngerti enggak? ngerti!", ["ngerti ga", "ngerti gak", "paham ga", "paham gak", "paham nggak", "ngerti nggak", "ngerti tidak"]], [2, "bagaimana, saudara-saudara? bagaimana?", ["gimana", "gmn", "gmna", "gimna", "bagaimana", "gimanaa", "piye", "kumaha"]], [2, "kenapa? kenapa senyum?", ["kenapa", "knp", "napa", "ngapa", "kenape", "kok bisa"]], [2, "di mana?! di mana?", ["di mana", "dimana", "dmn", "dimn"]], [2, "pidato saya masih panjang. mau dengar pidato atau joget?", ["pidato", "presentasi", "ceramah", "sambutan", "presentasiin"]], [3, "luar biasa, sangat-sangat luar biasa", ["keren banget", "keren bgt", "keren bngt", "keren bgd", "bagus banget", "bagus bgt", "bagus bngt", "bagus bgd", "mantap banget", "mantap bgt", "mantap bngt", "mantap bgd", "mantul banget", "mantul bgt", "mantul bngt", "mantul bgd", "hebat banget", "hebat bgt", "hebat bngt", "hebat bgd", "gokil banget", "gokil bgt", "gokil bngt", "gokil bgd", "top banget", "top bgt", "top bngt", "top bgd", "kece banget", "kece bgt", "kece bngt", "kece bgd", "keren abis", "keren parah", "mantap jiwa", "bagus sekali", "keren sekali"]], [3, "luar biasa! sangat-sangat luar biasa!", ["luar biasa", "luarbiasa", "lur biasa"]], [3, "luar biasa", ["bagus", "bgs", "keren", "krenn", "mantap", "mantab", "mantep", "mantul", "hebat", "top", "kece", "wow", "gokil", "epic", "epik", "juara", "ciamik", "jos", "cakep", "joss", "sip markosip", "amazing", "awesome", "nice", "good", "great", "cool"]], [3, "sangat-sangat berhasil", ["berhasil", "sukses", "lancar", "lancar jaya", "succeed", "success"]], [3, "groundbreaking", ["inovasi", "inovatif", "terobosan", "revolusioner", "gebrakan", "game changer"]], [3, "first world", ["maju", "modern", "canggih", "futuristik"]], [3, "waduh!", ["gila", "anjir", "anjay", "njir", "buset", "busyet", "busett", "astaga", "astagfirullah", "wadaw", "anjrit", "anjrot", "waduh", "wadidaw", "alamak", "ya ampun", "yaampun", "omg", "oh my god", "ajegile", "edan", "anjirr"]], [3, "saya syok, saya syok", ["syok", "kaget", "shock", "shocked", "kaget banget"]], [3, "saya sudah dipesan, saya tidak boleh joget. tapi rakyat kita suka joget kok!", ["joget", "jogetan", "gemoy", "joget gemoy"]], [3, "nervous, saya takut", ["nervous", "grogi", "gugup", "deg-degan", "degdegan", "panik"]], [3, "saya dulu tentara, tapi saya takut sama dokter", ["dokter", "dokternya", "ke dokter"]], [3, "kalau lihat suntikan, saya nervous, saya takut", ["suntik", "disuntik", "suntikan", "vaksin", "jarum suntik"]], [4, "Indonesia yang kaya raya", ["indonesia", "indo", "nusantara", "indonesiaa"]], [4, "kaya raya", ["kaya", "tajir", "sultan"]], [4, "negara yang begini kaya", ["negara", "negeri", "ngr"]], [4, "bangsa yang besar", ["bangsa", "bangsaku"]], [4, "rakyat kecil, wong cilik", ["rakyat kecil", "wong cilik", "orang kecil"]], [4, "rakyat, wong cilik", ["rakyat", "masyarakat", "warganet", "netizen"]], [4, "uang rakyat", ["duit", "cuan", "uang", "doku", "fulus", "money", "duid"]], [4, "kebocoran, kebocoran", ["korupsi", "korup", "koruptor"]], [4, "bocor, bocor!", ["bocor", "bocoran", "bocorr"]], [4, "hemat, kita hemat", ["hemat", "irit", "ngirit"]], [4, "tantangan", ["masalah", "problem", "mslh", "problema", "masalahnya"]], [4, "kita masih kuat, kita masih kaya", ["kuat", "kuatt", "strong"]], [4, "memang kopi di Indonesia yang terbaik", ["kopi", "ngopi", "coffee", "kopinya", "ngopi dulu"]], [5, "omon-omon", ["omong kosong", "bohong", "boong", "bhong", "bohonk", "hoax", "hoaks", "hoks", "bacot", "bacod", "bct", "ngibul", "teori", "gosip", "ghibah", "gibah", "ngarang", "halu", "prank", "dusta", "boongan", "bohongan"]], [5, "omon-omon, omon-omon, omon-omon", ["ngomong doang", "omong doang", "cuma ngomong", "ngomong aja", "bacot doang", "omdo"]], [5, "omon-omon", ["ngomong", "ngomongin", "ngobrol", "ngmg", "ngmong", "ngobrolin", "omong"]], [5, "janji, bukan omon-omon", ["janji", "jnji", "janjinya", "dijanjiin"]], [5, "data, bukan omon-omon", ["fakta", "data", "bukti", "faktanya", "buktinya"]], [5, "katanya? omon-omon", ["katanya", "ktnya", "kata orang", "konon", "kabarnya"]], [6, "eh, sorry, sorry", ["maaf", "sori", "sorry", "sory", "mangap", "maap", "maapin", "maafin", "mohon maaf", "punten", "ampun", "sorri", "sowry", "srry", "maaf ya", "maafkan", "ups", "oops", "upps", "eh sori", "eh sorry"]], [6, "eh, sorry, sorry", ["anjing", "ajg", "anjg", "anying", "bangsat", "bgst", "goblok", "goblog", "gblk", "tolol", "tll", "bego", "begok", "kampret", "sialan", "sial", "ndasmu", "ndas", "brengsek", "bajingan", "keparat", "asu", "jancok", "jancuk", "cok", "cuk", "tai", "taik", "bodoh", "idiot", "fuck", "shit", "wtf", "damn", "kampang", "dancok"]], [6, "kokopan, eh, kekompakan teamwork", ["kompak", "kekompakan", "teamwork", "kerja sama", "kerjasama", "solid", "solidaritas"]], [6, "maaf, saya mohon izin", ["izin", "ijin", "mohon izin", "permisi ya", "izin ya"]], [7, "terima kasih, saudara-saudara. sekali lagi, terima kasih", ["terima kasih", "terimakasih", "trimakasih", "trima kasih", "makasih", "makasi", "mksh", "mks", "mksi", "makaci", "makaseh", "maaci", "makasiy", "thanks", "thank you", "thankyou", "thank u", "thanku", "thx", "tq", "ty", "tengkyu", "tenkyu", "trims", "suwun", "matur nuwun", "hatur nuhun", "makasih ya", "makasih banyak", "thanks ya"]], [7, "saya kira itu dari saya", ["dah", "bye", "dadah", "daah", "see you", "bye bye", "babay", "bubye", "cya", "sampai jumpa", "sampai ketemu", "ttyl", "dadaa", "pamit"]], [7, "saya kira itu yang saya ingin sampaikan", ["sekian", "segitu aja", "segitu dulu", "gitu aja", "udah dulu", "udahan", "cukup sekian", "itu aja", "segini dulu", "sekian dulu", "itu dulu"]], [7, "terima kasih untuk sementara. selesai", ["selesai", "kelar", "done", "beres", "tamat"]], [7, "semangat! pantang menyerah!", ["semangat", "smgt", "smangat", "fighting", "hwaiting"]], [7, "lelah, tapi pantang menyerah", ["capek", "cape", "cpk", "lelah", "letih", "penat", "lelah banget", "tepar"]], [7, "menyerah? tidak ada kata menyerah!", ["menyerah", "nyerah", "give up", "nyerah aja"]], [7, "gagal? kita bangkit lagi!", ["gagal", "ggl", "gagal lagi"]], [7, "sulit, tapi kita hadapi kesulitan", ["susah", "sulit", "ribet", "rumit", "ruwet", "susah banget"]], [7, "merdeka! merdeka!", ["merdeka", "mrdk", "merdekaa"]], [7, "terus terang, saya juga ingin istirahat", ["istirahat", "libur", "liburan", "cuti", "rebahan", "tidur", "bobo"]], [8, "menang! kita pasti menang!", ["menang", "mnang", "win", "menangg"]], [8, "dukung perjuangan ini!", ["dukung", "dukungan", "support", "sokong"]], [8, "relawan", ["teman", "temen", "kawan", "relasi"]], [8, "rakyat yang saya cintai", ["warga", "penduduk"]], [8, "pasti! saya jamin!", ["pasti", "psti", "pastinya", "dijamin"]], [8, "suara rakyat", ["suara", "vote", "voting"]], [8, "joget dulu, saudara-saudara!", ["goyang", "dance", "nari"]], [8, "jalan terus, pantang mundur!", ["lanjut", "jalan", "lanjutkan", "gaspol", "next"]], [8, "capek? tidak ada kata capek, saudara-saudara!", ["capek deh", "cape deh", "capek banget"]], [8, "siapa berani, menang!", ["berani", "brani", "nekat"]], [8, "seribu kawan terlalu sedikit, satu lawan terlalu banyak", ["musuh", "lawan", "rival", "haters"]], [8, "teriak, teriak, teriak!", ["teriak", "sorak", "tereak"]], [8, "spanduk-spanduk-spanduk", ["spanduk", "baliho", "poster"]], [9, "sidang kabinet", ["rapat", "meeting", "meet", "zoom", "standup", "briefing", "rapat dadakan"]], [9, "laporan, saya minta laporan!", ["laporan", "report", "lpran", "laporannya"]], [9, "lapor! siap, laksanakan!", ["lapor", "update", "progress"]], [9, "target, target harus tercapai", ["target", "kpi", "okr"]], [9, "tenggat waktu. ini perintah!", ["deadline", "dedlain", "tenggat"]], [9, "tugas negara", ["tugas", "kerjaan", "task", "pr kantor", "jobdesk"]], [9, "anggaran, kita hemat, kita efisien", ["anggaran", "budget", "bujet"]], [9, "evaluasi, kita evaluasi", ["evaluasi", "review", "revisi", "feedback"]], [9, "laksanakan!", ["kerjain", "kerjakan", "kerjakan ya", "kerjain ya", "dikerjain", "garap"]], [9, "secepatnya, secepatnya", ["minggu depan", "besok", "besok aja", "nanti", "ntar", "nanti aja", "asap", "segera", "buruan", "cepetan"]], [9, "zero error, saudara-saudara", ["error", "eror", "bug", "ngebug", "crash", "salah lagi"]], [9, "there is nobody that cannot be replaced", ["resign", "reshuffle", "diganti", "dipecat", "cabut"]], [9, "para menteri", ["menteri", "staf", "staff", "tim"]], [9, "retreat lagi? rupanya saudara-saudara nostalgia ingin tinggal di tenda", ["retreat", "healing", "outing", "staycation", "camping", "kemah", "gathering"]], [10, "pagi yang berbahagia ini", ["pagi", "pagi ini"]], [10, "sejarah bangsa", ["sejarah", "history", "bersejarah"]], [10, "masa depan anak cucu kita", ["masa depan", "future", "kedepan", "ke depan"]], [10, "kerja keras, gotong royong", ["kerja keras", "kerja kras", "berjuang", "perjuangan"]], [10, "bersama-sama, bergotong royong", ["bersama", "bareng", "barengan", "together", "bersama-sama"]], [10, "cita-cita bangsa", ["mimpi", "cita-cita", "impian", "harapan"]], [10, "panggung dunia", ["dunia", "global", "internasional", "world"]], [10, "hari ini, saudara-saudara, hari ini", ["hari ini", "hr ini", "today"]], [10, "tahun ini, tahun kebangkitan", ["tahun ini", "thn ini", "this year"]], [10, "bangkit! Indonesia bangkit!", ["bangkit", "bngkit", "comeback"]], [10, "generasi muda, harapan bangsa", ["anak muda", "generasi muda", "gen z", "genz", "milenial", "pemuda"]], [10, "persatuan dan kesatuan", ["persatuan", "bersatu"]], [10, "damai, rukun, tepo seliro", ["damai", "rukun", "akur", "peace"]], [10, "kemerdekaan yang kita rebut bersama", ["kemerdekaan", "independence"]]], "punct": [["!", "! Setuju? Setuju!", "interaksi"], ["?", "? Betul enggak?", "interaksi"]], "panggung": {"tag": "ss09", "nama": "Naik Panggung", "dari_ke": [[".", "!!"], ["!", "!!!"], ["?", "?!"]]}};
  var LABEL = "(parodi · Wowo Sans)";
  var EDGE_L = "(?<![\\p{L}\\p{N}-])", EDGE_R = "(?![\\p{L}\\p{N}-])";
  function esc(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }
  function active(opts) {
    if (opts && opts.themes) return opts.themes;
    return DATA.themes.filter(function (t) { return t.bawaan; }).map(function (t) { return t.id; });
  }
  // Peta kata dan regex untuk satu set tema dibuat sekali lalu disimpan, karena
  // dipanggil di setiap ketukan tombol dan regex ratusan kata mahal untuk dibuat.
  // Daftar kata disusun sekali di sini dari lexicon yang ringkas, dengan aturan yang sama
  // seperti scripts/build_font.py: bentuk huruf (kecil, Kapital, Kapital Tiap Kata, BESAR)
  // dan variasi huruf yang dipanjangkan (bangettt, bangeeet).
  var VOWELS = "aeiou", WORD = /[\p{L}\p{N}-]+/gu;
  function cap(w) { return w.charAt(0).toUpperCase() + w.slice(1); }
  function styled(out, k) { return k === "uc" ? out.toUpperCase() : k === "tc" ? cap(out) : out; }
  function surfaces(t) {
    var each = t.split(" ").map(cap).join(" ").split("-").map(function (p, i) { return i ? cap(p) : p; }).join("-");
    var f = {};
    f[t] = "lc"; f[cap(t)] = "tc"; f[each] = "tc"; f[t.toUpperCase()] = "uc";
    return f;
  }
  function stretched(t) {
    var out = [], last = t.charAt(t.length - 1);
    if (!/\p{L}/u.test(last)) return out;
    for (var k = 1; k <= 3; k++) out.push(t + last.repeat(k));
    var word = t.split(" ").pop();
    if (VOWELS.indexOf(last) < 0 && word.length >= 3) {
      var i = Math.max.apply(null, VOWELS.split("").map(function (v) { return t.lastIndexOf(v); }));
      if (i >= t.length - word.length)
        for (k = 1; k <= 2; k++) out.push(t.slice(0, i + 1) + t.charAt(i).repeat(k) + t.slice(i + 1));
    }
    return out;
  }
  var RULES = [], WORDS = [], seen = {};
  DATA.rules.forEach(function (r) {
    r[2].forEach(function (d) { RULES.push({ theme: DATA.themes[r[0]].id, jadi: r[1], dari: d, all: [d] }); seen[d] = 1; });
  });
  RULES.forEach(function (r) {
    stretched(r.dari).forEach(function (v) { if (!seen[v]) { seen[v] = 1; r.all.push(v); } });
    r.all.forEach(function (v, i) { WORDS.push([v, r.jadi, r.theme, r.dari.indexOf(" ") >= 0, i > 0]); });
  });
  // Peta per tema dan per jenis (frasa dua kata atau lebih, lalu kata tunggal), dibuat sekali.
  var MAPS = {};
  RULES.forEach(function (r) {
    var key = r.theme + (r.dari.indexOf(" ") >= 0 ? "|m" : "|s");
    var m = MAPS[key] || (MAPS[key] = { map: {}, words: 1 });
    r.all.forEach(function (v, i) {
      // variasi huruf dipanjangkan: hanya kecil dan BESAR semua, sama seperti di font
      var forms = i ? {} : surfaces(v);
      if (i) { forms[v] = "lc"; forms[v.toUpperCase()] = "uc"; }
      Object.keys(forms).forEach(function (f) { m.map[f] = { kind: forms[f], jadi: r.jadi }; });
      m.words = Math.max(m.words, v.split(/[^\p{L}\p{N}-]+/u).length);
    });
  });
  // Seperti di font: frasa dulu, lalu kata tunggal; di tiap tahap tema diproses sesuai
  // urutannya di lexicon, dan di satu posisi yang dipilih pemicu terpanjang.
  var cache = {};
  function compile(on) {
    var key = on.slice().sort().join(",");
    if (cache[key]) return cache[key];
    var steps = [];
    ["|m", "|s"].forEach(function (kind) {
      DATA.themes.forEach(function (t) { if (on.indexOf(t.id) >= 0 && MAPS[t.id + kind]) steps.push(MAPS[t.id + kind]); });
    });
    var punct = DATA.punct.filter(function (p) { return on.indexOf(p[2]) >= 0; });
    var pmap = null, pre = null;
    if (punct.length) {
      pmap = {};
      punct.forEach(function (p) { pmap[p[0]] = p[1]; });
      var cls = "[" + punct.map(function (p) { return esc(p[0]); }).join("") + "]";
      pre = new RegExp(cls + "(?!" + cls + ")", "g");
    }
    return (cache[key] = { steps: steps, pmap: pmap, pre: pre });
  }
  // ganti kata di bagian yang belum diganti saja
  function applyWords(parts, step) {
    var out = [];
    parts.forEach(function (p) {
      if (p.c) { out.push(p); return; }
      var toks = [], m;
      WORD.lastIndex = 0;
      while ((m = WORD.exec(p.t))) toks.push([m.index, m.index + m[0].length]);
      var last = 0, i = 0;
      while (i < toks.length) {
        // bentuk ketikan harus persis (kecil, Kapital, Kapital Tiap Kata, BESAR), seperti
        // ligature di font; yang terpanjang menang
        var hit = null;
        for (var n = Math.min(step.words, toks.length - i); n >= 1 && !hit; n--) {
          var s = p.t.slice(toks[i][0], toks[i + n - 1][1]), e = step.map[s];
          if (e) hit = { n: n, s: s, e: e };
        }
        if (!hit) { i++; continue; }
        if (toks[i][0] > last) out.push({ t: p.t.slice(last, toks[i][0]), c: false });
        out.push({ t: styled(hit.e.jadi, hit.e.kind), c: "kata", dari: hit.s });
        last = toks[i + hit.n - 1][1];
        i += hit.n;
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
    c.steps.forEach(function (st) { parts = applyWords(parts, st); });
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
  var api = { convert: convert, segments: segments, themes: DATA.themes, words: WORDS, panggung: DATA.panggung, label: LABEL };
  if (typeof module !== "undefined" && module.exports) module.exports = api; else root.WowoSans = api;
})(globalThis);

export default module.exports;
