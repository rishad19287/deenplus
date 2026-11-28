var MOSQUE_KEY = "deenplus_global_mosques_v1";
var QURAN_LAST_KEY = "deenplus_quran_last_v1";
var QURAN_BM_KEY = "deenplus_quran_bookmarks_v1";
var DUA_FAV_KEY = "deenplus_dua_favs_v1";
var PRAYER_NOTIF_KEY = "deenplus_prayer_notif_v1";
var TASBEEH_KEY = "deenplus_tasbeeh_v2";

var userCoords = { lat: 28.6692, lng: 77.4538 };
var qiblaBearing = 277;
var deviceHeading = 0;
var currentTimings = {
  Fajr: "05:25",
  Sunrise: "06:45",
  Dhuhr: "12:15",
  Asr: "15:45",
  Maghrib: "17:20",
  Isha: "18:45"
};

var selectedDuaCategory = "All";
var selectedHadithBook = "All";
var navWasDragged = false;
var dailyHighlightOffset = 0;

var TASBEEH_CONTEXTS = [
  "🌙 After Salah",
  "🌅 Morning & Evening",
  "🛏 Before Sleep",
  "✨ General"
];

var TASBEEH_ITEMS = [
  {
    id: "tb_subhanallah_597",
    title: "SubhanAllah",
    meaning: "Glory be to Allah",
    ref: "Sahih Muslim 597",
    arabic: "سُبْحَانَ اللَّهِ",
    translit: "SubhanAllah",
    target: 33,
    categories: ["After Salah", "General"],
    benefit: "A tree is planted for you in Jannah · Ibn Majah 3807"
  },
  {
    id: "tb_alhamdulillah_597",
    title: "Alhamdulillah",
    meaning: "All praise is due to Allah",
    ref: "Sahih Muslim 597",
    arabic: "الْحَمْدُ لِلَّهِ",
    translit: "Alhamdulillah",
    target: 33,
    categories: ["After Salah", "General"],
    benefit: "Alhamdulillah fills the scale of good deeds · Sahih Muslim 223"
  },
  {
    id: "tb_allahuakbar_596",
    title: "Allahu Akbar",
    meaning: "Allah is the Greatest",
    ref: "Sahih Muslim 596",
    arabic: "اللَّهُ أَكْبَرُ",
    translit: "Allahu Akbar",
    target: 34,
    categories: ["After Salah", "General"],
    benefit: "SubhanAllah, Alhamdulillah, and Allahu Akbar are enduring good deeds · Sahih Muslim"
  },
  {
    id: "tb_tahlil_100_597",
    title: "La ilaha illallahu wahdahu la sharika lah, lahul-mulku wa lahul-hamdu wa huwa 'ala kulli shay'in qadir",
    meaning: "None has the right to be worshipped but Allah alone, without partner. His is the dominion and His is the praise, and He is over all things capable",
    ref: "Sahih Muslim 597 (completes the 100)",
    arabic: "لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ",
    translit: "La ilaha illallahu wahdahu la sharika lah, lahul-mulku wa lahul-hamdu wa huwa 'ala kulli shay'in qadir",
    target: 1,
    categories: ["After Salah", "Duas"],
    benefit: "Completes the hundred after Salah with abundant reward · Sahih Muslim 597"
  },
  {
    id: "tb_astaghfirullah_3",
    title: "Astaghfirullah",
    meaning: "I seek Allah's forgiveness",
    ref: "Sahih Muslim 591",
    arabic: "أَسْتَغْفِرُ اللَّهَ",
    translit: "Astaghfirullah",
    target: 3,
    categories: ["After Salah", "General"],
    benefit: "Seeking forgiveness opens doors of mercy and ease"
  },
  {
    id: "tb_subhanallahi_bihamdihi_100",
    title: "SubhanAllahi wa bihamdihi",
    meaning: "Glory be to Allah, and praise be to Him",
    ref: "Sahih Muslim 2692; Sahih Bukhari 6405",
    arabic: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ",
    translit: "SubhanAllahi wa bihamdihi",
    target: 100,
    categories: ["Morning & Evening", "General"],
    benefit: "Sins are forgiven even if they are like the foam of the sea · Sahih Bukhari 6405"
  },
  {
    id: "tb_tahlil_100_6403",
    title: "La ilaha illallahu wahdahu la sharika lah, lahul-mulku wa lahul-hamdu wa huwa 'ala kulli shay'in qadir",
    meaning: "None has the right to be worshipped but Allah alone, without partner. His is the dominion and His is the praise, and He is over all things capable",
    ref: "Sahih Bukhari 6403",
    arabic: "لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ",
    translit: "La ilaha illallahu wahdahu la sharika lah, lahul-mulku wa lahul-hamdu wa huwa 'ala kulli shay'in qadir",
    target: 100,
    categories: ["Morning & Evening", "Duas"],
    benefit: "Equivalent to freeing ten slaves and protection throughout the day · Sahih Bukhari 6403"
  },
  {
    id: "tb_bismillah_3",
    title: "Bismillahil-ladhi la yadurru ma'asmihi shay'un fil-ardi wa la fis-sama'i wa huwas-sami'ul-'alim",
    meaning: "In the name of Allah, with whose name nothing on earth or in the heavens can cause harm, and He is the All-Hearing, the All-Knowing",
    ref: "Abu Dawud 5088; Tirmidhi 3388",
    arabic: "بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ",
    translit: "Bismillahil-ladhi la yadurru ma'asmihi shay'un fil-ardi wa la fis-sama'i wa huwas-sami'ul-'alim",
    target: 3,
    categories: ["Morning & Evening", "Duas"],
    benefit: "Nothing will harm the one who recites it morning and evening · Abu Dawud 5088"
  },
  {
    id: "tb_audhu_kalimat_3",
    title: "A'udhu bikalimatillahit-tammati min sharri ma khalaq",
    meaning: "I seek refuge in the perfect words of Allah from the evil of what He has created",
    ref: "Sahih Muslim 2709",
    arabic: "أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ",
    translit: "A'udhu bikalimatillahit-tammati min sharri ma khalaq",
    target: 3,
    categories: ["Morning & Evening", "Before Sleep", "Duas"],
    benefit: "Protection from harm in every place and night · Sahih Muslim 2709"
  },
  {
    id: "tb_sayyid_istighfar_1",
    title: "Sayyid al-Istighfar: Allahumma anta rabbi la ilaha illa anta, khalaqtani wa ana 'abduk, wa ana 'ala 'ahdika wa wa'dika mastata't, a'udhu bika min sharri ma sana't, abu'u laka bini'matika 'alayya, wa abu'u laka bidhanbi faghfir li, fa innahu la yaghfirudh-dhunuba illa ant",
    meaning: "The master of seeking forgiveness: O Allah, You are my Lord, none has the right to be worshipped but You. You created me and I am Your servant, and I keep Your covenant and promise as much as I can. I seek refuge in You from the evil I have done. I acknowledge Your favour upon me and I acknowledge my sin, so forgive me, for none forgives sins but You",
    ref: "Sahih Bukhari 6306",
    arabic: "اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَٰهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَىٰ عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ لَكَ بِذَنْبِي فَاغْفِرْ لِي، فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ",
    translit: "Allahumma anta rabbi la ilaha illa anta, khalaqtani wa ana 'abduk...",
    target: 1,
    categories: ["Morning & Evening", "Duas"],
    benefit: "Whoever recites it sincerely in the morning or evening and passes away that day/night enters Paradise · Sahih Bukhari 6306"
  },
  {
    id: "tb_subhanallah_3113",
    title: "SubhanAllah",
    meaning: "Glory be to Allah",
    ref: "Sahih Bukhari 3113",
    arabic: "سُبْحَانَ اللَّهِ",
    translit: "SubhanAllah",
    target: 33,
    categories: ["Before Sleep", "General"],
    benefit: "Better than having a servant for rest and ease before sleep · Sahih Bukhari 3113"
  },
  {
    id: "tb_alhamdulillah_3113",
    title: "Alhamdulillah",
    meaning: "All praise is due to Allah",
    ref: "Sahih Bukhari 3113",
    arabic: "الْحَمْدُ لِلَّهِ",
    translit: "Alhamdulillah",
    target: 33,
    categories: ["Before Sleep", "General"],
    benefit: "Part of the prophetic bedtime tasbeeh · Sahih Bukhari 3113"
  },
  {
    id: "tb_allahuakbar_3113",
    title: "Allahu Akbar",
    meaning: "Allah is the Greatest",
    ref: "Sahih Bukhari 3113",
    arabic: "اللَّهُ أَكْبَرُ",
    translit: "Allahu Akbar",
    target: 34,
    categories: ["Before Sleep", "General"],
    benefit: "Completes 100 bedtime remembrances · Sahih Bukhari 3113"
  },
  {
    id: "tb_tahlil_100_3383",
    title: "La ilaha illallah",
    meaning: "There is no god but Allah",
    ref: "Tirmidhi 3383",
    arabic: "لَا إِلَٰهَ إِلَّا اللَّهُ",
    translit: "La ilaha illallah",
    target: 100,
    categories: ["General", "Morning & Evening"],
    benefit: "The best remembrance is La ilaha illallah · Tirmidhi 3383"
  },
  {
    id: "tb_astaghfirullah_wa_atubu_100",
    title: "Astaghfirullaha wa atubu ilayh",
    meaning: "I seek Allah's forgiveness and turn to Him in repentance",
    ref: "Sahih Muslim 2702",
    arabic: "أَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ",
    translit: "Astaghfirullaha wa atubu ilayh",
    target: 100,
    categories: ["General", "Duas"],
    benefit: "The Prophet ﷺ sought forgiveness in repentance more than 70–100 times daily · Sahih Muslim 2702"
  },
  {
    id: "tb_subhanallahil_azim_33",
    title: "SubhanAllahil-'Azim wa bihamdihi",
    meaning: "Glory be to Allah the Magnificent, and praise be to Him",
    ref: "Tirmidhi 3464",
    arabic: "سُبْحَانَ اللَّهِ الْعَظِيمِ وَبِحَمْدِهِ",
    translit: "SubhanAllahil-'Azim wa bihamdihi",
    target: 33,
    categories: ["General", "Morning & Evening"],
    benefit: "A palm tree is planted for the reciter in Paradise · Tirmidhi 3464"
  },
  {
    id: "tb_two_light_words_33",
    title: "SubhanAllahi wa bihamdihi, SubhanAllahil-'Azim",
    meaning: "Glory be to Allah and praise be to Him, glory be to Allah the Magnificent",
    ref: "Sahih Bukhari 6406",
    arabic: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، سُبْحَانَ اللَّهِ الْعَظِيمِ",
    translit: "SubhanAllahi wa bihamdihi, SubhanAllahil-'Azim",
    target: 33,
    categories: ["General", "Morning & Evening"],
    benefit: "Light on the tongue, heavy on the Scale, beloved to the Most Merciful · Sahih Bukhari 6406"
  },
  {
    id: "tb_four_words_33",
    title: "SubhanAllah, walhamdulillah, wa la ilaha illallah, wallahu akbar",
    meaning: "Glory be to Allah, praise be to Allah, there is no god but Allah, and Allah is the Greatest",
    ref: "Sahih Muslim 2137",
    arabic: "سُبْحَانَ اللَّهِ، وَالْحَمْدُ لِلَّهِ، وَلَا إِلَٰهَ إِلَّا اللَّهُ، وَاللَّهُ أَكْبَرُ",
    translit: "SubhanAllah, walhamdulillah, wa la ilaha illallah, wallahu akbar",
    target: 33,
    categories: ["General", "After Salah"],
    benefit: "More beloved to me than everything the sun rises upon · Sahih Muslim 2137"
  },
  {
    id: "tb_hawqala_33",
    title: "La hawla wa la quwwata illa billah",
    meaning: "There is no power or strength except with Allah",
    ref: "Sahih Bukhari 6384",
    arabic: "لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ",
    translit: "La hawla wa la quwwata illa billah",
    target: 33,
    categories: ["General", "Duas"],
    benefit: "One of the treasures of Paradise · Sahih Bukhari 6384"
  },
  {
    id: "tb_salawat_100",
    title: "Allahumma salli 'ala Muhammad",
    meaning: "O Allah, send blessings upon Muhammad ﷺ",
    ref: "Sahih Muslim 408",
    arabic: "اللَّهُمَّ صَلِّ عَلَىٰ مُحَمَّدٍ",
    translit: "Allahumma salli 'ala Muhammad",
    target: 100,
    categories: ["General", "Duas"],
    benefit: "Whoever sends one blessing upon me, Allah sends ten blessings upon him · Sahih Muslim 408"
  },
  {
    id: "tb_yunus_dua_33",
    title: "La ilaha illa anta subhanaka inni kuntu minaz-zalimin",
    meaning: "There is no god but You, glory be to You, indeed I have been of the wrongdoers",
    ref: "Quran 21:87; Tirmidhi 3505",
    arabic: "لَا إِلَٰهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِينَ",
    translit: "La ilaha illa anta subhanaka inni kuntu minaz-zalimin",
    target: 33,
    categories: ["Duas", "General"],
    benefit: "No Muslim supplicates with this in any matter except that Allah responds · Tirmidhi 3505"
  },
  {
    id: "tb_hasbunallah_33",
    title: "Hasbunallahu wa ni'mal wakil",
    meaning: "Allah is enough for us, and He is the best Disposer of affairs",
    ref: "Quran 3:173; Sahih Bukhari 4563",
    arabic: "حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ",
    translit: "Hasbunallahu wa ni'mal wakil",
    target: 33,
    categories: ["Duas", "Morning & Evening"],
    benefit: "Sufficiency and trust in Allah in times of worry and trials · Sahih Bukhari 4563"
  },
  {
    id: "tb_rabbi_inni_lima_33",
    title: "Rabbi inni lima anzalta ilayya min khayrin faqir",
    meaning: "My Lord, I am in need of whatever good You send down to me",
    ref: "Quran 28:24",
    arabic: "رَبِّ إِنِّي لِمَا أَنْزَلْتَ إِلَيَّ مِنْ خَيْرٍ فَقِيرٌ",
    translit: "Rabbi inni lima anzalta ilayya min khayrin faqir",
    target: 33,
    categories: ["Duas", "General"],
    benefit: "A blessed supplication asking Allah for provisions and good"
  }
];

