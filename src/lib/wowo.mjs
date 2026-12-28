// Dibuat otomatis oleh scripts/build_font.py, jangan diedit langsung.
const module = { exports: {} };
/* Wowo Sans: pengubah teks. Dibuat otomatis oleh scripts/build_font.py dari lexicon.json dan
   scripts/wowo.template.js, jadi edit kedua file itu, bukan file ini.
   Aturannya sama dengan yang ada di dalam font, jadi teks yang disalin sama dengan yang terlihat.

   WowoSans.convert(teks, { themes, panggung, label })  -> string
   WowoSans.segments(teks, { themes, panggung })         -> [{ t, c }]  (c: "kata", "tanda", atau false)
*/
(function (root) {
  var DATA = {"themes": [{"id": "sapaan", "tag": "ss01", "nama": "Sapaan hadirin", "bawaan": true, "acara": false}, {"id": "penegasan", "tag": "ss02", "nama": "Penegasan dan pengulangan", "bawaan": true, "acara": false}, {"id": "interaksi", "tag": "ss03", "nama": "Tanya-jawab dengan hadirin", "bawaan": true, "acara": false}, {"id": "pujian", "tag": "ss04", "nama": "Luar biasa", "bawaan": true, "acara": false}, {"id": "bangsa", "tag": "ss05", "nama": "Bangsa yang kaya raya", "bawaan": true, "acara": false}, {"id": "omon", "tag": "ss06", "nama": "Omon-omon", "bawaan": true, "acara": false}, {"id": "sorry", "tag": "ss07", "nama": "Eh, sorry, sorry", "bawaan": true, "acara": false}, {"id": "penutup", "tag": "ss08", "nama": "Penutup pidato", "bawaan": true, "acara": false}, {"id": "kampanye", "tag": "ss10", "nama": "Kampanye", "bawaan": false, "acara": true}, {"id": "kabinet", "tag": "ss11", "nama": "Rapat Kabinet", "bawaan": false, "acara": true}, {"id": "kenegaraan", "tag": "ss12", "nama": "Pidato Kenegaraan", "bawaan": false, "acara": true}], "rules": [[0, 0, ["halo semua", "hai semua", "halo guys", "hai guys", "halo gaes", "hai gaes", "halo teman-teman", "hai kalian", "halo kalian", "halo bapak ibu"]], [0, 1, ["halo", "hai", "hallo", "helo", "hello", "hi", "hey", "hei", "hay", "woi", "woy", "oi", "oy", "permisi", "hola", "haloo"]], [0, 2, ["selamat pagi", "gm", "morning", "pagi semua", "pagi semuanya", "selamat pagi semua", "selamat pagi semuanya", "pagi guys", "pagi gaes", "met pagi", "good morning", "good morning guys", "good morning semua", "good morning everyone", "good morning all"]], [0, 3, ["selamat siang"]], [0, 4, ["selamat sore"]], [0, 5, ["selamat malam", "good night", "good nite", "malam semua", "malam semuanya", "selamat malam semua", "met malam"]], [0, 6, ["guys", "gaes", "gais", "gaiss", "gengs", "geng", "teman-teman", "temen-temen", "kawan-kawan", "teman2", "temen2", "kawan2", "everyone", "everybody", "gaez", "guis"]], [0, 7, ["bapak ibu", "bapak-bapak ibu-ibu", "bapak2 ibu2", "bapak dan ibu", "pak bu", "bapak-ibu"]], [0, 8, ["hadirin", "audiens", "penonton"]], [0, 9, ["yth", "yang terhormat"]], [0, 10, ["kalian", "kamu", "lu", "lo", "elu", "loe", "lw", "anda", "kau", "kmu", "kalean", "klian", "dikau"]], [0, 11, ["bro", "bos", "boss", "sis", "bestie", "bre", "bang", "mas", "mbak", "mba", "kak", "kakak", "cuy", "coy", "bray", "bund", "bun", "beb", "brader", "sist"]], [0, 12, ["gue", "gw", "gua", "aku", "ak", "aq", "sy", "gwe", "ane", "aing", "ogut", "akuh"]], [1, 13, ["pokoknya", "pkoknya", "pkknya", "pokokny", "pkonya"]], [1, 14, ["intinya", "intinya sih", "intinyaa"]], [1, 15, ["jujur aja", "jujur saja", "jujur", "jjr", "jujurly", "jujur deh", "jujur sih", "terus terang", "jjur", "sejujurnya", "jujurnya"]], [1, 16, ["serius", "srius", "seriusan", "srs", "sriusan", "serius nih"]], [1, 17, ["beneran", "bneran", "bnran", "benerann", "sungguhan", "real", "rill", "ril", "asli", "aseli"]], [1, 18, ["sumpah", "suer", "swear", "demi apa", "sumpah demi apa"]], [1, 19, ["percaya", "prcy", "pcy", "percayalah", "percya", "percaya deh", "trust me"]], [1, 20, ["yakin", "ykin", "yakinn", "yakin deh"]], [1, 21, ["penting", "pntg", "pentg", "pentink", "penting bgt", "penting banget"]], [1, 22, ["sangat", "sgt", "amat"]], [1, 23, ["banget", "bgt", "bngt", "bgd", "bangt", "bnget", "bangetan", "pake banget", "pakai banget", "parah"]], [1, 24, ["banyak", "byk", "bnyk", "banyk", "buanyak", "seabrek"]], [1, 25, ["hitung", "ngitung", "itung", "dihitung"]], [1, 26, ["kayaknya", "kayanya", "keknya", "kyknya", "kykny", "kayakny", "kyanya", "kek nya", "kayak nya", "sepertinya", "spertinya", "mungkin", "mngkn", "mgkn", "kayaknyaa"]], [1, 27, ["menurutku", "menurut gue", "menurut aku", "menurut gw", "kurasa", "imo", "in my opinion", "i think"]], [1, 28, ["gitu", "gtu", "gituu", "gt"]], [1, 29, ["harus", "hrs", "kudu", "mesti", "musti"]], [1, 30, ["bukan", "bkn", "bukann", "bukan kok"]], [1, 31, ["paham", "ngerti", "mengerti", "ngarti", "mudeng", "phm", "ngerti kok"]], [1, 32, ["dll", "dsb", "dst", "dan lain-lain", "dan lain lain", "dan sebagainya", "dkk", "etc", "etcetera", "dan seterusnya"]], [1, 33, ["terserah", "serah", "trsrh", "terserah deh", "terserah lah", "bodo amat", "bodoamat"]], [1, 34, ["gatau", "gak tau", "ga tau", "gk tau", "nggak tau", "enggak tau", "gktau", "gatau deh", "tauk ah", "entah", "embuh", "ga tahu", "gak tahu", "nggak tahu", "idk"]], [1, 35, ["typo", "tipo", "salah ketik", "eh salah", "salah ngetik"]], [1, 36, ["ngaku", "pengakuan", "confess", "ngaku aja"]], [1, 37, ["galak", "marah", "emosi", "ngamuk", "kesel", "kesal", "bete"]], [1, 38, ["tenang", "santai", "santuy", "selow", "slow", "chill", "kalem", "woles"]], [1, 39, ["coba lagi", "coba lg", "cobain lagi"]], [1, 40, ["pasti bisa", "harus bisa", "bisa kok", "pasti bisa kok"]], [1, 41, ["gapapa", "ga papa", "gak papa", "nggak papa", "ngga papa", "gpp", "gapapa kok", "tidak apa-apa", "nggak apa-apa", "gak apa-apa", "its okay", "it's okay", "no problem", "no prob"]], [1, 42, ["yaudah", "ywdh", "yodah", "yaudah lah", "yasudah"]], [1, 43, ["hati-hati", "hati2", "ati-ati", "hati-hati di jalan", "hati2 di jalan", "hati-hati ya", "take care", "tiati"]], [1, 44, ["bentar", "sebentar", "tunggu bentar", "bntr", "btr", "tunggu sebentar", "wait", "sabar"]], [1, 45, ["otw", "on the way", "otewe", "lagi otw"]], [1, 46, ["bentar lagi", "sebentar lagi", "bntr lagi", "otw bentar lagi"]], [2, 47, ["bener ga", "bener gak", "bener nggak", "bener kan", "bnr ga", "bnr gak", "benar tidak", "betul tidak", "bener enggak"]], [2, 48, ["bener", "benar", "bnr", "bner", "benr", "bnar"]], [2, 49, ["betul", "btl", "betol", "betull"]], [2, 50, ["ya kan", "iya kan", "kan ya", "yakan", "iyakan"]], [2, 51, ["kan"]], [2, 52, ["masa sih", "masak sih", "ah masa", "masa iya", "msa sih"]], [2, 53, ["setuju", "stuju", "sttj", "oke", "ok", "okay", "okey", "okeh", "oce", "okee", "sip", "siip", "deal", "acc", "setujuu", "ok deh", "oke deh", "okedeh"]], [2, 54, ["ayo", "yuk", "yok", "ayok", "ayuk", "kuy", "gas", "gaskeun", "gaskan", "cus", "let's go", "lets go", "letsgo", "ayoo", "mari"]], [2, 55, ["siap grak", "siap gerak", "siap pak", "siap bos", "siap komandan", "siap ndan"]], [2, 56, ["siap", "siapp", "siaap", "sip siap"]], [2, 57, ["mau gak", "mau ga", "mau nggak", "mau enggak", "mau gk", "mau tidak"]], [2, 58, ["bisa gak", "bisa ga", "bisa nggak", "bisa enggak", "bisa gk", "bisa tidak"]], [2, 59, ["ngerti ga", "ngerti gak", "paham ga", "paham gak", "paham nggak", "ngerti nggak", "ngerti tidak"]], [2, 60, ["gimana", "gmn", "gmna", "gimna", "bagaimana", "gimanaa", "piye", "kumaha"]], [2, 61, ["kenapa", "knp", "napa", "ngapa", "kenape", "kok bisa"]], [2, 62, ["di mana", "dimana", "dmn", "dimn"]], [2, 63, ["pidato", "ceramah", "sambutan"]], [2, 64, ["apa kabar", "apa kabarnya", "pa kabar", "apa kabs", "gimana kabarnya", "gimana kabar", "gmn kabarnya", "kabarnya gimana", "apa kabar guys", "apa kabar semua", "apa kabar semuanya", "gimana kabarnya guys", "gimana kabarnya semua", "apa kabar gaes", "how are you"]], [2, 65, ["presentasi", "presentasiin"]], [2, 66, ["tolong", "tolongin", "bantuin", "bantu dong", "minta tolong", "tolong dong", "tolong dong bantuin", "tolong bantuin", "bantuin dong", "bantuin aku", "bantuin gue", "help", "help me", "please", "plis", "pliss", "pls", "plz", "mohon bantuannya"]], [2, 67, ["gak bisa", "ga bisa", "nggak bisa", "ngga bisa", "gabisa", "gk bisa", "tidak bisa", "g bisa"]], [3, 68, ["keren banget", "keren bgt", "keren bngt", "keren bgd", "bagus banget", "bagus bgt", "bagus bngt", "bagus bgd", "mantap banget", "mantap bgt", "mantap bngt", "mantap bgd", "mantul banget", "mantul bgt", "mantul bngt", "mantul bgd", "hebat banget", "hebat bgt", "hebat bngt", "hebat bgd", "gokil banget", "gokil bgt", "gokil bngt", "gokil bgd", "top banget", "top bgt", "top bngt", "top bgd", "kece banget", "kece bgt", "kece bngt", "kece bgd", "keren abis", "keren parah", "mantap jiwa", "bagus sekali", "keren sekali"]], [3, 69, ["luar biasa", "luarbiasa", "lur biasa"]], [3, 70, ["bagus", "bgs", "keren", "krenn", "mantap", "mantab", "mantep", "mantul", "hebat", "top", "kece", "wow", "gokil", "epic", "epik", "juara", "ciamik", "jos", "cakep", "joss", "sip markosip", "amazing", "awesome", "nice", "good", "great", "cool"]], [3, 71, ["berhasil", "sukses", "lancar", "lancar jaya", "succeed", "success"]], [3, 72, ["inovasi", "inovatif", "terobosan", "revolusioner", "gebrakan", "game changer"]], [3, 73, ["maju", "modern", "canggih", "futuristik"]], [3, 74, ["gila", "anjir", "anjay", "njir", "buset", "busyet", "busett", "astaga", "astagfirullah", "wadaw", "anjrit", "anjrot", "waduh", "wadidaw", "alamak", "ya ampun", "yaampun", "omg", "oh my god", "ajegile", "edan", "anjirr"]], [3, 75, ["syok", "kaget", "shock", "shocked", "kaget banget"]], [3, 76, ["joget", "jogetan", "gemoy", "joget gemoy"]], [3, 77, ["nervous", "grogi", "gugup", "deg-degan", "degdegan", "panik"]], [3, 78, ["dokternya"]], [3, 79, ["suntik", "disuntik", "suntikan", "vaksin", "jarum suntik"]], [3, 80, ["dokter"]], [3, 81, ["ke dokter"]], [3, 82, ["selamat ya", "congrats", "congratulations", "congratz", "selamat bro", "proud of you"]], [3, 83, ["happy birthday", "hbd", "selamat ulang tahun", "met ultah", "selamat ultah", "happy bday", "met ulang tahun"]], [3, 84, ["wkwk", "wkwkwk", "wkwkwkwk", "haha", "hahaha", "hahahaha", "ngakak", "lol", "awokwok", "awkwk", "xixi", "hihi", "kwkw", "lmao"]], [4, 85, ["indonesia", "indo", "nusantara", "indonesiaa"]], [4, 86, ["kaya", "tajir", "sultan"]], [4, 87, ["negara", "negeri", "ngr"]], [4, 88, ["bangsa", "bangsaku"]], [4, 89, ["rakyat kecil", "wong cilik", "orang kecil"]], [4, 90, ["rakyat", "masyarakat", "warganet", "netizen"]], [4, 91, ["korupsi", "korup", "koruptor"]], [4, 92, ["bocor", "bocoran", "bocorr"]], [4, 93, ["hemat", "irit", "ngirit", "bokek", "tanggal tua", "lagi bokek", "boke"]], [4, 94, ["masalah", "problem", "mslh", "problema", "masalahnya"]], [4, 95, ["kuat", "kuatt", "strong"]], [4, 96, ["negara kaya", "negara kita kaya", "negara kita", "negeri kita", "negara kita kaya raya"]], [4, 97, ["kopi", "coffee", "kopinya"]], [4, 98, ["ngopi", "ngopi dulu"]], [5, 99, ["omong kosong", "bohong", "boong", "bhong", "bohonk", "hoax", "hoaks", "hoks", "bacot", "bacod", "bct", "ngibul", "teori", "gosip", "ghibah", "gibah", "ngarang", "halu", "prank", "dusta", "boongan", "bohongan", "fake news", "berita bohong"]], [5, 100, ["ngomong doang", "omong doang", "cuma ngomong", "ngomong aja", "bacot doang", "omdo"]], [5, 99, ["ngomong", "ngomongin", "ngobrol", "ngmg", "ngmong", "ngobrolin", "omong"]], [5, 101, ["janji", "jnji", "janjinya", "dijanjiin"]], [5, 102, ["fakta", "data", "bukti", "faktanya", "buktinya"]], [5, 103, ["katanya", "ktnya", "kata orang", "konon"]], [5, 104, ["jangan percaya", "jgn percaya", "jangan mudah percaya", "jangan langsung percaya"]], [6, 105, ["maaf", "sori", "sorry", "sory", "mangap", "maap", "maapin", "maafin", "mohon maaf", "punten", "ampun", "sorri", "sowry", "srry", "maaf ya", "maafkan", "ups", "oops", "upps", "eh sori", "eh sorry"]], [6, 105, ["anjing", "ajg", "anjg", "anying", "bangsat", "bgst", "goblok", "goblog", "gblk", "tolol", "tll", "bego", "begok", "kampret", "sialan", "sial", "ndasmu", "ndas", "brengsek", "bajingan", "keparat", "asu", "jancok", "jancuk", "cok", "cuk", "tai", "taik", "bodoh", "idiot", "fuck", "shit", "wtf", "damn", "kampang", "dancok"]], [6, 106, ["kompak", "kekompakan", "teamwork", "kerja sama", "kerjasama", "solid", "solidaritas"]], [6, 107, ["izin", "ijin", "mohon izin", "permisi ya", "izin ya"]], [7, 108, ["terima kasih", "terimakasih", "trimakasih", "trima kasih", "makasih", "makasi", "mksh", "mks", "mksi", "makaci", "makaseh", "maaci", "makasiy", "thanks", "thank you", "thankyou", "thank u", "thanku", "thx", "tq", "ty", "tengkyu", "tenkyu", "trims", "suwun", "matur nuwun", "hatur nuhun", "makasih ya", "makasih banyak", "thanks ya"]], [7, 109, ["dah", "bye", "dadah", "daah", "see you", "bye bye", "babay", "bubye", "cya", "sampai jumpa", "sampai ketemu", "ttyl", "dadaa", "pamit"]], [7, 110, ["sekian", "segitu aja", "segitu dulu", "gitu aja", "udah dulu", "udahan", "cukup sekian", "itu aja", "segini dulu", "sekian dulu", "itu dulu"]], [7, 111, ["selesai", "kelar", "done", "beres", "tamat"]], [7, 112, ["semangat", "smgt", "smangat", "fighting", "hwaiting"]], [7, 113, ["capek", "cape", "cpk", "lelah", "letih", "penat", "lelah banget", "tepar"]], [7, 114, ["menyerah", "nyerah", "give up", "nyerah aja"]], [7, 115, ["gagal", "ggl", "gagal lagi"]], [7, 116, ["susah", "sulit", "ribet", "rumit", "ruwet", "susah banget"]], [7, 117, ["merdeka", "mrdk", "merdekaa"]], [7, 118, ["istirahat"]], [7, 119, ["libur"]], [7, 120, ["liburan"]], [7, 121, ["cuti"]], [7, 122, ["rebahan", "mager"]], [7, 123, ["tidur"]], [7, 124, ["bobo"]], [7, 125, ["numpuk", "menumpuk", "numpuk banget"]], [7, 126, ["deadline", "dedlain", "dedlen", "deadline besok", "deadline hari ini"]], [7, 127, ["lembur", "lemburan", "overtime"]], [7, 128, ["resign", "mau resign", "pengen resign", "resign aja"]], [7, 129, ["kalah", "kalah lagi"]], [8, 130, ["menang", "mnang", "win", "menangg"]], [8, 131, ["dukung", "dukungan", "support", "sokong"]], [8, 132, ["teman", "temen", "kawan", "relasi"]], [8, 133, ["warga", "penduduk"]], [8, 134, ["pasti", "psti", "pastinya", "dijamin"]], [8, 135, ["suara", "vote", "voting"]], [8, 136, ["goyang", "dance", "nari"]], [8, 137, ["lanjut", "jalan", "lanjutkan", "gaspol", "next"]], [8, 138, ["capek deh", "cape deh", "capek banget"]], [8, 139, ["berani", "brani", "nekat"]], [8, 140, ["musuh", "lawan", "rival", "haters"]], [8, 141, ["teriak", "sorak", "tereak"]], [8, 142, ["spanduk", "baliho", "poster"]], [9, 143, ["rapat", "meeting", "meet", "zoom", "standup", "briefing", "rapat dadakan"]], [9, 144, ["laporan", "report", "lpran", "laporannya"]], [9, 145, ["lapor", "update", "progress"]], [9, 146, ["target", "kpi", "okr"]], [9, 147, ["tenggat"]], [9, 148, ["tugas", "kerjaan", "task", "pr kantor", "jobdesk"]], [9, 149, ["anggaran", "budget", "bujet"]], [9, 150, ["evaluasi", "review", "revisi", "feedback"]], [9, 151, ["kerjain", "kerjakan", "kerjakan ya", "kerjain ya", "dikerjain", "garap"]], [9, 152, ["minggu depan", "besok", "besok aja", "nanti", "ntar", "nanti aja", "asap", "segera", "buruan", "cepetan"]], [9, 153, ["error", "eror", "bug", "ngebug", "crash", "salah lagi"]], [9, 154, ["reshuffle", "diganti", "dipecat", "cabut"]], [9, 155, ["menteri", "staf", "staff", "tim"]], [9, 156, ["retreat", "healing", "outing", "staycation", "camping", "kemah", "gathering"]], [10, 157, ["pagi", "pagi ini"]], [10, 158, ["sejarah", "history", "bersejarah"]], [10, 159, ["masa depan", "future", "kedepan", "ke depan"]], [10, 160, ["kerja keras", "kerja kras", "berjuang", "perjuangan"]], [10, 161, ["bersama", "bareng", "barengan", "together", "bersama-sama"]], [10, 162, ["mimpi", "cita-cita", "impian", "harapan"]], [10, 163, ["dunia", "global", "internasional", "world"]], [10, 164, ["hari ini", "hr ini", "today"]], [10, 165, ["tahun ini", "thn ini", "this year"]], [10, 166, ["bangkit", "bngkit", "comeback"]], [10, 167, ["anak muda", "generasi muda", "gen z", "genz", "milenial", "pemuda"]], [10, 168, ["persatuan", "bersatu"]], [10, 169, ["damai", "rukun", "akur", "peace"]], [10, 170, ["kemerdekaan", "independence"]]], "outs": ["Saudara-saudara sekalian yang saya hormati", "Saudara-saudara sekalian", "selamat pagi, salam sejahtera bagi kita sekalian", "selamat siang, salam sejahtera bagi kita sekalian", "selamat sore, salam sejahtera bagi kita sekalian", "selamat malam, salam sejahtera bagi kita sekalian", "saudara-saudara sekalian", "bapak-ibu sekalian yang saya hormati", "hadirin yang saya hormati, yang saya hormati", "yang saya hormati, yang saya hormati, yang saya hormati", "saudara-saudara", "saudara", "saya", "saya katakan di sini", "saya ulangi, saya ulangi", "saya terus terang saja", "ini serius ya, saya serius", "ini real lho, bukan omon-omon", "saya katakan di sini, ini serius", "percaya sama saya", "saya yakin, saya yakin", "sangat penting, ini sangat penting", "sangat-sangat", "sekali, sekali", "banyak sekali", "hitung, hitung, hitung", "kalau tidak salah", "saya kira, saya kira", "gitu loh", "harus, kita harus", "bukan! bukan!", "saya mengerti, saya mengerti", "dan sebagainya, dan sebagainya, dan sebagainya", "sudah lah", "saya enggak tahu kok", "eh salah, saya ulangi", "saya mau memberi pengakuan", "galak? tidak, sekarang sudah banyak becandanya", "tenang, tenang", "coba lagi! jangan menyerah!", "bisa! pasti bisa! harus bisa!", "tidak apa-apa, tidak apa-apa", "ya sudah, kita lanjut!", "hati-hati, saudara-saudara, hati-hati!", "sabar, sabar, saudara-saudara!", "saya dalam perjalanan, saudara-saudara!", "sebentar lagi, saudara-saudara, sebentar lagi!", "benar enggak? benar! benar!", "betul enggak? betul!", "betul, betul!", "iya kan? benar enggak?", "iya kan?", "benar atau tidak? benar atau tidak?", "setuju? setuju!", "ayo! silakan! saya siap!", "siap! kok siapnya kurang tegas? siap!", "siap! saya siap!", "mau? mau? mau enggak?", "bisa? bisa! pasti bisa!", "ngerti enggak? ngerti!", "bagaimana, saudara-saudara? bagaimana?", "kenapa? kenapa senyum?", "di mana?! di mana?", "pidato saya masih panjang. mau dengar pidato atau joget?", "apa kabar semua? sehat? sehat!", "presentasi? pidato saya masih panjang. mau dengar pidato atau joget?", "saya mohon bantuan saudara-saudara sekalian", "tidak bisa? harus bisa!", "luar biasa, sangat-sangat luar biasa", "luar biasa! sangat-sangat luar biasa!", "luar biasa", "sangat-sangat berhasil", "groundbreaking", "first world", "waduh!", "saya syok, saya syok", "saya sudah dipesan, saya tidak boleh joget. tapi rakyat kita suka joget kok!", "nervous, saya takut", "saya dulu tentara, tapi saya takut sama dokter", "kalau lihat suntikan, saya nervous, saya takut", "dokter? saya dulu tentara, tapi saya takut sama dokter", "ke dokter? saya dulu tentara, tapi saya takut sama dokter", "selamat! luar biasa, sangat-sangat luar biasa!", "selamat ulang tahun! sehat selalu, luar biasa!", "ha ha ha!", "Indonesia yang kaya raya", "kaya raya", "negara yang begini kaya", "bangsa yang besar", "rakyat kecil, wong cilik", "rakyat, wong cilik", "kebocoran, kebocoran", "bocor, bocor!", "hemat, kita hemat", "tantangan", "kita masih kuat, kita masih kaya", "negara kita yang begini kaya", "kopi? memang kopi di Indonesia yang terbaik", "ngopi? memang kopi di Indonesia yang terbaik", "omon-omon", "omon-omon, omon-omon, omon-omon", "janji, bukan omon-omon", "data, bukan omon-omon", "katanya? omon-omon", "jangan percaya omon-omon!", "eh, sorry, sorry", "kokopan, eh, kekompakan teamwork", "maaf, saya mohon izin", "terima kasih, saudara-saudara. sekali lagi, terima kasih", "saya kira itu dari saya", "saya kira itu yang saya ingin sampaikan", "terima kasih untuk sementara. selesai", "semangat! pantang menyerah!", "lelah, tapi pantang menyerah", "menyerah? tidak ada kata menyerah!", "gagal? kita bangkit lagi!", "sulit, tapi kita hadapi kesulitan", "merdeka! merdeka!", "terus terang, saya juga ingin istirahat", "libur? terus terang, saya juga ingin istirahat", "liburan? terus terang, saya juga ingin istirahat", "cuti? terus terang, saya juga ingin istirahat", "rebahan? terus terang, saya juga ingin istirahat", "tidur? terus terang, saya juga ingin istirahat", "bobo? terus terang, saya juga ingin istirahat", "numpuk? kita hadapi, saudara-saudara!", "deadline? kita kejar, pantang mundur!", "lembur? tidak apa-apa, saya siap!", "resign? tidak ada kata menyerah!", "kalah? kita bangkit lagi!", "menang! kita pasti menang!", "dukung perjuangan ini!", "relawan", "rakyat yang saya cintai", "pasti! saya jamin!", "suara rakyat", "joget dulu, saudara-saudara!", "jalan terus, pantang mundur!", "capek? tidak ada kata capek, saudara-saudara!", "siapa berani, menang!", "seribu kawan terlalu sedikit, satu lawan terlalu banyak", "teriak, teriak, teriak!", "spanduk-spanduk-spanduk", "sidang kabinet", "laporan, saya minta laporan!", "lapor! siap, laksanakan!", "target, target harus tercapai", "tenggat waktu. ini perintah!", "tugas negara", "anggaran, kita hemat, kita efisien", "evaluasi, kita evaluasi", "laksanakan!", "secepatnya, secepatnya", "zero error, saudara-saudara", "there is nobody that cannot be replaced", "para menteri", "retreat lagi? rupanya saudara-saudara nostalgia ingin tinggal di tenda", "pagi yang berbahagia ini", "sejarah bangsa", "masa depan anak cucu kita", "kerja keras, gotong royong", "bersama-sama, bergotong royong", "cita-cita bangsa", "panggung dunia", "hari ini, saudara-saudara, hari ini", "tahun ini, tahun kebangkitan", "bangkit! Indonesia bangkit!", "generasi muda, harapan bangsa", "persatuan dan kesatuan", "damai, rukun, tepo seliro", "kemerdekaan yang kita rebut bersama"], "gabung": [[0, 0, 0], [0, 1, 0], [0, 6, 0], [0, 10, 0], [0, 12, 0], [1, 0, 0], [1, 1, 1], [1, 6, 1], [1, 10, 1], [2, 2, 2], [3, 3, 3], [4, 4, 4], [5, 5, 5], [6, 0, 0], [6, 1, 6], [6, 6, 6], [6, 10, 6], [7, 7, 7], [7, 12, 7], [8, 8, 8], [8, 12, 8], [9, 9, 9], [9, 12, 9], [10, 0, 0], [10, 1, 1], [10, 6, 6], [10, 10, 10], [11, 11, 11], [12, 0, 0], [12, 7, 7], [12, 8, 8], [12, 9, 9], [12, 12, 12], [12, 13, 13], [12, 14, 14], [12, 15, 15], [12, 18, 18], [12, 20, 20], [12, 27, 27], [12, 31, 31], [12, 34, 34], [12, 36, 36], [12, 45, 45], [12, 66, 66], [12, 75, 75], [12, 76, 76], [12, 78, 78], [12, 109, 109], [12, 110, 110], [13, 13, 13], [13, 18, 18], [14, 14, 14], [15, 15, 15], [16, 16, 16], [17, 17, 17], [18, 13, 18], [18, 18, 18], [19, 19, 19], [20, 20, 20], [21, 21, 21], [22, 22, 22], [22, 71, 71], [23, 23, 23], [24, 24, 24], [25, 25, 25], [26, 26, 26], [27, 27, 27], [28, 28, 28], [29, 29, 29], [30, 30, 30], [31, 31, 31], [32, 32, 32], [33, 33, 33], [34, 34, 34], [35, 35, 35], [36, 36, 36], [37, 37, 37], [38, 38, 38], [39, 39, 39], [40, 40, 40], [41, 41, 41], [42, 42, 42], [43, 43, 43], [44, 44, 44], [45, 45, 45], [46, 46, 46], [47, 47, 47], [48, 48, 48], [49, 49, 49], [50, 50, 50], [50, 51, 50], [51, 50, 50], [51, 51, 51], [52, 52, 52], [53, 53, 53], [54, 54, 54], [55, 55, 55], [56, 56, 56], [57, 57, 57], [58, 58, 58], [59, 59, 59], [60, 60, 60], [61, 61, 61], [62, 62, 62], [63, 63, 63], [63, 65, 65], [64, 64, 64], [65, 63, 65], [65, 65, 65], [66, 66, 66], [67, 67, 67], [68, 68, 68], [68, 69, 69], [68, 70, 68], [68, 82, 82], [69, 68, 69], [69, 69, 69], [69, 70, 69], [69, 82, 82], [70, 68, 68], [70, 69, 69], [70, 70, 70], [70, 82, 82], [70, 83, 83], [71, 71, 71], [72, 72, 72], [73, 73, 73], [74, 74, 74], [75, 75, 75], [76, 76, 76], [77, 77, 77], [77, 79, 79], [78, 78, 78], [78, 80, 80], [78, 81, 81], [79, 77, 79], [79, 79, 79], [80, 78, 80], [80, 80, 80], [80, 81, 81], [81, 78, 81], [81, 80, 81], [81, 81, 81], [82, 68, 82], [82, 69, 82], [82, 70, 82], [82, 82, 82], [83, 70, 83], [83, 83, 83], [84, 84, 84], [85, 85, 85], [85, 86, 85], [86, 85, 85], [86, 86, 86], [87, 87, 87], [88, 88, 88], [89, 89, 89], [90, 90, 90], [91, 91, 91], [92, 92, 92], [93, 93, 93], [94, 94, 94], [95, 95, 95], [96, 96, 96], [97, 97, 97], [98, 98, 98], [99, 99, 99], [99, 100, 100], [99, 101, 101], [99, 102, 102], [99, 103, 103], [99, 104, 104], [100, 99, 100], [100, 100, 100], [101, 99, 101], [101, 101, 101], [102, 99, 102], [102, 102, 102], [103, 99, 103], [103, 103, 103], [104, 99, 104], [104, 104, 104], [105, 105, 105], [106, 106, 106], [107, 107, 107], [108, 108, 108], [109, 109, 109], [110, 110, 110], [111, 111, 111], [112, 112, 112], [113, 113, 113], [114, 114, 114], [115, 115, 115], [116, 116, 116], [117, 117, 117], [118, 118, 118], [118, 119, 119], [118, 120, 120], [118, 121, 121], [118, 122, 122], [118, 123, 123], [118, 124, 124], [119, 118, 119], [119, 119, 119], [120, 118, 120], [120, 120, 120], [121, 118, 121], [121, 121, 121], [122, 118, 122], [122, 122, 122], [123, 118, 123], [123, 123, 123], [124, 118, 124], [124, 124, 124], [125, 125, 125], [126, 126, 126], [127, 127, 127], [128, 128, 128], [129, 129, 129], [130, 130, 130], [131, 131, 131], [132, 132, 132], [133, 133, 133], [134, 134, 134], [135, 135, 135], [136, 136, 136], [137, 137, 137], [138, 138, 138], [139, 139, 139], [140, 140, 140], [141, 141, 141], [142, 142, 142], [143, 143, 143], [144, 144, 144], [145, 145, 145], [145, 151, 145], [146, 146, 146], [147, 147, 147], [148, 148, 148], [149, 149, 149], [150, 150, 150], [151, 145, 145], [151, 151, 151], [152, 152, 152], [153, 153, 153], [154, 154, 154], [155, 155, 155], [156, 156, 156], [157, 157, 157], [158, 158, 158], [159, 159, 159], [160, 160, 160], [161, 161, 161], [162, 162, 162], [163, 163, 163], [164, 164, 164], [165, 165, 165], [166, 166, 166], [167, 167, 167], [168, 168, 168], [169, 169, 169], [170, 170, 170]], "gabung_bentuk": ["lclc", "tclc", "tctc", "ucuc"], "partikel": ["dong", "sih", "deh", "nih", "ya", "yah", "kok", "lho", "loh", "lah", "tuh", "aja"], "punct": [["!", "! Setuju? Setuju!", "interaksi"], ["?", "? Betul enggak?", "interaksi"]], "panggung": {"tag": "ss09", "nama": "Naik Panggung", "dari_ke": [[".", "!!"], ["!", "!!!"], ["?", "?!"]]}};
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
    r[2].forEach(function (d) { RULES.push({ theme: DATA.themes[r[0]].id, o: r[1], jadi: DATA.outs[r[1]], dari: d, all: [d] }); seen[d] = 1; });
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
      // variasi huruf dipanjangkan: kecil, Kapital di depan, BESAR (sama seperti di font)
      var forms = i ? {} : surfaces(v);
      if (i) { forms[v] = "lc"; forms[cap(v)] = "tc"; forms[v.toUpperCase()] = "uc"; }
      Object.keys(forms).forEach(function (f) { m.map[f] = { kind: forms[f], jadi: r.jadi, o: r.o }; });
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
        out.push({ t: styled(hit.e.jadi, hit.e.kind), c: "kata", dari: hit.s, o: hit.e.o, k: hit.e.kind });
        last = toks[i + hit.n - 1][1];
        i += hit.n;
      }
      if (last < p.t.length) out.push({ t: p.t.slice(last), c: false });
    });
    return out;
  }
  // Seperti di font: hasil berdampingan dari tema yang sama dan saling memuat digabung
  // (dua putaran, bentuk huruf ikut hasil pertama), lalu
  // tanda baca yang diketik tepat setelah hasil berakhiran ! ? . ditelan.
  var GABUNG = {};
  DATA.gabung.forEach(function (g) { GABUNG[g[0] + "," + g[1]] = g[2]; });
  function merge(parts) {
    var out = [], i = 0;
    while (i < parts.length) {
      var a = parts[i], sep = parts[i + 1], b = parts[i + 2];
      var ok = a && b && a.c === "kata" && b.c === "kata" && sep && !sep.c && (sep.t === " " || sep.t === ", ") &&
        DATA.gabung_bentuk.indexOf(a.k + b.k) >= 0;
      var w = ok ? GABUNG[a.o + "," + b.o] : undefined;
      if (w === undefined) { out.push(a); i++; continue; }
      out.push({ t: styled(DATA.outs[w], a.k), c: "kata", dari: a.dari + sep.t + b.dari, o: w, k: a.k });
      i += 3;
    }
    return out;
  }
  // Seperti di font: kata penyerta ("dong", "sih", "ya", juga "yaa") tepat setelah hasil
  // berakhiran ! ? . ditelan, sebelum penggabungan, dalam bentuk kecil, Kapital atau BESAR.
  var PART = {};
  (function () {
    var forms = [];
    DATA.partikel.forEach(function (w) { for (var k = 0; k <= 2; k++) forms.push(w + w.charAt(w.length - 1).repeat(k)); });
    var all = forms.concat(forms.map(cap), forms.map(function (w) { return w.toUpperCase(); }));
    PART.re = new RegExp("^ (?:" + all.join("|") + ")" + EDGE_R, "u");
  })();
  function particles(parts) {
    return parts.map(function (p, i) {
      var prev = parts[i - 1];
      if (p.c || !prev || prev.c !== "kata" || !/[!?.]$/.test(prev.t)) return p;
      var m = PART.re.exec(p.t);
      return m ? { t: p.t.slice(m[0].length), c: false } : p;
    }).filter(function (p) { return p.t.length; });
  }
  function absorb(parts) {
    return parts.map(function (p, i) {
      var prev = parts[i - 1];
      if (p.c || !prev || prev.c !== "kata" || !/[!?.]$/.test(prev.t) || !/^[,.!?]/.test(p.t)) return p;
      return { t: p.t.slice(1), c: false };
    });
  }
  var PANG_RE = new RegExp("\\." + EDGE_R + "|[!?]", "gu"), PANG_MAP = null;
  function segments(text, opts) {
    opts = opts || {};
    var c = compile(active(opts));
    var parts = [{ t: text, c: false }];
    // seperti di font: frasa dua kata dulu, baru kata tunggal
    c.steps.forEach(function (st) { parts = applyWords(parts, st); });
    parts = absorb(merge(merge(particles(parts.filter(function (p) { return p.t.length; })))));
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
