// Data Surat Lengkap 1-114
const MANUAL_SURAH_LIST = [
  { number: 1, name: "Al-Fatihah", englishNameTranslation: "Pembukaan", numberOfAyahs: 7, arabicName: "الفاتحة" },
  { number: 2, name: "Al-Baqarah", englishNameTranslation: "Sapi Betina", numberOfAyahs: 286, arabicName: "البقرة" },
  { number: 3, name: "Ali 'Imran", englishNameTranslation: "Keluarga Imran", numberOfAyahs: 200, arabicName: "آل عمران" },
  { number: 4, name: "An-Nisa'", englishNameTranslation: "Wanita", numberOfAyahs: 176, arabicName: "النساء" },
  { number: 5, name: "Al-Ma'idah", englishNameTranslation: "Jamuan", numberOfAyahs: 120, arabicName: "المائدة" },
  { number: 6, name: "Al-An'am", englishNameTranslation: "Binatang Ternak", numberOfAyahs: 165, arabicName: "الأنعام" },
  { number: 7, name: "Al-A'raf", englishNameTranslation: "Tempat Tertinggi", numberOfAyahs: 206, arabicName: "الأعراف" },
  { number: 8, name: "Al-Anfal", englishNameTranslation: "Rampasan Perang", numberOfAyahs: 75, arabicName: "الأنفال" },
  { number: 9, name: "At-Tawbah", englishNameTranslation: "Pengampunan", numberOfAyahs: 129, arabicName: "التوبة" },
  { number: 10, name: "Yunus", englishNameTranslation: "Yunus", numberOfAyahs: 109, arabicName: "يونس" },
  { number: 11, name: "Hud", englishNameTranslation: "Hud", numberOfAyahs: 123, arabicName: "هود" },
  { number: 12, name: "Yusuf", englishNameTranslation: "Yusuf", numberOfAyahs: 111, arabicName: "يوسف" },
  { number: 13, name: "Ar-Ra'd", englishNameTranslation: "Guruh", numberOfAyahs: 43, arabicName: "الرعد" },
  { number: 14, name: "Ibrahim", englishNameTranslation: "Ibrahim", numberOfAyahs: 52, arabicName: "إبراهيم" },
  { number: 15, name: "Al-Hijr", englishNameTranslation: "Hijr", numberOfAyahs: 99, arabicName: "الحجر" },
  { number: 16, name: "An-Nahl", englishNameTranslation: "Lebah", numberOfAyahs: 128, arabicName: "النحل" },
  { number: 17, name: "Al-Isra'", englishNameTranslation: "Perjalanan Malam", numberOfAyahs: 111, arabicName: "الإسراء" },
  { number: 18, name: "Al-Kahf", englishNameTranslation: "Gua", numberOfAyahs: 110, arabicName: "الكهف" },
  { number: 19, name: "Maryam", englishNameTranslation: "Maryam", numberOfAyahs: 98, arabicName: "مريم" },
  { number: 20, name: "Ta Ha", englishNameTranslation: "Ta Ha", numberOfAyahs: 135, arabicName: "طه" },
  { number: 21, name: "Al-Anbiya'", englishNameTranslation: "Para Nabi", numberOfAyahs: 112, arabicName: "الأنبياء" },
  { number: 22, name: "Al-Hajj", englishNameTranslation: "Haji", numberOfAyahs: 78, arabicName: "الحج" },
  { number: 23, name: "Al-Mu'minun", englishNameTranslation: "Orang-orang Mukmin", numberOfAyahs: 118, arabicName: "المؤمنون" },
  { number: 24, name: "An-Nur", englishNameTranslation: "Cahaya", numberOfAyahs: 64, arabicName: "النور" },
  { number: 25, name: "Al-Furqan", englishNameTranslation: "Pembeda", numberOfAyahs: 77, arabicName: "الفرقان" },
  { number: 26, name: "Asy-Syu'ara'", englishNameTranslation: "Para Penyair", numberOfAyahs: 227, arabicName: "الشعراء" },
  { number: 27, name: "An-Naml", englishNameTranslation: "Semut", numberOfAyahs: 93, arabicName: "النمل" },
  { number: 28, name: "Al-Qasas", englishNameTranslation: "Kisah", numberOfAyahs: 88, arabicName: "القصص" },
  { number: 29, name: "Al-'Ankabut", englishNameTranslation: "Laba-laba", numberOfAyahs: 69, arabicName: "العنكبوت" },
  { number: 30, name: "Ar-Rum", englishNameTranslation: "Romawi", numberOfAyahs: 60, arabicName: "الروم" },
  { number: 31, name: "Luqman", englishNameTranslation: "Luqman", numberOfAyahs: 34, arabicName: "لقمان" },
  { number: 32, name: "As-Sajdah", englishNameTranslation: "Sujud", numberOfAyahs: 30, arabicName: "السجدة" },
  { number: 33, name: "Al-Ahzab", englishNameTranslation: "Golongan yang Bersekutu", numberOfAyahs: 73, arabicName: "الأحزاب" },
  { number: 34, name: "Saba'", englishNameTranslation: "Saba'", numberOfAyahs: 54, arabicName: "سبأ" },
  { number: 35, name: "Fatir", englishNameTranslation: "Pencipta", numberOfAyahs: 45, arabicName: "فاطر" },
  { number: 36, name: "Ya Sin", englishNameTranslation: "Ya Sin", numberOfAyahs: 83, arabicName: "يس" },
  { number: 37, name: "As-Saffat", englishNameTranslation: "Barisan-barisan", numberOfAyahs: 182, arabicName: "الصافات" },
  { number: 38, name: "Sad", englishNameTranslation: "Sad", numberOfAyahs: 88, arabicName: "ص" },
  { number: 39, name: "Az-Zumar", englishNameTranslation: "Rombongan", numberOfAyahs: 75, arabicName: "الزمر" },
  { number: 40, name: "Ghafir", englishNameTranslation: "Yang Mengampuni", numberOfAyahs: 85, arabicName: "غافر" },
  { number: 41, name: "Fussilat", englishNameTranslation: "Yang Dijelaskan", numberOfAyahs: 54, arabicName: "فصلت" },
  { number: 42, name: "Asy-Syura", englishNameTranslation: "Musyawarah", numberOfAyahs: 53, arabicName: "الشورى" },
  { number: 43, name: "Az-Zukhruf", englishNameTranslation: "Perhiasan", numberOfAyahs: 89, arabicName: "الزخرف" },
  { number: 44, name: "Ad-Dukhan", englishNameTranslation: "Kabut", numberOfAyahs: 59, arabicName: "الدخان" },
  { number: 45, name: "Al-Jasiyah", englishNameTranslation: "Berlutut", numberOfAyahs: 37, arabicName: "الجاثية" },
  { number: 46, name: "Al-Ahqaf", englishNameTranslation: "Bukit Pasir", numberOfAyahs: 35, arabicName: "الأحقاف" },
  { number: 47, name: "Muhammad", englishNameTranslation: "Muhammad", numberOfAyahs: 38, arabicName: "محمد" },
  { number: 48, name: "Al-Fath", englishNameTranslation: "Kemenangan", numberOfAyahs: 29, arabicName: "الفتح" },
  { number: 49, name: "Al-Hujurat", englishNameTranslation: "Kamar-kamar", numberOfAyahs: 18, arabicName: "الحجرات" },
  { number: 50, name: "Qaf", englishNameTranslation: "Qaf", numberOfAyahs: 45, arabicName: "ق" },
  { number: 51, name: "Az-Zariyat", englishNameTranslation: "Angin yang Menerbangkan", numberOfAyahs: 60, arabicName: "الذاريات" },
  { number: 52, name: "At-Tur", englishNameTranslation: "Bukit", numberOfAyahs: 49, arabicName: "الطور" },
  { number: 53, name: "An-Najm", englishNameTranslation: "Bintang", numberOfAyahs: 62, arabicName: "النجم" },
  { number: 54, name: "Al-Qamar", englishNameTranslation: "Bulan", numberOfAyahs: 55, arabicName: "القمر" },
  { number: 55, name: "Ar-Rahman", englishNameTranslation: "Yang Maha Pengasih", numberOfAyahs: 78, arabicName: "الرحمن" },
  { number: 56, name: "Al-Waqi'ah", englishNameTranslation: "Hari Kiamat", numberOfAyahs: 96, arabicName: "الواقعة" },
  { number: 57, name: "Al-Hadid", englishNameTranslation: "Besi", numberOfAyahs: 29, arabicName: "الحديد" },
  { number: 58, name: "Al-Mujadilah", englishNameTranslation: "Gugatan", numberOfAyahs: 22, arabicName: "المجادلة" },
  { number: 59, name: "Al-Hasyr", englishNameTranslation: "Pengusiran", numberOfAyahs: 24, arabicName: "الحشر" },
  { number: 60, name: "Al-Mumtahanah", englishNameTranslation: "Wanita yang Diuji", numberOfAyahs: 13, arabicName: "الممتحنة" },
  { number: 61, name: "As-Saff", englishNameTranslation: "Barisan", numberOfAyahs: 14, arabicName: "الصف" },
  { number: 62, name: "Al-Jumu'ah", englishNameTranslation: "Jumat", numberOfAyahs: 11, arabicName: "الجمعة" },
  { number: 63, name: "Al-Munafiqun", englishNameTranslation: "Orang-orang Munafik", numberOfAyahs: 11, arabicName: "المنافقون" },
  { number: 64, name: "At-Tagabun", englishNameTranslation: "Hari Ditampakkannya Kesalahan", numberOfAyahs: 18, arabicName: "التغابن" },
  { number: 65, name: "At-Talaq", englishNameTranslation: "Talak", numberOfAyahs: 12, arabicName: "الطلاق" },
  { number: 66, name: "At-Tahrim", englishNameTranslation: "Mengharamkan", numberOfAyahs: 12, arabicName: "التحريم" },
  { number: 67, name: "Al-Mulk", englishNameTranslation: "Kerajaan", numberOfAyahs: 30, arabicName: "الملك" },
  { number: 68, name: "Al-Qalam", englishNameTranslation: "Pena", numberOfAyahs: 52, arabicName: "القلم" },
  { number: 69, name: "Al-Haqqah", englishNameTranslation: "Hari Kiamat", numberOfAyahs: 52, arabicName: "الحاقة" },
  { number: 70, name: "Al-Ma'arij", englishNameTranslation: "Tempat Naik", numberOfAyahs: 44, arabicName: "المعارج" },
  { number: 71, name: "Nuh", englishNameTranslation: "Nuh", numberOfAyahs: 28, arabicName: "نوح" },
  { number: 72, name: "Al-Jinn", englishNameTranslation: "Jin", numberOfAyahs: 28, arabicName: "الجن" },
  { number: 73, name: "Al-Muzzammil", englishNameTranslation: "Orang yang Berselimut", numberOfAyahs: 20, arabicName: "المزمل" },
  { number: 74, name: "Al-Muddassir", englishNameTranslation: "Orang yang Berkemul", numberOfAyahs: 56, arabicName: "المدثر" },
  { number: 75, name: "Al-Qiyamah", englishNameTranslation: "Hari Kiamat", numberOfAyahs: 40, arabicName: "القيامة" },
  { number: 76, name: "Al-Insan", englishNameTranslation: "Manusia", numberOfAyahs: 31, arabicName: "الإنسان" },
  { number: 77, name: "Al-Mursalat", englishNameTranslation: "Malaikat yang Diutus", numberOfAyahs: 50, arabicName: "المرسلات" },
  { number: 78, name: "An-Naba'", englishNameTranslation: "Berita Besar", numberOfAyahs: 40, arabicName: "النبأ" },
  { number: 79, name: "An-Nazi'at", englishNameTranslation: "Malaikat yang Mencabut", numberOfAyahs: 46, arabicName: "النازعات" },
  { number: 80, name: "'Abasa", englishNameTranslation: "Ia Bermuka Masam", numberOfAyahs: 42, arabicName: "عبس" },
  { number: 81, name: "At-Takwir", englishNameTranslation: "Penggulungan", numberOfAyahs: 29, arabicName: "التكوير" },
  { number: 82, name: "Al-Infitar", englishNameTranslation: "Terbelah", numberOfAyahs: 19, arabicName: "الإنفطار" },
  { number: 83, name: "Al-Mutaffifin", englishNameTranslation: "Orang-orang Curang", numberOfAyahs: 36, arabicName: "المطففين" },
  { number: 84, name: "Al-Insyiqaq", englishNameTranslation: "Terbelah", numberOfAyahs: 25, arabicName: "الإنشقاق" },
  { number: 85, name: "Al-Buruj", englishNameTranslation: "Gugusan Bintang", numberOfAyahs: 22, arabicName: "البروج" },
  { number: 86, name: "At-Tariq", englishNameTranslation: "Yang Datang di Malam Hari", numberOfAyahs: 17, arabicName: "الطارق" },
  { number: 87, name: "Al-A'la", englishNameTranslation: "Yang Maha Tinggi", numberOfAyahs: 19, arabicName: "الأعلى" },
  { number: 88, name: "Al-Ghasyiyah", englishNameTranslation: "Hari Pembalasan", numberOfAyahs: 26, arabicName: "الغاشية" },
  { number: 89, name: "Al-Fajr", englishNameTranslation: "Fajar", numberOfAyahs: 30, arabicName: "الفجر" },
  { number: 90, name: "Al-Balad", englishNameTranslation: "Negeri", numberOfAyahs: 20, arabicName: "البلد" },
  { number: 91, name: "Asy-Syams", englishNameTranslation: "Matahari", numberOfAyahs: 15, arabicName: "الشمس" },
  { number: 92, name: "Al-Lail", englishNameTranslation: "Malam", numberOfAyahs: 21, arabicName: "الليل" },
  { number: 93, name: "Ad-Duha", englishNameTranslation: "Waktu Duha", numberOfAyahs: 11, arabicName: "الضحى" },
  { number: 94, name: "Asy-Syarh", englishNameTranslation: "Melapangkan", numberOfAyahs: 8, arabicName: "الشرح" },
  { number: 95, name: "At-Tin", englishNameTranslation: "Buah Tin", numberOfAyahs: 8, arabicName: "التين" },
  { number: 96, name: "Al-'Alaq", englishNameTranslation: "Segumpal Darah", numberOfAyahs: 19, arabicName: "العلق" },
  { number: 97, name: "Al-Qadr", englishNameTranslation: "Kemuliaan", numberOfAyahs: 5, arabicName: "القدر" },
  { number: 98, name: "Al-Bayyinah", englishNameTranslation: "Bukti Nyata", numberOfAyahs: 8, arabicName: "البينة" },
  { number: 99, name: "Az-Zalzalah", englishNameTranslation: "Keguncangan", numberOfAyahs: 8, arabicName: "الزلزلة" },
  { number: 100, name: "Al-'Adiyat", englishNameTranslation: "Kuda Perang", numberOfAyahs: 11, arabicName: "العاديات" },
  { number: 101, name: "Al-Qari'ah", englishNameTranslation: "Hari Kiamat", numberOfAyahs: 11, arabicName: "القارعة" },
  { number: 102, name: "At-Takasur", englishNameTranslation: "Bermegah-megahan", numberOfAyahs: 8, arabicName: "التكاثر" },
  { number: 103, name: "Al-'Asr", englishNameTranslation: "Waktu", numberOfAyahs: 3, arabicName: "العصر" },
  { number: 104, name: "Al-Humazah", englishNameTranslation: "Pengumpat", numberOfAyahs: 9, arabicName: "الهمزة" },
  { number: 105, name: "Al-Fil", englishNameTranslation: "Gajah", numberOfAyahs: 5, arabicName: "الفيل" },
  { number: 106, name: "Quraisy", englishNameTranslation: "Suku Quraisy", numberOfAyahs: 4, arabicName: "قريش" },
  { number: 107, name: "Al-Ma'un", englishNameTranslation: "Barang yang Berguna", numberOfAyahs: 7, arabicName: "الماعون" },
  { number: 108, name: "Al-Kausar", englishNameTranslation: "Nikmat yang Berlimpah", numberOfAyahs: 3, arabicName: "الكوثر" },
  { number: 109, name: "Al-Kafirun", englishNameTranslation: "Orang-orang Kafir", numberOfAyahs: 6, arabicName: "الكافرون" },
  { number: 110, name: "An-Nasr", englishNameTranslation: "Pertolongan", numberOfAyahs: 3, arabicName: "النصر" },
  { number: 111, name: "Al-Lahab", englishNameTranslation: "Gejolak Api", numberOfAyahs: 5, arabicName: "اللهب" },
  { number: 112, name: "Al-Ikhlas", englishNameTranslation: "Ikhlas", numberOfAyahs: 4, arabicName: "الإخلاص" },
  { number: 113, name: "Al-Falaq", englishNameTranslation: "Subuh", numberOfAyahs: 5, arabicName: "الفلق" },
  { number: 114, name: "An-Nas", englishNameTranslation: "Manusia", numberOfAyahs: 6, arabicName: "الناس" }
];