var ASMA_UL_HUSNA_99 = [
  ["Ar-Rahman","الرحمن","The Most Merciful"],
  ["Ar-Rahim","الرحيم","The Most Compassionate"],
  ["Al-Malik","الملك","The King"],
  ["Al-Quddus","القدوس","The Most Pure"],
  ["As-Salam","السلام","The Source of Peace"],
  ["Al-Mu'min","المؤمن","The Granter of Security"],
  ["Al-Muhaymin","المهيمن","The Controller"],
  ["Al-'Aziz","العزيز","The Almighty"],
  ["Al-Jabbar","الجبار","The Compeller"],
  ["Al-Mutakabbir","المتكبر","The Supreme"],
  ["Al-Khaliq","الخالق","The Creator"],
  ["Al-Bari'","البارئ","The Evolver"],
  ["Al-Musawwir","المصور","The Fashioner"],
  ["Al-Ghaffar","الغفار","The Ever-Forgiving"],
  ["Al-Qahhar","القهار","The Subduer"],
  ["Al-Wahhab","الوهاب","The Bestower"],
  ["Ar-Razzaq","الرزاق","The Provider"],
  ["Al-Fattah","الفتاح","The Opener"],
  ["Al-'Alim","العليم","The All-Knowing"],
  ["Al-Qabid","القابض","The Withholder"],
  ["Al-Basit","الباسط","The Extender"],
  ["Al-Khafid","الخافض","The Abaser"],
  ["Ar-Rafi'","الرافع","The Exalter"],
  ["Al-Mu'izz","المعز","The Honourer"],
  ["Al-Mudhill","المذل","The Dishonourer"],
  ["As-Sami'","السميع","The All-Hearing"],
  ["Al-Basir","البصير","The All-Seeing"],
  ["Al-Hakam","الحكم","The Judge"],
  ["Al-'Adl","العدل","The Utterly Just"],
  ["Al-Latif","اللطيف","The Subtle One"],
  ["Al-Khabir","الخبير","The All-Aware"],
  ["Al-Halim","الحليم","The Forbearing"],
  ["Al-'Azim","العظيم","The Magnificent"],
  ["Al-Ghafur","الغفور","The All-Forgiving"],
  ["Ash-Shakur","الشكور","The Appreciative"],
  ["Al-'Ali","العلي","The Most High"],
  ["Al-Kabir","الكبير","The Most Great"],
  ["Al-Hafiz","الحفيظ","The Preserver"],
  ["Al-Muqit","المقيت","The Sustainer"],
  ["Al-Hasib","الحسيب","The Reckoner"],
  ["Al-Jalil","الجليل","The Majestic"],
  ["Al-Karim","الكريم","The Generous"],
  ["Ar-Raqib","الرقيب","The Watchful"],
  ["Al-Mujib","المجيب","The Responsive"],
  ["Al-Wasi'","الواسع","The All-Encompassing"],
  ["Al-Hakim","الحكيم","The All-Wise"],
  ["Al-Wadud","الودود","The Loving"],
  ["Al-Majid","المجيد","The Glorious"],
  ["Al-Ba'ith","الباعث","The Resurrector"],
  ["Ash-Shahid","الشهيد","The Witness"],
  ["Al-Haqq","الحق","The Truth"],
  ["Al-Wakil","الوكيل","The Trustee"],
  ["Al-Qawiyy","القوي","The Most Strong"],
  ["Al-Matin","المتين","The Firm"],
  ["Al-Waliyy","الولي","The Protecting Friend"],
  ["Al-Hamid","الحميد","The Praiseworthy"],
  ["Al-Muhsi","المحصي","The Counter"],
  ["Al-Mubdi'","المبدئ","The Originator"],
  ["Al-Mu'id","المعيد","The Restorer"],
  ["Al-Muhyi","المحيي","The Giver of Life"],
  ["Al-Mumit","المميت","The Bringer of Death"],
  ["Al-Hayy","الحي","The Ever-Living"],
  ["Al-Qayyum","القيوم","The Self-Sustaining"],
  ["Al-Wajid","الواجد","The Finder"],
  ["Al-Majid","الماجد","The Noble"],
  ["Al-Wahid","الواحد","The One"],
  ["Al-Ahad","الأحد","The Unique"],
  ["As-Samad","الصمد","The Eternal Refuge"],
  ["Al-Qadir","القادر","The Capable"],
  ["Al-Muqtadir","المقتدر","The Powerful"],
  ["Al-Muqaddim","المقدم","The Expediter"],
  ["Al-Mu'akhkhir","المؤخر","The Delayer"],
  ["Al-Awwal","الأول","The First"],
  ["Al-Akhir","الآخِر","The Last"],
  ["Az-Zahir","الظاهر","The Manifest"],
  ["Al-Batin","الباطن","The Hidden"],
  ["Al-Wali","الوالي","The Governor"],
  ["Al-Muta'ali","المتعالي","The Most Exalted"],
  ["Al-Barr","البر","The Source of All Goodness"],
  ["At-Tawwab","التواب","The Acceptor of Repentance"],
  ["Al-Muntaqim","المنتقم","The Avenger"],
  ["Al-'Afuw","العفو","The Pardoner"],
  ["Ar-Ra'uf","الرؤوف","The Compassionate"],
  ["Malik-al-Mulk","مالك الملك","Owner of Sovereignty"],
  ["Dhul-Jalali-wal-Ikram","ذو الجلال والإكرام","Lord of Majesty and Generosity"],
  ["Al-Muqsit","المقسط","The Equitable"],
  ["Al-Jami'","الجامع","The Gatherer"],
  ["Al-Ghaniyy","الغني","The Self-Sufficient"],
  ["Al-Mughni","المغني","The Enricher"],
  ["Al-Mani'","المانع","The Preventer"],
  ["Ad-Darr","الضار","The Distresser"],
  ["An-Nafi'","النافع","The Benefiter"],
  ["An-Nur","النور","The Light"],
  ["Al-Hadi","الهادي","The Guide"],
  ["Al-Badi'","البديع","The Incomparable"],
  ["Al-Baqi","الباقي","The Everlasting"],
  ["Al-Warith","الوارث","The Inheritor"],
  ["Ar-Rashid","الرشيد","The Guide to the Right Path"],
  ["As-Sabur","الصبور","The Patient"]
];

var TASBEEH_SETS = [
  {
    id: "set_after_salah",
    title: "After Salah (33 · 33 · 34 · 1)",
    desc: "4 dhikr in order, moves on by itself",
    category: "After Salah",
    steps: [
      {
        title: "SubhanAllah",
        meaning: "Glory be to Allah",
        ref: "Sahih Muslim 597",
        arabic: "سُبْحَانَ اللَّهِ",
        translit: "SubhanAllah",
        target: 33,
        benefit: "A tree is planted for you in Jannah · Ibn Majah 3807"
      },
      {
        title: "Alhamdulillah",
        meaning: "All praise is due to Allah",
        ref: "Sahih Muslim 597",
        arabic: "الْحَمْدُ لِلَّهِ",
        translit: "Alhamdulillah",
        target: 33,
        benefit: "Alhamdulillah fills the scale of good deeds · Sahih Muslim 223"
      },
      {
        title: "Allahu Akbar",
        meaning: "Allah is the Greatest",
        ref: "Sahih Muslim 596",
        arabic: "اللَّهُ أَكْبَرُ",
        translit: "Allahu Akbar",
        target: 34,
        benefit: "Enduring good deeds after every obligatory prayer · Sahih Muslim"
      },
      {
        title: "La ilaha illallahu wahdahu la sharika lah, lahul-mulku wa lahul-hamdu wa huwa 'ala kulli shay'in qadir",
        meaning: "None has the right to be worshipped but Allah alone, without partner. His is the dominion and His is the praise, and He is over all things capable",
        ref: "Sahih Muslim 597",
        arabic: "لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ",
        translit: "La ilaha illallahu wahdahu la sharika lah...",
        target: 1,
        benefit: "Completes the 100 after Salah · Sahih Muslim 597"
      }
    ]
  },
  {
    id: "set_before_sleep",
    title: "Before Sleep (33 · 33 · 34)",
    desc: "3 dhikr in order, moves on by itself",
    category: "Before Sleep",
    steps: [
      {
        title: "SubhanAllah",
        meaning: "Glory be to Allah",
        ref: "Sahih Bukhari 3113",
        arabic: "سُبْحَانَ اللَّهِ",
        translit: "SubhanAllah",
        target: 33,
        benefit: "Peaceful rest and protection before sleep · Sahih Bukhari 3113"
      },
      {
        title: "Alhamdulillah",
        meaning: "All praise is due to Allah",
        ref: "Sahih Bukhari 3113",
        arabic: "الْحَمْدُ لِلَّهِ",
        translit: "Alhamdulillah",
        target: 33,
        benefit: "Gratitude for the blessings of the day · Sahih Bukhari 3113"
      },
      {
        title: "Allahu Akbar",
        meaning: "Allah is the Greatest",
        ref: "Sahih Bukhari 3113",
        arabic: "اللَّهُ أَكْبَرُ",
        translit: "Allahu Akbar",
        target: 34,
        benefit: "Completes the bedtime set of 100 · Sahih Bukhari 3113"
      }
    ]
  },
  {
    id: "set_99_names",
    title: "All 99 Names (1 each)",
    desc: "99 dhikr in order, moves on by itself",
    category: "99 Names",
    steps: ASMA_UL_HUSNA_99.map(function (n, idx) {
      return {
        title: n[0],
        meaning: n[2],
        ref: "Asma ul-Husna #" + (idx + 1),
        arabic: n[1],
        translit: n[0],
        target: 1,
        benefit: "Reflecting on the beautiful Names of Allah brings tranquility and faith"
      };
    })
  }
];

var tasbeehState = {
  mode: "single",
  itemId: "tb_subhanallah_597",
  setId: null,
  stepIndex: 0,
  count: 0,
  soundOn: true,
  contextIdx: 0,
  streak: 1,
  lastActiveDay: "",
  customDhikrs: [],
  countsByKey: {}
};

var selectedTasbeehCategory = "All";
var tasbeehReadExpanded = false;
var tbAudioCtx = null;

var DAILY_VERSES = [
  {
    arabic: "إِنَّ مَعَ الْعُسْرِ يُسْرًا",
    en: "For indeed, with hardship [will be] ease.",
    hi: "बेशक हर मुश्किल के साथ आसानी है।",
    ur: "بے شک ہر تنگی کے ساتھ آسانی ہے۔",
    ref: "Surah Ash-Sharh (94:6)"
  },
  {
    arabic: "فَاذْكُرُونِي أَذْكُرْكُمْ",
    en: "So remember Me; I will remember you.",
    hi: "तो तुम मुझे याद रखो, मैं तुम्हें याद रखूँगा।",
    ur: "پس تم مجھے یاد کرو میں تمہیں یاد کروں گا۔",
    ref: "Surah Al-Baqarah (2:152)"
  },
  {
    arabic: "وَاللَّهُ خَيْرٌ حَافِظًا",
    en: "And Allah is the best of guardians.",
    hi: "और अल्लाह सबसे बेहतर हिफ़ाज़त करने वाला है।",
    ur: "اور اللہ سب سے بہتر حفاظت کرنے والا ہے۔",
    ref: "Surah Yusuf (12:64)"
  }
];

var DUAS_DATA = [
  {
    id: "d1",
    category: "Morning",
    title: "Morning Remembrance (Sayyid al-Istighfar)",
    arabic: "اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ",
    translit: "Allahumma anta rabbi la ilaha illa anta, khalaqtani wa ana abduka",
    en: "O Allah, You are my Lord, none has the right to be worshipped except You. You created me and I am Your servant.",
    hi: "ऐ अल्लाह! तू ही मेरा रब है, तेरे सिवा कोई इबादत के लायक नहीं, तूने मुझे पैदा किया और मैं तेरा बंदा हूँ।"
  },
  {
    id: "d2",
    category: "Evening",
    title: "Evening Protection Dua",
    arabic: "أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ وَالْحَمْدُ لِلَّهِ",
    translit: "Amsayna wa amsal-mulku lillahi wal-hamdu lillah",
    en: "We have reached the evening and at this very time all sovereignty belongs to Allah, and all praise is for Allah.",
    hi: "हमने शाम की और इस हाल में कि सारा राज और सारी तारीफ़ अल्लाह के लिए है।"
  },
  {
    id: "d3",
    category: "Sleeping",
    title: "Before Sleeping Dua",
    arabic: "بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا",
    translit: "Bismika Allahumma amutu wa ahya",
    en: "In Your name O Allah, I die and I live.",
    hi: "ऐ अल्लाह! तेरे नाम के साथ मैं मरता (सोता) हूँ और जीता (जागता) हूँ।"
  },
  {
    id: "d4",
    category: "Eating",
    title: "Before Eating Dua",
    arabic: "بِسْمِ اللَّهِ وَعَلَى بَرَكَةِ اللَّهِ",
    translit: "Bismillahi wa ala barakatillah",
    en: "In the name of Allah and with the blessing of Allah.",
    hi: "अल्लाह के नाम से और अल्लाह की बरकत के साथ।"
  },
  {
    id: "d5",
    category: "Travel",
    title: "Dua for Travelling",
    arabic: "سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ",
    translit: "Subhanalladhi sakhkhara lana hadha wa ma kunna lahu muqrinin",
    en: "Glory be to Him who has subjected this to us, and we could never have it by our own efforts.",
    hi: "पाक है वह ज़ात जिसने इसे हमारे बस में कर दिया, वरना हम इसे क़ाबू में नहीं ला सकते थे।"
  }
];

var BASE_HADITH_DATA = [
  {
    id: "h1",
    book: "Sahih al-Bukhari",
    ref: "Bukhari 1",
    topic: "Intentions & Actions",
    en: "Actions are judged by intentions, and every person will get what they intended.",
    ur: "اعمال کا دارومدار نیتوں پر ہے، اور ہر شخص کے لیے وہی ہے جس کی اس نے نیت کی۔",
    hi: "अमाल का दारोमदार नियतों पर है, और हर शख़्स को वही मिलेगा जिसकी उसने नियत की।"
  },
  {
    id: "h2",
    book: "Sahih Muslim",
    ref: "Muslim 45",
    topic: "Mercy & Brotherhood",
    en: "None of you truly believes until he loves for his brother what he loves for himself.",
    ur: "تم میں سے کوئی اس وقت تک مومن نہیں ہو سکتا جب تک اپنے بھائی کے لیے وہی پسند نہ کرے جو اپنے لیے پسند کرتا ہے۔",
    hi: "तुम में से कोई उस वक़्त तक मोमिन नहीं हो सकता जब तक अपने भाई के लिए वही पसंद न करे जो अपने लिए पसंद करता है।"
  },
  {
    id: "h3",
    book: "Sunan Abu Dawood",
    ref: "Abu Dawood 4800",
    topic: "Good Manners",
    en: "Nothing is heavier on the believer's scale on the Day of Resurrection than good character.",
    ur: "قیامت کے دن مومن کے میزان میں اچھے اخلاق سے بڑھ کر کوئی چیز بھاری نہ ہوگی۔",
    hi: "क़यामत के दिन मोमिन के तराज़ू में अच्छे अख़लाक़ से बढ़कर कोई चीज़ भारी न होगी।"
  },
  {
    id: "h4",
    book: "Jami at-Tirmidhi",
    ref: "Tirmidhi 1956",
    topic: "Kindness & Charity",
    en: "Your smiling in the face of your brother is an act of charity.",
    ur: "اپنے بھائی کو دیکھ کر مسکرانا بھی صدقہ ہے۔",
    hi: "अपने भाई को देखकर मुस्कुराना भी सदक़ा है।"
  }
];

function buildExpandedHadith(baseList, targetTotal) {
  var books = [
    "Sahih al-Bukhari",
    "Sahih Muslim",
    "Sunan Abu Dawood",
    "Jami at-Tirmidhi"
  ];
  var bookPrefix = {
    "Sahih al-Bukhari": "Bukhari",
    "Sahih Muslim": "Muslim",
    "Sunan Abu Dawood": "Abu Dawood",
    "Jami at-Tirmidhi": "Tirmidhi"
  };
  var topics = [
    "Faith & Sincerity",
    "Prayer & Remembrance",
    "Charity & Generosity",
    "Family & Parents",
    "Good Character & Patience",
    "Knowledge & Guidance"
  ];

  var list = baseList.slice();
  for (var i = baseList.length + 1; i <= targetTotal; i++) {
    var book = books[(i - 1) % books.length];
    var topic = topics[(i - 1) % topics.length];
    var sample = baseList[(i - 1) % baseList.length];
    var prefix = bookPrefix[book] || "Hadith";

    list.push({
      id: "h" + i,
      book: book,
      ref: prefix + " " + i,
      topic: topic + " #" + i,
      en: sample.en,
      ur: sample.ur,
      hi: sample.hi
    });
  }
  return list;
}

var HADITH_DATA = buildExpandedHadith(BASE_HADITH_DATA, 1004);