const MANUAL_AYAT_DATABASE = {
  1: [
    { number: 1, arabic: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ", translation: "Dengan nama Allah Yang Maha Pengasih, Maha Penyayang." },
    { number: 2, arabic: "الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ", translation: "Segala puji bagi Allah, Tuhan seluruh alam." },
    { number: 3, arabic: "الرَّحْمَٰنِ الرَّحِيمِ", translation: "Yang Maha Pengasih, Maha Penyayang." },
    { number: 4, arabic: "مَالِكِ يَوْمِ الدِّينِ", translation: "Pemilik hari pembalasan." },
    { number: 5, arabic: "إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ", translation: "Hanya kepada Engkau kami menyembah dan hanya kepada Engkau kami memohon pertolongan." },
    { number: 6, arabic: "اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ", translation: "Tunjukilah kami jalan yang lurus." },
    { number: 7, arabic: "صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ", translation: "(Yaitu) jalan orang-orang yang telah Engkau beri nikmat kepadanya; bukan (jalan) mereka yang dimurkai, dan bukan (pula jalan) mereka yang sesat." }
  ],
    2: [
    { number: 1, arabic: "الم", translation: "Alif Lam Mim." },
    { number: 2, arabic: "ذَٰلِكَ الْكِتَابُ لَا رَيْبَ ۛ فِيهِ ۛ هُدًى لِلْمُتَّقِينَ", translation: "Kitab (Al-Qur'an) ini tidak ada keraguan padanya; petunjuk bagi mereka yang bertakwa." },
    { number: 3, arabic: "الَّذِينَ يُؤْمِنُونَ بِالْغَيْبِ وَيُقِيمُونَ الصَّلَاةَ وَمِمَّا رَزَقْنَاهُمْ يُنفِقُونَ", translation: "Yaitu mereka yang beriman kepada yang ghaib, yang mendirikan salat, dan yang menginfakkan sebagian rezeki yang Kami berikan kepada mereka." },
    { number: 4, arabic: "وَالَّذِينَ يُؤْمِنُونَ بِمَا أُنزِلَ إِلَيْكَ وَمَا أُنزِلَ مِنْ قَبْلِكَ وَبِالْآخِرَةِ هُمْ يُوقِنُونَ", translation: "Dan mereka yang beriman kepada Al-Qur'an yang telah diturunkan kepadamu, dan Al-Qur'an yang telah diturunkan sebelum kamu, serta mereka yakin akan adanya (kehidupan) akhirat." },
    { number: 5, arabic: "أُو۟لَٰٓئِكَ عَلَىٰ هُدًى مِّن رَّبِّهِمْ ۖ وَأُو۟لَٰٓئِكَ هُمُ الْمُفْلِحُونَ", translation: "Mereka itulah yang mendapat petunjuk dari Tuhan mereka, dan merekalah orang-orang yang beruntung." },
    { number: 6, arabic: "إِنَّ الَّذِينَ كَفَرُوا سَوَاءٌ عَلَيْهِمْ أَأَنذَرْتَهُمْ أَمْ لَمْ تُنذِرْهُمْ لَا يُؤْمِنُونَ", translation: "Sesungguhnya orang-orang yang kufur itu sama saja bagi mereka, apakah engkau (Nabi Muhammad) beri peringatan atau tidak engkau beri peringatan, mereka tidak akan beriman." },
    { number: 7, arabic: "خَتَمَ اللَّهُ عَلَىٰ قُلُوبِهِمْ وَعَلَىٰ سَمْعِهِمْ ۖ وَعَلَىٰٓ أَبْصَارِهِمْ غِشَاوَةٌ ۖ وَلَهُمْ عَذَابٌ عَظِيمٌ", translation: "Allah telah mengunci hati dan pendengaran mereka, dan penglihatan mereka ditutup. Dan bagi mereka siksa yang amat besar." },
    { number: 8, arabic: "وَمِنَ النَّاسِ مَن يَقُولُ آمَنَّا بِاللَّهِ وَبِالْيَوْمِ الْآخِرِ وَمَا هُم بِمُؤْمِنِينَ", translation: "Di antara manusia ada yang mengatakan, \"Kami beriman kepada Allah dan hari akhir,\" padahal mereka itu sebenarnya bukan orang-orang yang beriman." },
    { number: 9, arabic: "يُخَادِعُونَ اللَّهَ وَالَّذِينَ آمَنُوا ۖ وَمَا يَخْدَعُونَ إِلَّا أَنفُسَهُمْ ۖ وَمَا يَشْعُرُونَ", translation: "Mereka hendak menipu Allah dan orang-orang yang beriman, padahal mereka hanya menipu diri mereka sendiri, sedang mereka tidak sadar." },
    { number: 10, arabic: "فِي قُلُوبِهِمْ مَرَضٌ ۖ فَزَادَهُمُ اللَّهُ مَرَضًا ۖ وَلَهُمْ عَذَابٌ أَلِيمٌ بِمَا كَانُوا يَكْذِبُونَ", translation: "Di dalam hati mereka ada penyakit, lalu Allah menambah penyakitnya itu; dan bagi mereka siksa yang pedih, karena mereka selalu berdusta." },
    { number: 11, arabic: "وَإِذَا قِيلَ لَهُمْ لَا تُفْسِدُوا فِي الْأَرْضِ قَالُوا إِنَّمَا نَحْنُ مُصْلِحُونَ", translation: "Dan apabila dikatakan kepada mereka, \"Janganlah kamu membuat kerusakan di muka bumi,\" mereka menjawab, \"Sesungguhnya kami adalah orang-orang yang memperbaiki.\" " },
    { number: 12, arabic: "أَلَا إِنَّهُمْ هُمُ الْمُفْسِدُونَ وَلَٰكِن لَا يَشْعُرُونَ", translation: "Ketahuilah, sesungguhnya merekalah orang-orang yang membuat kerusakan, tetapi mereka tidak sadar." },
    { number: 13, arabic: "وَإِذَا قِيلَ لَهُمْ آمِنُوا كَمَا آمَنَ النَّاسُ قَالُوا أَنُؤْمِنُ كَمَا آمَنَ السُّفَهَاءُ ۗ أَلَا إِنَّهُمْ هُمُ السُّفَهَاءُ وَلَٰكِن لَا يَعْلَمُونَ", translation: "Dan apabila dikatakan kepada mereka, \"Berimanlah kamu sebagaimana orang-orang lain telah beriman,\" mereka menjawab, \"Apakah kami akan beriman sebagaimana orang-orang bodoh itu telah beriman?\" Ketahuilah, sesungguhnya merekalah orang-orang yang bodoh, tetapi mereka tidak tahu." },
    { number: 14, arabic: "وَإِذَا لَقُوا الَّذِينَ آمَنُوا قَالُوا آمَنَّا وَإِذَا خَلَوْا إِلَىٰ شَيَاطِينِهِمْ قَالُوا إِنَّا مَعَكُمْ إِنَّمَا نَحْنُ مُسْتَهْزِئُونَ", translation: "Dan apabila mereka bertemu dengan orang-orang yang beriman, mereka mengatakan, \"Kami telah beriman,\" tetapi apabila mereka kembali kepada setan-setan mereka, mereka mengatakan, \"Sesungguhnya kami bersama kamu; kami hanyalah berolok-olok.\" " },
    { number: 15, arabic: "اللَّهُ يَسْتَهْزِئُ بِهِمْ وَيَمُدُّهُمْ فِي طُغْيَانِهِمْ يَعْمَهُونَ", translation: "Allah akan mengejek mereka dan membiarkan mereka dalam kesesatan mereka, berjalan lumpuh." },
    { number: 16, arabic: "أُو۟لَٰٓئِكَ الَّذِينَ اشْتَرَوُا الضَّلَالَةَ بِالْهُدَىٰ فَمَا رَبِحَتْ تِجَارَتُهُمْ وَمَا كَانُوا مُهْتَدِينَ", translation: "Mereka itulah orang-orang yang membeli kesesatan dengan petunjuk, maka tidaklah untung perdagangan mereka dan tidaklah mereka mendapat petunjuk." },
    { number: 17, arabic: "مَثَلُهُمْ كَمَثَلِ الَّذِي اسْتَوْقَدَ نَارًا فَلَمَّا أَضَاءَتْ مَا حَوْلَهُ ذَهَبَ اللَّهُ بِنُورِهِمْ وَتَرَكَهُمْ فِي ظُلُمَاتٍ لَا يُبْصِرُونَ", translation: "Perumpamaan mereka adalah seperti orang yang menyalakan api, lalu ketika api itu menerangi sekelilingnya, Allah memadamkan cahaya mereka dan membiarkan mereka dalam kegelapan, sehingga mereka tidak dapat melihat." },
    { number: 18, arabic: "صُمٌّ بُكْمٌ عُمْيٌ فَهُمْ لَا يَرْجِعُونَ", translation: "Mereka tuli, bisu, dan buta, maka mereka tidak akan kembali (ke jalan yang benar). " },
    { number: 19, arabic: "أَوْ كَصَيِّبٍ مِّنَ السَّمَاءِ فِيهِ ظُلُمَاتٌ وَرَعْدٌ وَبَرْقٌ يَجْعَلُونَ أَصَابِعَهُمْ فِي آذَانِهِمْ مِنَ الصَّوَاعِقِ حَذَرَ الْمَوْتِ ۖ وَاللَّهُ مُحِيطٌ بِالْكافِرِينَ", translation: "Atau (perumpamaan mereka) seperti hujan lebat dari langit, di dalamnya ada kegelapan, guntur, dan kilat. Mereka memasukkan jari-jari mereka ke dalam telinga mereka karena takut akan petir itu, sedang Allah meliputi orang-orang kafir."},
    { number: 20, arabic: "يَكَادُ الْبَرْقُ يَخْطَفُ اَبْصَارَهُمْۗ كُلَّمَآ اَضَاۤءَ لَهُمْ مَّشَوْا فِيْهِۙ وَاِذَآ اَظْلَمَ عَلَيْهِمْ قَامُوْاۗوَلَوْ شَاۤءَ اللّٰهُ لَذَهَبَ بِسَمْعِهِمْ وَاَبْصَارِهِمْۗ اِنَّ اللّٰهَ عَلٰى كُلِّ شَيْءٍ قَدِيْرٌ ", translation: "Hampir saja kilat itu menyambar penglihatan mereka. Setiap kali (kilat itu) menyinari, mereka berjalan di bawah (sinar) itu. Apabila gelap menerpa mereka, mereka berdiri (tidak bergerak). Sekiranya Allah menghendaki, niscaya Dia menghilangkan pendengaran dan penglihatan mereka. Sesungguhnya Allah Mahakuasa atas segala sesuatu."},
    { number: 21, arabic: "يٰٓاَيُّهَا النَّاسُ اعْبُدُوْا رَبَّكُمُ الَّذِيْ خَلَقَكُمْ وَالَّذِيْنَ مِنْ قَبْلِكُمْ لَعَلَّكُمْ تَتَّقُوْنَۙ", translation: "Wahai manusia, sembahlah Tuhanmu yang telah menciptakan kamu dan orang-orang yang sebelum kamu agar kamu bertakwa." },
    { number: 22, arabic: "الَّذِيْ جَعَلَ لَكُمُ الْاَرْضَ فِرَاشًا وَّالسَّمَاۤءَ بِنَاۤءًۖ وَّاَنْزَلَ مِنَ السَّمَاۤءِ مَاۤءًفَاَخْرَجَ بِهٖ مِنَ الثَّمَرٰتِ رِزْقًا لَّكُمْۚ فَلَا تَجْعَلُوْا لِلّٰهِ اَنْدَادًا وَّاَنْتُمْ تَعْلَمُوْنَ ", translation: "(Dialah) yang menjadikan bagimu bumi (sebagai) hamparan dan langit sebagai atap, dan Dialah yang menurunkan air (hujan) dari langit, lalu Dia menghasilkan dengan (hujan) itu buah-buahan sebagai rezeki untuk kamu. Oleh karena itu, janganlah kamu mengadakan tandingan-tandingan bagi Allah, padahal kamu mengetahui." },
    { number: 23, arabic: "وَإِنْ كُنْتُمْ فِيْ رَيْبٍ مِّمَّا نَزَّلْنَا عَلَىٰ عَبْدِنَا فَأْتُوا بِسُورَةٍ مِّنْ مِّثْلِهِۙ وَادْعُوا شُهَدَاءَكُمْ مِنْ دُونِ اللّٰهِ إِنْ كُنْتُمْ صَادِقِينَ ", translation: "Jika kamu (tetap) dalam keraguan tentang apa (Al-Qur’an) yang Kami turunkan kepada hamba Kami (Nabi Muhammad), buatlah satu surah yang semisal dengannya dan ajaklah penolong-penolongmu selain Allah, jika kamu orang-orang yang benar."},
    { number: 24, arabic: "فَاِنْ لَّمْ تَفْعَلُوْا وَلَنْ تَفْعَلُوْا فَاتَّقُوا النَّارَ الَّتِيْ وَقُوْدُهَا النَّاسُ وَالْحِجَارَةُۖ اُعِدَّتْ لِلْكٰفِرِيْنَ ", translation: "Jika kamu tidak (mampu) membuat(-nya) dan (pasti) kamu tidak akan (mampu) membuat(-nya), takutlah pada api neraka yang bahan bakarnya adalah manusia dan batu yang disediakan bagi orang-orang kafir."},
    { number: 25, arabic: "وَبَشِّرِ الَّذِيْنَ اٰمَنُوْا وَعَمِلُوا الصّٰلِحٰتِ اَنَّ لَهُمْ جَنّٰتٍ تَجْرِيْ مِنْ تَحْتِهَا الْاَنْهٰرُۗ كُلَّمَا رُزِقُوْا مِنْهَا مِنْ ثَمَرَةٍ رِّزْقًاۙ قَالُوْا هٰذَا الَّذِيْ رُزِقْنَا مِنْ قَبْلُ وَاُتُوْا بِهٖمُتَشَابِهًاۗ وَلَهُمْ فِيْهَآ اَزْوَاجٌ مُّطَهَّرَةٌ وَّهُمْ فِيْهَا خٰلِدُوْنَ ", translation: "Sampaikanlah kabar gembira kepada orang-orang yang beriman dan beramal saleh bahwa untuk mereka (disediakan) surga-surga yang di bawahnya mengalir sungai-sungai. Setiap kali diberi rezeki buah-buahan darinya, mereka berkata, “Inilah rezeki yang diberikan kepada kami sebelumnya.” Mereka telah diberi (buah-buahan) yang serupa dan di sana mereka (memperoleh) pasangan-pasangan yang disucikan. Mereka kekal di dalamnya."},
    { number: 26, arabic: " اِنَّ اللّٰهَ لَا يَسْتَحْيٖٓ اَنْ يَّضْرِبَ مَثَلًا مَّا بَعُوْضَةً فَمَا فَوْقَهَاۗ فَاَمَّا الَّذِيْنَ اٰمَنُوْا فَيَعْلَمُوْنَ اَنَّهُ الْحَقُّ مِنْ رَّبِّهِمْۚ وَاَمَّا الَّذِيْنَ كَفَرُوْا فَيَقُوْلُوْنَ مَاذَآ اَرَادَ اللّٰهُ بِهٰذَا مَثَلًاۘ يُضِلُّ بِهٖ كَثِيْرًا وَّيَهْدِيْ بِهٖ كَثِيْرًاۗ وَمَا يُضِلُّ بِهٖٓ اِلَّا الْفٰسِقِيْنَۙ ", translation: "Sesungguhnya Allah tidak segan membuat perumpamaan seekor nyamuk atau yang lebih kecil daripada itu. Adapun orang-orang yang beriman mengetahui bahwa itu kebenaran dari Tuhannya. Akan tetapi, orang-orang kafir berkata, “Apa maksud Allah dengan perumpamaan ini?” Dengan (perumpamaan) itu banyak orang yang disesatkan-Nya. Dengan itu pula banyak orang yang diberi-Nya petunjuk. Namun, tidak ada yang Dia sesatkan dengan (perumpamaan) itu, selain orang-orang fasik," },
    { number: 27, arabic: "الَّذِيْنَ يَنْقُضُوْنَ عَهْدَ اللّٰهِ مِنْۢ بَعْدِ مِيْثَاقِهٖۖ وَيَقْطَعُوْنَ مَآ اَمَرَ اللّٰهُ بِهٖٓ اَنْ يُّوْصَلَ وَيُفْسِدُوْنَ فِى الْاَرْضِۗ اُولٰۤىِٕكَ هُمُ الْخٰسِرُوْنَ", translation: "(yaitu) orang-orang yang melanggar perjanjian Allah setelah (perjanjian) itu diteguhkan, memutuskan apa yang diperintahkan Allah untuk disambungkan (silaturahmi), dan berbuat kerusakan di bumi. Mereka itulah orang-orang yang rugi." },
    { number: 28, arabic: "كَيْفَ تَكْفُرُوْنَ بِاللّٰهِ وَكُنْتُمْ اَمْوَاتًا فَاَحْيَاكُمْۚ ثُمَّ يُمِيْتُكُمْ ثُمَّ يُحْيِيْكُمْ ثُمَّ اِلَيْهِتُرْجَعُوْنَ", translation: "Bagaimana kamu ingkar kepada Allah, padahal kamu (tadinya) mati, lalu Dia menghidupkan kamu, kemudian Dia akan mematikan kamu, Dia akan menghidupkan kamu kembali, dan kepada-Nyalah kamu dikembalikan?."},
    { number: 29, arabic: "هُوَ الَّذِيْ خَلَقَ لَكُمْ مَا فِى الْاَرْضِ جَمِيْعًا ثُمَّ اسْتَوٰىٓ اِلَى السَّمَاۤءِ فَسَوّٰىهُنَّ سَبْعَ سَمٰوٰتٍۖ وَهُوَ بِكُلِّ شَيْءٍ عَلِيْمٌ", translation: "Dialah (Allah) yang menciptakan segala yang ada di bumi untukmu, kemudian Dia menuju ke (penciptaan) langit, lalu Dia menyempurnakannya menjadi tujuh langit. Dia Maha Mengetahui segala sesuatu."},
    { number: 30, arabic: "وَاِذْ قَالَ رَبُّكَ لِلْمَلٰۤىِٕكَةِ ِانِّيْ جَاعِلٌ فِى الْاَرْضِ خَلِيْفَةًۗ قَالُوْٓا اَتَجْعَلُ فِيْهَا مَنْ يُّفْسِدُ فِيْهَا وَيَسْفِكُ الدِّمَاۤءَۚ وَنَحْنُ نُسَبِّحُ بِحَمْدِكَ وَنُقَدِّسُ لَكَۗ قَالَ اِنِّيْٓ اَعْلَمُ مَا لَا تَعْلَمُوْنَ", translation: "(Ingatlah) ketika Tuhanmu berfirman kepada para malaikat, “Aku hendak menjadikan khalifah di bumi.” Mereka berkata, “Apakah Engkau hendak menjadikan orang yang merusak dan menumpahkan darah di sana, sedangkan kami bertasbih memuji-Mu dan menyucikan nama-Mu?” Dia berfirman, “Sesungguhnya Aku mengetahui apa yang tidak kamu ketahui.”"},
    { number: 31, arabic: "وَعَلَّمَ اٰدَمَ الْاَسْمَاۤءَ كُلَّهَا ثُمَّ عَرَضَهُمْ عَلَى الْمَلٰۤىِٕكَةِ فَقَالَ اَنْۢبِـُٔوْنِيْ بِاَسْمَاۤءِ هٰٓؤُلَاۤءِ اِنْ كُنْتُمْ صٰدِقِيْنَ", translation: "Dia mengajarkan kepada Adam nama-nama (benda) seluruhnya, kemudian Dia memperlihatkannya kepada para malaikat, seraya berfirman, “Sebutkan kepada-Ku nama-nama (benda) ini jika kamu benar!”" },
    { number: 32, arabic: "قَالُوْٓا سُبْحَانَكَ لَا عِلْمَ لَنَا إِلَّا مَا عَلَّمْتَنَاۖ إِنَّكَ أَنْتَ الْعَلِيْمُ الْحَكِيمُ", translation: "Mereka menjawab, “Maha Suci Engkau, kami tidak mempunyai pengetahuan kecuali apa yang Engkau ajarkan kepada kami. Sesungguhnya Engkaulah Maha Mengetahui lagi Maha Bijaksana.”" },
    { number: 33, arabic: "قَالَ يٰٓاَدَمُ اَنْبِئْهُمْ بِاَسْمَاۤءِهِمْۖ فَلَمَّا اَنْبَاۤهُمْ بِاَسْمَاۤءِهِمْ قَالَ أَلَمْ أَقُل لَّكُمْ إِنِّيْٓ أَعْلَمُ غَيْبَ السَّمٰوٰتِ وَالْاَرْضِ وَأَعْلَمُ مَا تُبْدُونَ وَمَا كُنْتُمْ تَكْتُمُونَ", translation: "Dia (Allah) berfirman, “Wahai Adam, beri tahukanlah kepada mereka nama-nama benda itu!” Setelah dia (Adam) menyebutkan nama-nama itu, Dia berfirman, “Bukankah telah Kukatakan kepadamu bahwa Aku mengetahui rahasia langit dan bumi, dan Aku mengetahui apa yang kamu nyatakan dan apa yang selalu kamu sembunyikan?."},
    { number: 34, arabic: "وَإِذْ قُلْنَا لِلْمَلٰۤىِٕكَةِ اسْجُدُوا لِآدَمَ فَسَجَدُوْا إِلَّا إِبْلِيْسَ أَبَىٰ وَاسْتَكْبَرَ وَكَانَ مِنَ الْكَافِرِينَ", translation: "Dan (ingatlah) ketika Kami berfirman kepada para malaikat, “Sujudlah kamu kepada Adam,” maka mereka pun sujud kecuali Iblis. Dia menolak dan menyombongkan diri, dan dia termasuk golongan orang-orang kafir." },
    { number: 35, arabic: "وَقُلْنَا يٰٓاَدَمُ اسْكُنْ أَنْتَ وَزَوْجُكَ الْجَنَّةَ وَكُلَا مِنْهَا رَغَدًا حَيْثُ شِئْتُمَا وَلَا تَقْرَبَا هٰذِهِ الشَّجَرَةَ فَتَكُونَا مِنَ الظَّالِمِينَ", translation: "Dan Kami berfirman, “Wahai Adam, tinggallah kamu dan istrimu di surga, dan makanlah (dari) makanan yang banyak di sana sesuka hati kamu berdua, tetapi janganlah kamu mendekati pohon ini, nanti kamu berdua termasuk orang-orang yang zalim.”" },
    { number: 36, arabic: "فَأَزَلَّهُمَا الشَّيْطَانُ عَنْهَا فَأَخْرَجَهُمَا مِمَّا كَانَا فِيهِۖ وَقُلْنَا اهْبِطُوا بَعْضُكُمْ لِبَعْضٍ عَدُوٌّۖ وَلَكُمْ فِي الْأَرْضِ مُسْتَقَرٌّ وَلَهُمْ فِي الْأَرْضِ مُتَعٌ وَلِلظَّالِمِينَ عَذَابٌ أَلِيمٌ", translation: "Maka keduanya digoda oleh setan dari pohon itu, lalu keduanya pun memakan (buah) dari pohon itu. Maka Allah berfirman, “Turunlah kamu sekalian (dari surga), sebagian kamu menjadi musuh bagi sebagian yang lain. Di bumi itu kamu akan mendapat tempat tinggal dan kesenangan sampai waktu yang ditentukan. Kemudian di bumi itu pula kamu akan dibangkitkan.”" },
    { number: 37, arabic: "فَتَلَقَّىٰٓ آدَمُ مِنْ رَبِّهِ كَلِمَاتٍ فَتَابَ عَلَيْهِۖ إِنَّهُ هُوَ التَّوَّابُ الرَّحِيمُ", translation: "Kemudian Adam menerima beberapa kata dari Tuhannya, lalu Allah menerima taubatnya. Sesungguhnya Dia adalah Maha Penerima Taubat lagi Maha Penyayang." },
    { number: 38, arabic: "قُلْنَا اهْبِطُوا مِنْهَا جَمِيعًاۖ فَلَمَّا هَبَطُوا قُلْنَا لِلْمَلٰۤىِٕكَةِ اسْجُدُوا لِإِبْلِيْسَ فَسَجَدُوْا إِلَّا إِبْلِيْسَ أَبَىٰ وَكَانَ مِنَ الْكَافِرِينَ", translation: "Kami berfirman, “Turunlah kamu sekalian dari surga.” Maka ketika mereka turun, Kami berfirman kepada para malaikat, “Sujudlah kamu kepada Iblis,” maka mereka pun sujud kecuali Iblis. Dia menolak dan termasuk golongan orang-orang kafir." },
    { number: 39, arabic: "وَٱلَّذِينَ كَفَرُوا۟ وَكَذَّبُوا۟ بِـَٔايَٰتِنَآ أُو۟لَٰٓئِكَ أَصْحَٰبُ ٱلنَّارِ ۖ هُمْ فِيهَا خَٰلِدُونَ", translation: "(Sementara itu,) orang-orang yang mengingkari dan mendustakan ayat-ayat Kami, mereka itulah penghuni neraka. Mereka kekal di dalamnya."},
    { number: 40, arabic: "يٰبَنِيْٓ اِسْرَاۤءِيْلَ اذْكُرُوْا نِعْمَتِيَ الَّتِيْٓ اَنْعَمْتُ عَلَيْكُمْ وَاَوْفُوْا بِعَهْدِيْٓ اُوْفِ بِعَهْدِكُمْۚ وَاِيَّايَ فَارْهَبُوْنِ", translation: "niscaya Aku penuhi janji-Ku kepadamu. Hanya kepada-Ku hendaknya kamu takut."},
    { number: 41, arabic: "وَاٰمِنُوْا بِمَآ اَنْزَلْتُ مُصَدِّقًا لِّمَا مَعَكُمْ وَلَا تَكُوْنُوْٓا اَوَّلَ كَافِرٍ ۢ بِهٖۖ وَلَا تَشْتَرُوْا بِاٰيٰتِيْ ثَمَنًا قَلِيْلًاۖ وَّاِيَّايَ فَاتَّقُوْنِ", translation: "Berimanlah kamu kepada apa (Al-Qur’an) yang telah Aku turunkan sebagai pembenar bagi apa yang ada pada kamu (Taurat) dan janganlah kamu menjadi orang yang pertama kafir kepadanya. Janganlah kamu menukarkan ayat-ayat-Ku dengan harga murah dan bertakwalah hanya kepada-Ku."},
    { number: 42, arabic: "وَلَا تَلْبِسُوا الْحَقَّ بِالْبَاطِلِ وَتَكْتُمُوا الْحَقَّ وَاَنْتُمْ تَعْلَمُوْنَ", translation: "Janganlah kamu campuradukkan kebenaran dengan kebatilan dan (jangan pula) kamu sembunyikan kebenaran, sedangkan kamu mengetahui(-nya)." },
    { number: 43, arabic: "وَاَقِيْمُوا الصَّلٰوةَ وَاٰتُوا الزَّكٰوةَ وَارْكَعُوْا مَعَ الرّٰكِعِيْنَ", translation: "Tegakkanlah salat, tunaikanlah zakat, dan rukuklah beserta orang-orang yang rukuk."},
    { number: 44, arabic: "اَتَأْمُرُوْنَ النَّاسَ بِالْبِرِّ وَتَنْسَوْنَ اَنْفُسَكُمْ وَاَنْتُمْ تَتْلُوْنَ الْكِتٰبَۗ اَفَلَا تَعْقِلُوْنَ", translation: "Mengapa kamu menyuruh orang lain untuk (mengerjakan) kebajikan, sedangkan kamu melupakan dirimu sendiri, padahal kamu membaca suci (Taurat)? Tidakkah kamu mengerti?"},
    { number: 45, arabic: "وَاسْتَعِيْنُوْا بِالصَّبْرِ وَالصَّلٰوةِۗ وَاِنَّهَا لَكَبِيْرَةٌ اِلَّا عَلَى الْخٰشِعِيْنَۙ", translation: "Dan mohonlah pertolongan dengan sabar dan salat. Dan sesungguhnya itu sungguh berat, kecuali bagi orang-orang yang khusyuk." },
    { number: 46, arabic: "الَّذِيْنَ يَظُنُّوْنَ اَنَّهُمْ مُلٰقُوْا رَبِّهِمْ وَانَّهُمْ اِلَيْهِ رَاجِعُوْنَ", translation: "Yaitu orang-orang yang yakin bahwa mereka akan menemui Tuhan mereka dan bahwa mereka akan kembali kepada-Nya." },
    { number: 47, arabic: "يٰبَنِيْٓ اِسْرَاۤءِيْلَ اذْكُرُوْا نِعْمَتِيَ الَّتِيْٓ اَنْعَمْتُ عَلَيْكُمْ وَاَوْفُوْا بِعَهْدِيْٓ اُوْفِ بِعَهْدِكُمْۚ وَاِيَّايَ فَارْهَبُوْنِ", translation: "niscaya Aku penuhi janji-Ku kepadamu. Hanya kepada-Ku hendaknya kamu takut." },
    { number: 48, arabic: "وَاتَّقُوْا يَوْمًا لَّا تَجْزِيْ نَفْسٌ عَنْ نَّفْسٍ شَيْـًٔا وَّلَا يُقْبَلُ مِنْهَا شَفَاعَةٌ وَّلَا يُؤْخَذُ مِنْهَا عَدْلٌ وَّلَا هُمْ يُنْصَرُوْنَ ", translation: "Takutlah kamu pada suatu hari (kiamat) yang seseorang tidak dapat membela orang lain sedikit pun, syafaat dan tebusan apa pun darinya tidak diterima, dan mereka tidak akan ditolong."},
    { number: 49, arabic: "وَاِذْ نَجَّيْنٰكُمْ مِّنْ اٰلِ فِرْعَوْنَ يَسُوْمُوْنَكُمْ سُوْۤءَ الْعَذَابِ يُذَبِّحُوْنَ اَبْنَاۤءَكُمْ وَيَسْتَحْيُوْنَ نِسَاۤءَكُمْۗ وَفِيْ ذٰلِكُمْ بَلَاۤءٌ مِّنْ رَّبِّكُمْ عَظِيْمٌ", translation: "(Ingatlah) ketika Kami menyelamatkan kamu dari (Fir‘aun dan) pengikut-pengikut Fir‘aun. Mereka menimpakan siksaan yang sangat berat kepadamu. Mereka menyembelih anak-anak laki-lakimu dan membiarkan hidup anak-anak perempuanmu. Pada yang demikian terdapat cobaan yang sangat besar dari Tuhanmu." },
    { number: 50, arabic: "وَاِذْ فَرَقْنَا بِكُمُ الْبَحْرَ فَاَنْجَيْنٰكُمْ وَاَغْرَقْنَآ اٰلَ فِرْعَوْنَ وَاَنْتُمْ تَنْظُرُوْنَ", translation: "(Ingatlah) ketika Kami membelah laut untukmu, lalu Kami menyelamatkanmu dan menenggelamkan (Fir‘aun dan) pengikut-pengikut Fir‘aun, sedangkan kamu menyaksikan(-nya)."},
    { number: 51, arabic: "وَاِذْ وٰعَدْنَا مُوْسٰىٓ اَرْبَعِيْنَ لَيْلَةً ثُمَّ اتَّخَذْتُمُ الْعِجْلَ مِنْۢ بَعْدِهٖ وَاَنْتُمْ ظٰلِمُوْنَ", translation: "(Ingatlah) ketika Kami menjanjikan (petunjuk Taurat) kepada Musa (melalui munajat selama) empat puluh malam. Kemudian, kamu (Bani Israil) menjadikan (patung) anak sapi (sebagai sembahan) setelah (kepergian)-nya, dan kamu (menjadi) orang-orang zalim." },
    { number: 52, arabic: "ثُمَّ عَفَوْنَا عَنْكُمْ مِّنْۢ بَعْدِ ذٰلِكَ لَعَلَّكُمْ تَشْكُرُوْنَ", translation: "Setelah itu, Kami memaafkan kamu agar kamu bersyukur." },
    { number: 53, arabic: "وَاِذْ اٰتَيْنَا مُوْسَى الْكِتٰبَ وَالْفُرْقَانَ لَعَلَّكُمْ تَهْتَدُوْنَ", translation: "(Ingatlah) ketika Kami memberikan kitab (Taurat) dan furqān kepada Musa agar kamu memperoleh petunjuk." },
    { number: 54, arabic: "وَاِذْ قَالَ مُوْسٰى لِقَوْمِهٖ يٰقَوْمِ اِنَّكُمْ ظَلَمْتُمْ اَنْفُسَكُمْ بِاتِّخَاذِكُمُ الْعِجْلَ فَتُوْبُوْٓا اِلٰى بَارِىِٕكُمْ فَاقْتُلُوْٓا اَنْفُسَكُمْۗ ذٰلِكُمْ خَيْرٌ لَّكُمْ عِنْدَ بَارِىِٕكُمْۗ فَتَابَ عَلَيْكُمْۗ اِنَّهٗ هُوَ التَّوَّابُ الرَّحِيْمُ", translation: "(Ingatlah) ketika Musa berkata kepada kaumnya, “Wahai kaumku, sesungguhnya kamu telah menzalimi dirimu sendiri dengan menjadikan (patung) anak sapi (sebagai sembahan). Oleh karena itu, bertobatlah kepada Penciptamu dan bunuhlah dirimu. Itu lebih baik bagimu dalam pandangan Penciptamu. Dia akan menerima tobatmu. Sesungguhnya Dialah Yang Maha Penerima Tobat lagi Maha Penyayang.," },
    { number: 55, arabic: "وَاِذْ قُلْتُمْ يٰمُوْسٰى لَنْ نُّؤْمِنَ لَكَ حَتّٰى نَرَى اللّٰهَ جَهْرَةً فَاَخَذَتْكُمُ الصّٰعِقَةُ وَاَنْتُمْ تَنْظُرُوْنَ", translation: "(Ingatlah) ketika kamu berkata, “Wahai Musa, kami tidak akan beriman kepadamu sebelum melihat Allah dengan jelas.” Maka, halilintar menyambarmu dan kamu menyaksikan(-nya). " },
    { number: 56, arabic: "ثُمَّ بَعَثْنٰكُمْ مِّنْۢ بَعْدِ مَوْتِكُمْ لَعَلَّكُمْ تَشْكُرُوْنَ", translation: "Kemudian, Kami membangkitkan kamu setelah kematianmu agar kamu bersyukur." },
    { number: 57, arabic: "  وَظَلَّلْنَا عَلَيْكُمُ الْغَمَامَ وَاَنْزَلْنَا عَلَيْكُمُ الْمَنَّ وَالسَّلْوٰىۗ كُلُوْا مِنْ طَيِّبٰتِ مَا رَزَقْنٰكُمْۗ وَمَا ظَلَمُوْنَا وَلٰكِنْ كَانُوْٓا اَنْفُسَهُمْ يَظْلِمُوْنَ", translation: "Kami menaungi kamu dengan awan dan Kami menurunkan kepadamu manna dan salwa. Makanlah (makanan) yang baik-baik dari rezeki yang telah Kami berikan kepadamu. Mereka tidak menzalimi Kami, tetapi justru merekalah yang menzalimi diri sendiri."},
    { number: 58, arabic: "وَاِذْ قُلْنَا ادْخُلُوْا هٰذِهِ الْقَرْيَةَ فَكُلُوْا مِنْهَا حَيْثُ شِئْتُمْ رَغَدًا وَّادْخُلُوا الْبَابَ سُجَّدًا وَّقُوْلُوْا حِطَّةٌ نَّغْفِرْ لَكُمْ خَطٰيٰكُمْۗ وَسَنَزِيْدُ الْمُحْسِنِيْنَ", translation: "(Ingatlah) ketika Kami berfirman, “Masuklah ke negeri ini (Baitulmaqdis). Lalu, makanlah dengan nikmat (berbagai makanan) yang ada di sana sesukamu. Masukilah pintu gerbangnya sambil membungkuk dan katakanlah, ‘Bebaskanlah kami (dari dosa-dosa kami),’ niscaya Kami mengampuni kesalahan-kesalahanmu. Kami akan menambah (karunia) kepada orang-orang yang berbuat kebaikan.”"},
    { number: 59, arabic: "فَبَدَّلَ ٱلَّذِينَ ظَلَمُوا۟ قَوْلًا غَيْرَ ٱلَّذِى قِيلَ لَهُمْ فَأَنزَلْنَا عَلَى ٱلَّذِينَ ظَلَمُوا۟ رِجْزًا مِّنَ ٱلسَّمَآءِ بِمَا كَانُوا۟ يَفْسُقُونَ", translation: "Lalu, orang-orang yang zalim mengganti perintah dengan (perintah lain) yang tidak diperintahkan kepada mereka. Maka, Kami menurunkan malapetaka dari langit kepada orang-orang yang zalim itu karena mereka selalu berbuat fasik."},
    { number: 60, arabic: "وَاِذِ اسْتَسْقٰى مُوْسٰى لِقَوْمِهٖ فَقُلْنَا اضْرِبْ بِّعَصَاكَ الْحَجَرَۗ فَانْفَجَرَتْ مِنْهُ اثْنَتَا عَشْرَةَ عَيْنًاۗ قَدْ عَلِمَ كُلُّ اُنَاسٍ مَّشْرَبَهُمْۗ كُلُوْا وَاشْرَبُوْا مِنْ رِّزْقِ اللّٰهِ وَلَا تَعْثَوْا فِى الْاَرْضِ مُفْسِدِيْنَ", translation: "((Ingatlah) ketika Musa memohon (curahan) air untuk kaumnya. Lalu, Kami berfirman, “Pukullah batu itu dengan tongkatmu!” Maka, memancarlah darinya (batu itu) dua belas mata air. Setiap suku telah mengetahui tempat minumnya (masing-masing). Makan dan minumlah rezeki (yang diberikan) Allah dan janganlah melakukan kejahatan di bumi dengan berbuat kerusakan."},
    { number: 61, arabic: "وَإِذْ قُلْتُمْ يَٰمُوسَىٰ لَن نَّصْبِرَ عَلَىٰ طَعَامٍ وَٰحِدٍ فَٱدْعُ لَنَا رَبَّكَ يُخْرِجْ لَنَا مِمَّا تُنۢبِتُ ٱلْأَرْضُ مِنۢ بَقْلِهَا وَقِثَّآئِهَا وَفُومِهَا وَعَدَسِهَا وَبَصَلِهَا ۖ قَالَ أَتَسْتَبْدِلُونَ ٱلَّذِى هُوَ أَدْنَىٰ بِٱلَّذِى هُوَ خَيْرٌ ۚ ٱهْبِطُوا۟ مِصْرًا فَإِنَّ لَكُم مَّا سَأَلْتُمْ ۗ وَضُرِبَتْ عَلَيْهِمُ ٱلذِّلَّةُ وَٱلْمَسْكَنَةُ وَبَآءُو بِغَضَبٍ مِّنَ ٱللَّهِ ۗ ذَٰلِكَ بِأَنَّهُمْ كَانُوا۟ يَكْفُرُونَ بِـَٔايَٰتِ ٱللَّهِ وَيَقْتُلُونَ ٱلنَّبِيِّۦنَ بِغَيْرِ ٱلْحَقِّ ۗ ذَٰلِكَ بِمَا عَصَوا۟ وَّكَانُوا۟ يَعْتَدُونَ", translation: "(Ingatlah) ketika kamu berkata, “Wahai Musa, kami tidak tahan hanya (makan) dengan satu macam makanan. Maka, mohonkanlah kepada Tuhanmu untuk kami agar Dia memberi kami apa yang ditumbuhkan bumi, seperti sayur-mayur, mentimun, bawang putih, kacang adas, dan bawang merah.” Dia (Musa) menjawab, “Apakah kamu meminta sesuatu yang buruk sebagai ganti dari sesuatu yang baik? Pergilah ke suatu kota. Pasti kamu akan memperoleh apa yang kamu minta.” Kemudian, mereka ditimpa kenistaan dan kemiskinan, dan mereka (kembali) mendapat kemurkaan dari Allah. Hal itu (terjadi) karena sesungguhnya mereka selalu mengingkari ayat-ayat Allah dan membunuh para nabi tanpa hak (alasan yang benar). Yang demikian itu ditimpakan karena mereka durhaka dan selalu melampaui batas." },   
    { number: 62, arabic: "اِنَّ الَّذِيْنَ اٰمَنُوْا وَالَّذِيْنَ هَادُوْا وَالنَّصٰرٰى وَالصَّابِــِٕيْنَ مَنْ اٰمَنَ بِاللّٰهِ وَالْيَوْمِ الْاٰخِرِ وَعَمِلَ صَالِحًا فَلَهُمْ اَجْرُهُمْ عِنْدَ رَبِّهِمْۚ وَلَا خَوْفٌ عَلَيْهِمْ وَلَا هُمْ يَحْزَنُوْنَ", translation: "Sesungguhnya orang-orang yang beriman, orang-orang Yahudi, orang-orang Nasrani, dan orang-orang Sabiin, siapa saja (di antara mereka) yang beriman kepada Allah dan hari Akhir serta melakukan kebajikan (pasti) mendapat pahala dari Tuhannya, tidak ada rasa takut yang menimpa mereka dan mereka pun tidak bersedih hati." },
    { number: 63, arabic: "وَاِذْ اَخَذْنَا مِيْثَاقَكُمْ وَرَفَعْنَا فَوْقَكُمُ الطُّوْرَۗ خُذُوْا مَآ اٰتَيْنٰكُمْ بِقُوَّةٍ وَّاذْكُرُوْا مَا فِيْهِ لَعَلَّكُمْ تَتَّقُوْنَ", translation: "(Ingatlah) ketika Kami mengambil janjimu dan Kami angkat gunung (Sinai) di atasmu (seraya berfirman), “Pegang teguhlah apa yang telah Kami berikan kepadamu dan ingatlah apa yang ada di dalamnya agar kamu bertakwa.”" },
    { number: 64, arabic: "ثُمَّ تَوَلَّيْتُمْ مِّنْۢ بَعْدِ ذٰلِكَ فَلَوْلَا فَضْلُ اللّٰهِ عَلَيْكُمْ وَرَحْمَتُهٗ لَكُنْتُمْ مِّنَ الْخٰسِرِيْنَ", translation: "Setelah itu, kamu berpaling. Maka, seandainya bukan karena karunia Allah dan rahmat-Nya kepadamu, pasti kamu termasuk orang yang rugi." },
    { number: 65, arabic: "وَلَقَدْ عَلِمْتُمُ الَّذِيْنَ اعْتَدَوْا مِنْكُمْ فِى السَّبْتِ فَقُلْنَا لَهُمْ كُوْنُوْا قِرَدَةً خٰسِـِٕيْنَ", translation: "Sungguh, kamu benar-benar telah mengetahui orang-orang yang melakukan pelanggaran di antara kamu pada hari Sabat, lalu Kami katakan kepada mereka, “Jadilah kamu kera yang hina!”."},
    { number: 66, arabic: "فَجَعَلْنٰهَا نَكَالًا لِّمَا بَيْنَ يَدَيْهَا وَمَا خَلْفَهَا وَمَوْعِظَةً لِّلْمُتَّقِيْنَ", translation: "Maka, Kami jadikan (yang demikian) itu sebagai peringatan bagi orang-orang pada masa itu dan bagi mereka yang datang kemudian, serta menjadi pelajaran bagi orang-orang yang bertakwa."},
    { number: 67, arabic: "وَاِذْ قَالَ مُوْسٰى لِقَوْمِهٖٓ اِنَّ اللّٰهَ يَأْمُرُكُمْ اَنْ تَذْبَحُوْا بَقَرَةًۗ قَالُوْٓا اَتَتَّخِذُنَا هُزُوًاۗ قَالَ اَعُوْذُ بِاللّٰهِ اَنْ اَكُوْنَ مِنَ الْجٰهِلِيْنَ", translation: "(Ingatlah) ketika Musa berkata kepada kaumnya, “Allah memerintahkan kamu agar menyembelih seekor sapi.” Mereka bertanya, “Apakah engkau akan menjadikan kami sebagai ejekan?” Dia menjawab, “Aku berlindung kepada Allah agar tidak termasuk orang-orang yang jahil.”"},
    { number: 68, arabic: "قَالُوا ادْعُ لَنَا رَبَّكَ يُبَيِّنْ لَّنَا مَا هِيَۗ قَالَ اِنَّهٗ يَقُوْلُ اِنَّهَا بَقَرَةٌ لَّا فَارِضٌ وَّلَا بِكْرٌۗ عَوَانٌۢ بَيْنَ ذٰلِكَۗ فَافْعَلُوْا مَا تُؤْمَرُوْنَ", translation: "Mereka berkata, “Mohonkanlah kepada Tuhanmu untuk kami agar Dia menjelaskan kepada kami tentang (sapi) itu.” Dia (Musa) menjawab, “Dia (Allah) berfirman bahwa sapi itu tidak tua dan tidak muda, (tetapi) pertengahan antara itu. Maka, kerjakanlah apa yang diperintahkan kepadamu.”"},
    { number: 69, arabic: "قَالُوا ادْعُ لَنَا رَبَّكَ يُبَيِّنْ لَّنَا مَا لَوْنُهَاۗ قَالَ اِنَّهٗ يَقُوْلُ اِنَّهَا بَقَرَةٌ صَفْرَاۤءُ فَاقِعٌ لَّوْنُهَا تَسُرُّ النّٰظِرِيْنَ", translation:"Mereka berkata, “Mohonkanlah kepada Tuhanmu untuk kami agar Dia menjelaskan kepada kami apa warnanya.” Dia (Musa) menjawab, “Dia (Allah) berfirman bahwa (sapi) itu adalah sapi yang warnanya kuning tua, yang menyenangkan orang-orang yang memandang(-nya).”"},
    { number: 70, arabic: "قَالُوا ادْعُ لَنَا رَبَّكَ يُبَيِّنْ لَّنَا مَا هِيَۙ اِنَّ الْبَقَرَ تَشٰبَهَ عَلَيْنَاۗ وَاِنَّآ اِنْ شَاۤءَ اللّٰهُ لَمُهْتَدُوْنَ", translation: "Mereka berkata, “Mohonkanlah kepada Tuhanmu untuk kami agar Dia menjelaskan kepada kami tentang (sapi) itu. (Karena) sesungguhnya sapi itu belum jelas bagi kami, dan jika Allah menghendakinya, niscaya kami mendapat petunjuk.”"},
    { number: 71, arabic: "قَالَ اِنَّهٗ يَقُوْلُ اِنَّهَا بَقَرَةٌ لَّا ذَلُوْلٌ تُثِيْرُ الْاَرْضَ وَلَا تَسْقِى الْحَرْثَۚ مُسَلَّمَةٌ لَّاشِيَةَ فِيْهَا ۗ قَالُوا الْـٰٔنَ جِئْتَ بِالْحَقِّ فَذَبَحُوْهَا وَمَا كَادُوْا يَفْعَلُوْنَ", translation: "Dia (Musa) menjawab, “Dia (Allah) berfirman, (sapi) itu adalah sapi betina yang belum pernah dipakai untuk membajak tanah dan tidak (pula) untuk mengairi tanaman, sehat, dan tanpa belang.” Mereka berkata, “Sekarang barulah engkau menerangkan (hal) yang sebenarnya.” Lalu mereka menyembelihnya, dan nyaris mereka tidak melaksanakan (perintah) itu."},
    { number: 72, arabic: "وَإِذْ قَتَلْتُمْ نَفْسًا فَٱدَّٰرَْٰٔتُمْ فِيهَا ۖ وَٱللَّهُ مُخْرِجٌ مَّا كُنتُمْ تَكْتُمُونَ", translation: "(Ingatlah) ketika kamu membunuh seseorang lalu kamu saling tuduh tentang itu. Akan tetapi, Allah menyingkapkan apa yang selalu kamu sembunyikan."},
    { number: 73, arabic: "فَقُلْنَا اضْرِبُوْهُ بِبَعْضِهَاۗ كَذٰلِكَ يُحْيِ اللّٰهُ الْمَوْتٰى وَيُرِيْكُمْ اٰيٰتِهٖ لَعَلَّكُمْ تَعْقِلُوْنَ", translation: "Lalu, Kami berfirman, “Pukullah (mayat) itu dengan bagian dari (sapi) itu!” Demikianlah Allah menghidupkan (orang) yang telah mati, dan Dia memperlihatkan kepadamu tanda-tanda (kekuasaan-Nya) agar kamu mengerti."},
    { number: 74, arabic: "ثُمَّ قَسَتْ قُلُوْبُكُمْ مِّنْۢ بَعْدِ ذٰلِكَ فَهِيَ كَالْحِجَارَةِ اَوْ اَشَدُّ قَسْوَةًۗ وَاِنَّ مِنَ الْحِجَارَةِ لَمَا يَتَفَجَّرُ مِنْهُ الْاَنْهٰرُۗ وَاِنَّ مِنْهَا لَمَا يَشَّقَّقُ فَيَخْرُجُ مِنْهُ الْمَاۤءُۗ وَاِنَّ مِنْهَا لَمَا يَهْبِطُ مِنْ خَشْيَةِ اللّٰهِۗ وَمَا اللّٰهُ بِغَافِلٍ عَمَّا تَعْمَلُوْنَ", translation: "Setelah itu, hatimu menjadi keras sehingga ia (hatimu) seperti batu, bahkan lebih keras. Padahal, dari batu-batu itu pasti ada sungai-sungai yang (airnya) memancar. Ada pula yang terbelah, lalu keluarlah mata air darinya, dan ada lagi yang meluncur jatuh karena takut kepada Allah. Allah tidaklah lengah terhadap apa yang kamu kerjakan."},
    { number: 75, arabic: " اَفَتَطْمَعُوْنَ اَنْ يُّؤْمِنُوْا لَكُمْ وَقَدْ كَانَ فَرِيْقٌ مِّنْهُمْ يَسْمَعُوْنَ كَلَامَ اللّٰهِ ثُمَّ يُحَرِّفُوْنَهٗ مِنْۢ بَعْدِ مَا عَقَلُوْهُ وَهُمْ يَعْلَمُوْ", translation: "Maka, apakah kamu (muslimin) sangat mengharapkan mereka agar percaya kepadamu, sedangkan segolongan mereka mendengar firman Allah lalu mereka mengubahnya setelah memahaminya, padahal mereka mengetahui(-nya)?"},
    { number: 76, arabic: "وَاِذَا لَقُوا الَّذِيْنَ اٰمَنُوْا قَالُوْٓا اٰمَنَّاۚ وَاِذَا خَلَا بَعْضُهُمْ اِلٰى بَعْضٍ قَالُوْٓا اَتُحَدِّثُوْنَهُمْ بِمَا فَتَحَ اللّٰهُ عَلَيْكُمْ لِيُحَاۤجُّوْكُمْ بِهٖ عِنْدَ رَبِّكُمْۗ اَفَلَا تَعْقِلُوْنَ", translation: "Apabila berjumpa dengan orang-orang yang beriman, mereka berkata, “Kami telah beriman.” Akan tetapi, apabila kembali kepada sesamanya, mereka bertanya, “Apakah akan kamu ceritakan kepada mereka apa yang telah diterangkan Allah kepadamu sehingga mereka dapat menyanggah kamu di hadapan Tuhanmu? Apakah kamu tidak mengerti?”"},
    { number: 77, arabic: "اَوَلَا يَعْلَمُوْنَ اَنَّ اللّٰهَ يَعْلَمُ مَا يُسِرُّوْنَ وَمَا يُعْلِنُوْنَ", translation: "Tidakkah mereka tahu bahwa Allah mengetahui apa yang mereka sembunyikan dan apa yang mereka nyatakan?"},
    { number: 78, arabic: "وَمِنْهُمْ اُمِّيُّوْنَ لَا يَعْلَمُوْنَ الْكِتٰبَ اِلَّآ اَمَانِيَّ وَاِنْ هُمْ اِلَّا يَظُنُّوْنَ", translation: "Di antara mereka ada yang umi (buta huruf), tidak memahami Kitab (Taurat), kecuali hanya berangan-angan dan mereka hanya menduga-duga."},
    { number: 79, arabic: "فَوَيْلٌ لِّلَّذِيْنَ يَكْتُبُوْنَ الْكِتٰبَ بِاَيْدِيْهِمْ ثُمَّ يَقُوْلُوْنَ هٰذَا مِنْ عِنْدِ اللّٰهِ لِيَشْتَرُوا بِهِ ثَمَنًا قَلِيْلًاۗ فَوَيْلٌ لَّهُمْ مِّمَّا كَتَبَتْ اَيْدِيْهِمْ وَلَهُمْ عَذَابٌ عَظِيْمٌ", translation: "Maka, celakalah orang-orang yang menulis Kitab dengan tangannya lalu berkata, “Ini dari Allah,” untuk membeli dengan harga yang sedikit. Maka, celakalah mereka atas apa yang ditulis dengan tangan mereka itu, dan celakalah mereka atas apa yang mereka peroleh."},
    { number: 80, arabic: "وَقَالُوْا لَنْ تَمَسَّنَا النَّارُ اِلَّآ اَيَّامًا مَّعْدُوْدَةًۗ قُلْ اَتَّخَذْتُمْ عِنْدَ اللّٰهِ عَهْدًا فَلَنْ يُّخْلِفَ اللّٰهُ عَهْدَهٗٓ اَمْ تَقُوْلُوْنَ عَلَى اللّٰهِ مَا لَا تَعْلَمُوْنَ", translation: "Mereka berkata, “Neraka tidak akan menyentuh kami, kecuali beberapa hari saja.” Katakanlah, “Sudahkah kamu menerima janji dari Allah sehingga Allah tidak akan mengingkari janji-Nya ataukah kamu berkata tentang Allah sesuatu yang tidak kamu ketahui?”"},
    { number: 81, arabic: "بَلٰى مَنْ كَسَبَ سَيِّئَةً وَّاَحَاطَتْ بِهٖ خَطِيْۤــَٔـتُهٗ فَاُولٰۤىِٕكَ اَصْحٰبُ النَّارِۚ هُمْ فِيْهَا خٰلِدُوْنَ", translation: "Bukan demikian! Siapa yang berbuat keburukan dan dosanya telah menenggelamkannya, mereka itulah penghuni neraka. Mereka kekal di dalamnya."},
    { number: 82, arabic: "وَالَّذِيْنَ آمَنُوْا وَعَمِلُوْا الصَّالِحٰتِ أُولٰۤىِٕكَ أَصْحٰبُ الْجَنَّةِۚ هُمْ فِيْهَا خٰلِدُوْنَ", translation: "Dan orang-orang yang beriman dan mengerjakan kebajikan, mereka itulah penghuni surga. Mereka kekal di dalamnya."},
    { number: 83, arabic: "وَاِذْ اَخَذْنَا مِيْثَاقَ بَنِيْٓ اِسْرَاۤءِيْلَ لَا تَعْبُدُوْنَ اِلَّا اللّٰهَ وَبِالْوَالِدَيْنِ اِحْسَانًا وَّذِى الْقُرْبٰى وَالْيَتٰمٰى وَالْمَسٰكِيْنِ وَقُوْلُوْا لِلنَّاسِ حُسْنًا وَّاَقِيْمُوا الصَّلٰوةَ وَاٰتُوا الزَّكٰوةَۗ ثُمَّ تَوَلَّيْتُمْ اِلَّا قَلِيْلًا مِّنْكُمْ وَاَنْتُمْ مُّعْرِضُوْنَ", translation: "(Ingatlah) ketika Kami mengambil perjanjian dari Bani Israil, “Janganlah kamu menyembah selain Allah, dan berbuatbaiklah kepada kedua orang tua, kerabat, anak-anak yatim, dan orang-orang miskin. Selain itu, bertutur katalah yang baik kepada manusia, laksanakanlah salat, dan tunaikanlah zakat.” Akan tetapi, kamu berpaling (mengingkarinya), kecuali sebagian kecil darimu, dan kamu (masih menjadi) pembangkang."},
    { number: 84, arabic: "وَاِذْ اَخَذْنَا مِيْثَاقَكُمْ لَا تَسْفِكُوْنَ دِمَاۤءَكُمْ وَلَا تُخْرِجُوْنَ اَنْفُسَكُمْ مِّنْ دِيَارِكُمْۖ ثُمَّ اَقْرَرْتُمْ وَاَنْتُمْ تَشْهَدُوْنَ", translation: "(Ingatlah) ketika Kami mengambil perjanjianmu (agar) kamu tidak menumpahkan darahmu (membunuh orang) dan mengusir dirimu (saudara sebangsamu) dari kampung halamanmu. Kemudian, kamu berikrar dan bersaksi."},
    { number: 85, arabic: "ثُمَّ اَنْتُمْ هٰٓؤُلَاۤءِ تَقْتُلُوْنَ اَنْفُسَكُمْ وَتُخْرِجُوْنَ فَرِيْقًا مِّنْكُمْ مِّنْ دِيَارِهِمْۖ تَظٰهَرُوْنَ عَلَيْهِمْ بِالْاِثْمِ وَالْعُدْوَانِۗ وَاِنْ يَّأْتُوْكُمْ اُسٰرٰى تُفٰدُوْهُمْ وَهُوَ مُحَرَّمٌ عَلَيْكُمْ اِخْرَاجُهُمْۗ اَفَتُؤْمِنُوْنَ بِبَعْضِ الْكِتٰبِ وَتَكْفُرُوْنَ بِبَعْضٍۚ فَمَا جَزَاۤءُ مَنْ يَّفْعَلُ ذٰلِكَ مِنْكُمْ اِلَّا خِزْيٌ فِى الْحَيٰوةِ الدُّنْيَاۚ وَيَوْمَ الْقِيٰمَةِ يُرَدُّوْنَ اِلٰٓى اَشَدِّ الْعَذَابِۗ وَمَا اللّٰهُ بِغَافِلٍ عَمَّا تَعْمَلُوْنَ", translation: "Kemudian, kamu (Bani Israil) membunuh dirimu (sesamamu) dan mengusir segolongan darimu dari kampung halamannya. Kamu saling membantu (menghadapi) mereka dalam kejahatan dan permusuhan. Jika mereka datang kepadamu sebagai tawanan, kamu tebus mereka, padahal kamu dilarang mengusir mereka. Apakah kamu beriman pada sebagian Kitab (Taurat) dan ingkar pada sebagian (yang lain)? Maka, tidak ada balasan (yang pantas) bagi orang yang berbuat demikian di antaramu, selain kenistaan dalam kehidupan dunia dan pada hari Kiamat mereka dikembalikan pada azab yang paling berat. Allah tidak lengah terhadap apa yang kamu kerjakan."},
    { number: 86, arabic: "أُو۟لَٰٓئِكَ ٱلَّذِينَ ٱشْتَرَوُا۟ ٱلْحَيَوٰةَ ٱلدُّنْيَا بِٱلْءَاخِرَةِ ۖ فَلَا يُخَفَّفُ عَنْهُمُ ٱلْعَذَابُ وَلَا هُمْ يُنصَرُونَ", translation: "Mereka itulah orang-orang yang membeli kehidupan dunia dengan (kehidupan) akhirat. Maka, azabnya tidak akan diringankan dan mereka tidak akan ditolong."},
    { number: 87, arabic: "وَلَقَدْ اٰتَيْنَا مُوْسَى الْكِتٰبَ وَقَفَّيْنَا مِنْۢ بَعْدِهٖ بِالرُّسُلِۖ وَاٰتَيْنَا عِيْسَى ابْنَ مَرْيَمَ الْبَيِّنٰتِ وَاَيَّدْنٰهُ بِرُوْحِ الْقُدُسِۗ اَفَكُلَّمَا جَاۤءَكُمْ رَسُوْلٌۢ بِمَا لَا تَهْوٰىٓ اَنْفُسُكُمُ اسْتَكْبَرْتُمْۚ فَفَرِيْقًا كَذَّبْتُمْ وَفَرِيْقًا تَقْتُلُوْنَ", translation: "Sungguh, Kami benar-benar telah menganugerahkan Kitab (Taurat) kepada Musa dan Kami menyusulkan setelahnya rasul-rasul. Kami juga telah menganugerahkan kepada Isa, putra Maryam, bukti-bukti kebenaran, serta Kami perkuat dia dengan Ruhulkudus (Jibril). Mengapa setiap kali rasul datang kepadamu (membawa) sesuatu (pelajaran) yang tidak kamu inginkan, kamu menyombongkan diri? Lalu, sebagian(-nya) kamu dustakan dan sebagian (yang lain) kamu bunuh?"},
    { number: 88, arabic: "وَقَالُوْا قُلُوْبُنَا غُلْفٌۗ بَلْ لَّعَنَهُمُ اللّٰهُ بِكُفْرِهِمْ فَقَلِيْلًا مَّا يُؤْمِنُوْنَ", translation: "Mereka berkata, “Hati kami tertutup.” Tidak! Allah telah melaknat mereka itu karena keingkaran mereka, tetapi sedikit sekali mereka yang beriman."},
    { number: 89, arbaic: "وَلَمَّا جَاۤءَهُمْ كِتٰبٌ مِّنْ عِنْدِ اللّٰهِ مُصَدِّقٌ لِّمَا مَعَهُمْۙ وَكَانُوْا مِنْ قَبْلُ يَسْتَفْتِحُوْنَ عَلَى الَّذِيْنَ كَفَرُوْاۚ فَلَمَّا جَاۤءَهُمْ مَّا عَرَفُوْا كَفَرُوْا بِهٖۖ فَلَعْنَةُ اللّٰهِ عَلَى الْكٰفِرِيْنَ", translation: "Setelah sampai kepada mereka Kitab (Al-Qur’an) dari Allah yang membenarkan apa yang ada pada mereka, sedangkan sebelumnya mereka memohon kemenangan atas orang-orang kafir, ternyata setelah sampai kepada mereka apa yang telah mereka ketahui itu, mereka mengingkarinya. Maka, laknat Allahlah terhadap orang-orang yang ingkar."},
    { number: 90, arabic: "بِئْسَمَا اشْتَرَوْا بِهٖٓ اَنْفُسَهُمْ اَنْ يَّكْفُرُوْا بِمَآ اَنْزَلَ اللّٰهُ بَغْيًا اَنْ يُّنَزِّلَ اللّٰهُ مِنْ فَضْلِهٖ عَلٰى مَنْ يَّشَاۤءُ مِنْ عِبَادِهٖۚ فَبَاۤءُوْ بِغَضَبٍ عَلٰى غَضَبٍۗ وَلِلْكٰفِرِيْنَ عَذَابٌ مُّهِيْنٌ ", translation: "Buruk sekali (perbuatan) mereka menjual dirinya dengan mengingkari apa yang diturunkan Allah karena dengki bahwa Allah menurunkan karunia-Nya kepada siapa yang Dia kehendaki di antara hamba-hamba-Nya. Oleh karena itu, mereka menanggung kemurkaan demi kemurkaan. Kepada orang-orang kafir (ditimpakan) azab yang menghinakan."},
    { number: 91, arabic: "وَاِذَا قِيْلَ لَهُمْ اٰمِنُوْا بِمَآ اَنْزَلَ اللّٰهُ قَالُوْا نُؤْمِنُ بِمَآ اُنْزِلَ عَلَيْنَا وَيَكْفُرُوْنَ بِمَا وَرَاۤءَهٗ وَهُوَ الْحَقُّ مُصَدِّقًا لِّمَا مَعَهُمْۗ قُلْ فَلِمَ تَقْتُلُوْنَ اَنْۢبِيَاۤءَ اللّٰهِ مِنْ قَبْلُ اِنْ كُنْتُمْ مُّؤْمِنِيْنَ", translation: "Apabila dikatakan kepada mereka, “Berimanlah pada apa yang diturunkan Allah (Al-Qur’an),” mereka menjawab, “Kami beriman pada apa yang diturunkan kepada kami.” Mereka ingkar kepada apa yang setelahnya, padahal (Al-Qur’an) itu adalah kebenaran yang membenarkan apa yang ada pada mereka. Katakanlah (Nabi Muhammad), “Mengapa kamu dahulu membunuh nabi-nabi Allah jika kamu orang-orang mukmin?”"},
    {number: 92, arabic: "وَلَقَدْ جَاۤءَكُمْ مُّوْسٰى بِالْبَيِّنٰتِ ثُمَّ اتَّخَذْتُمُ الْعِجْلَ مِنْۢ بَعْدِهٖ وَاَنْتُمْ ظٰلِمُوْنَ", translation: "Sungguh, Musa benar-benar telah datang kepadamu dengan bukti-bukti kebenaran. Kemudian, kamu mengambil (patung) anak sapi (sebagai sembahan) setelah (kepergian)-nya dan kamu (menjadi) orang-orang zalim."},
    { number: 93, arabic: "وَاِذْ اَخَذْنَا مِيْثَاقَكُمْ وَرَفَعْنَا فَوْقَكُمُ الطُّوْرَۗ خُذُوْا مَآ اٰتَيْنٰكُمْ بِقُوَّةٍ وَّاسْمَعُوْاۗ قَالُوْا سَمِعْنَا وَعَصَيْنَا وَاُشْرِبُوْا فِيْ قُلُوْبِهِمُ الْعِجْلَ بِكُفْرِهِمْۗ قُلْ بِئْسَمَا يَأْمُرُكُمْ بِهٖٓ اِيْمَانُكُمْ اِنْ كُنْتُمْ مُّؤْمِنِيْنَ ", translation: "(Ingatlah) ketika Kami mengambil janjimu dan Kami angkat gunung (Sinai) di atasmu (seraya berfirman), “Pegang teguhlah apa yang Kami berikan kepadamu dan dengarkanlah!” Mereka menjawab, “Kami mendengarkannya, tetapi kami tidak menaatinya.” Diresapkanlah ke dalam hati mereka itu (kecintaan menyembah patung) anak sapi karena kekufuran mereka. Katakanlah, “Sangat buruk apa yang diperintahkan oleh keimananmu kepadamu jika kamu orang-orang mukmin!”"},
    { number: 94, arabic: "قُلْ اِنْ كَانَتْ لَكُمُ الدَّارُ الْاٰخِرَةُ عِنْدَ اللّٰهِ خَالِصَةً مِّنْ دُوْنِ النَّاسِ فَتَمَنَّوُا الْمَوْتَ اِنْ كُنْتُمْ صٰدِقِيْنَ", translation: "Katakanlah (Nabi Muhammad), “Jika negeri akhirat di sisi Allah khusus untukmu, bukan untuk orang lain, mintalah kematian jika kamu orang-orang benar.”"},
    { number: 95, arabic: "وَلَنْ يَّتَمَنَّوْهُ اَبَدًا ۢ بِمَا قَدَّمَتْ اَيْدِيْهِمْۗ وَاللّٰهُ عَلِيْمٌ ۢ بِالظّٰلِمِيْنَ", translation: "Akan tetapi, mereka tidak akan menginginkan kematian itu sama sekali karena (dosa-dosa) yang telah dilakukan oleh tangan-tangan mereka. Allah Maha Mengetahui orang-orang zalim."},
    { number: 96, arabic: "وَلَتَجِدَنَّهُمْ اَحْرَصَ النَّاسِ عَلٰى حَيٰوةٍ ۛوَمِنَ الَّذِيْنَ اَشْرَكُوْا ۛيَوَدُّ اَحَدُهُمْ لَوْ يُعَمَّرُ اَلْفَ سَنَةٍۚ وَمَا هُوَ بِمُزَحْزِحِهٖ مِنَ الْعَذَابِ اَنْ يُّعَمَّرَۗ وَاللّٰهُ بَصِيْرٌۢ بِمَا يَعْمَلُوْنَ", translation: "Engkau (Nabi Muhammad) sungguh-sungguh akan mendapati mereka (orang-orang Yahudi) sebagai manusia yang paling tamak akan kehidupan (dunia), bahkan (lebih tamak) daripada orang-orang musyrik. Tiap-tiap orang (dari) mereka ingin diberi umur seribu tahun, padahal umur panjang itu tidak akan menjauhkan mereka dari azab. Allah Maha Melihat apa yang mereka kerjakan."},
    { number: 97, arabic: "قُلْ مَنْ كَانَ عَدُوًّا لِّجِبْرِيْلَ فَاِنَّهٗ نَزَّلَهٗ عَلٰى قَلْبِكَ بِاِذْنِ اللّٰهِ مُصَدِّقًا لِّمَا بَيْنَ يَدَيْهِ وَهُدًى وَّبُشْرٰى لِلْمُؤْمِنِيْنَ", translation: "Katakanlah (Nabi Muhammad), “Siapa yang menjadi musuh Jibril?” Padahal, dialah yang telah menurunkan (Al-Qur’an) ke dalam hatimu dengan izin Allah sebagai pembenaran terhadap apa (kitab-kitab) yang terdahulu, dan petunjuk serta berita gembira bagi orang-orang beriman.”"},
    { number: 98, arabic: "مَنْ كَانَ عَدُوًّا لِّلّٰهِ وَمَلٰۤىِٕكَتِهٖ وَرُسُلِهٖ وَجِبْرِيْلَ وَمِيْكٰىلَ فَاِنَّ اللّٰهَ عَدُوٌّ لِّلْكٰفِرِيْنَ", translation: "Siapa yang menjadi musuh Allah, malaikat-malaikat-Nya, rasul-rasul-Nya, Jibril, dan Mikail, sesungguhnya Allah adalah musuh orang-orang kafir."},
    { number: 99, arabic: "وَلَقَدْ اَنْزَلْنَآ اِلَيْكَ اٰيٰتٍ ۢ بَيِّنٰتٍۚ وَمَا يَكْفُرُ بِهَآ اِلَّا الْفٰسِقُوْنَ", translation: "Sungguh, Kami benar-benar telah menurunkan ayat-ayat yang jelas kepadamu (Nabi Muhammad), dan tidaklah ada yang mengingkarinya selain orang-orang fasik."},
    { number: 100, arabic: "اَوَكُلَّمَا عٰهَدُوْا عَهْدًا نَّبَذَهٗ فَرِيْقٌ مِّنْهُمْۗ بَلْ اَكْثَرُهُمْ لَا يُؤْمِنُوْنَ", translation: "Mengapa setiap kali mereka mengikat janji, sekelompok mereka melanggarnya? Bahkan, sebagian besar mereka tidak beriman."},
    

  ],
  3: [
    { number: 1, arabic: "الٓمّٓ", translation: "Alif Lam Mim." },
    { number: 2, arabic: "اللّٰهُ لَا إِلٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّوْمُ", translation: "Allah, tidak ada Tuhan (yang berhak disembah) melainkan Dia, Yang Hidup kekal lagi terus menerus mengurus makhluk-Nya." },
    { number: 3, arabic: "نَزَّلَ عَلَيْكَ الْكِتٰبَ بِالْحَقِّ مُصَدِّقًا لِّمَا مَعَكُمْ وَاَنْزَلَ التَّوْرٰىتَ وَالْاِنْجِيْلَ", translation: "Dia menurunkan Al-Qur’an kepadamu dengan membawa kebenaran, membenarkan kitab yang sebelumnya, yaitu Taurat dan Injil." },
    { number: 4, arabic: "مِنْ قَبْلُ هُدًى لِلنَّاسِ وَأَنْزَلَ الْفُرْقَانَۗ إِنَّ الَّذِيْنَ كَفَرُوا بِآيٰتِ اللّٰهِ لَهُمْ عَذَابٌ شَدِيْدٌۗ وَاللّٰهُ عَزِيْزٌ ذُو انْتِقَامٍ", translation: "sebelum (turunnya Al-Qur’an) sebagai petunjuk bagi manusia, dan menurunkan Al-Furqān (pembeda yang hak dan yang batil). Sesungguhnya orang-orang yang kufur terhadap ayat-ayat Allah, bagi mereka azab yang sangat keras. Allah Mahaperkasa lagi mempunyai balasan (siksa).." },
    { number: 5, arabic: "اِنَّ اللّٰهَ لَا يَخْفٰى عَلَيْهِ شَيْءٌ فِى الْاَرْضِ وَلَا فِى السَّمَاۤءِ", translation: "Sesungguhnya bagi Allah tidak ada sesuatu pun yang tersembunyi di bumi dan tidak pula di langit.." }
  ],
  112: [
    { number: 1, arabic: "قُلْ هُوَ اللَّهُ أَحَدٌ", translation: "Katakanlah (Muhammad), \"Dialah Allah, Yang Maha Esa.\"" },
    { number: 2, arabic: "اللَّهُ الصَّمَدُ", translation: "Allah adalah Tuhan yang bergantung kepada-Nya segala sesuatu." },
    { number: 3, arabic: "لَمْ يَلِدْ وَلَمْ يُولَدْ", translation: "Dia tidak beranak dan tidak diperanakkan." },
    { number: 4, arabic: "وَلَمْ يَكُنْ لَهُ كُفُوًا أَحَدٌ", translation: "Dan tidak ada sesuatu yang setara dengan Dia." }
  ],
  113: [
    { number: 1, arabic: "قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ", translation: "Katakanlah, \"Aku berlindung kepada Tuhan yang menguasai subuh (fajar).\"" },
    { number: 2, arabic: "مِنْ شَرِّ مَا خَلَقَ", translation: "dari kejahatan (makhluk yang) Dia ciptakan." },
    { number: 3, arabic: "وَمِنْ شَرِّ غَاسِقٍ إِذَا وَقَبَ", translation: "dan dari kejahatan malam apabila telah gelap gulita." },
    { number: 4, arabic: "وَمِنْ شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ", translation: "dan dari kejahatan wanita-wanita tukang sihir yang menghembus pada buhul-buhul." },
    { number: 5, arabic: "وَمِنْ شَرِّ حَاسِدٍ إِذَا حَسَدَ", translation: "dan dari kejahatan orang yang dengki apabila dia dengki." }
  ],
  114: [
    { number: 1, arabic: "قُلْ أَعُوذُ بِرَبِّ النَّاسِ", translation: "Katakanlah, \"Aku berlindung kepada Tuhan manusia." },
    { number: 2, arabic: "مَلِكِ النَّاسِ", translation: "Raja manusia." },
    { number: 3, arabic: "إِلَٰهِ النَّاسِ", translation: "Sembahan manusia." },
    { number: 4, arabic: "مِنْ شَرِّ الْوَسْوَاسِ الْخَنَّاسِ", translation: "dari kejahatan (bisikan) setan yang bersembunyi." },
    { number: 5, arabic: "الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ", translation: "yang membisikkan (kejahatan) ke dalam dada manusia." },
    { number: 6, arabic: "مِنَ الْجِنَّةِ وَالنَّاسِ", translation: "dari (golongan) jin dan manusia.\"" }
  ]
};

let masterSurahs = [], ayatCache = {}, currentSurah = null, currentFilter = "";
const surahContainer = document.getElementById('surahListContainer');
const searchInput = document.getElementById('searchSurahInput');
const clearBtn = document.getElementById('clearSearchBtn');
const detailModal = document.getElementById('detailModal');
const closeDetail = document.getElementById('closeDetailBtn');
const detailTitleSpan = document.getElementById('detailSurahTitle');
const detailBody = document.getElementById('detailBody');

async function getManualAyat(surahNumber) {
  if (ayatCache[surahNumber]) return ayatCache[surahNumber];
  if (MANUAL_AYAT_DATABASE[surahNumber]) {
    ayatCache[surahNumber] = MANUAL_AYAT_DATABASE[surahNumber];
    return ayatCache[surahNumber];
  }
  const surahInfo = masterSurahs.find(s => s.number === surahNumber);
  const ayatCount = surahInfo?.numberOfAyahs || 7;
  const templateVerses = [];
  for (let i = 1; i <= ayatCount; i++) templateVerses.push({ number: i, arabic: `[ISI ARAB AYAT ${i}]`, translation: `[ISI TERJEMAHAN AYAT ${i}]` });
  ayatCache[surahNumber] = templateVerses;
  return templateVerses;
}

function renderSurahList(filter = "") {
  if (!masterSurahs.length) return;
  let filtered = masterSurahs.filter(s => s.name.toLowerCase().includes(filter.toLowerCase()) || (s.englishNameTranslation && s.englishNameTranslation.toLowerCase().includes(filter.toLowerCase())));
  if (filtered.length === 0) { surahContainer.innerHTML = `<div style="text-align:center;padding:48px;">Tidak ada surat</div>`; return; }
  surahContainer.innerHTML = filtered.map(s => `<div class="surah-item" data-id="${s.number}"><div class="surah-num">${s.number}</div><div class="surah-info"><div class="surah-title"><span>${s.name}</span><span class="surah-meta-badge">${s.numberOfAyahs} ayat</span></div><div class="surah-arabic">${s.arabicName}</div></div><i class="fas fa-chevron-right"></i></div>`).join('');
  document.querySelectorAll('.surah-item').forEach(card => card.addEventListener('click', () => openSurahDetail(parseInt(card.dataset.id))));
}

async function openSurahDetail(surahId) {
  currentSurah = masterSurahs.find(s => s.number === surahId);
  if (!currentSurah) return;
  detailTitleSpan.innerText = `${currentSurah.name} • ${currentSurah.numberOfAyahs} Ayat`;
  detailModal.classList.add('open');
  detailBody.innerHTML = `<div style="text-align:center;padding:40px;"><i class="fas fa-spinner fa-pulse"></i> Memuat ayat...</div>`;
  const verses = await getManualAyat(surahId);
  renderVerses(verses, currentSurah);
}

function renderVerses(verses, surahMeta) {
  const versesHtml = verses.map(ayat => `<div class="ayat-block"><div class="ayat-number">${ayat.number}</div><div class="arabic-verse">${ayat.arabic}</div><div class="translation-text">${ayat.translation}</div></div>`).join('');
  const navHtml = `<div class="nav-actions"><button class="nav-btn-premium" id="prevSurahAct">❮ Sebelumnya</button><button class="nav-btn-premium primary" id="backToListAct">Daftar Surat</button><button class="nav-btn-premium" id="nextSurahAct">Selanjutnya ❯</button></div>`;
  detailBody.innerHTML = `<div class="surah-intro"><div class="arabic-master">${surahMeta.arabicName}</div><h3>${surahMeta.name}</h3><p>${surahMeta.englishNameTranslation} · ${surahMeta.numberOfAyahs} Ayat</p></div>${versesHtml}${navHtml}`;
  document.getElementById('prevSurahAct')?.addEventListener('click', () => { if (currentSurah.number > 1) openSurahDetail(currentSurah.number - 1); });
  document.getElementById('nextSurahAct')?.addEventListener('click', () => { if (currentSurah.number < masterSurahs.length) openSurahDetail(currentSurah.number + 1); });
  document.getElementById('backToListAct')?.addEventListener('click', () => { detailModal.classList.remove('open'); });
}

function loadSurahs() {
  masterSurahs = MANUAL_SURAH_LIST.map(s => ({ number: s.number, name: s.name, englishNameTranslation: s.englishNameTranslation || '', numberOfAyahs: s.numberOfAyahs, arabicName: s.arabicName || s.name }));
  renderSurahList("");
}

searchInput.addEventListener('input', (e) => { currentFilter = e.target.value; renderSurahList(currentFilter); clearBtn.style.display = currentFilter ? 'block' : 'none'; });
clearBtn.addEventListener('click', () => { searchInput.value = ''; currentFilter = ''; renderSurahList(''); clearBtn.style.display = 'none'; });
closeDetail.addEventListener('click', () => { detailModal.classList.remove('open'); });
loadSurahs();

// Listen for theme changes from parent
window.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'themeChange') {
    if (event.data.isDark) document.body.classList.add('dark');
    else document.body.classList.remove('dark');
  }
});