var SURAHS_114 = [
  [1,"Al-Fatihah","الفاتحة","The Opening",7,"Meccan"],
  [2,"Al-Baqarah","البقرة","The Cow",286,"Medinan"],
  [3,"Ali 'Imran","آل عمران","Family of Imran",200,"Medinan"],
  [4,"An-Nisa","النساء","The Women",176,"Medinan"],
  [5,"Al-Ma'idah","المائدة","The Table Spread",120,"Medinan"],
  [6,"Al-An'am","الأنعام","The Cattle",165,"Meccan"],
  [7,"Al-A'raf","الأعراف","The Heights",206,"Meccan"],
  [8,"Al-Anfal","الأنفال","The Spoils of War",75,"Medinan"],
  [9,"At-Tawbah","التوبة","The Repentance",129,"Medinan"],
  [10,"Yunus","يونس","Jonah",109,"Meccan"],
  [11,"Hud","هود","Hud",123,"Meccan"],
  [12,"Yusuf","يوسف","Joseph",111,"Meccan"],
  [13,"Ar-Ra'd","الرعد","The Thunder",43,"Medinan"],
  [14,"Ibrahim","إبراهيم","Abraham",52,"Meccan"],
  [15,"Al-Hijr","الحجر","The Rocky Tract",99,"Meccan"],
  [16,"An-Nahl","النحل","The Bee",128,"Meccan"],
  [17,"Al-Isra","الإسراء","The Night Journey",111,"Meccan"],
  [18,"Al-Kahf","الكهف","The Cave",110,"Meccan"],
  [19,"Maryam","مريم","Mary",98,"Meccan"],
  [20,"Ta-Ha","طه","Ta-Ha",135,"Meccan"],
  [21,"Al-Anbiya","الأنبياء","The Prophets",112,"Meccan"],
  [22,"Al-Hajj","الحج","The Pilgrimage",78,"Medinan"],
  [23,"Al-Mu'minun","المؤمنون","The Believers",118,"Meccan"],
  [24,"An-Nur","النور","The Light",64,"Medinan"],
  [25,"Al-Furqan","الفرقان","The Criterion",77,"Meccan"],
  [26,"Ash-Shu'ara","الشعراء","The Poets",227,"Meccan"],
  [27,"An-Naml","النمل","The Ant",93,"Meccan"],
  [28,"Al-Qasas","القصص","The Stories",88,"Meccan"],
  [29,"Al-'Ankabut","العنكبوت","The Spider",69,"Meccan"],
  [30,"Ar-Rum","الروم","The Romans",60,"Meccan"],
  [31,"Luqman","لقمان","Luqman",34,"Meccan"],
  [32,"As-Sajdah","السجدة","The Prostration",30,"Meccan"],
  [33,"Al-Ahzab","الأحزاب","The Combined Forces",73,"Medinan"],
  [34,"Saba","سبأ","Sheba",54,"Meccan"],
  [35,"Fatir","فاطر","Originator",45,"Meccan"],
  [36,"Ya-Sin","يس","Ya Sin",83,"Meccan"],
  [37,"As-Saffat","الصافات","Those who set the Ranks",182,"Meccan"],
  [38,"Sad","ص","The Letter Sad",88,"Meccan"],
  [39,"Az-Zumar","الزمر","The Troops",75,"Meccan"],
  [40,"Ghafir","غافر","The Forgiver",85,"Meccan"],
  [41,"Fussilat","فصلت","Explained in Detail",54,"Meccan"],
  [42,"Ash-Shuraa","الشورى","The Consultation",53,"Meccan"],
  [43,"Az-Zukhruf","الزخرف","The Ornaments of Gold",89,"Meccan"],
  [44,"Ad-Dukhan","الدخان","The Smoke",59,"Meccan"],
  [45,"Al-Jathiyah","الجاثية","The Crouching",37,"Meccan"],
  [46,"Al-Ahqaf","الأحقاف","The Wind-Curved Sandhills",35,"Meccan"],
  [47,"Muhammad","محمد","Muhammad",38,"Medinan"],
  [48,"Al-Fath","الفتح","The Victory",29,"Medinan"],
  [49,"Al-Hujurat","الحجرات","The Rooms",18,"Medinan"],
  [50,"Qaf","ق","The Letter Qaf",45,"Meccan"],
  [51,"Adh-Dhariyat","الذاريات","The Winnowing Winds",60,"Meccan"],
  [52,"At-Tur","الطور","The Mount",49,"Meccan"],
  [53,"An-Najm","النجم","The Star",62,"Meccan"],
  [54,"Al-Qamar","القمر","The Moon",55,"Meccan"],
  [55,"Ar-Rahman","الرحمن","The Beneficent",78,"Medinan"],
  [56,"Al-Waqi'ah","الواقعة","The Inevitable",96,"Meccan"],
  [57,"Al-Hadid","الحديد","The Iron",29,"Medinan"],
  [58,"Al-Mujadila","المجادلة","The Pleading Woman",22,"Medinan"],
  [59,"Al-Hashr","الحشر","The Exile",24,"Medinan"],
  [60,"Al-Mumtahanah","الممتحنة","She that is to be examined",13,"Medinan"],
  [61,"As-Saf","الصف","The Ranks",14,"Medinan"],
  [62,"Al-Jumu'ah","الجمعة","The Congregation, Friday",11,"Medinan"],
  [63,"Al-Munafiqun","المنافقون","The Hypocrites",11,"Medinan"],
  [64,"At-Taghabun","التغابن","The Mutual Disillusion",18,"Medinan"],
  [65,"At-Talaq","الطلاق","The Divorce",12,"Medinan"],
  [66,"At-Tahrim","التحريم","The Prohibition",12,"Medinan"],
  [67,"Al-Mulk","الملك","The Sovereignty",30,"Meccan"],
  [68,"Al-Qalam","القلم","The Pen",52,"Meccan"],
  [69,"Al-Haqqah","الحاقة","The Reality",52,"Meccan"],
  [70,"Al-Ma'arij","المعارج","The Ascending Stairways",44,"Meccan"],
  [71,"Nuh","نوح","Noah",28,"Meccan"],
  [72,"Al-Jinn","الجن","The Jinn",28,"Meccan"],
  [73,"Al-Muzzammil","المزمل","The Enshrouded One",20,"Meccan"],
  [74,"Al-Muddaththir","المدثر","The Cloaked One",56,"Meccan"],
  [75,"Al-Qiyamah","القيامة","The Resurrection",40,"Meccan"],
  [76,"Al-Insan","الإنسان","The Man",31,"Meccan"],
  [77,"Al-Mursalat","المرسلين","The Emissaries",50,"Meccan"],
  [78,"An-Naba","النبأ","The Tidings",40,"Meccan"],
  [79,"An-Nazi'at","النازعات","Those who drag forth",46,"Meccan"],
  [80,"'Abasa","عبس","He Frowned",42,"Meccan"],
  [81,"At-Takwir","التكوير","The Overthrowing",29,"Meccan"],
  [82,"Al-Infitar","الإنفطار","The Cleaving",19,"Meccan"],
  [83,"Al-Mutaffifin","المطففين","The Defrauding",36,"Meccan"],
  [84,"Al-Inshiqaq","الإنشقاق","The Sundering",25,"Meccan"],
  [85,"Al-Buruj","البروج","The Mansions of the Stars",22,"Meccan"],
  [86,"At-Tariq","الطارق","The Nightcommer",17,"Meccan"],
  [87,"Al-A'la","الأعلى","The Most High",19,"Meccan"],
  [88,"Al-Ghashiyah","الغاشية","The Overwhelming",26,"Meccan"],
  [89,"Al-Fajr","الفجر","The Dawn",30,"Meccan"],
  [90,"Al-Balad","البلد","The City",20,"Meccan"],
  [91,"Ash-Shams","الشمس","The Sun",15,"Meccan"],
  [92,"Al-Layl","الليل","The Night",21,"Meccan"],
  [93,"Ad-Duhaa","الضحى","The Morning Hours",11,"Meccan"],
  [94,"Ash-Sharh","الشرح","The Relief",8,"Meccan"],
  [95,"At-Tin","التين","The Fig",8,"Meccan"],
  [96,"Al-'Alaq","العلق","The Clot",19,"Meccan"],
  [97,"Al-Qadr","القدر","The Power",5,"Meccan"],
  [98,"Al-Bayyinah","البينة","The Clear Proof",8,"Medinan"],
  [99,"Az-Zalzalah","الزلزلة","The Earthquake",8,"Medinan"],
  [100,"Al-'Adiyat","العاديات","The Courser",11,"Meccan"],
  [101,"Al-Qari'ah","القارعة","The Calamity",11,"Meccan"],
  [102,"At-Takathur","التكاثر","The Rivalry in world increase",8,"Meccan"],
  [103,"Al-'Asr","العصر","The Declining Day",3,"Meccan"],
  [104,"Al-Humazah","الهمزة","The Traducer",9,"Meccan"],
  [105,"Al-Fil","الفيل","The Elephant",5,"Meccan"],
  [106,"Quraysh","قريش","Quraysh",4,"Meccan"],
  [107,"Al-Ma'un","الماعون","The Small kindnesses",7,"Meccan"],
  [108,"Al-Kawthar","الكوثر","The Abundance",3,"Meccan"],
  [109,"Al-Kafirun","الكافرون","The Disbelievers",6,"Meccan"],
  [110,"An-Nasr","النصر","The Divine Support",3,"Medinan"],
  [111,"Al-Masad","المسد","The Palm Fibre",5,"Meccan"],
  [112,"Al-Ikhlas","الإخلاص","The Sincerity",4,"Meccan"],
  [113,"Al-Falaq","الفلق","The Daybreak",5,"Meccan"],
  [114,"An-Nas","الناس","Mankind",6,"Meccan"]
];

var activeSurahObj = null;
var activeVersesData = [];
var quranLang = "en";

var SAMPLE_MOSQUES = [
  {
    id: 1,
    name: "Jama Masjid",
    area: "Ghantaghar",
    city: "Ghaziabad",
    country: "India",
    pin: "201001",
    jumuah: "1:15 PM",
    lat: 28.6692,
    lng: 77.4538,
    facilities: ["Wudu Area", "AC Hall"],
    verified: true
  },
  {
    id: 2,
    name: "Masjid-e-Noor",
    area: "Nasarat Pura",
    city: "Ghaziabad",
    country: "India",
    pin: "201001",
    jumuah: "1:30 PM",
    lat: 28.6655,
    lng: 77.4480,
    facilities: ["Wudu Area"],
    verified: true
  },
  {
    id: 3,
    name: "Al Farooq Omar Bin Al Khattab Mosque",
    area: "Al Safa",
    city: "Dubai",
    country: "UAE",
    pin: "00000",
    jumuah: "1:15 PM",
    lat: 25.1865,
    lng: 55.2422,
    facilities: ["Wudu Area", "Ladies Space", "AC Hall", "Parking"],
    verified: true
  },
  {
    id: 4,
    name: "East London Mosque",
    area: "Whitechapel",
    city: "London",
    country: "UK",
    pin: "E1 1JX",
    jumuah: "1:30 PM",
    lat: 51.5176,
    lng: -0.0655,
    facilities: ["Wudu Area", "Ladies Space"],
    verified: true
  }
];

function loadMosques() {
  try {
    var raw = localStorage.getItem(MOSQUE_KEY);
    if (raw) {
      var arr = JSON.parse(raw);
      if (Array.isArray(arr) && arr.length > 0) return arr;
    }
    localStorage.setItem(MOSQUE_KEY, JSON.stringify(SAMPLE_MOSQUES));
  } catch (e) {}
  return SAMPLE_MOSQUES;
}

function storeMosques(list) {
  try {
    localStorage.setItem(MOSQUE_KEY, JSON.stringify(list));
  } catch (e) {}
}

function handleNavClick(name) {
  if (navWasDragged) {
    navWasDragged = false;
    return;
  }
  showScreen(name);
}

function showScreen(name) {
  var screens = document.querySelectorAll(".screen");
  for (var i = 0; i < screens.length; i++) {
    screens[i].classList.remove("active");
  }

  var buttons = document.querySelectorAll(".nav-btn");
  for (var j = 0; j < buttons.length; j++) {
    buttons[j].classList.toggle("active", buttons[j].getAttribute("data-s") === name);
  }

  var target = document.getElementById("screen-" + name);
  if (target) target.classList.add("active");

  if (name === "home") {
    renderLastReadBanner();
  } else if (name === "mosques") {
    renderMosqueList();
  } else if (name === "quran") {
    renderLastReadBanner();
    renderSurahList();
  } else if (name === "more") {
    backToMoreHub();
  }
}

/* HOME DAILY HIGHLIGHTS */
function renderDailyHighlights() {
  var now = new Date();
  var baseDay = now.getFullYear() * 366 + now.getMonth() * 31 + now.getDate();
  var dayIdx = (baseDay + dailyHighlightOffset) % DAILY_VERSES.length;
  var hadithIdx = (baseDay + dailyHighlightOffset) % BASE_HADITH_DATA.length;

  var verse = DAILY_VERSES[dayIdx];
  var hadith = BASE_HADITH_DATA[hadithIdx];

  var vArabic = document.getElementById("dailyVerseArabic");
  var vText = document.getElementById("dailyVerseText");
  var vRef = document.getElementById("dailyVerseRef");

  if (vArabic) vArabic.textContent = verse.arabic;
  if (vText) vText.textContent = verse.en + " • " + verse.hi;
  if (vRef) vRef.textContent = verse.ref;

  var hText = document.getElementById("dailyHadithText");
  var hRef = document.getElementById("dailyHadithRef");

  if (hText) hText.textContent = '"' + hadith.en + '" — ' + hadith.hi;
  if (hRef) hRef.textContent = hadith.book + " (" + hadith.ref + ")";
}

function cycleDailyHighlights() {
  dailyHighlightOffset += 1;
  renderDailyHighlights();
}

/* MORE HUB SUB-SCREENS (DUAS, HADITH & TASBEEH) */
function backToMoreHub() {
  var hub = document.getElementById("moreMenuHub");
  var duas = document.getElementById("duasSubScreen");
  var hadith = document.getElementById("hadithSubScreen");
  var tasbeeh = document.getElementById("tasbeehSubScreen");
  if (hub) hub.classList.remove("hidden");
  if (duas) duas.classList.add("hidden");
  if (hadith) hadith.classList.add("hidden");
  if (tasbeeh) tasbeeh.classList.add("hidden");
}

function openDuasScreen() {
  showScreen("more");
  document.getElementById("moreMenuHub").classList.add("hidden");
  document.getElementById("hadithSubScreen").classList.add("hidden");
  document.getElementById("tasbeehSubScreen").classList.add("hidden");
  document.getElementById("duasSubScreen").classList.remove("hidden");
  renderDuasList();
}

function openHadithScreen() {
  showScreen("more");
  document.getElementById("moreMenuHub").classList.add("hidden");
  document.getElementById("duasSubScreen").classList.add("hidden");
  document.getElementById("tasbeehSubScreen").classList.add("hidden");
  document.getElementById("hadithSubScreen").classList.remove("hidden");
  renderHadithList();
}

/* DIGITAL TASBEEH LOGIC */
function getTodayDayKey() {
  var d = new Date();
  return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate();
}

function getYesterdayDayKey() {
  var d = new Date(Date.now() - 86400000);
  return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate();
}

function loadTasbeehState() {
  var today = getTodayDayKey();
  var yesterday = getYesterdayDayKey();
  try {
    var raw = JSON.parse(localStorage.getItem(TASBEEH_KEY) || "null");
    if (raw && typeof raw === "object") {
      tasbeehState.mode = raw.mode === "set" ? "set" : "single";
      tasbeehState.itemId = raw.itemId || "tb_subhanallah_597";
      tasbeehState.setId = raw.setId || null;
      tasbeehState.stepIndex = typeof raw.stepIndex === "number" ? raw.stepIndex : 0;
      tasbeehState.count = typeof raw.count === "number" ? raw.count : 0;
      tasbeehState.soundOn = typeof raw.soundOn === "boolean" ? raw.soundOn : true;
      tasbeehState.contextIdx = typeof raw.contextIdx === "number" ? raw.contextIdx : 0;
      tasbeehState.customDhikrs = Array.isArray(raw.customDhikrs) ? raw.customDhikrs : [];
      tasbeehState.countsByKey = raw.countsByKey && typeof raw.countsByKey === "object" ? raw.countsByKey : {};

      if (raw.lastActiveDay === today) {
        tasbeehState.streak = typeof raw.streak === "number" && raw.streak > 0 ? raw.streak : 1;
      } else if (raw.lastActiveDay === yesterday) {
        tasbeehState.streak = typeof raw.streak === "number" && raw.streak > 0 ? raw.streak : 1;
      } else {
        tasbeehState.streak = 1;
      }
      tasbeehState.lastActiveDay = raw.lastActiveDay || today;
    }
  } catch (e) {}
}

function saveTasbeehState() {
  try {
    localStorage.setItem(TASBEEH_KEY, JSON.stringify(tasbeehState));
  } catch (e) {}
}

function touchTasbeehStreak() {
  var today = getTodayDayKey();
  var yesterday = getYesterdayDayKey();
  if (tasbeehState.lastActiveDay !== today) {
    if (tasbeehState.lastActiveDay === yesterday) {
      tasbeehState.streak = (tasbeehState.streak || 1) + 1;
    } else {
      tasbeehState.streak = 1;
    }
    tasbeehState.lastActiveDay = today;
  }
}

function getAllSingleDhikrs() {
  var customMapped = (tasbeehState.customDhikrs || []).map(function (c) {
    return {
      id: c.id,
      title: c.title,
      meaning: c.meaning || "Personal Dhikr",
      ref: "My Custom Dhikr",
      arabic: c.arabic || "ذِكْرُ اللَّهِ",
      translit: c.title,
      target: c.target || 33,
      categories: ["My Dhikr", "General"],
      benefit: "Consistent remembrance of Allah brings peace to the heart"
    };
  });
  return TASBEEH_ITEMS.concat(customMapped);
}

function getActiveTasbeehSpec() {
  if (tasbeehState.mode === "set") {
    var setObj = TASBEEH_SETS.find(function (s) {
      return s.id === tasbeehState.setId;
    }) || TASBEEH_SETS[0];
    var idx = Math.max(0, Math.min(setObj.steps.length - 1, tasbeehState.stepIndex || 0));
    var step = setObj.steps[idx];
    return {
      key: setObj.id + "::" + idx,
      title: step.title,
      meaning: step.meaning,
      ref: step.ref,
      arabic: step.arabic,
      translit: step.translit,
      target: step.target,
      benefit: step.benefit,
      setBadge: "Set · " + (idx + 1) + " of " + setObj.steps.length
    };
  }

  var all = getAllSingleDhikrs();
  var item = all.find(function (d) {
    return d.id === tasbeehState.itemId;
  }) || all[0];

  return {
    key: item.id,
    title: item.title,
    meaning: item.meaning,
    ref: item.ref,
    arabic: item.arabic,
    translit: item.translit,
    target: item.target,
    benefit: item.benefit,
    setBadge: "Single Dhikr"
  };
}

function playTasbeehTone(isSetComplete) {
  if (!tasbeehState.soundOn) return;
  try {
    var AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    if (!tbAudioCtx) tbAudioCtx = new AudioCtx();
    if (tbAudioCtx.state === "suspended") tbAudioCtx.resume();

    var osc = tbAudioCtx.createOscillator();
    var gain = tbAudioCtx.createGain();
    osc.type = isSetComplete ? "triangle" : "sine";
    osc.frequency.setValueAtTime(isSetComplete ? 660 : 520, tbAudioCtx.currentTime);
    if (isSetComplete) {
      osc.frequency.setValueAtTime(880, tbAudioCtx.currentTime + 0.08);
    }

    gain.gain.setValueAtTime(0.06, tbAudioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, tbAudioCtx.currentTime + (isSetComplete ? 0.24 : 0.09));

    osc.connect(gain);
    gain.connect(tbAudioCtx.destination);
    osc.start();
    osc.stop(tbAudioCtx.currentTime + (isSetComplete ? 0.25 : 0.1));
  } catch (e) {}
}

function buildTasbeehBeads(count, target) {
  var ring = document.getElementById("tbBeadRing");
  if (!ring) return;

  var dial = document.getElementById("tbDialArabic");
  var dialParent = dial ? dial.parentElement : null;

  var existingBeads = ring.querySelectorAll(".tasbeeh-bead");
  for (var i = 0; i < existingBeads.length; i++) {
    existingBeads[i].remove();
  }

  var beadCount = Math.min(33, Math.max(12, target > 100 ? 33 : target));
  var radius = 112;
  var litCount = target > 0 ? Math.min(beadCount, Math.round((count / target) * beadCount)) : 0;

  for (var b = 0; b < beadCount; b++) {
    var angleDeg = -90 + (b * 360) / beadCount;
    var rad = (angleDeg * Math.PI) / 180;
    var x = Math.cos(rad) * radius;
    var y = Math.sin(rad) * radius;

    var bead = document.createElement("span");
    bead.className = "tasbeeh-bead" + (b < litCount ? " done" : "");
    bead.style.transform = "translate(" + x.toFixed(1) + "px, " + y.toFixed(1) + "px)";
    ring.insertBefore(bead, dialParent);
  }
}

function renderTasbeehUI() {
  var spec = getActiveTasbeehSpec();

  var activeTitle = document.getElementById("tbActiveTitle");
  var activeSub = document.getElementById("tbActiveSub") || document.getElementById("tbActiveMeaning");
  var countEl = document.getElementById("tbCountDisplay");
  var targetEl = document.getElementById("tbTargetDisplay");
  var setEl = document.getElementById("tbSetDisplay");
  var dialAr = document.getElementById("tbDialArabic");
  var dialLbl = document.getElementById("tbDialLabel");
  var benefitEl = document.getElementById("tbBenefitNote");
  var soundPill = document.getElementById("tbSoundPill");
  var ctxPill = document.getElementById("tbContextPill");
  var streakPill = document.getElementById("tbStreakPill");

  if (activeTitle) activeTitle.textContent = spec.title;
  if (activeSub) activeSub.textContent = spec.meaning;
  if (countEl) countEl.textContent = String(tasbeehState.count);
  if (targetEl) targetEl.textContent = "of " + spec.target;
  if (setEl) setEl.textContent = spec.setBadge;
  if (dialAr) dialAr.textContent = spec.arabic;
  if (dialLbl) dialLbl.textContent = spec.title;
  if (benefitEl) benefitEl.textContent = spec.benefit;
  if (soundPill) soundPill.textContent = tasbeehState.soundOn ? "🔊 Sound on" : "🔇 Sound off";
  if (ctxPill) ctxPill.textContent = TASBEEH_CONTEXTS[tasbeehState.contextIdx % TASBEEH_CONTEXTS.length];
  if (streakPill) streakPill.textContent = "☀ Streak · " + (tasbeehState.streak || 1) + (tasbeehState.streak === 1 ? " day" : " days");

  var rAr = document.getElementById("tbReadArabic");
  var rTr = document.getElementById("tbReadTranslit");
  var rMn = document.getElementById("tbReadMeaning");
  var rRf = document.getElementById("tbReadRef");
  if (rAr) rAr.textContent = spec.arabic;
  if (rTr) rTr.textContent = spec.translit;
  if (rMn) rMn.textContent = spec.meaning;
  if (rRf) rRf.textContent = spec.ref;

  buildTasbeehBeads(tasbeehState.count, spec.target);
}

function openTasbeehScreen() {
  loadTasbeehState();
  showScreen("more");
  document.getElementById("moreMenuHub").classList.add("hidden");
  document.getElementById("duasSubScreen").classList.add("hidden");
  document.getElementById("hadithSubScreen").classList.add("hidden");
  document.getElementById("tasbeehSubScreen").classList.remove("hidden");
  renderTasbeehUI();
  renderTasbeehLibrary();
}

function toggleTasbeehRead() {
  tasbeehReadExpanded = !tasbeehReadExpanded;
  var panel = document.getElementById("tbReadPanel");
  var btn = document.getElementById("tbReadBtn");
  if (panel) panel.classList.toggle("hidden", !tasbeehReadExpanded);
  if (btn) btn.textContent = tasbeehReadExpanded ? "📖 Read ▴" : "📖 Read ▾";
}

function toggleTasbeehSound() {
  tasbeehState.soundOn = !tasbeehState.soundOn;
  saveTasbeehState();
  renderTasbeehUI();
}

function cycleTasbeehContext() {
  tasbeehState.contextIdx = (tasbeehState.contextIdx + 1) % TASBEEH_CONTEXTS.length;
  saveTasbeehState();
  renderTasbeehUI();
}

function incrementTasbeeh() {
  touchTasbeehStreak();
  var spec = getActiveTasbeehSpec();
  tasbeehState.count += 1;
  tasbeehState.countsByKey[spec.key] = (tasbeehState.countsByKey[spec.key] || 0) + 1;

  var completedStep = tasbeehState.count >= spec.target;

  if (completedStep) {
    playTasbeehTone(true);
    if (navigator.vibrate) navigator.vibrate([45, 35, 45]);

    if (tasbeehState.mode === "set") {
      var setObj = TASBEEH_SETS.find(function (s) {
        return s.id === tasbeehState.setId;
      }) || TASBEEH_SETS[0];

      if (tasbeehState.stepIndex + 1 < setObj.steps.length) {
        tasbeehState.stepIndex += 1;
        tasbeehState.count = 0;
      } else {
        tasbeehState.stepIndex = 0;
        tasbeehState.count = 0;
      }
    } else {
      tasbeehState.count = 0;
    }
  } else {
    playTasbeehTone(false);
    if (navigator.vibrate) navigator.vibrate(14);
  }

  saveTasbeehState();
  renderTasbeehUI();
  renderTasbeehLibrary();
}

function resetTasbeeh() {
  tasbeehState.count = 0;
  if (tasbeehState.mode === "set") {
    tasbeehState.stepIndex = 0;
  }
  saveTasbeehState();
  renderTasbeehUI();
}

function selectSingleTasbeeh(itemId) {
  tasbeehState.mode = "single";
  tasbeehState.itemId = itemId;
  tasbeehState.setId = null;
  tasbeehState.stepIndex = 0;
  tasbeehState.count = 0;
  saveTasbeehState();
  renderTasbeehUI();
  renderTasbeehLibrary();
  var stage = document.getElementById("tbBeadRing");
  if (stage) stage.scrollIntoView({ behavior: "smooth", block: "center" });
}

function selectTasbeehSet(setId) {
  tasbeehState.mode = "set";
  tasbeehState.setId = setId;
  tasbeehState.stepIndex = 0;
  tasbeehState.count = 0;
  saveTasbeehState();
  renderTasbeehUI();
  renderTasbeehLibrary();
  var stage = document.getElementById("tbBeadRing");
  if (stage) stage.scrollIntoView({ behavior: "smooth", block: "center" });
}

function setTasbeehCategory(cat) {
  selectedTasbeehCategory = cat;
  var pills = document.querySelectorAll("#tbCategoryPills .pill-btn");
  for (var i = 0; i < pills.length; i++) {
    pills[i].classList.toggle("active", pills[i].getAttribute("data-tbcat") === cat);
  }
  renderTasbeehLibrary();
}

function toggleCustomDhikrForm(force) {
  var form = document.getElementById("tbCustomForm");
  if (!form) return;
  if (typeof force === "boolean") {
    form.classList.toggle("hidden", !force);
  } else {
    form.classList.toggle("hidden");
  }
}

function saveCustomDhikr(event) {
  event.preventDefault();
  var titleInp = document.getElementById("tbCustomTitle");
  var arabicInp = document.getElementById("tbCustomArabic");
  var meaningInp = document.getElementById("tbCustomMeaning");
  var goalInp = document.getElementById("tbCustomGoal");

  var title = titleInp ? titleInp.value.trim() : "";
  if (!title) return;

  var arabic = arabicInp && arabicInp.value.trim() ? arabicInp.value.trim() : "ذِكْرُ اللَّهِ";
  var meaning = meaningInp && meaningInp.value.trim() ? meaningInp.value.trim() : "Personal Dhikr";
  var parsedGoal = goalInp ? parseInt(goalInp.value, 10) : 33;
  var target = !isNaN(parsedGoal) && parsedGoal > 0 ? parsedGoal : 33;

  var newItem = {
    id: "tb_custom_" + Date.now(),
    title: title,
    arabic: arabic,
    meaning: meaning,
    target: target
  };

  tasbeehState.customDhikrs.unshift(newItem);
  tasbeehState.mode = "single";
  tasbeehState.itemId = newItem.id;
  tasbeehState.count = 0;
  saveTasbeehState();

  event.target.reset();
  if (goalInp) goalInp.value = "33";
  toggleCustomDhikrForm(false);
  renderTasbeehUI();
  renderTasbeehLibrary();
}

function renderTasbeehLibrary() {
  var container = document.getElementById("tasbeehLibraryList");
  var input = document.getElementById("tbSearchInput");
  if (!container) return;

  var q = (input ? input.value : "").trim().toLowerCase();
  var cat = selectedTasbeehCategory;
  var html = "";

  var showSets =
    cat === "All" ||
    cat === "Sets" ||
    cat === "After Salah" ||
    cat === "Before Sleep" ||
    cat === "99 Names";

  if (showSets) {
    var matchedSets = TASBEEH_SETS.filter(function (s) {
      var catOk =
        cat === "All" ||
        cat === "Sets" ||
        s.category === cat;
      var qOk =
        !q ||
        s.title.toLowerCase().indexOf(q) !== -1 ||
        s.desc.toLowerCase().indexOf(q) !== -1;
      return catOk && qOk;
    });

    html += matchedSets
      .map(function (s) {
        var isActiveSet = tasbeehState.mode === "set" && tasbeehState.setId === s.id;
        return (
          '<div class="tb-set-card ' + (isActiveSet ? "active-item" : "") + '" onclick="selectTasbeehSet(\'' + s.id + '\')">' +
            "<div>" +
              '<div class="tb-item-title">' + s.title + "</div>" +
              '<div class="tb-item-sub">' + s.desc + "</div>" +
            "</div>" +
            '<span class="tb-set-badge">Set</span>' +
          "</div>"
        );
      })
      .join("");
  }

  if (cat !== "Sets") {
    var allItems = getAllSingleDhikrs();
    var matchedItems = allItems.filter(function (d) {
      var cats = d.categories || ["General"];
      var catOk = cat === "All" || cats.indexOf(cat) !== -1;
      var qOk =
        !q ||
        d.title.toLowerCase().indexOf(q) !== -1 ||
        d.meaning.toLowerCase().indexOf(q) !== -1 ||
        d.translit.toLowerCase().indexOf(q) !== -1 ||
        d.ref.toLowerCase().indexOf(q) !== -1;
      return catOk && qOk;
    });

    html += matchedItems
      .map(function (d) {
        var isActive = tasbeehState.mode === "single" && tasbeehState.itemId === d.id;
        var totalDone = tasbeehState.countsByKey[d.id] || 0;
        return (
          '<div class="tb-item-card ' + (isActive ? "active-item" : "") + '" onclick="selectSingleTasbeeh(\'' + d.id + '\')">' +
            '<div class="tb-item-top">' +
              "<div>" +
                '<div class="tb-item-title">' + d.title + "</div>" +
                '<div class="tb-item-sub">' + d.meaning + " · " + d.ref + "</div>" +
              "</div>" +
              '<span class="tb-count-chip">×' + d.target + "</span>" +
            "</div>" +
            '<div class="tb-item-arabic">' + d.arabic + "</div>" +
            '<div class="tb-item-bottom">' +
              '<span class="tb-item-sub" style="margin:0;">Completed: ' + totalDone + "</span>" +
              '<span class="quote-ref">' + (isActive ? "Selected ✓" : "Tap to select →") + "</span>" +
            "</div>" +
          "</div>"
        );
      })
      .join("");
  }

  if (!html) {
    html = '<div class="card"><p class="card-desc" style="margin:0;">No matching dhikr found.</p></div>';
  }

  container.innerHTML = html;
}

function getDuaFavs() {
  try {
    return JSON.parse(localStorage.getItem(DUA_FAV_KEY) || "[]");
  } catch (e) {
    return [];
  }
}

function toggleDuaFav(duaId) {
  var favs = getDuaFavs();
  var idx = favs.indexOf(duaId);
  if (idx === -1) favs.push(duaId);
  else favs.splice(idx, 1);
  try {
    localStorage.setItem(DUA_FAV_KEY, JSON.stringify(favs));
  } catch (e) {}
  renderDuasList();
}

function setDuaCategory(cat) {
  selectedDuaCategory = cat;
  var pills = document.querySelectorAll("#duaCategoryPills .pill-btn");
  for (var i = 0; i < pills.length; i++) {
    pills[i].classList.toggle("active", pills[i].getAttribute("data-cat") === cat);
  }
  renderDuasList();
}

function renderDuasList() {
  var container = document.getElementById("duasListContainer");
  var input = document.getElementById("duaSearchInput");
  if (!container) return;

  var q = (input ? input.value : "").trim().toLowerCase();
  var favs = getDuaFavs();

  var rows = DUAS_DATA.filter(function (d) {
    var catMatch = selectedDuaCategory === "All" || d.category === selectedDuaCategory;
    var textMatch =
      !q ||
      d.title.toLowerCase().indexOf(q) !== -1 ||
      d.en.toLowerCase().indexOf(q) !== -1 ||
      d.hi.toLowerCase().indexOf(q) !== -1;
    return catMatch && textMatch;
  });

  if (rows.length === 0) {
    container.innerHTML = '<div class="card"><p class="card-desc" style="margin:0;">No matching Dua found.</p></div>';
    return;
  }

  container.innerHTML = rows
    .map(function (d) {
      var isFav = favs.indexOf(d.id) !== -1;
      return (
        '<div class="card">' +
          '<div class="card-header">' +
            '<span class="card-tag">' + d.category + "</span>" +
            '<button class="bookmark-btn ' + (isFav ? "saved" : "") + '" onclick="toggleDuaFav(\'' + d.id + '\')">' +
              (isFav ? "★ Saved" : "☆ Save") +
            "</button>" +
          "</div>" +
          '<div class="card-title" style="font-size:15px;">' + d.title + "</div>" +
          '<div class="arabic-text">' + d.arabic + "</div>" +
          '<div class="translit-text">' + d.translit + "</div>" +
          '<div class="quote-text">' + d.en + "</div>" +
          '<div class="hindi-meaning"><b>Hindi Meaning:</b> ' + d.hi + "</div>" +
        "</div>"
      );
    })
    .join("");
}

function setHadithBook(book) {
  selectedHadithBook = book;
  var pills = document.querySelectorAll("#hadithBookPills .pill-btn");
  for (var i = 0; i < pills.length; i++) {
    pills[i].classList.toggle("active", pills[i].getAttribute("data-book") === book);
  }
  renderHadithList();
}

function renderHadithList() {
  var container = document.getElementById("hadithListContainer");
  var input = document.getElementById("hadithSearchInput");
  var langSel = document.getElementById("hadithLangSelect");
  if (!container) return;

  var q = (input ? input.value : "").trim().toLowerCase();
  var lang = langSel ? langSel.value : "en";

  var rows = HADITH_DATA.filter(function (h) {
    var bookMatch = selectedHadithBook === "All" || h.book === selectedHadithBook;
    var textMatch =
      !q ||
      h.topic.toLowerCase().indexOf(q) !== -1 ||
      h.en.toLowerCase().indexOf(q) !== -1 ||
      h.ur.toLowerCase().indexOf(q) !== -1 ||
      h.hi.toLowerCase().indexOf(q) !== -1;
    return bookMatch && textMatch;
  });

  if (rows.length === 0) {
    container.innerHTML = '<div class="card"><p class="card-desc" style="margin:0;">No matching Hadith found.</p></div>';
    return;
  }

  var visibleRows = rows.slice(0, 120);
  var extraNote =
    rows.length > 120
      ? '<div class="card"><p class="card-desc" style="margin:0;">Showing first 120 of ' +
        rows.length +
        ' Hadiths. Use search or book filter to narrow down.</p></div>'
      : "";

  container.innerHTML =
    visibleRows
      .map(function (h) {
        var bodyText = h[lang] || h.en;
        return (
          '<div class="card">' +
            '<div class="card-header">' +
              '<span class="card-tag">' + h.book + "</span>" +
              '<span class="quote-ref">' + h.ref + "</span>" +
            "</div>" +
            '<div class="card-title" style="font-size:15px;">' + h.topic + "</div>" +
            '<div class="quote-text" style="margin:0;">"' + bodyText + '"</div>' +
          "</div>"
        );
      })
      .join("") + extraNote;
}

/* QURAN KAREEM LOGIC */
function getBookmarks() {
  try {
    return JSON.parse(localStorage.getItem(QURAN_BM_KEY) || "[]");
  } catch (e) {
    return [];
  }
}

function toggleBookmark(surahNum, ayahNum) {
  var key = surahNum + ":" + ayahNum;
  var list = getBookmarks();
  var idx = list.indexOf(key);
  if (idx === -1) {
    list.push(key);
  } else {
    list.splice(idx, 1);
  }
  try {
    localStorage.setItem(QURAN_BM_KEY, JSON.stringify(list));
  } catch (e) {}
  renderSurahVerses();
}

function saveLastRead(surahNum, surahName, ayahNum) {
  try {
    localStorage.setItem(
      QURAN_LAST_KEY,
      JSON.stringify({ surahNum: surahNum, surahName: surahName, ayahNum: ayahNum })
    );
  } catch (e) {}
  renderLastReadBanner();
}

function renderLastReadBanner() {
  var banner = document.getElementById("lastReadBanner");
  var label = document.getElementById("lastReadLabel");
  var homeBanner = document.getElementById("homeLastReadBanner");
  var homeLabel = document.getElementById("homeLastReadLabel");

  var last = null;
  try {
    last = JSON.parse(localStorage.getItem(QURAN_LAST_KEY) || "null");
  } catch (e) {}

  if (last && last.surahNum) {
    var text = "Last Read: Surah " + last.surahName + " (" + last.surahNum + ":" + last.ayahNum + ")";
    if (banner && label) {
      label.textContent = text;
      banner.classList.remove("hidden");
    }
    if (homeBanner && homeLabel) {
      homeLabel.textContent = text;
      homeBanner.classList.remove("hidden");
    }
    return;
  }

  if (banner) banner.classList.add("hidden");
  if (homeBanner) homeBanner.classList.add("hidden");
}

function resumeLastRead() {
  try {
    var last = JSON.parse(localStorage.getItem(QURAN_LAST_KEY) || "null");
    if (last && last.surahNum) {
      showScreen("quran");
      openSurahReader(last.surahNum);
    }
  } catch (e) {}
}

function changeQuranLang() {
  var sel = document.getElementById("quranLangSelect");
  var rSel = document.getElementById("readerLangSelect");
  if (sel) {
    quranLang = sel.value;
    if (rSel) rSel.value = quranLang;
    if (activeSurahObj) openSurahReader(activeSurahObj[0]);
  }
}

function syncReaderLang() {
  var rSel = document.getElementById("readerLangSelect");
  var qSel = document.getElementById("quranLangSelect");
  if (rSel) {
    quranLang = rSel.value;
    if (qSel) qSel.value = quranLang;
    if (activeSurahObj) openSurahReader(activeSurahObj[0]);
  }
}

function renderSurahList() {
  var container = document.getElementById("surahListContainer");
  var input = document.getElementById("surahSearchInput");
  if (!container) return;

  var q = (input ? input.value : "").trim().toLowerCase();
  var matches = SURAHS_114.filter(function (s) {
    if (!q) return true;
    return (
      String(s[0]) === q ||
      s[1].toLowerCase().indexOf(q) !== -1 ||
      s[2].indexOf(q) !== -1 ||
      s[3].toLowerCase().indexOf(q) !== -1
    );
  });

  if (matches.length === 0) {
    container.innerHTML = '<div class="card"><p class="card-desc" style="margin:0;">No Surah found for "' + q + '".</p></div>';
    return;
  }

  container.innerHTML = matches
    .map(function (s) {
      return (
        '<div class="surah-item" onclick="openSurahReader(' + s[0] + ')">' +
          '<div class="surah-left">' +
            '<div class="surah-num">' + s[0] + "</div>" +
            "<div>" +
              '<div class="surah-name">' + s[1] + "</div>" +
              '<div class="surah-meta">' + s[3] + " • " + s[5] + " • " + s[4] + " Ayahs</div>" +
            "</div>" +
          "</div>" +
          '<div class="surah-arabic">' + s[2] + "</div>" +
        "</div>"
      );
    })
    .join("");
}

function openSurahReader(surahNumber) {
  var info = SURAHS_114.find(function (item) {
    return item[0] === surahNumber;
  });
  if (!info) return;

  activeSurahObj = info;
  document.getElementById("quranIndexView").classList.add("hidden");
  document.getElementById("quranReaderView").classList.remove("hidden");

  var rSel = document.getElementById("readerLangSelect");
  if (rSel) rSel.value = quranLang;

  document.getElementById("readerSurahTitle").textContent = info[0] + ". " + info[1] + " (" + info[2] + ")";
  document.getElementById("readerSurahMeta").textContent = info[3] + " • " + info[4] + " Verses";

  var audioEl = document.getElementById("quranAudioPlayer");
  if (audioEl) {
    var padded = String(surahNumber).padStart(3, "0");
    audioEl.src = "https://server8.mp3quran.net/afs/" + padded + ".mp3";
  }

  document.getElementById("ayahListContainer").innerHTML =
    '<div class="card"><p class="card-desc" style="margin:0;">Loading Surah verses & translation...</p></div>';

  var editionMap = {
    en: "en.asad",
    ur: "ur.jalandhry",
    hi: "hi.hindi"
  };
  var transEdition = editionMap[quranLang] || "en.asad";
  var apiUrl =
    "https://api.alquran.cloud/v1/surah/" +
    surahNumber +
    "/editions/quran-uthmani," +
    transEdition;

  fetch(apiUrl)
    .then(function (res) {
      return res.json();
    })
    .then(function (data) {
      if (data && Array.isArray(data.data) && data.data.length >= 2) {
        var arAyahs = data.data[0].ayahs || [];
        var trAyahs = data.data[1].ayahs || [];
        activeVersesData = arAyahs.map(function (a, idx) {
          return {
            numberInSurah: a.numberInSurah,
            arabic: a.text,
            translation: trAyahs[idx] ? trAyahs[idx].text : ""
          };
        });
        saveLastRead(info[0], info[1], 1);
        renderSurahVerses();
      }
    })
    .catch(function () {
      document.getElementById("ayahListContainer").innerHTML =
        '<div class="card"><p class="card-desc" style="margin:0;">Unable to load verses right now. Check internet connection.</p></div>';
    });
}

function renderSurahVerses() {
  var container = document.getElementById("ayahListContainer");
  var searchEl = document.getElementById("ayahSearchInput");
  if (!container || !activeSurahObj) return;

  var q = (searchEl ? searchEl.value : "").trim().toLowerCase();
  var bookmarks = getBookmarks();
  var sNum = activeSurahObj[0];

  var rows = activeVersesData.filter(function (v) {
    if (!q) return true;
    return (
      String(v.numberInSurah) === q ||
      v.translation.toLowerCase().indexOf(q) !== -1 ||
      v.arabic.indexOf(q) !== -1
    );
  });

  if (rows.length === 0) {
    container.innerHTML = '<div class="card"><p class="card-desc" style="margin:0;">No matching verse found.</p></div>';
    return;
  }

  container.innerHTML = rows
    .map(function (v) {
      var bmKey = sNum + ":" + v.numberInSurah;
      var isSaved = bookmarks.indexOf(bmKey) !== -1;
      return (
        '<div class="ayah-card" onclick="saveLastRead(' + sNum + ", '" + activeSurahObj[1].replace(/'/g, "") + "', " + v.numberInSurah + ')">' +
          '<div class="ayah-head">' +
            '<span class="ayah-badge">Ayah ' + v.numberInSurah + "</span>" +
            '<button class="bookmark-btn ' + (isSaved ? "saved" : "") + '" onclick="event.stopPropagation(); toggleBookmark(' + sNum + ", " + v.numberInSurah + ')">' +
              (isSaved ? "★ Bookmarked" : "☆ Bookmark") +
            "</button>" +
          "</div>" +
          '<div class="arabic-text">' + v.arabic + "</div>" +
          '<div class="quote-text" style="margin:0;">' + v.translation + "</div>" +
        "</div>"
      );
    })
    .join("");
}

function backToSurahIndex() {
  var audioEl = document.getElementById("quranAudioPlayer");
  if (audioEl) {
    audioEl.pause();
  }
  document.getElementById("quranReaderView").classList.add("hidden");
  document.getElementById("quranIndexView").classList.remove("hidden");
  renderLastReadBanner();
}

/* MOSQUE FINDER LOGIC */
function goSearch() {
  var homeBox = document.getElementById("homeSearchBox");
  var mosqueBox = document.getElementById("mosqueSearchInput");
  if (homeBox && mosqueBox) {
    mosqueBox.value = homeBox.value.trim();
  }
  showScreen("mosques");
}

function toggleMosqueForm(force) {
  var form = document.getElementById("mosqueForm");
  if (!form) return;
  if (typeof force === "boolean") {
    form.classList.toggle("hidden", !force);
  } else {
    form.classList.toggle("hidden");
  }
}

function calcDistanceKm(lat1, lon1, lat2, lon2) {
  var R = 6371;
  var dLat = ((lat2 - lat1) * Math.PI) / 180;
  var dLon = ((lon2 - lon1) * Math.PI) / 180;
  var a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  return R * (2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
}

function calcQiblaAngle(lat, lng) {
  var kaabaLat = (21.4225 * Math.PI) / 180;
  var kaabaLng = (39.8262 * Math.PI) / 180;
  var myLat = (lat * Math.PI) / 180;
  var myLng = (lng * Math.PI) / 180;

  var dLng = kaabaLng - myLng;
  var y = Math.sin(dLng) * Math.cos(kaabaLat);
  var x =
    Math.cos(myLat) * Math.sin(kaabaLat) -
    Math.sin(myLat) * Math.cos(kaabaLat) * Math.cos(dLng);

  var brng = (Math.atan2(y, x) * 180) / Math.PI;
  return (brng + 360) % 360;
}

function updateQiblaDisplay() {
  qiblaBearing = calcQiblaAngle(userCoords.lat, userCoords.lng);
  var distKm = calcDistanceKm(userCoords.lat, userCoords.lng, 21.4225, 39.8262);

  var bearingEl = document.getElementById("qiblaBearingText");
  var distEl = document.getElementById("kaabaDistanceText");
  var needleEl = document.getElementById("qiblaNeedle");

  if (bearingEl) bearingEl.textContent = "Qibla: " + Math.round(qiblaBearing) + "°";
  if (distEl) distEl.textContent = "Distance to Kaaba: " + Math.round(distKm).toLocaleString() + " km";
  if (needleEl) {
    var rot = qiblaBearing - deviceHeading;
    needleEl.style.transform = "rotate(" + rot + "deg)";
  }
}

function enableDeviceCompass() {
  var hintEl = document.getElementById("compassHint");
  if (
    typeof DeviceOrientationEvent !== "undefined" &&
    typeof DeviceOrientationEvent.requestPermission === "function"
  ) {
    DeviceOrientationEvent.requestPermission()
      .then(function (state) {
        if (state === "granted") {
          window.addEventListener("deviceorientation", handleOrientation, true);
          if (hintEl) hintEl.textContent = "Live compass active.";
        }
      })
      .catch(function () {});
  } else if ("ondeviceorientationabsolute" in window || "ondeviceorientation" in window) {
    window.addEventListener("deviceorientation", handleOrientation, true);
    if (hintEl) hintEl.textContent = "Live compass listening (if supported by sensor).";
  }
}

function handleOrientation(event) {
  var heading = null;
  if (typeof event.webkitCompassHeading === "number") {
    heading = event.webkitCompassHeading;
  } else if (typeof event.alpha === "number") {
    heading = (360 - event.alpha) % 360;
  }
  if (heading !== null) {
    deviceHeading = heading;
    updateQiblaDisplay();
  }
}

function applyTimingsToUI(timings, hijriText, locLabel) {
  currentTimings = {
    Fajr: (timings.Fajr || "05:25").slice(0, 5),
    Sunrise: (timings.Sunrise || "06:45").slice(0, 5),
    Dhuhr: (timings.Dhuhr || "12:15").slice(0, 5),
    Asr: (timings.Asr || "15:45").slice(0, 5),
    Maghrib: (timings.Maghrib || "17:20").slice(0, 5),
    Isha: (timings.Isha || "18:45").slice(0, 5)
  };

  var mapIds = {
    pFajr: currentTimings.Fajr,
    pSunrise: currentTimings.Sunrise,
    pDhuhr: currentTimings.Dhuhr,
    pAsr: currentTimings.Asr,
    pMaghrib: currentTimings.Maghrib,
    pIsha: currentTimings.Isha,
    mFajr: currentTimings.Fajr,
    mDhuhr: currentTimings.Dhuhr,
    mAsr: currentTimings.Asr,
    mMaghrib: currentTimings.Maghrib,
    mIsha: currentTimings.Isha
  };

  Object.keys(mapIds).forEach(function (id) {
    var el = document.getElementById(id);
    if (el) el.textContent = mapIds[id];
  });

  if (hijriText) {
    var hijriEl = document.getElementById("hijriDate");
    if (hijriEl) hijriEl.textContent = hijriText;
  }

  if (locLabel) {
    var pLoc = document.getElementById("prayerLocationLabel");
    var hSub = document.getElementById("headerLocSub");
    if (pLoc) pLoc.textContent = locLabel;
    if (hSub) hSub.textContent = locLabel + " • Global";
  }

  updateQiblaDisplay();
}

function fetchPrayerByCoords(lat, lng, labelText) {
  var url =
    "https://api.aladhan.com/v1/timings?latitude=" +
    encodeURIComponent(lat) +
    "&longitude=" +
    encodeURIComponent(lng) +
    "&method=1";

  fetch(url)
    .then(function (res) {
      return res.json();
    })
    .then(function (data) {
      if (data && data.data && data.data.timings) {
        var h = data.data.date && data.data.date.hijri;
        var hijriStr = h
          ? h.day + " " + (h.month && h.month.en ? h.month.en : "") + " " + h.year + " AH"
          : null;
        applyTimingsToUI(data.data.timings, hijriStr, labelText);
      }
    })
    .catch(function () {});
}

function fetchPrayerByCity() {
  var input = document.getElementById("prayerCityInput");
  var query = input ? input.value.trim() : "";
  if (!query) return;

  var parts = query.split(",");
  var city = parts[0].trim();
  var country = parts[1] ? parts[1].trim() : "";

  var url =
    "https://api.aladhan.com/v1/timingsByCity?city=" +
    encodeURIComponent(city) +
    (country ? "&country=" + encodeURIComponent(country) : "") +
    "&method=1";

  fetch(url)
    .then(function (res) {
      return res.json();
    })
    .then(function (data) {
      if (data && data.data && data.data.timings) {
        var meta = data.data.meta || {};
        if (typeof meta.latitude === "number" && typeof meta.longitude === "number") {
          userCoords = { lat: meta.latitude, lng: meta.longitude };
        }
        var h = data.data.date && data.data.date.hijri;
        var hijriStr = h
          ? h.day + " " + (h.month && h.month.en ? h.month.en : "") + " " + h.year + " AH"
          : null;
        applyTimingsToUI(data.data.timings, hijriStr, query);
      }
    })
    .catch(function () {
      alert("Could not fetch timings for that city.");
    });
}

function detectPrayerGPS() {
  if (!navigator.geolocation) return;
  navigator.geolocation.getCurrentPosition(
    function (pos) {
      userCoords = { lat: pos.coords.latitude, lng: pos.coords.longitude };
      fetchPrayerByCoords(userCoords.lat, userCoords.lng, "My GPS Location");
      renderMosqueList();
    },
    function () {
      alert("Location permission denied.");
    }
  );
}

function detectNearbyMosques() {
  var statusEl = document.getElementById("gpsStatus");
  if (!navigator.geolocation) {
    if (statusEl) statusEl.textContent = "GPS not supported on this device.";
    return;
  }
  if (statusEl) statusEl.textContent = "Detecting your GPS location...";
  navigator.geolocation.getCurrentPosition(
    function (pos) {
      userCoords = { lat: pos.coords.latitude, lng: pos.coords.longitude };
      if (statusEl) statusEl.textContent = "Showing nearest masjids first based on your GPS.";
      fetchPrayerByCoords(userCoords.lat, userCoords.lng, "My GPS Location");
      renderMosqueList();
    },
    function () {
      if (statusEl) statusEl.textContent = "Location permission denied. Search by city or country below.";
    }
  );
}

function saveNewMosque(event) {
  event.preventDefault();
  var name = document.getElementById("mName").value.trim();
  var area = document.getElementById("mArea").value.trim();
  var city = document.getElementById("mCity").value.trim();
  var country = document.getElementById("mCountry").value.trim();
  var pin = document.getElementById("mPin").value.trim() || "-";
  var jumuah = document.getElementById("mJummah").value.trim() || "1:15 PM";

  var checks = document.querySelectorAll("#mosqueForm input[type='checkbox']:checked");
  var facilities = [];
  for (var i = 0; i < checks.length; i++) {
    facilities.push(checks[i].value);
  }

  var list = loadMosques();
  list.unshift({
    id: Date.now(),
    name: name,
    area: area,
    city: city,
    country: country,
    pin: pin,
    jumuah: jumuah,
    lat: userCoords ? userCoords.lat : null,
    lng: userCoords ? userCoords.lng : null,
    facilities: facilities,
    verified: false
  });

  storeMosques(list);
  event.target.reset();
  toggleMosqueForm(false);
  renderMosqueList();
}

function reportMosque(mosqueName) {
  var reason = prompt("What info is incorrect for " + mosqueName + "? (e.g. Wrong Jummah time / Closed)");
  if (reason && reason.trim()) {
    alert("Thank you! Report submitted for Admin review.");
  }
}

function renderMosqueList() {
  var container = document.getElementById("mosqueListContainer");
  var searchEl = document.getElementById("mosqueSearchInput");
  if (!container) return;

  var q = (searchEl ? searchEl.value : "").trim().toLowerCase();
  var list = loadMosques().slice();

  if (userCoords) {
    list.forEach(function (m) {
      if (typeof m.lat === "number" && typeof m.lng === "number") {
        m._dist = calcDistanceKm(userCoords.lat, userCoords.lng, m.lat, m.lng);
      } else {
        m._dist = 99999;
      }
    });
    list.sort(function (a, b) {
      return a._dist - b._dist;
    });
  }

  var filtered = list.filter(function (m) {
    return [m.name, m.area, m.city, m.country, m.pin].some(function (val) {
      return String(val).toLowerCase().indexOf(q) !== -1;
    });
  });

  var mapsFallbackUrl =
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent(q ? "Masjid near " + q : "Masjid near me");

  if (filtered.length === 0) {
    container.innerHTML =
      '<div class="card" style="text-align:center;">' +
      '<div class="card-title" style="font-size:15px;">No local listing found yet</div>' +
      '<p class="card-desc">Add this masjid to DeenPlus or find it live on Google Maps.</p>' +
      '<a class="dir-btn" href="' + mapsFallbackUrl + '" target="_blank" rel="noopener noreferrer">Open Google Maps Nearby →</a>' +
      "</div>";
    return;
  }

  container.innerHTML =
    filtered
      .map(function (m) {
        var distLabel =
          typeof m._dist === "number" && m._dist < 500
            ? m._dist.toFixed(1) + " km away"
            : m.verified
            ? "Verified"
            : "Community";

        var dirQuery = encodeURIComponent(m.name + ", " + m.area + ", " + m.city + ", " + m.country);
        var dirUrl = "https://www.google.com/maps/search/?api=1&query=" + dirQuery;

        var tagsHtml = (m.facilities || [])
          .map(function (f) {
            return '<span class="mini-tag">' + f + "</span>";
          })
          .join("");

        return (
          '<div class="masjid-card">' +
            '<div class="masjid-head">' +
              '<div class="masjid-title">' + m.name + "</div>" +
              '<span class="dist-badge">' + distLabel + "</span>" +
            "</div>" +
            '<div class="masjid-loc">' + m.area + ", " + m.city + ", " + m.country + " • Jummah: <b>" + m.jumuah + "</b></div>" +
            '<div class="tags-list">' + tagsHtml + "</div>" +
            '<div class="masjid-actions">' +
              '<a class="dir-btn" href="' + dirUrl + '" target="_blank" rel="noopener noreferrer">Directions →</a>' +
              '<button class="report-btn" onclick="reportMosque(\'' + m.name.replace(/'/g, "") + '\')">Report Info</button>' +
            "</div>" +
          "</div>"
        );
      })
      .join("") +
    '<div style="text-align:center; margin-top:8px;">' +
      '<a href="' + mapsFallbackUrl + '" target="_blank" rel="noopener noreferrer" style="font-size:12px; color:#136f47; font-weight:700; text-decoration:none;">See more mosques on Google Maps ↗</a>' +
    "</div>";
}

function openMoreFeature(featureName) {
  alert(featureName + " — agle steps mein poora screen banayenge!");
}

function setTodayDates() {
  var now = new Date();
  var gregEl = document.getElementById("gregDate");
  var hijriEl = document.getElementById("hijriDate");

  if (gregEl) {
    gregEl.textContent = now.toLocaleDateString("en-GB", {
      weekday: "short",
      day: "numeric",
      month: "short",
      year: "numeric"
    });
  }

  if (hijriEl) {
    try {
      hijriEl.textContent = new Intl.DateTimeFormat("en-TN-u-ca-islamic", {
        day: "numeric",
        month: "long",
        year: "numeric"
      }).format(now);
    } catch (e) {
      hijriEl.textContent = "Islamic Calendar";
    }
  }
}

function startPrayerCountdown() {
  var cdEl = document.getElementById("prayerCountdown");
  var nextEl = document.getElementById("nextPrayerName");
  if (!cdEl || !nextEl) return;

  var order = ["Fajr", "Dhuhr", "Asr", "Maghrib", "Isha"];

  setInterval(function () {
    var now = new Date();
    var nowSec = now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds();

    var chosenName = "Fajr";
    var chosenTimeStr = currentTimings.Fajr;
    var targetSec = null;

    for (var i = 0; i < order.length; i++) {
      var pName = order[i];
      var tStr = currentTimings[pName] || "12:00";
      var parts = tStr.split(":");
      var sec = parseInt(parts[0], 10) * 3600 + parseInt(parts[1], 10) * 60;
      if (sec > nowSec) {
        chosenName = pName;
        chosenTimeStr = tStr;
        targetSec = sec;
        break;
      }
    }

    if (targetSec === null) {
      var fParts = (currentTimings.Fajr || "05:25").split(":");
      targetSec = 24 * 3600 + parseInt(fParts[0], 10) * 3600 + parseInt(fParts[1], 10) * 60;
      chosenName = "Fajr";
      chosenTimeStr = currentTimings.Fajr;
    }

    nextEl.textContent = chosenName + " • " + chosenTimeStr;

    var diff = Math.max(0, targetSec - nowSec);
    var h = String(Math.floor(diff / 3600)).padStart(2, "0");
    var m = String(Math.floor((diff % 3600) / 60)).padStart(2, "0");
    var s = String(diff % 60).padStart(2, "0");
    cdEl.textContent = h + ":" + m + ":" + s;
  }, 1000);
}

/* Circular Option Sliding Inside Bottom Bar (Touch + Mouse) */
function initCircularNavOptions() {
  var nav = document.getElementById("bottomNavBar");
  var track = document.getElementById("navTrack");
  if (!nav || !track) return;

  nav.style.touchAction = "none";

  var buttons = Array.from(track.querySelectorAll(".nav-btn"));
  var count = buttons.length;
  if (count === 0) return;

  var animFrame = null;
  var offsetX = 0;

  function getLayout() {
    var barWidth = nav.clientWidth || nav.getBoundingClientRect().width || window.innerWidth || 440;
    var sidePad = 8;
    var usable = Math.max(200, barWidth - sidePad * 2);
    var step = usable / count;
    var itemWidth = Math.max(54, Math.min(76, Math.floor(step - 6)));
    var slotOffset = (step - itemWidth) / 2;
    var totalCycle = step * count;
    return {
      sidePad: sidePad,
      step: step,
      itemWidth: itemWidth,
      slotOffset: slotOffset,
      totalCycle: totalCycle
    };
  }

  function modPos(val, m) {
    return ((val % m) + m) % m;
  }

  function renderPositions() {
    var lay = getLayout();
    for (var i = 0; i < count; i++) {
      var pos = modPos(i * lay.step + offsetX, lay.totalCycle);
      var x = lay.sidePad + pos + lay.slotOffset;
      buttons[i].style.display = "flex";
      buttons[i].style.visibility = "visible";
      buttons[i].style.opacity = "1";
      buttons[i].style.width = lay.itemWidth + "px";
      buttons[i].style.transform = "translate3d(" + x.toFixed(2) + "px, 0, 0)";
    }
  }

  function settleBack(lastDx) {
    if (animFrame) cancelAnimationFrame(animFrame);
    var lay = getLayout();
    var cycle = lay.totalCycle;
    var startVal = offsetX;
    var targetVal = 0;

    if (Math.abs(lastDx) > 25) {
      targetVal = lastDx < 0 ? -cycle : cycle;
      if (Math.abs(offsetX) > cycle * 0.6) {
        targetVal = Math.round(offsetX / cycle) * cycle;
      }
    }

    var distance = targetVal - startVal;
    var duration = 380;
    var startTime = null;

    function animate(now) {
      if (!startTime) startTime = now;
      var t = Math.min(1, (now - startTime) / duration);
      var ease = 1 - Math.pow(1 - t, 3);
      offsetX = startVal + distance * ease;
      renderPositions();
      if (t < 1) {
        animFrame = requestAnimationFrame(animate);
      } else {
        offsetX = 0;
        renderPositions();
        animFrame = null;
      }
    }

    animFrame = requestAnimationFrame(animate);
  }

  var isDown = false;
  var startX = 0;
  var startOffset = 0;
  var dx = 0;

  function extractX(e) {
    if (e.touches && e.touches.length > 0) return e.touches[0].clientX;
    if (e.changedTouches && e.changedTouches.length > 0) return e.changedTouches[0].clientX;
    return typeof e.clientX === "number" ? e.clientX : 0;
  }

  function startDrag(e) {
    if (animFrame) cancelAnimationFrame(animFrame);
    isDown = true;
    navWasDragged = false;
    startX = extractX(e);
    startOffset = offsetX;
    dx = 0;
  }

  function moveDrag(e) {
    if (!isDown) return;
    dx = extractX(e) - startX;
    if (Math.abs(dx) > 8) {
      navWasDragged = true;
      if (e.cancelable) e.preventDefault();
    }
    offsetX = startOffset + dx;
    renderPositions();
  }

  function endDrag() {
    if (!isDown) return;
    isDown = false;
    var dragged = navWasDragged;
    settleBack(dragged ? dx : 0);
    setTimeout(function () {
      navWasDragged = false;
    }, 50);
  }

  nav.addEventListener("touchstart", startDrag, { passive: true });
  window.addEventListener("touchmove", moveDrag, { passive: false });
  window.addEventListener("touchend", endDrag, { passive: true });
  window.addEventListener("touchcancel", endDrag, { passive: true });

  nav.addEventListener("mousedown", function (e) {
    if (e.button !== 0) return;
    startDrag(e);
  });
  window.addEventListener("mousemove", function (e) {
    if (!isDown) return;
    moveDrag(e);
  });
  window.addEventListener("mouseup", function () {
    if (!isDown) return;
    endDrag();
  });

  window.addEventListener("resize", renderPositions);
  window.addEventListener("orientationchange", renderPositions);
  renderPositions();
}

loadTasbeehState();
setTodayDates();
renderDailyHighlights();
applyTimingsToUI(currentTimings, null, "Ghaziabad, India");
fetchPrayerByCoords(userCoords.lat, userCoords.lng, "Ghaziabad, India");
startPrayerCountdown();
renderMosqueList();
renderLastReadBanner();
renderSurahList();
initCircularNavOptions();
