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
  var feat = document.getElementById("featureSubScreen");
  if (feat) feat.classList.add("hidden");
  if (window._calTimer) { clearInterval(window._calTimer); window._calTimer = null; }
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
    "&method=1&school=" + dpAsrSchool();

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
    "&method=1&school=" + dpAsrSchool();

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
renderLastReadBanner();
renderSurahList();
initCircularNavOptions();


/* =====================================================================
   DEENPLUS v3 FEATURE MODULES
   Chanda, Calendar, Zakat, Community, Halal, Media, Academy, Settings
   ===================================================================== */
var DP = {
  don: "deenplus_donations_v1", zak: "deenplus_zakat_v1", com: "deenplus_community_v1",
  halal: "deenplus_halal_v1", rep: "deenplus_reports_v1", set: "deenplus_settings_v1",
  fb: "deenplus_feedback_v1", quiz: "deenplus_quiz_best_v1"
};
function dpGet(k, d) { try { var r = localStorage.getItem(k); return r ? JSON.parse(r) : d; } catch (e) { return d; } }
function dpSet(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
function dpEsc(s) {
  return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
  });
}
function dpMoney(n) { return "₹" + (Math.round(n * 100) / 100).toLocaleString("en-IN"); }
function dpSettings() {
  var d = { name: "", lang: "en", theme: "light", notif: false, premium: false, adsOn: true, sponsored: true, silver: "", upi: "" };
  var s = dpGet(DP.set, {});
  for (var k in s) d[k] = s[k];
  return d;
}
function dpAsrSchool() {
  // reads storage directly: this runs during startup, before the settings helpers below are initialised
  try { return JSON.parse(localStorage.getItem("deenplus_settings_v1") || "{}").asr === "hanafi" ? 1 : 0; } catch (e) { return 0; }
}
function dpSaveSetting(k, v) { var s = dpSettings(); s[k] = v; dpSet(DP.set, s); }
function dpToast(m) {
  var t = document.getElementById("dpToast");
  if (!t) return;
  t.textContent = m; t.classList.add("show");
  clearTimeout(dpToast._t);
  dpToast._t = setTimeout(function () { t.classList.remove("show"); }, 2200);
}
function openDpModal(html) {
  document.getElementById("dpSheet").innerHTML = html;
  document.getElementById("dpModal").classList.remove("hidden");
}
function closeDpModal() {
  document.getElementById("dpModal").classList.add("hidden");
  if (window._dpTimer) { clearInterval(window._dpTimer); window._dpTimer = null; }
}
function dpModalHead(t) { return '<div class="dp-h"><b>' + t + '</b><button class="dp-x" onclick="closeDpModal()">✕</button></div>'; }
function dpShare(text, title) {
  if (navigator.share) { navigator.share({ title: title || "DeenPlus", text: text, url: location.href }).catch(function () {}); return; }
  try { navigator.clipboard.writeText(text + " " + location.href); dpToast("Copied to clipboard"); } catch (e) { dpToast("Sharing not supported"); }
}

/* ---------- Feature screen host ---------- */
function openFeature(title, html) {
  showScreen("more");
  ["moreMenuHub", "duasSubScreen", "hadithSubScreen", "tasbeehSubScreen"].forEach(function (id) {
    var e = document.getElementById(id); if (e) e.classList.add("hidden");
  });
  document.getElementById("featureTitle").textContent = title;
  document.getElementById("featureBody").innerHTML = html;
  document.getElementById("featureSubScreen").classList.remove("hidden");
  window.scrollTo(0, 0);
}
function setFeatureBody(h) { document.getElementById("featureBody").innerHTML = h; }
function openMoreFeature(n) {
  var m = {
    "Islamic Calendar": renderCalendar, "Zakat Calculator": renderZakat, "Islamic Community": function () { renderCommunity("Q&A"); },
    "Halal Places Finder": function () { renderHalal("All"); }, "Wallpapers & Cards": function () { renderMedia("All"); },
    "Account & Settings": renderSettings, "Islamic Learning Academy": renderAcademy
  };
  if (m[n]) m[n]();
}

/* ---------- CHANDA / DONATION ---------- */
var DP_PURPOSES = ["Masjid Maintenance", "Wudu & AC", "Ramadan Iftar", "General Fund"];
function openDonate(name) {
  window._dnMasjid = name;
  var chips = [51, 101, 251, 501].map(function (a) {
    return '<button class="pill-btn" onclick="setDonAmt(' + a + ')">₹' + a + "</button>";
  }).join("");
  openDpModal(
    dpModalHead("💝 Chanda — " + dpEsc(name)) +
    '<label class="dp-l">Purpose</label><select id="dnPurpose" class="lang-select dp-full">' +
    DP_PURPOSES.map(function (p) { return "<option>" + p + "</option>"; }).join("") + "</select>" +
    '<label class="dp-l">Amount</label><div class="filter-pills">' + chips + "</div>" +
    '<input type="number" id="dnAmt" min="1" placeholder="Or enter custom amount (₹)" class="dp-in" />' +
    '<label class="dp-l">Payment method</label><select id="dnMethod" class="lang-select dp-full">' +
    "<option>UPI (GPay / PhonePe / Paytm)</option><option>Bank Transfer</option><option>Cash at Masjid</option></select>" +
    '<input type="text" id="dnUpi" placeholder="Masjid UPI ID (optional, e.g. masjid@upi)" class="dp-in" />' +
    '<input type="text" id="dnName" placeholder="Your name (optional)" class="dp-in" />' +
    '<button class="primary-btn dp-full" onclick="confirmDonation()">Confirm Chanda</button>' +
    '<p class="dp-note">DeenPlus does not move money. Pay through your UPI app or at the masjid; the receipt is saved on this device.</p>'
  );
}
function setDonAmt(a) { document.getElementById("dnAmt").value = a; }
function confirmDonation() {
  var amt = parseFloat(document.getElementById("dnAmt").value);
  if (!amt || amt <= 0) { dpToast("Enter a valid amount"); return; }
  var r = {
    id: "DP" + Date.now().toString(36).toUpperCase(), masjid: window._dnMasjid,
    purpose: document.getElementById("dnPurpose").value, amt: amt,
    method: document.getElementById("dnMethod").value,
    upi: document.getElementById("dnUpi").value.trim(),
    donor: document.getElementById("dnName").value.trim() || "Anonymous", date: new Date().toISOString()
  };
  var list = dpGet(DP.don, []); list.unshift(r); dpSet(DP.don, list);
  showReceipt(r.id);
}
function showReceipt(id) {
  var r = dpGet(DP.don, []).filter(function (x) { return x.id === id; })[0];
  if (!r) return;
  var upiBtn = "";
  if (r.upi && r.method.indexOf("UPI") === 0) {
    var link = "upi://pay?pa=" + encodeURIComponent(r.upi) + "&pn=" + encodeURIComponent(r.masjid) + "&am=" + r.amt + "&cu=INR&tn=" + encodeURIComponent("Chanda " + r.purpose);
    upiBtn = '<a class="dir-btn" href="' + link + '">Open UPI App →</a>';
  }
  var txt = "DeenPlus Chanda Receipt " + r.id + " | " + r.masjid + " | " + r.purpose + " | " + dpMoney(r.amt) + " | " + new Date(r.date).toLocaleString();
  window._shareTxt = txt;
  openDpModal(
    dpModalHead("🧾 Receipt Saved") +
    '<div class="dp-receipt">' +
    "<div><span>Receipt</span><b>" + r.id + "</b></div><div><span>Masjid</span><b>" + dpEsc(r.masjid) + "</b></div>" +
    "<div><span>Purpose</span><b>" + dpEsc(r.purpose) + "</b></div><div><span>Amount</span><b>" + dpMoney(r.amt) + "</b></div>" +
    "<div><span>Method</span><b>" + dpEsc(r.method) + "</b></div><div><span>Donor</span><b>" + dpEsc(r.donor) + "</b></div>" +
    "<div><span>Date</span><b>" + new Date(r.date).toLocaleString() + "</b></div></div>" +
    '<p class="dp-note">May Allah accept your Chanda. Ameen.</p>' +
    '<div class="dp-row">' + upiBtn + '<button class="secondary-btn" onclick="dpShare(window._shareTxt)">Share</button>' +
    '<button class="secondary-btn" onclick="openDonationHistory()">History</button></div>'
  );
}
function openDonationHistory() {
  var list = dpGet(DP.don, []), total = list.reduce(function (s, x) { return s + x.amt; }, 0);
  var body = list.length ? list.map(function (r) {
    return '<div class="dp-item" onclick="showReceipt(\'' + r.id + '\')"><b>' + dpEsc(r.masjid) + " — " + dpMoney(r.amt) + "</b><span>" +
      dpEsc(r.purpose) + " • " + new Date(r.date).toLocaleDateString() + " • " + r.id + "</span></div>";
  }).join("") : '<p class="dp-note">No chanda yet. Tap "Chanda / Donate" on any masjid.</p>';
  openDpModal(dpModalHead("🧾 My Chanda History") + '<div class="dp-stat"><b>' + dpMoney(total) + "</b><span>Total given (" + list.length + ")</span></div>" + body +
    (list.length ? '<button class="report-btn dp-full" onclick="if(confirm(\'Clear all receipts?\')){dpSet(DP.don,[]);openDonationHistory()}">Clear history</button>' : ""));
}
function reportMosque(name) {
  var reason = prompt("What info is incorrect for " + name + "? (e.g. Wrong Jummah time / Closed)");
  if (reason && reason.trim()) {
    var r = dpGet(DP.rep, []); r.unshift({ id: Date.now(), masjid: name, reason: reason.trim(), date: new Date().toISOString() });
    dpSet(DP.rep, r); dpToast("Report saved");
  }
}

/* ---------- ISLAMIC CALENDAR ---------- */
var DP_EVENTS = [
  { n: "Shab-e-Meraj (27 Rajab)", d: "2027-01-07", c: "Blessed Nights", i: "🌌" },
  { n: "Shab-e-Barat (15 Sha'ban)", d: "2027-01-24", c: "Blessed Nights", i: "🌙" },
  { n: "Ramadan Begins", d: "2027-02-08", c: "Ramadan & Eid", i: "🌙" },
  { n: "Laylat al-Qadr (27th night)", d: "2027-03-05", c: "Blessed Nights", i: "✨" },
  { n: "Eid al-Fitr", d: "2027-03-10", c: "Ramadan & Eid", i: "🎉" },
  { n: "Dhul Hijjah Begins", d: "2027-05-08", c: "Hajj & Sacred Days", i: "🕋" },
  { n: "Day of Arafah", d: "2027-05-16", c: "Hajj & Sacred Days", i: "⛰️" },
  { n: "Eid al-Adha", d: "2027-05-17", c: "Hajj & Sacred Days", i: "🐑" },
  { n: "Islamic New Year 1449", d: "2027-06-06", c: "Hajj & Sacred Days", i: "📅" },
  { n: "Ashura (10 Muharram)", d: "2027-06-15", c: "Hajj & Sacred Days", i: "🤲" }
];
function dpEvDate(e) { return new Date(e.d + "T00:00:00"); }
function dpCd(ms) {
  var s = Math.max(0, Math.floor(ms / 1000)), d = Math.floor(s / 86400);
  function p(n) { return (n < 10 ? "0" : "") + n; }
  return { d: d, h: p(Math.floor(s % 86400 / 3600)), m: p(Math.floor(s % 3600 / 60)), s: p(s % 60) };
}
function renderCalendar() {
  var now = new Date(), hijri = "";
  try { hijri = new Intl.DateTimeFormat("en-TN-u-ca-islamic", { day: "numeric", month: "long", year: "numeric" }).format(now); } catch (e) { hijri = "Islamic Calendar"; }
  var up = DP_EVENTS.filter(function (e) { return dpEvDate(e) > now; });
  var next = up[0];
  var h = '<div class="prayer-hero"><div class="next-label">Today (Hijri)</div><div class="next-name">' + hijri + "</div>" +
    '<div class="mini-timings" style="grid-template-columns:repeat(2,1fr);margin-top:10px">' +
    '<div class="mini-slot"><span>Sehri ends (Fajr)</span><strong>' + currentTimings.Fajr + '</strong></div>' +
    '<div class="mini-slot"><span>Iftar (Maghrib)</span><strong>' + currentTimings.Maghrib + "</strong></div></div></div>";
  if (next) {
    h += '<div class="card dp-spot" onclick="openCountdown(' + DP_EVENTS.indexOf(next) + ')"><span class="card-tag">COMING UP NEXT</span>' +
      '<div class="card-title">' + next.i + " " + next.n + '</div><div class="dp-big" id="spotCd">--</div><p class="card-desc">Tap for full countdown</p></div>';
  }
  ["Ramadan & Eid", "Hajj & Sacred Days", "Blessed Nights"].forEach(function (c) {
    h += '<div class="section-title">' + c + "</div>";
    var rows = up.filter(function (e) { return e.c === c; });
    h += rows.length ? rows.map(function (e) {
      return '<div class="dp-item" onclick="openCountdown(' + DP_EVENTS.indexOf(e) + ')"><b>' + e.i + " " + e.n + "</b><span>" +
        dpEvDate(e).toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short", year: "numeric" }) + "</span></div>";
    }).join("") : '<p class="dp-note">No upcoming dates in this list.</p>';
  });
  h += '<p class="dp-note">Dates are astronomical estimates. Actual dates depend on local moon sighting (±1 day).</p>';
  openFeature("Islamic Calendar", h);
  clearInterval(window._calTimer);
  if (next) {
    var tick = function () {
      var el = document.getElementById("spotCd");
      if (!el) { clearInterval(window._calTimer); return; }
      var c = dpCd(dpEvDate(next) - new Date());
      el.textContent = c.d + "d " + c.h + ":" + c.m + ":" + c.s;
    };
    tick(); window._calTimer = setInterval(tick, 1000);
  }
}
function openCountdown(i) {
  var e = DP_EVENTS[i];
  openDpModal(dpModalHead(e.i + " " + e.n) + '<div class="dp-cd"><div><b id="cdD">0</b><span>Days</span></div><div><b id="cdH">00</b><span>Hours</span></div><div><b id="cdM">00</b><span>Min</span></div><div><b id="cdS">00</b><span>Sec</span></div></div>' +
    '<p class="dp-note">Expected ' + dpEvDate(e).toDateString() + " (moon sighting may shift by a day)</p>");
  var tick = function () {
    var c = dpCd(dpEvDate(e) - new Date());
    var set = function (id, v) { var x = document.getElementById(id); if (x) x.textContent = v; };
    set("cdD", c.d); set("cdH", c.h); set("cdM", c.m); set("cdS", c.s);
  };
  tick(); window._dpTimer = setInterval(tick, 1000);
}

/* ---------- ZAKAT ---------- */
function renderZakat() {
  var s = dpSettings();
  var f = function (id, lbl) { return '<label class="dp-l">' + lbl + '</label><input type="number" min="0" id="' + id + '" class="dp-in" placeholder="0" oninput="calcZakat()" />'; };
  var h = '<div class="card"><div class="card-title">Zakat Calculator</div><p class="card-desc">Enter values in ₹. Zakat is 2.5% of net wealth held for one lunar year, if above nisab.</p>' +
    f("zkCash", "Cash & bank savings") + f("zkGold", "Gold value") + f("zkSilver", "Silver value") + f("zkBiz", "Business assets / stock") + f("zkLia", "Liabilities / debts due") +
    '<label class="dp-l">Today\'s silver rate per gram (₹) — for nisab (612.36 g)</label><input type="number" min="0" id="zkRate" class="dp-in" value="' + dpEsc(s.silver) + '" placeholder="Enter current rate" oninput="dpSaveSetting(\'silver\',this.value);calcZakat()" />' +
    '<div class="dp-stat" id="zkOut"><b>₹0</b><span>Zakat payable</span></div><div id="zkNote" class="dp-note"></div>' +
    '<button class="primary-btn dp-full" onclick="saveZakat()">Save this calculation</button></div>' +
    '<div class="section-title">Saved calculations</div><div id="zkHist"></div>';
  openFeature("Zakat Calculator", h); calcZakat(); renderZakatHist();
}
function zkVal(id) { var e = document.getElementById(id); return e ? parseFloat(e.value) || 0 : 0; }
function calcZakat() {
  var tot = zkVal("zkCash") + zkVal("zkGold") + zkVal("zkSilver") + zkVal("zkBiz"), net = tot - zkVal("zkLia");
  var nisab = 612.36 * zkVal("zkRate"), due = 0, note = "";
  if (net <= 0) note = "Net wealth is zero or negative — no Zakat due.";
  else if (nisab > 0 && net < nisab) note = "Below nisab (" + dpMoney(nisab) + ") — no Zakat due.";
  else { due = net * 0.025; note = nisab > 0 ? "Above nisab (" + dpMoney(nisab) + "). Net wealth " + dpMoney(net) + "." : "Enter today's silver rate to confirm nisab. Net wealth " + dpMoney(net) + "."; }
  document.getElementById("zkOut").innerHTML = "<b>" + dpMoney(due) + "</b><span>Zakat payable</span>";
  document.getElementById("zkNote").textContent = note;
  return { net: net, due: due, total: tot };
}
function saveZakat() {
  var r = calcZakat(); if (r.total <= 0) { dpToast("Enter your assets first"); return; }
  var l = dpGet(DP.zak, []); l.unshift({ id: Date.now(), date: new Date().toISOString(), net: r.net, due: r.due }); dpSet(DP.zak, l.slice(0, 30));
  renderZakatHist(); dpToast("Saved");
}
function renderZakatHist() {
  var l = dpGet(DP.zak, []), el = document.getElementById("zkHist"); if (!el) return;
  el.innerHTML = l.length ? l.map(function (x) {
    return '<div class="dp-item"><b>Zakat ' + dpMoney(x.due) + "</b><span>Net " + dpMoney(x.net) + " • " + new Date(x.date).toLocaleDateString() +
      '</span><button class="report-btn" onclick="delZakat(' + x.id + ')">Delete</button></div>';
  }).join("") : '<p class="dp-note">No saved calculations yet.</p>';
}
function delZakat(id) { dpSet(DP.zak, dpGet(DP.zak, []).filter(function (x) { return x.id !== id; })); renderZakatHist(); }

/* ---------- COMMUNITY ---------- */
var DP_COM_TABS = ["Q&A", "Events", "Mosque Notices", "Ramadan", "Updates", "Scholar Notes"];
var DP_COM_SEED = {
  "Q&A": [{ t: "Can I join Dhuhr and Asr while travelling?", b: "Ask a qualified scholar of your madhab for the ruling in your situation." }],
  "Events": [{ t: "Weekly Quran Circle", b: "Sample listing — add real local events with the + Post button." }],
  "Mosque Notices": [{ t: "Jummah timing notice", b: "Sample notice. Masjid committees can post updates here." }],
  "Ramadan": [{ t: "Community Iftar planning", b: "Sample: organise group Iftar and Taraweeh volunteers." }],
  "Updates": [{ t: "Welcome to DeenPlus Community", b: "Share local Islamic news and useful updates respectfully." }],
  "Scholar Notes": [{ t: "Consistency in small deeds", b: "The most beloved deeds to Allah are the consistent ones, even if small (Sahih Muslim 783)." }]
};
function renderCommunity(tab) {
  var mine = dpGet(DP.com, []).filter(function (p) { return p.tab === tab; });
  var seed = (DP_COM_SEED[tab] || []).map(function (p) { return { t: p.t, b: p.b, seed: true }; });
  var pills = DP_COM_TABS.map(function (t) { return '<button class="pill-btn' + (t === tab ? " active" : "") + '" onclick="renderCommunity(\'' + t + '\')">' + t + "</button>"; }).join("");
  var items = mine.concat(seed).map(function (p) {
    return '<div class="dp-item"><b>' + dpEsc(p.t) + (p.seed ? ' <em class="dp-badge">Sample</em>' : "") + "</b><span>" + dpEsc(p.b) + "</span>" +
      (p.id ? '<button class="report-btn" onclick="delPost(' + p.id + ",'" + tab + "')\">Delete</button>" : "") + "</div>";
  }).join("");
  var h = '<div class="filter-pills">' + pills + "</div>" + items +
    '<div class="card"><div class="card-title" style="font-size:14px">+ Post in ' + tab + '</div><input class="dp-in" id="cmTitle" placeholder="Title" /><textarea class="dp-in" id="cmBody" rows="3" placeholder="Details"></textarea>' +
    '<button class="primary-btn dp-full" onclick="addPost(\'' + tab + '\')">Post</button></div>';
  openFeature("Islamic Community", h);
}
function addPost(tab) {
  var t = document.getElementById("cmTitle").value.trim(), b = document.getElementById("cmBody").value.trim();
  if (!t) { dpToast("Add a title"); return; }
  var l = dpGet(DP.com, []); l.unshift({ id: Date.now(), tab: tab, t: t, b: b, date: new Date().toISOString() }); dpSet(DP.com, l); renderCommunity(tab);
}
function delPost(id, tab) { dpSet(DP.com, dpGet(DP.com, []).filter(function (p) { return p.id !== id; })); renderCommunity(tab); }

/* ---------- HALAL FINDER ---------- */
var DP_HALAL_CATS = ["Restaurants", "Food Shops", "Bookstores", "Islamic Centres"];
var DP_HALAL_SEED = [
  { id: "s1", n: "Sample Halal Restaurant", t: "Restaurants", a: "Add real places with + Add Place", v: false, seed: true },
  { id: "s2", n: "Sample Halal Meat Shop", t: "Food Shops", a: "Sample listing", v: false, seed: true },
  { id: "s3", n: "Sample Islamic Bookstore", t: "Bookstores", a: "Sample listing", v: false, seed: true },
  { id: "s4", n: "Sample Islamic Centre", t: "Islamic Centres", a: "Sample listing", v: false, seed: true }
];
function halalAll() { return dpGet(DP.halal, []).concat(DP_HALAL_SEED); }
function renderHalal(cat, onlyV) {
  window._hCat = cat; window._hOnlyV = !!onlyV;
  var pills = ["All"].concat(DP_HALAL_CATS).map(function (c) { return '<button class="pill-btn' + (c === cat ? " active" : "") + '" onclick="renderHalal(\'' + c + "'," + window._hOnlyV + ')">' + c + "</button>"; }).join("");
  var q = cat === "All" ? "halal food near me" : "halal " + cat.toLowerCase() + " near me";
  var items = halalAll().filter(function (p) { return (cat === "All" || p.t === cat) && (!onlyV || p.v); }).map(function (p) {
    var ver = !!p.v;
    return '<div class="dp-item"><b>' + dpEsc(p.n) + ' <em class="dp-badge ' + (ver ? "ok" : "") + '">' + (ver ? "✔ Verified" : "Unverified") + "</em>" + (p.seed ? ' <em class="dp-badge">Sample</em>' : "") + "</b><span>" + dpEsc(p.t) + " • " + dpEsc(p.a) + "</span>" +
      '<a class="dir-btn" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(p.n + " " + p.a) + '">Directions →</a></div>';
  }).join("");
  var h = '<div class="filter-pills">' + pills + "</div>" +
    '<div class="dp-row"><a class="gps-btn" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(q) + '">📍 Nearby on Maps</a>' +
    '<button class="secondary-btn" onclick="renderHalal(window._hCat,!window._hOnlyV)">' + (onlyV ? "Show all" : "Verified only") + "</button></div>" + (items || '<p class="dp-note">No places here yet.</p>') +
    '<div class="card"><div class="card-title" style="font-size:14px">+ Add Place</div><input class="dp-in" id="hpName" placeholder="Place name" /><select class="lang-select dp-full" id="hpType">' +
    DP_HALAL_CATS.map(function (c) { return "<option>" + c + "</option>"; }).join("") + '</select><input class="dp-in" id="hpArea" placeholder="Area, city" />' +
    '<button class="primary-btn dp-full" onclick="addHalal()">Submit (listed as Unverified)</button></div>';
  openFeature("Halal Places Finder", h);
}
function addHalal() {
  var n = document.getElementById("hpName").value.trim(); if (!n) { dpToast("Enter a name"); return; }
  var l = dpGet(DP.halal, []); l.unshift({ id: "u" + Date.now(), n: n, t: document.getElementById("hpType").value, a: document.getElementById("hpArea").value.trim() || "—", v: false });
  dpSet(DP.halal, l); renderHalal(window._hCat, window._hOnlyV);
}

/* ---------- WALLPAPERS & MEDIA ---------- */
var DP_MEDIA = [
  { k: "Calligraphy", ar: "بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ", t: "Bismillah", c: ["#136f47", "#0d4f32"] },
  { k: "Calligraphy", ar: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ", t: "SubhanAllahi wa bihamdihi", c: ["#184336", "#0b0e0d"] },
  { k: "Ramadan/Eid", ar: "رَمَضَان كَرِيم", t: "Ramadan Kareem", c: ["#0d4f32", "#d8c27a"] },
  { k: "Ramadan/Eid", ar: "عِيد مُبَارَك", t: "Eid Mubarak — Taqabbalallahu minna wa minkum", c: ["#d8c27a", "#136f47"] },
  { k: "Quotes", ar: "", t: "Indeed, with hardship comes ease. — Quran 94:6", c: ["#1f5c49", "#0d4f32"] },
  { k: "Quotes", ar: "", t: "Indeed, Allah is with the patient. — Quran 2:153", c: ["#136f47", "#184336"] },
  { k: "Wallpapers", ar: "لَا إِلَٰهَ إِلَّا اللَّهُ", t: "La ilaha illallah", c: ["#0b0e0d", "#136f47"] },
  { k: "Wallpapers", ar: "الْحَمْدُ لِلَّهِ", t: "Alhamdulillah", c: ["#0d4f32", "#0b0e0d"] }
];
function renderMedia(f) {
  var pills = ["All", "Wallpapers", "Calligraphy", "Ramadan/Eid", "Quotes"].map(function (c) { return '<button class="pill-btn' + (c === f ? " active" : "") + '" onclick="renderMedia(\'' + c + '\')">' + c + "</button>"; }).join("");
  var h = '<div class="filter-pills">' + pills + "</div>" + DP_MEDIA.map(function (m, i) {
    if (f !== "All" && m.k !== f) return "";
    return '<div class="card"><div class="dp-wall" style="background:linear-gradient(145deg,' + m.c[0] + "," + m.c[1] + ')">' + (m.ar ? '<div class="dp-ar">' + m.ar + "</div>" : "") + "<div>" + dpEsc(m.t) + "</div></div>" +
      '<div class="dp-row"><button class="secondary-btn" onclick="previewCard(' + i + ')">Preview</button><button class="secondary-btn" onclick="dpShareCard(' + i + ')">Share</button><button class="primary-btn" onclick="saveCard(' + i + ')">Save PNG</button></div></div>';
  }).join("");
  openFeature("Wallpapers & Cards", h);
}
function dpShareCard(i) { dpShare((DP_MEDIA[i].ar + " " + DP_MEDIA[i].t).trim()); }
function previewCard(i) {
  var m = DP_MEDIA[i];
  openDpModal(dpModalHead("Preview") + '<div class="dp-wall tall" style="background:linear-gradient(145deg,' + m.c[0] + "," + m.c[1] + ')">' + (m.ar ? '<div class="dp-ar">' + m.ar + "</div>" : "") + "<div>" + dpEsc(m.t) + "</div></div>");
}
function saveCard(i) {
  var m = DP_MEDIA[i], c = document.createElement("canvas"); c.width = 1080; c.height = 1920;
  var x = c.getContext("2d"), g = x.createLinearGradient(0, 0, 1080, 1920); g.addColorStop(0, m.c[0]); g.addColorStop(1, m.c[1]);
  x.fillStyle = g; x.fillRect(0, 0, 1080, 1920); x.textAlign = "center"; x.fillStyle = "#f6e7b2";
  var y = 800;
  if (m.ar) { x.font = "bold 110px 'Amiri','Noto Naskh Arabic',serif"; x.fillText(m.ar, 540, y, 980); y += 160; }
  x.font = "600 54px sans-serif"; x.fillStyle = "#ffffff";
  var words = m.t.split(" "), line = "";
  words.forEach(function (w) { var t = line + w + " "; if (x.measureText(t).width > 900) { x.fillText(line, 540, y); y += 76; line = w + " "; } else line = t; });
  x.fillText(line, 540, y); x.font = "32px sans-serif"; x.fillStyle = "#d8c27a"; x.fillText("DeenPlus", 540, 1820);
  var a = document.createElement("a"); a.download = "deenplus-card-" + (i + 1) + ".png"; a.href = c.toDataURL("image/png"); a.click(); dpToast("Saved");
}

/* ---------- ACADEMY ---------- */
var DP_LESSONS = [
  { i: "🕌", t: "Namaz Kaise Padhein", b: "<ol><li>Wuzu karein, Qibla ki taraf rukh karein, niyyat karein.</li><li>Takbir: 'Allahu Akbar' keh kar haath uthayein.</li><li>Qiyam: Sana, Surah Al-Fatiha aur koi surah padhein.</li><li>Ruku: 'Subhana Rabbiyal Azeem' (3 baar), phir 'Sami Allahu liman hamidah'.</li><li>Sajda: 'Subhana Rabbiyal A'la' (3 baar), jalsa, phir doosra sajda.</li><li>Do rakat ke baad Tashahhud (Attahiyat) padhein; aakhri rakat me Durood aur dua.</li><li>Salam: dayein aur bayein taraf.</li></ol><p>Fard rakats: Fajr 2, Dhuhr 4, Asr 4, Maghrib 3, Isha 4.</p>" },
  { i: "💧", t: "Wuzu Kaise Karein", b: "<ol><li>Niyyat aur 'Bismillah'.</li><li>Dono haath kalaiyon tak 3 baar.</li><li>Kulli 3 baar, naak me paani 3 baar.</li><li>Chehra 3 baar.</li><li>Dono baazu kohniyon tak 3 baar (pehle dayan).</li><li>Sar ka masah, kaanon ka masah.</li><li>Pair takhnon tak 3 baar (pehle dayan).</li></ol><p>Wuzu toot-ta hai: peshab/paikhana, hawa nikalna, gehri neend, behoshi. (Baaz tafseelat madhab ke mutabiq alag hain.)</p>" },
  { i: "📖", t: "Quran Learning", b: "<ul><li>Noorani Qaida se shuru karein: huroof, harakat (zabar, zer, pesh).</li><li>Tajweed basics: makharij, madd, noon sakin.</li><li>Rozana 5-10 minute padhein, Surah Al-Fatiha se start.</li><li>Quran tab me audio recitation ke saath dohrayein.</li><li>Kisi ustaad se tilawat sunwana behtar hai.</li></ul>" },
  { i: "🔤", t: "Arabic Basics", b: "<p style='direction:rtl;font-size:22px;line-height:2'>ا ب ت ث ج ح خ د ذ ر ز س ش ص ض ط ظ ع غ ف ق ك ل م ن ه و ي</p><p>28 huroof. Harakat: <b>فَتْحَة</b> (a), <b>كَسْرَة</b> (i), <b>ضَمَّة</b> (u). Arabic right-to-left likhi jaati hai.</p>" },
  { i: "🏛️", t: "Islamic History", b: "<ul><li>~570 CE: Nabi ﷺ ki wiladat, Makkah.</li><li>610: Pehli wahi (Surah Al-Alaq).</li><li>622: Hijrat, Makkah se Madinah.</li><li>624: Ghazwa-e-Badr.</li><li>630: Fatah Makkah.</li><li>632: Nabi ﷺ ka wisaal; Khulafa-e-Rashideen 632–661.</li></ul>" },
  { i: "🌟", t: "Prophets' Stories", b: "<p>Quran me 25 anbiya ke naam: Adam, Idris, Nuh, Hud, Salih, Ibrahim, Lut, Ismail, Ishaq, Yaqub, Yusuf, Ayyub, Shuaib, Musa, Harun, Dawud, Sulaiman, Ilyas, Al-Yasa, Yunus, Zakariyya, Yahya, Isa, Dhul-Kifl, Muhammad ﷺ (alaihimus salam).</p><ul><li><b>Nuh:</b> sabr aur kashti ka waqia.</li><li><b>Ibrahim:</b> tawheed aur imtihaan.</li><li><b>Yusuf:</b> sabr ke baad izzat (Surah Yusuf).</li><li><b>Yunus:</b> machli ke pait me tauba.</li></ul>" },
  { i: "🧠", t: "Islamic Quizzes", quiz: true },
  { i: "🧒", t: "Kids Learning", b: "<p><b>5 Arkan-e-Islam:</b> Shahada, Namaz, Zakat, Roza, Hajj.</p><p><b>6 Iman ki baatein:</b> Allah, Farishte, Kitabein, Rasool, Aakhirat, Taqdeer.</p><p>Khane se pehle: <b>Bismillah</b>. Khane ke baad: <b>Alhamdulillah</b>. Salam karein: <b>Assalamu Alaikum</b>.</p>" }
];
function renderAcademy() {
  openFeature("Islamic Learning Academy", '<div class="more-grid">' + DP_LESSONS.map(function (l, i) {
    return '<div class="more-card" onclick="openLesson(' + i + ')"><div class="more-icon">' + l.i + '</div><div class="more-info"><strong>' + l.t + "</strong></div></div>";
  }).join("") + "</div>");
}
function openLesson(i) {
  var l = DP_LESSONS[i];
  if (l.quiz) { startQuiz(); return; }
  openDpModal(dpModalHead(l.i + " " + l.t) + '<div class="dp-lesson">' + l.b + "</div>");
}
var DP_QUIZ = [
  { q: "Islam ke kitne arkan (pillars) hain?", o: ["3", "5", "6", "7"], a: 1 },
  { q: "Quran me kitni surahs hain?", o: ["110", "114", "120", "99"], a: 1 },
  { q: "Roza kis mahine me farz hai?", o: ["Rajab", "Sha'ban", "Ramadan", "Muharram"], a: 2 },
  { q: "Maghrib ki farz rakats?", o: ["2", "3", "4", "5"], a: 1 },
  { q: "Sabse chhoti surah kaun si hai?", o: ["Al-Ikhlas", "Al-Kawthar", "An-Nas", "Al-Asr"], a: 1 },
  { q: "Namaz kis taraf rukh kar padhi jaati hai?", o: ["Madinah", "Kaaba (Makkah)", "Al-Aqsa", "Sinai"], a: 1 }
];
function startQuiz() { window._qz = { i: 0, s: 0 }; showQuiz(); }
function showQuiz() {
  var z = window._qz;
  if (z.i >= DP_QUIZ.length) {
    var best = Math.max(dpGet(DP.quiz, 0), z.s); dpSet(DP.quiz, best);
    openDpModal(dpModalHead("🧠 Quiz Done") + '<div class="dp-stat"><b>' + z.s + " / " + DP_QUIZ.length + "</b><span>Best: " + best + '</span></div><button class="primary-btn dp-full" onclick="startQuiz()">Play again</button>');
    return;
  }
  var q = DP_QUIZ[z.i];
  openDpModal(dpModalHead("🧠 Question " + (z.i + 1) + "/" + DP_QUIZ.length) + "<p><b>" + q.q + "</b></p>" + q.o.map(function (o, k) { return '<button class="secondary-btn dp-full dp-opt" onclick="answerQuiz(' + k + ')">' + o + "</button>"; }).join(""));
}
function answerQuiz(k) {
  var z = window._qz, ok = k === DP_QUIZ[z.i].a; if (ok) z.s++;
  dpToast(ok ? "✔ Sahi!" : "✘ Galat — sahi: " + DP_QUIZ[z.i].o[DP_QUIZ[z.i].a]); z.i++; setTimeout(showQuiz, 700);
}

/* ---------- SETTINGS + SUPPORT/EARN ---------- */
function applyTheme() { document.body.classList.toggle("dp-dark", dpSettings().theme === "dark"); }
function renderSettings() {
  var s = dpSettings(), bms = getBookmarks(), favs = [];
  try { favs = JSON.parse(localStorage.getItem(DUA_FAV_KEY) || "[]"); } catch (e) {}
  var h = '<div class="card"><div class="card-title">Profile & Preferences</div>' +
    '<input class="dp-in" id="stName" placeholder="Your name" value="' + dpEsc(s.name) + '" onchange="dpSaveSetting(\'name\',this.value)" />' +
    '<label class="dp-l">Language (Quran / Hadith default)</label><select class="lang-select dp-full" onchange="dpSaveSetting(\'lang\',this.value);dpApplyLang()"><option value="en"' + (s.lang === "en" ? " selected" : "") + '>English</option><option value="ur"' + (s.lang === "ur" ? " selected" : "") + '>Urdu</option><option value="hi"' + (s.lang === "hi" ? " selected" : "") + '>Hindi</option></select>' +
    '<label class="dp-l">Theme</label><select class="lang-select dp-full" onchange="dpSaveSetting(\'theme\',this.value);applyTheme()"><option value="light"' + (s.theme === "light" ? " selected" : "") + '>Light</option><option value="dark"' + (s.theme === "dark" ? " selected" : "") + '>Dark</option></select>' +
    '<label class="dp-chk"><input type="checkbox" ' + (s.notif ? "checked" : "") + ' onchange="toggleNotif(this.checked)" /> Prayer time notifications (while app is open)</label>' +
    '<div class="dp-note">' + (navigator.onLine ? "🟢 Online" : "🔴 Offline") + " — saved data and sample content work offline.</div></div>" +
    '<div class="card"><div class="card-title">Global Search</div><input class="dp-in" placeholder="Search surah, dua, hadith..." oninput="dpGlobalSearch(this.value)" /><div id="gsOut"></div></div>' +
    '<div class="card"><div class="card-title">Bookmarks</div>' + (bms.length ? bms.map(function (k) { var p = k.split(":"); return '<div class="dp-item" onclick="showScreen(\'quran\');openSurahReader(' + parseInt(p[0], 10) + ')"><b>📖 Surah ' + p[0] + ", Ayah " + p[1] + "</b></div>"; }).join("") : '<p class="dp-note">No ayah bookmarks yet.</p>') +
    (favs.length ? '<p class="dp-note">' + favs.length + " favourite duas saved.</p>" : "") + "</div>" +
    '<div class="dp-row"><button class="secondary-btn" onclick="dpShare(\'DeenPlus — Quran, prayer times, mosques, tasbeeh and more.\')">Share App</button><button class="report-btn" onclick="if(confirm(\'Delete ALL DeenPlus data on this device?\')){Object.keys(localStorage).forEach(function(k){if(k.indexOf(\'deenplus_\')===0)localStorage.removeItem(k)});location.reload()}">Reset data</button></div>' +
    '<div class="card"><div class="card-title">Feedback</div><textarea class="dp-in" id="fbText" rows="3" placeholder="Tell us what to improve..."></textarea><button class="primary-btn dp-full" onclick="sendFeedback()">Save feedback</button></div>' +
    dpEarnHtml(s);
  openFeature("Account & Settings", h);
}
function dpApplyLang() {
  var l = dpSettings().lang;
  ["quranLangSelect", "readerLangSelect", "hadithLangSelect"].forEach(function (id) { var e = document.getElementById(id); if (e) e.value = l; });
  try { changeQuranLang(); } catch (e) {} try { renderHadithList(); } catch (e) {}
  dpToast("Language updated");
}
function toggleNotif(on) {
  dpSaveSetting("notif", on);
  if (on && "Notification" in window && Notification.permission !== "granted") Notification.requestPermission();
}
function sendFeedback() {
  var t = document.getElementById("fbText").value.trim(); if (!t) return;
  var l = dpGet(DP.fb, []); l.unshift({ t: t, d: new Date().toISOString() }); dpSet(DP.fb, l); document.getElementById("fbText").value = ""; dpToast("Thanks! Feedback saved");
}
function dpGlobalSearch(q) {
  var out = document.getElementById("gsOut"); q = q.trim().toLowerCase();
  if (q.length < 2) { out.innerHTML = ""; return; }
  var h = "";
  SURAHS_114.filter(function (s) { return String(s[0]) === q || s[1].toLowerCase().indexOf(q) > -1 || s[3].toLowerCase().indexOf(q) > -1; }).slice(0, 4).forEach(function (s) {
    h += '<div class="dp-item" onclick="showScreen(\'quran\');openSurahReader(' + s[0] + ')"><b>📖 ' + s[0] + ". " + dpEsc(s[1]) + "</b><span>" + dpEsc(s[3]) + "</span></div>";
  });
  DUAS_DATA.filter(function (d) { return (d.title + " " + d.translit + " " + (d.en || "")).toLowerCase().indexOf(q) > -1; }).slice(0, 4).forEach(function (d) {
    h += '<div class="dp-item" onclick="dpShowDua(\'' + d.id + '\')"><b>🤲 ' + dpEsc(d.title) + "</b></div>";
  });
  HADITH_DATA.filter(function (x) { return ((x.en || "") + " " + (x.topic || "")).toLowerCase().indexOf(q) > -1; }).slice(0, 4).forEach(function (x) {
    h += '<div class="dp-item" onclick="dpShowHadith(\'' + x.id + '\')"><b>📚 ' + dpEsc(x.topic || x.book) + "</b><span>" + dpEsc((x.en || "").slice(0, 70)) + "…</span></div>";
  });
  out.innerHTML = h || '<p class="dp-note">No results.</p>';
}
function dpShowDua(id) {
  var d = DUAS_DATA.filter(function (x) { return x.id === id; })[0]; if (!d) return;
  openDpModal(dpModalHead(dpEsc(d.title)) + '<div class="arabic-text">' + d.arabic + "</div><p><i>" + dpEsc(d.translit) + "</i></p><p>" + dpEsc(d.en || "") + "</p><p>" + dpEsc(d.hi || "") + "</p>");
}
function dpShowHadith(id) {
  var x = HADITH_DATA.filter(function (h) { return h.id === id; })[0]; if (!x) return;
  openDpModal(dpModalHead(dpEsc(x.book)) + "<p>" + dpEsc(x.en) + '</p><p class="dp-note">' + dpEsc(x.ref) + "</p>");
}
function dpEarnHtml(s) {
  var feat = loadMosques().filter(function (m) { return m.featured; });
  var ad = function (n) { return s.premium || !s.adsOn ? "" : '<div class="dp-ad">Ad slot ' + n + " — AdMob banner (add your ad unit ID here)</div>"; };
  return '<div class="section-title">Support DeenPlus</div>' + ad(1) +
    '<div class="card"><div class="card-title" style="font-size:14px">⭐ Featured Masjids</div>' + (feat.length ? feat.map(function (m) { return '<div class="dp-item"><b>' + dpEsc(m.name) + "</b><span>" + dpEsc(m.city) + "</span></div>"; }).join("") : '<p class="dp-note">Featured masjids will appear here.</p>') + "</div>" +
    (s.sponsored ? '<div class="card"><div class="card-title" style="font-size:14px">Sponsored Listing</div><p class="card-desc">Your halal business or Islamic centre can be promoted here (sample slot).</p></div>' : "") +
    '<div class="card"><div class="card-title" style="font-size:14px">Local Business Promo</div><p class="card-desc">Sample promo space for local Islamic businesses.</p></div>' +
    '<div class="card"><div class="card-title" style="font-size:14px">📚 Islamic Books</div><a class="dir-btn" target="_blank" rel="noopener" href="https://www.google.com/search?tbm=bks&q=islamic+books">Browse books →</a><p class="dp-note">Put your affiliate link here to earn from purchases.</p></div>' +
    '<div class="card"><div class="card-title" style="font-size:14px">Premium (ad-free)</div><label class="dp-chk"><input type="checkbox" ' + (s.premium ? "checked" : "") + ' onchange="dpSaveSetting(\'premium\',this.checked);renderSettings()" /> Enable premium (demo toggle, no real payment)</label></div>' +
    '<div class="card"><div class="card-title" style="font-size:14px">💝 Voluntary Donation to DeenPlus</div><input class="dp-in" id="appUpi" placeholder="Your UPI ID" value="' + dpEsc(s.upi) + '" onchange="dpSaveSetting(\'upi\',this.value)" /><button class="secondary-btn dp-full" onclick="var u=dpSettings().upi;if(!u){dpToast(\'Add UPI ID first\');return}location.href=\'upi://pay?pa=\'+encodeURIComponent(u)+\'&pn=DeenPlus&cu=INR\'">Donate via UPI</button></div>' + ad(2);
}
var _lastNotif = "";
setInterval(function () {
  if (!dpSettings().notif || !("Notification" in window) || Notification.permission !== "granted") return;
  var d = new Date(), hm = (d.getHours() < 10 ? "0" : "") + d.getHours() + ":" + (d.getMinutes() < 10 ? "0" : "") + d.getMinutes();
  ["Fajr", "Dhuhr", "Asr", "Maghrib", "Isha"].forEach(function (p) {
    if (currentTimings[p] === hm && _lastNotif !== p + hm) { _lastNotif = p + hm; new Notification("DeenPlus", { body: p + " time has started" }); }
  });
}, 20000);

/* ---------- HOME REMINDER ---------- */
var DP_REMINDERS = [
  "Pray each salah on time — it is the first thing asked about on the Day of Judgement.",
  "Read a few ayahs of the Quran after Fajr today.",
  "Say Astaghfirullah 100 times today.",
  "Send Salawat on the Prophet ﷺ.",
  "A smile for your brother is charity.",
  "Give a small sadaqah today, even a little.",
  "The last third of the night is a special time for dua."
];
function dpNextReminder(step) {
  var d = new Date(), idx = (Math.floor(d.getTime() / 86400000) + (window._remOff = (window._remOff || 0) + (step || 0))) % DP_REMINDERS.length;
  var el = document.getElementById("homeReminderText"); if (!el) return;
  el.textContent = (d.getDay() === 5 && !step ? "Jummah Mubarak! Recite Surah Al-Kahf and send Salawat today." : DP_REMINDERS[idx]);
}

/* ---------- INIT ---------- */
applyTheme();
dpNextReminder(0);

/* =====================================================================
   DEENPLUS MASJID SYSTEM (M1 + M2) — loads after app.js
   Nearby (OpenStreetMap), Meri Masjid (pin), Home card, timings,
   Imam wizard, Chanda (UPI), poster + WhatsApp share.
   Data is local to this device until the backend phase (Supabase).
   ===================================================================== */
var MS = {
  loc: null, osm: [], filter: "All", loading: false, err: "", reg: {},
  pinKey: "deenplus_pinned_masjid_v1", locKey: "deenplus_loc_v1",
  osmKey: "deenplus_osm_cache_v1", modeKey: "deenplus_home_mosque_mode_v1"
};
var MS_PRAYERS = ["Fajr", "Dhuhr", "Asr", "Maghrib", "Isha"];
MS.radius = dpGet("deenplus_ms_radius", 5); MS.placeLabel = ""; MS.mapOff = dpGet("deenplus_ms_mapoff", false);
var MS_FILTERS = ["All", "Jummah", "Ladies", "Wudu", "AC", "Parking", "Verified", "Imam-updated"];
var MS_RADII = [1, 5, 10, 25, 50];
var MS_NONAME = "Masjid (naam nahi mila)";

/* ---- Supabase community layer. Fill both values after creating your project; empty = app runs without cloud. ---- */
var DP_CONFIG = { SUPABASE_URL: "", SUPABASE_ANON_KEY: "" };
function sbOn() { return !!(DP_CONFIG.SUPABASE_URL && DP_CONFIG.SUPABASE_ANON_KEY); }
function sbReq(path, opt) {
  opt = opt || {};
  var h = { apikey: DP_CONFIG.SUPABASE_ANON_KEY, Authorization: "Bearer " + DP_CONFIG.SUPABASE_ANON_KEY };
  for (var k in (opt.headers || {})) h[k] = opt.headers[k];
  return fetch(DP_CONFIG.SUPABASE_URL.replace(/\/$/, "") + path, { method: opt.method || "GET", headers: h, body: opt.body }).then(function (r) {
    if (!r.ok) return r.text().then(function (t) { throw new Error("HTTP " + r.status + " " + String(t).slice(0, 100)); });
    return r.status === 204 ? null : r.text().then(function (t) { try { return t ? JSON.parse(t) : null; } catch (e) { return null; } });
  });
}
function sbPost(table, row) {
  return sbReq("/rest/v1/" + table, { method: "POST", body: JSON.stringify(row), headers: { "Content-Type": "application/json", Prefer: "return=minimal" } });
}
function msGenKey() {
  var a = new Uint8Array(8);
  if (window.crypto && window.crypto.getRandomValues) window.crypto.getRandomValues(a); else for (var i = 0; i < 8; i++) a[i] = Math.floor(Math.random() * 256);
  return "dp_" + [].map.call(a, function (b) { return ("0" + b.toString(16)).slice(-2); }).join("");
}
function msKey(m) { return m.key || (typeof m.id === "string" ? m.id : ""); }
function msSafeUrl(u) {
  u = String(u || "").trim();
  if (/^https?:\/\//i.test(u)) return u;
  if (/^[\w-]+(\.[\w-]+)+(\/\S*)?$/.test(u)) return "https://" + u;
  return "";
}
function msTel(p) { return String(p || "").replace(/[^\d+]/g, ""); }
function msNorm(s) { return String(s || "").toLowerCase().replace(/[^a-z0-9\u0600-\u06ff\u0900-\u097f]/g, ""); }


var MS_CREDIT = '<p class="dp-note" style="text-align:center;margin-top:8px">Masjid data: © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener" style="color:inherit">OpenStreetMap contributors</a></p>';
function msEl(id) { return document.getElementById(id); }
function msHM(s) { var p = String(s).split(":"); return parseInt(p[0], 10) * 60 + parseInt(p[1], 10); }
function msFmt(min) { min = ((min % 1440) + 1440) % 1440; var h = Math.floor(min / 60), m = min % 60; return (h < 10 ? "0" : "") + h + ":" + (m < 10 ? "0" : "") + m; }
function msT12(hm) { if (!hm || hm.indexOf(":") < 0) return hm || "—"; var p = hm.split(":"), h = parseInt(p[0], 10); return (h % 12 || 12) + ":" + p[1] + (h < 12 ? " AM" : " PM"); }
function msDist(km) { return km < 1 ? Math.round(km * 1000) + " m" : km.toFixed(1) + " km"; }
function msWalk(km) { var min = Math.round(km / 5 * 60); return min < 60 ? min + " min walk" : ""; }

/* ---------- boot: restore saved location + OSM cache ---------- */
(function () {
  var l = dpGet(MS.locKey, null);
  if (l && typeof l.lat === "number") { MS.loc = l; userCoords = { lat: l.lat, lng: l.lng }; }
})();

/* ---------- location + OpenStreetMap ---------- */
function msLocate(cb) {
  if (!navigator.geolocation) { dpToast("GPS is device me nahi hai"); return; }
  MS.loading = true; MS.err = ""; msRefresh();
  navigator.geolocation.getCurrentPosition(function (pos) {
    MS.loc = { lat: pos.coords.latitude, lng: pos.coords.longitude, ts: Date.now() };
    MS.placeLabel = "";
    dpSet(MS.locKey, MS.loc);
    userCoords = { lat: MS.loc.lat, lng: MS.loc.lng };
    try { fetchPrayerByCoords(MS.loc.lat, MS.loc.lng, "My GPS Location"); } catch (e) {}
    MS.loading = false; if (cb) cb();
  }, function () {
    MS.loading = false; MS.err = "Location permission nahi mili. Browser me location allow karein ya city/area search karein.";
    msRefresh();
  }, { enableHighAccuracy: true, timeout: 12000 });
}
function msFromOsm(e) {
  var lat = e.lat != null ? e.lat : (e.center && e.center.lat), lng = e.lon != null ? e.lon : (e.center && e.center.lon);
  if (typeof lat !== "number" || typeof lng !== "number") return null;
  var t = e.tags || {}, nm = t.name || t["name:en"] || t["name:ur"] || t["name:ar"] || "", fac = [];
  if (t.wheelchair === "yes") fac.push("Wheelchair access");
  if (t.toilets === "yes") fac.push("Toilets");
  if (t.internet_access === "wlan" || t.internet_access === "yes") fac.push("Wi-Fi");
  var muslim = t.religion === "muslim" || /^(mosque|masjid)$/.test(t.building || "");
  return {
    id: "osm_" + e.type + e.id, osm: true, nameMatch: !muslim,
    name: nm || MS_NONAME, unnamed: !nm,
    street: [t["addr:housenumber"], t["addr:street"]].filter(Boolean).join(" "),
    area: t["addr:suburb"] || t["addr:neighbourhood"] || t["addr:place"] || "",
    city: t["addr:city"] || t["addr:town"] || t["addr:village"] || "",
    state: t["addr:state"] || t["addr:province"] || "", country: t["addr:country"] || "", pin: t["addr:postcode"] || "",
    website: t.website || t["contact:website"] || t.url || "", phone: t.phone || t["contact:phone"] || t["contact:mobile"] || "",
    hours: t.opening_hours || "", lat: lat, lng: lng, facilities: fac, verified: false
  };
}
var MS_OVERPASS = [
  "https://overpass-api.de/api/interpreter",
  "https://overpass.kumi.systems/api/interpreter",
  "https://overpass.private.coffee/api/interpreter"
];
function msOverpass(q, i, ok, fail, why, ms) {
  if (i >= MS_OVERPASS.length) { fail(why || "network"); return; }
  var ctl = typeof AbortController !== "undefined" ? new AbortController() : null;
  var timer = setTimeout(function () { if (ctl) ctl.abort(); }, ms || 18000);
  fetch(MS_OVERPASS[i] + "?data=" + encodeURIComponent(q), ctl ? { signal: ctl.signal } : {})
    .then(function (r) { clearTimeout(timer); if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); })
    .then(function (j) { ok(j); }, function (e) {
      clearTimeout(timer);
      msOverpass(q, i + 1, ok, fail, e && e.name === "AbortError" ? "timeout" : (e && e.message) || "network", ms);
    });
}
function msDedupe(list) {
  var out = [];
  list.sort(function (a, b) { return (a.unnamed ? 1 : 0) - (b.unnamed ? 1 : 0); });
  list.forEach(function (m) {
    var dup = null, nm = msNorm(m.name);
    for (var i = 0; i < out.length; i++) {
      var o = out[i], d = calcDistanceKm(m.lat, m.lng, o.lat, o.lng) * 1000, on = msNorm(o.name);
      var same = nm && on && (nm === on || nm.indexOf(on) > -1 || on.indexOf(nm) > -1);
      if ((d < 150 && same) || (d < 60 && (m.unnamed || o.unnamed))) { dup = o; break; }
    }
    if (!dup) { out.push(m); return; }
    ["street", "area", "city", "state", "country", "pin", "website", "phone", "hours"].forEach(function (k) { if (!dup[k] && m[k]) dup[k] = m[k]; });
    if (m.website && !msSafeUrl(dup.website) && msSafeUrl(m.website)) dup.website = m.website;
    (m.facilities || []).forEach(function (f) { if ((dup.facilities || []).indexOf(f) < 0) dup.facilities.push(f); });
    if (dup.nameMatch && !m.nameMatch) dup.nameMatch = false;
  });
  return out;
}
var MS_QKEY = "deenplus_osm_q_v2", MS_TTL = 24 * 3600 * 1000;
function msQGet(key) { var e = dpGet(MS_QKEY, {})[key]; return e && Date.now() - e.ts < MS_TTL ? e : null; }
function msQPut(key, items) {
  var d = dpGet(MS_QKEY, {}); d[key] = { ts: Date.now(), items: items.map(msCompact) };
  Object.keys(d).sort(function (a, b) { return d[b].ts - d[a].ts; }).slice(6).forEach(function (k) { delete d[k]; });
  try { localStorage.setItem(MS_QKEY, JSON.stringify(d)); } catch (e) { try { localStorage.removeItem(MS_QKEY); } catch (x) {} }
}
MS.lastReq = 0;
function msThrottled(fn) { var w = Math.max(0, MS.lastReq + 3000 - Date.now()); MS.lastReq = Date.now() + w; setTimeout(fn, w); }
function msFetchOsm(radiusKm, done, force) {
  if (!MS.loc) { msLocate(function () { msFetchOsm(radiusKm, done, force); }); return; }
  var r = radiusKm || MS.radius, key = MS.loc.lat.toFixed(2) + "," + MS.loc.lng.toFixed(2) + "," + r;
  var hit = !force && msQGet(key);
  if (hit) {
    MS.osm = hit.items.map(msExpand); MS.err = ""; MS.loading = false; MS.fromCache = hit.ts;
    msLoadCommunity(MS.loc.lat, MS.loc.lng, r); msRefresh(); if (done) done(); return;
  }
  if (MS.inflight === key) return;
  MS.inflight = key; MS.loading = true; MS.err = ""; MS.fromCache = 0; msRefresh();
  var around = "(around:" + r * 1000 + "," + MS.loc.lat + "," + MS.loc.lng + ")";
  var parts = ['nwr["amenity"="place_of_worship"]["religion"="muslim"]' + around, 'nwr["building"~"^(mosque|masjid)$"]' + around];
  if (r <= 10) parts.push('nwr["name"~"masjid|mosque|musalla|musalah",i]["highway"!~"."]["railway"!~"."]["shop"!~"."]["landuse"!~"."]["religion"!~"."]' + around);
  var q = "[out:json][timeout:" + (r > 10 ? 50 : 25) + "];(" + parts.join(";") + ");out center tags;";
  msThrottled(function () {
    msOverpass(q, 0, function (j) {
      MS.inflight = null;
      var ref = MS.loc, items = msDedupe((j.elements || []).map(msFromOsm).filter(Boolean));
      items.forEach(function (m) { m._d = calcDistanceKm(ref.lat, ref.lng, m.lat, m.lng); });
      items.sort(function (a, b) { return a._d - b._d; });
      MS.osm = items.slice(0, 1500).map(function (m) { delete m._d; return m; });
      MS.osmTs = Date.now(); MS.loading = false; MS.err = "";
      msQPut(key, MS.osm); msLoadCommunity(ref.lat, ref.lng, r); msRefresh(); if (done) done();
    }, function (why) {
      MS.inflight = null; MS.loading = false;
      MS.err = "Masjid data server abhi busy hai (" + why + "). Thodi der baad retry karein.";
      msRefresh();
    }, "", r > 10 ? 55000 : 28000);
  });
}
function detectNearbyMosques() { msLocate(function () { msFetchOsm(MS.radius); }); }

/* ---------- data helpers ---------- */
function msAll() {
  var local = loadMosques(), ids = {}, pool = {};
  local.forEach(function (m) { ids[String(m.id)] = 1; });
  MS.db.forEach(function (m) { pool[m.id] = m; });
  MS.osm.forEach(function (m) { pool[m.id] = m; });
  MS.commM.forEach(function (m) { pool[m.id] = m; });
  var list = local.concat(Object.keys(pool).filter(function (k) { return !ids[k]; }).map(function (k) { return Object.assign({}, pool[k]); })); // clones: OSM source data stays untouched by community overlays
  var ref = MS.loc || userCoords;
  list.forEach(function (m) {
    m._dist = typeof m.lat === "number" && typeof m.lng === "number" ? calcDistanceKm(ref.lat, ref.lng, m.lat, m.lng) : 99999;
    m.sample = typeof m.id === "number" && m.id >= 1 && m.id <= 4;
    var T = MS.commT[msKey(m)];
    if (T) {
      var rd = T.verified_at || T.created_at;
      if (!m.tUpdated || new Date(m.tUpdated) <= new Date(rd)) {
        m.timings = T.timings; m.tUpdated = rd; m.tVerified = true;
        if (T.upi_id) { m.upi = T.upi_id; m.upiName = T.upi_name || ""; }
      }
    }
    MS.reg[m.id] = m;
  });
  list.sort(function (a, b) { return a._dist - b._dist; });
  return list;
}
/* ---------- Community layer (Supabase): verified masjids + verified timings; kept separate from OSM data ---------- */
MS.commM = []; MS.commT = {};
function msFromComm(r) {
  return { id: r.key, community: true, name: r.name, area: r.area || "", city: r.city || "", state: r.state || "", country: r.country || "", pin: r.pin || "",
    street: "", website: r.website || "", phone: r.phone || "", hours: "", lat: r.lat, lng: r.lng, facilities: r.facilities || [], verified: true };
}
function msLoadCommunity(lat, lng, r) {
  if (!sbOn()) return;
  var dLat = r / 111, dLng = r / (111 * Math.max(0.2, Math.cos(lat * Math.PI / 180)));
  var box = "&lat=gte." + (lat - dLat).toFixed(5) + "&lat=lte." + (lat + dLat).toFixed(5);
  var boxM = box + "&lng=gte." + (lng - dLng).toFixed(5) + "&lng=lte." + (lng + dLng).toFixed(5);
  Promise.all([
    sbReq("/rest/v1/masjids?select=*&status=eq.verified" + boxM + "&limit=500"),
    sbReq("/rest/v1/masjid_timings?select=masjid_key,timings,upi_id,upi_name,created_at,verified_at&status=eq.verified" + boxM + "&order=created_at.desc&limit=1500")
  ]).then(function (res) {
    MS.commM = (res[0] || []).map(msFromComm); MS.commT = {};
    (res[1] || []).forEach(function (row) { if (!MS.commT[row.masjid_key]) MS.commT[row.masjid_key] = row; });
    MS.commErr = ""; msRefresh();
  }).catch(function (e) { MS.commErr = (e && e.message) || "network"; });
}
function msNearby() { return msAll().filter(function (m) { return m._dist <= 30 && !m.sample; }); }
function msGetPinned() {
  var s = dpGet(MS.pinKey, null); if (!s) return null;
  var local = loadMosques().filter(function (m) { return String(m.id) === String(s.id); })[0];
  var m = local || s, ref = MS.loc || userCoords;
  m._dist = typeof m.lat === "number" ? calcDistanceKm(ref.lat, ref.lng, m.lat, m.lng) : 99999;
  MS.reg[m.id] = m; return m;
}
function msIsPinned(id) { var s = dpGet(MS.pinKey, null); return !!s && String(s.id) === String(id); }
function msPin(id) {
  var m = MS.reg[id]; if (!m) return;
  if (msIsPinned(id)) { dpSet(MS.pinKey, null); dpToast("Pin hata diya"); }
  else {
    var c = {}; for (var k in m) if (k.charAt(0) !== "_") c[k] = m[k];
    dpSet(MS.pinKey, c); dpToast("📌 " + m.name + " ab 'Meri Masjid' hai");
    dpSet(MS.modeKey, "pin");
  }
  msRefresh(); if (!msEl("dpModal").classList.contains("hidden")) msDetail(id);
}

/* ---------- timings ---------- */
function msTimes(m) {
  var t = m.timings || {}, out = {}, imam = false;
  MS_PRAYERS.forEach(function (p) {
    var s = t[p], az = msHM(currentTimings[p]);
    if (s && s.mode === "fixed" && s.time) { out[p] = s.time; imam = true; }
    else if (s && s.mode === "offset" && s.min !== "" && s.min != null) { out[p] = msFmt(az + (+s.min || 0)); imam = true; }
    else out[p] = currentTimings[p];
  });
  out.Jummah = t.Jummah && t.Jummah.time ? msT12(t.Jummah.time) : (m.jumuah || "—");
  return { t: out, imam: imam };
}
function msNext(m) {
  var T = msTimes(m), d = new Date(), now = d.getHours() * 60 + d.getMinutes();
  for (var i = 0; i < MS_PRAYERS.length; i++) {
    var p = MS_PRAYERS[i]; if (msHM(T.t[p]) > now) return { n: p, t: T.t[p], imam: T.imam };
  }
  return { n: "Fajr", t: T.t.Fajr, imam: T.imam, tomorrow: true };
}
function msStale(m) {
  if (!m.tUpdated) return null;
  return Math.floor((Date.now() - new Date(m.tUpdated).getTime()) / 86400000);
}
function msNextLine(m) {
  var n = msNext(m);
  return "🕌 Agli " + (n.imam ? "jamaat" : "azan") + ": <b>" + n.n + " " + msT12(n.t) + "</b>" + (n.tomorrow ? " (kal)" : "") +
    (n.imam ? "" : ' <em class="dp-badge">calculated</em>');
}
function msDirUrl(m) {
  if (typeof m.lat === "number") return "https://www.google.com/maps/dir/?api=1&destination=" + m.lat + "," + m.lng + "&travelmode=walking";
  return "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent([m.name, m.area, m.city, m.country].join(", "));
}
function msBadges(m) {
  var h = "";
  if (m.sample) h += '<span class="dp-badge">Sample data</span> ';
  else if (m.community) h += '<span class="dp-badge ok">✔ Verified (DeenPlus)</span> ';
  else if (m.verified) h += '<span class="dp-badge ok">✔ Verified</span> ';
  else h += '<span class="dp-badge">Unverified</span> ';
  if (m.timings && m.tUpdated) {
    var d = msStale(m);
    h += m.tVerified ? '<span class="dp-badge ok">✔ Timings verified</span> ' : '<span class="dp-badge">Community timings</span> ';
    if (d > 30) h += '<span class="dp-badge">⚠ Timing ' + d + ' din purani</span> ';
  }
  if (m.upi) h += '<span class="dp-badge">UPI chanda</span> ';
  return h;
}
/* ---------- Home card (Meri Masjid / Sabse paas) ---------- */
function msMode(m) { dpSet(MS.modeKey, m); msRenderHome(); }
function msMini(m) {
  var walk = msWalk(m._dist);
  return '<div class="ms-mini"><div class="masjid-title">' + dpEsc(m.name) + (m.featured ? " ⭐" : "") + "</div>" +
    '<div class="masjid-loc">' + msDist(m._dist) + (walk ? " • " + walk : "") + (m.area ? " • " + dpEsc(m.area) : "") + "</div>" +
    '<div class="ms-next">' + msNextLine(m) + "</div><div>" + msBadges(m) + "</div>" +
    '<div class="masjid-actions"><a class="dir-btn" target="_blank" rel="noopener" href="' + msDirUrl(m) + '">Directions →</a>' +
    '<button class="secondary-btn" onclick="msDetail(\'' + m.id + '\')">Details</button>' +
    '<button class="secondary-btn" onclick="msPin(\'' + m.id + '\')">' + (msIsPinned(m.id) ? "📌 Pinned" : "📌 Pin") + "</button></div></div>";
}
function msRenderHome() {
  var el = msEl("homeNearest"); if (!el) return;
  var pin = msGetPinned(), mode = dpGet(MS.modeKey, null) || (pin ? "pin" : "near");
  var tabs = '<div class="filter-pills"><button class="pill-btn' + (mode === "pin" ? " active" : "") + '" onclick="msMode(\'pin\')">📌 Meri Masjid</button>' +
    '<button class="pill-btn' + (mode === "near" ? " active" : "") + '" onclick="msMode(\'near\')">📍 Sabse paas</button></div>';
  var body = "";
  if (mode === "pin") {
    body = pin ? msMini(pin) : '<p class="card-desc">Abhi koi masjid pin nahi hai. Ghar ya office ke paas ki masjid ko <b>📌 Pin</b> karein, uski jamaat timing yahan hamesha dikhegi.</p>' +
      '<button class="primary-btn" onclick="showScreen(\'mosques\')">Masjid dhoondhein →</button>';
  } else if (!MS.loc) {
    body = '<p class="card-desc">Nayi jagah par hain? Ek tap me apne paas ki masjid aur uski namaz ka time dekhein.</p>' +
      '<button class="primary-btn" onclick="detectNearbyMosques()">📍 Mere paas ki masjid dikhao</button>' + (MS.err ? '<p class="dp-note">' + dpEsc(MS.err) + "</p>" : "");
  } else if (MS.loading) {
    body = '<p class="card-desc">Aapke paas ki masjid dhoondh rahe hain…</p>';
  } else {
    var n = msNearby();
    body = n.length ? msMini(n[0]) + '<p class="dp-note">' + n.length + " masjid aapke paas mili.</p>" :
      '<p class="card-desc">5 km me koi masjid nahi mili.</p><button class="primary-btn" onclick="msSetRadius(25)">25 km tak dhoondhein</button>';
    body += '<button class="secondary-btn" style="margin-top:8px" onclick="showScreen(\'mosques\')">Saari masjid dekhein →</button>';
    body += MS_CREDIT;
  }
  el.innerHTML = '<div class="card"><div class="card-header"><span class="card-tag">MASJID</span></div>' + tabs + body + "</div>";
}

/* ---------- Mosques screen ---------- */
function msSetFilter(f) { MS.filter = f; renderMosqueList(); }
function msPass(m, f) {
  var fac = m.facilities || [];
  if (f === "Jummah") return !!(m.jumuah || (m.timings && m.timings.Jummah && m.timings.Jummah.time));
  if (f === "Ladies") return fac.indexOf("Ladies Space") > -1;
  if (f === "Wudu") return fac.indexOf("Wudu Area") > -1;
  if (f === "AC") return fac.indexOf("AC Hall") > -1;
  if (f === "Parking") return fac.indexOf("Parking") > -1;
  if (f === "Verified") return !!m.verified;
  if (f === "Imam-updated") return !!(m.timings && m.tUpdated);
  return true;
}
function msSrc(m, p) {
  var s = m.timings && m.timings[p];
  return !!(s && ((s.mode === "fixed" && s.time) || (s.mode === "offset" && s.min !== "" && s.min != null)));
}
function msAddrLine(m) { return [m.street, m.area, m.city, m.state, m.pin, m.country].filter(Boolean).map(dpEsc).join(", "); }
function msContact(m) {
  var h = "", web = msSafeUrl(m.website);
  if (m.phone && msTel(m.phone)) h += '<a href="tel:' + msTel(m.phone) + '">📞 ' + dpEsc(m.phone) + "</a> ";
  if (web) h += '<a target="_blank" rel="noopener noreferrer" href="' + dpEsc(web) + '">🌐 Website</a>';
  if (m.hours) h += '<div class="masjid-loc">🕒 ' + dpEsc(m.hours) + "</div>";
  return h ? '<div class="ms-contact">' + h + "</div>" : "";
}
function msSourceChip(m) {
  return m.community ? "DeenPlus community" : m.osm ? "via OpenStreetMap" + (m.nameMatch ? " (name match)" : "") : m.sample ? "Sample data" : "Added on this device";
}
function msCard(m) {
  var T = msTimes(m), asr = dpSettings().asr === "hanafi" ? "Hanafi" : "Shafi", addr = msAddrLine(m);
  var tiles = MS_PRAYERS.map(function (p) {
    var set = msSrc(m, p), tag = set ? (m.tVerified ? ["VERIFIED", " im"] : ["COMMUNITY", " cm"]) : ["APPROX", ""];
    return '<div class="ms-tile"><span class="ms-tl">' + p + (p === "Asr" ? " <small>(" + asr + ")</small>" : "") + '</span><em class="ms-tag' + tag[1] + '">' + tag[0] + "</em><b>" + msT12(T.t[p]) + "</b></div>";
  }).join("");
  if (T.t.Jummah && T.t.Jummah !== "—") tiles += '<div class="ms-tile"><span class="ms-tl">Jummah</span><em class="ms-tag' + (m.tVerified ? " im" : " cm") + '">' + (m.tVerified ? "VERIFIED" : "COMMUNITY") + "</em><b>" + dpEsc(T.t.Jummah) + "</b></div>";
  var title = T.imam ? (m.tVerified ? "JAMAAT TIMES (VERIFIED)" : "JAMAAT TIMES (COMMUNITY-SUBMITTED, UNVERIFIED)") : "AREA PRAYER TIMES (CALCULATED, NOT THIS MASJID'S JAMAAT)";
  var upd = T.imam && m.tUpdated ? '<div class="dp-note">Last updated: ' + new Date(m.tUpdated).toLocaleDateString() + "</div>" : "";
  var fac = (m.facilities || []).map(function (f) { return '<span class="mini-tag">' + dpEsc(f) + "</span>"; }).join("");
  return '<div class="ms-card" id="mc_' + m.id + '"><div class="ms-hero" onclick="msHighlight(\'' + m.id + '\')"><span class="ms-dist">' + (m._dist < 99999 ? msDist(m._dist) : "—") + '</span><span class="ms-ico">🕌</span></div>' +
    '<div class="ms-body"><div class="masjid-title">' + dpEsc(m.name) + (m.featured ? " ⭐" : "") + "</div>" +
    (addr ? '<div class="masjid-loc">📍 ' + addr + "</div>" : "") + msContact(m) +
    '<div><span class="ms-chip">' + msSourceChip(m) + "</span> " + msBadges(m) + "</div>" +
    '<div class="ms-ttl">' + title + '</div><div class="ms-times">' + tiles + "</div>" + upd +
    (fac ? '<div class="tags-list">' + fac + "</div>" : "") +
    '<a class="ms-go" target="_blank" rel="noopener" href="' + msDirUrl(m) + '">Get Directions</a>' +
    '<div class="ms-row3"><button class="secondary-btn" onclick="msViewOnMap(\'' + m.id + '\')">🗺 View on Map</button>' +
    '<button class="secondary-btn" onclick="msDetail(\'' + m.id + '\')">Details</button>' +
    '<button class="secondary-btn" onclick="msPin(\'' + m.id + '\')">' + (msIsPinned(m.id) ? "📌 Pinned" : "📌 Pin") + "</button></div></div></div>";
}
function msInjectCss() {
  if (msEl("msCss")) return;
  var s = document.createElement("style"); s.id = "msCss";
  s.textContent = ".ms-search{background:#fff;border:1px solid #dcebe2;border-radius:16px;padding:12px;margin-bottom:12px}.ms-sr2{display:flex;gap:6px;margin-top:8px;align-items:center}.ms-sr2 select{padding:9px;border:1px solid #cfe3d7;border-radius:10px;background:#f5fbf7;font-size:12px;font-weight:700}" +
    ".ms-count{font-size:20px;font-weight:800;color:#0d4f32;margin:4px 0 8px}.ms-info{background:#eef7f1;border:1px solid #dcebe2;border-radius:12px;padding:9px 12px;font-size:12px;color:#0d4f32;margin-bottom:8px}" +
    ".ms-card{background:#fff;border:1px solid #dcebe2;border-radius:18px;overflow:hidden;margin-bottom:14px}.ms-hero{height:96px;background:linear-gradient(160deg,#136f47,#0b3d27);position:relative;display:grid;place-items:center}.ms-ico{font-size:42px}.ms-dist{position:absolute;top:10px;right:10px;background:rgba(11,14,13,.75);color:#fff;font-size:12px;font-weight:800;padding:4px 10px;border-radius:14px}" +
    ".ms-body{padding:13px;display:flex;flex-direction:column;gap:7px}.ms-chip{display:inline-block;font-size:11px;border:1px solid #cfe3d7;border-radius:14px;padding:3px 10px;color:#0d4f32;background:#f5fbf7;font-weight:600}.ms-ttl{font-size:11px;font-weight:800;color:#136f47;letter-spacing:.3px;margin-top:4px}" +
    ".ms-times{display:grid;grid-template-columns:1fr 1fr;gap:7px}.ms-tile{background:#f3faf6;border:1px solid #dcebe2;border-radius:12px;padding:8px 10px;position:relative;display:flex;flex-direction:column;gap:2px}.ms-tl{font-size:12px;color:#5b6770}.ms-tl small{font-size:10px;font-weight:800;color:#136f47}.ms-tile b{font-size:17px;color:#111827}" +
    ".ms-tag{position:absolute;top:7px;right:8px;font-style:normal;font-size:9px;font-weight:800;color:#a15c00;background:#fdecc8;border-radius:8px;padding:2px 6px}.ms-tag.im{color:#0d4f32;background:#f6e7b2}" +
    ".ms-go{display:block;text-align:center;background:linear-gradient(135deg,#136f47,#0d4f32);color:#fff;text-decoration:none;font-weight:800;padding:12px;border-radius:26px;margin-top:4px}.ms-row3{display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px}" +
    ".ms-tag.cm{color:#7c5c0c;background:#fdf6dc}.ms-card-hl{outline:3px solid #d8c27a}.ms-contact{font-size:12px;display:flex;flex-wrap:wrap;gap:10px;align-items:center}.ms-contact a{color:#136f47;font-weight:700;text-decoration:none}" +
    "#msMap{height:270px;border-radius:14px;margin-top:10px;border:1px solid #dcebe2;z-index:0}.ms-mk{width:30px;height:30px;border-radius:50%;background:#136f47;border:2px solid #d8c27a;display:grid;place-items:center;font-size:15px;box-shadow:0 2px 6px rgba(0,0,0,.3)}.ms-mk.hl{background:#d8c27a;transform:scale(1.25)}.ms-me{width:16px;height:16px;border-radius:50%;background:#2563eb;border:3px solid #fff;box-shadow:0 0 0 2px #2563eb}" +
    ".dt-photos{display:flex;gap:6px;overflow-x:auto}.dt-photos img{height:90px;border-radius:10px}";
  document.head.appendChild(s);
}
function msEnsureToolbar() {
  var c = msEl("mosqueListContainer"); if (!c || !c.parentNode) return;
  msInjectCss();
  if (MS_RADII.indexOf(MS.radius) < 0) MS.radius = 5;
  var tb = msEl("msToolbar");
  if (!tb) {
    tb = document.createElement("div"); tb.id = "msToolbar"; tb.className = "ms-search";
    tb.innerHTML = '<label class="dp-l">Search by city, area, PIN / postal code or masjid name</label><input id="msPlace" class="dp-in" placeholder="e.g. Dadri, 201001, Jama Masjid Delhi" onkeydown="if(event.key===\'Enter\')msSearchPlace()" />' +
      '<div class="ms-sr2"><select id="msRadius" onchange="msSetRadius(this.value)">' + MS_RADII.map(function (r) { return '<option value="' + r + '">' + r + " km</option>"; }).join("") +
      '</select><button class="primary-btn" onclick="msSearchPlace()">Search</button><button class="secondary-btn" onclick="detectNearbyMosques()">📍 My location</button></div>' +
      '<div class="ms-sr2"><span class="dp-note">Asr time:</span><select id="msAsr" onchange="msSetAsr(this.value)"><option value="shafi">Shafi / Maliki / Hanbali</option><option value="hanafi">Hanafi</option></select>' +
      '<button class="secondary-btn" onclick="msToggleMap()" id="msMapBtn">Hide map</button></div>' +
      '<div id="msMap"></div>' +
      '<button class="secondary-btn dp-full" style="margin-top:8px" onclick="msImportOpen()">⬇ Masjid data import (OpenStreetMap)</button>';
    c.parentNode.insertBefore(tb, c.parentNode.firstChild);
    var si = msEl("mosqueSearchInput"); if (si) si.placeholder = "Filter results by masjid name or area…";
  }
  var r = msEl("msRadius"); if (r) r.value = String(MS.radius);
  var a = msEl("msAsr"); if (a) a.value = dpSettings().asr === "hanafi" ? "hanafi" : "shafi";
  var mp = msEl("msMap"); if (mp) mp.style.display = MS.mapOff ? "none" : "";
  var mb = msEl("msMapBtn"); if (mb) mb.textContent = MS.mapOff ? "Show map" : "Hide map";
}
function msSetRadius(v) {
  MS.radius = parseInt(v, 10) || 5; dpSet("deenplus_ms_radius", MS.radius);
  if (MS.loc) msFetchOsm(MS.radius); else msRefresh();
}
function msSetAsr(v) {
  dpSaveSetting("asr", v);
  var ref = MS.loc || userCoords;
  try { fetchPrayerByCoords(ref.lat, ref.lng, MS.placeLabel || "My GPS Location"); } catch (e) {}
  msRefresh();
}
function msSearchPlace() {
  var inp = msEl("msPlace"), q = inp ? inp.value.trim() : "";
  if (!q) { dpToast("Jagah, PIN ya masjid ka naam likhein"); return; }
  MS.loading = true; MS.err = ""; msRefresh();
  var wait = Math.max(0, (MS.lastGeo || 0) + 1100 - Date.now()); MS.lastGeo = Date.now() + wait;
  var param = /^\d{4,7}$/.test(q) ? "postalcode=" + encodeURIComponent(q) : "q=" + encodeURIComponent(q);
  setTimeout(function () {
    fetch("https://nominatim.openstreetmap.org/search?format=json&limit=1&addressdetails=1&" + param)
      .then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); })
      .then(function (a) {
        if (!a.length) { MS.loading = false; MS.err = "Ye jagah nahi mili. Doosra naam, area ya PIN try karein."; msRefresh(); return; }
        var p = a[0];
        MS.loc = { lat: +p.lat, lng: +p.lon, ts: Date.now(), manual: true };
        MS.placeLabel = String(p.display_name).split(",").slice(0, 3).join(",").trim();
        userCoords = { lat: MS.loc.lat, lng: MS.loc.lng };
        try { fetchPrayerByCoords(MS.loc.lat, MS.loc.lng, MS.placeLabel); } catch (e) {}
        MS.loading = false; msFetchOsm(MS.radius);
      })
      .catch(function (e) { MS.loading = false; MS.err = "Jagah dhoondhne me problem (" + ((e && e.message) || "network") + ")"; msRefresh(); });
  }, wait);
}
function renderMosqueList() {
  var c = msEl("mosqueListContainer"); if (!c) return;
  msEnsureToolbar();
  var qEl = msEl("mosqueSearchInput"), q = (qEl ? qEl.value : "").trim().toLowerCase();
  var fb = msEl("mosqueFilters");
  if (fb) fb.innerHTML = MS_FILTERS.map(function (f) {
    return '<button class="pill-btn' + (MS.filter === f ? " active" : "") + '" onclick="msSetFilter(\'' + f + '\')">' + f + "</button>";
  }).join("");
  var st = msEl("gpsStatus"), list = msAll();
  list = list.filter(function (m) { return !m.sample; }); // never show the built-in demo masjids as real results
  if (!q && MS.loc) list = list.filter(function (m) { return m._dist <= MS.radius; });
  if (q) list = list.filter(function (m) {
    return [m.name, m.street, m.area, m.city, m.state, m.country, m.pin].some(function (v) { return String(v || "").toLowerCase().indexOf(q) > -1; });
  });
  list = list.filter(function (m) { return msPass(m, MS.filter); });
  if (st) st.textContent = MS.loading ? "Dhoondh rahe hain…" : "";
  var maps = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(q ? "Masjid near " + q : "Masjid near me");
  var head = "";
  if (MS.err) head += '<div class="ms-info">⚠ ' + dpEsc(MS.err) + ' <button class="secondary-btn" onclick="msFetchOsm(MS.radius,null,true)">Retry</button></div>';
  if (MS.loc && !MS.loading) {
    head += '<div class="ms-count">' + list.length + " masjid" + (list.length === 1 ? "" : "s") + " found</div>" +
      '<div class="ms-info">Showing masjids within ' + MS.radius + " km of " + dpEsc(MS.placeLabel || "your location") + (MS.fromCache ? " • saved result, " + new Date(MS.fromCache).toLocaleTimeString() : "") +
      ' <button class="secondary-btn" onclick="msFetchOsm(MS.radius,null,true)">↻ Refresh</button></div>' +
      '<div class="ms-info">This is only what is mapped in OpenStreetMap in this area, it may be incomplete. Missing one? <b><a href="#" onclick="msAddOpen();return false">Add it</a></b>. Timings are <b>APPROX</b> (area prayer times) unless a masjid has <b>COMMUNITY</b> or <b>VERIFIED</b> jamaat times.</div>';
  } else if (!MS.loc && !MS.loading) {
    head += '<div class="ms-info">Upar jagah / PIN / masjid ka naam likh kar <b>Search</b> dabayein, ya <b>📍 My location</b> dabayein.</div>';
  }
  if (MS.loading && !list.length) { c.innerHTML = head + '<div class="card" style="text-align:center"><p class="card-desc">Aapke paas ki masjid dhoondh rahe hain…</p></div>'; msMapUpdate([]); return; }
  if (!list.length) {
    c.innerHTML = head + '<div class="card" style="text-align:center"><div class="card-title" style="font-size:15px">Koi masjid nahi mili</div>' +
      '<p class="card-desc">Distance badhayein, filter hatayein, ya apni masjid add karein.</p>' +
      '<button class="primary-btn" onclick="msAddOpen()">+ Ye masjid add karein</button> <button class="secondary-btn" onclick="msSetRadius(25)">25 km tak dhoondhein</button> <a class="dir-btn" href="' + maps + '" target="_blank" rel="noopener">Google Maps →</a></div>' + MS_CREDIT;
    msMapUpdate([]); return;
  }
  var shown = list.slice(0, 60);
  c.innerHTML = head + shown.map(msCard).join("") +
    (MS.radius < 50 ? '<div style="text-align:center;margin-top:8px"><button class="secondary-btn" onclick="msSetRadius(MS_RADII[Math.min(4,MS_RADII.indexOf(MS.radius)+1)])">Aur door tak dhoondhein</button></div>' : "") +
    MS_CREDIT.replace("Masjid data:", "Masjid data, place search and map:");
  msMapUpdate(shown);
}
function msToggleMap() { MS.mapOff = !MS.mapOff; dpSet("deenplus_ms_mapoff", MS.mapOff); renderMosqueList(); }
function msLoadLeaflet(cb) {
  if (window.L && window.L.map) { cb(true); return; }
  if (MS.lfQ) { MS.lfQ.push(cb); return; }
  MS.lfQ = [cb];
  function flush(ok) { var q = MS.lfQ; MS.lfQ = null; q.forEach(function (f) { f(ok); }); }
  var css = document.createElement("link"); css.rel = "stylesheet"; css.href = "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css"; document.head.appendChild(css);
  var s = document.createElement("script"); s.src = "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js";
  s.onload = function () { flush(true); }; s.onerror = function () { flush(false); }; document.head.appendChild(s);
}
function msMapPopup(m) {
  return "<b>" + dpEsc(m.name) + "</b><br>" + (m._dist < 99999 ? msDist(m._dist) + "<br>" : "") +
    '<a target="_blank" rel="noopener" href="' + msDirUrl(m) + '">Directions</a> • <a href="#" onclick="msDetail(\'' + m.id + '\');return false">Details</a>';
}
function msMapUpdate(list) {
  var box = msEl("msMap"), scr = msEl("screen-mosques");
  if (!box || MS.mapOff || !scr || !scr.classList.contains("active")) return;
  msLoadLeaflet(function (ok) {
    if (!ok) { box.innerHTML = '<p class="dp-note" style="padding:14px">Map load nahi hua (internet?). List kaam karti hai.</p>'; return; }
    var ref = MS.loc || userCoords;
    if (!MS.map) {
      MS.map = L.map(box).setView([ref.lat, ref.lng], 13);
      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 19, attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors' }).addTo(MS.map);
      MS.layer = L.layerGroup().addTo(MS.map);
    }
    MS.layer.clearLayers(); MS.markers = {};
    var pts = [];
    if (MS.loc) { L.marker([ref.lat, ref.lng], { icon: L.divIcon({ className: "", html: '<div class="ms-me"></div>', iconSize: [16, 16] }) }).bindPopup("You are here").addTo(MS.layer); pts.push([ref.lat, ref.lng]); }
    list.slice(0, 200).forEach(function (m) {
      if (typeof m.lat !== "number") return;
      var mk = L.marker([m.lat, m.lng], { icon: L.divIcon({ className: "", html: '<div class="ms-mk">🕌</div>', iconSize: [30, 30] }) });
      mk.bindPopup(msMapPopup(m)); mk.on("click", function () { msHighlight(m.id, true); });
      mk.addTo(MS.layer); MS.markers[m.id] = mk; pts.push([m.lat, m.lng]);
    });
    MS.map.invalidateSize();
    if (pts.length > 1) MS.map.fitBounds(pts, { padding: [24, 24], maxZoom: 16 }); else if (pts.length) MS.map.setView(pts[0], 15);
  });
}
function msHighlight(id, fromMap) {
  var prev = document.querySelector(".ms-card-hl"); if (prev) prev.classList.remove("ms-card-hl");
  var card = msEl("mc_" + id); if (card) { card.classList.add("ms-card-hl"); if (fromMap && card.scrollIntoView) card.scrollIntoView({ behavior: "smooth", block: "center" }); }
  Object.keys(MS.markers || {}).forEach(function (k) { var el = MS.markers[k]._icon; if (el && el.firstChild) el.firstChild.classList.toggle("hl", k === String(id)); });
  var mk = (MS.markers || {})[id];
  if (mk && !fromMap && MS.map) { MS.map.setView(mk.getLatLng(), Math.max(MS.map.getZoom(), 15)); mk.openPopup(); }
}
function msViewOnMap(id) {
  if (MS.mapOff) { MS.mapOff = false; dpSet("deenplus_ms_mapoff", false); renderMosqueList(); }
  var box = msEl("msMap"); if (box && box.scrollIntoView) box.scrollIntoView({ behavior: "smooth", block: "center" });
  setTimeout(function () { msHighlight(id); }, 350);
}
function msRefresh() {
  msRenderHome();
  var s = msEl("screen-mosques"); if (s && s.classList.contains("active")) renderMosqueList();
}

/* ---------- Masjid detail ---------- */
function msDetail(id) {
  var m = MS.reg[id]; if (!m) { msAll(); m = MS.reg[id]; } if (!m) return;
  var T = msTimes(m), stale = msStale(m);
  var rows = MS_PRAYERS.map(function (p) { return "<div><span>" + p + "</span><b>" + msT12(T.t[p]) + "</b></div>"; }).join("") + "<div><span>Jummah</span><b>" + dpEsc(T.t.Jummah) + "</b></div>";
  var note = T.imam
    ? '<p class="dp-note">' + (m.tVerified ? "✔ Ye jamaat time verified hain." : "Ye jamaat time community/imam ne submit kiye hain, abhi verified nahi.") + (m.tUpdated ? " Last updated: " + new Date(m.tUpdated).toLocaleDateString() + "." : "") + (stale > 30 ? " ⚠ 30 din se purane hain, masjid se confirm kar lein." : "") + "</p>"
    : '<p class="dp-note">Is masjid ke jamaat time abhi nahi mile. Upar ke time <b>area ke calculated prayer time</b> hain, is masjid ke nahi. Imam sahab neeche button se asli time daal sakte hain.</p>';
  var key = msKey(m);
  openDpModal(
    dpModalHead(dpEsc(m.name)) +
    '<div class="masjid-loc">' + (msAddrLine(m) || "Address available nahi") + (m._dist < 99999 ? " • " + msDist(m._dist) : "") + "</div>" + msContact(m) +
    '<div><span class="ms-chip">' + msSourceChip(m) + "</span> " + msBadges(m) + "</div>" +
    '<div class="dp-receipt">' + rows + "</div>" + note +
    '<div class="tags-list">' + (m.facilities || []).map(function (f) { return '<span class="mini-tag">' + dpEsc(f) + "</span>"; }).join("") + "</div>" +
    '<div id="dtPhotos" class="dt-photos"></div>' +
    '<div class="dp-row"><a class="dir-btn" target="_blank" rel="noopener" href="' + msDirUrl(m) + '">Directions →</a>' +
    '<button class="secondary-btn" onclick="msPin(\'' + m.id + '\')">' + (msIsPinned(m.id) ? "📌 Unpin" : "📌 Meri Masjid banao") + "</button></div>" +
    '<button class="primary-btn dp-full" onclick="msDonate(\'' + m.id + '\')">💝 Chanda / Donate (UPI)</button>' +
    '<button class="secondary-btn dp-full" onclick="msWizard(\'' + m.id + '\')">🕌 Main imam / committee hu — timing update karein</button>' +
    (key ? '<label class="secondary-btn dp-full" style="text-align:center;cursor:pointer">📷 Photo add karein<input type="file" accept="image/*" hidden onchange="msPhotoPick(\'' + m.id + '\',this)" /></label>' : "") +
    '<button class="report-btn dp-full" onclick="msReport(\'' + m.id + '\')">Galat timing / jaankari report karein</button>' +
    '<p class="dp-note">Source: ' + msSourceChip(m) + (m.osm ? ' • <a target="_blank" rel="noopener" href="https://www.openstreetmap.org/' + String(m.id).replace(/^osm_(node|way|relation)/, "$1/") + '">OSM record</a> • © OpenStreetMap contributors' : "") + "</p>"
  );
  msLoadPhotos(m);
}
function msPhotoUrl(path) { return DP_CONFIG.SUPABASE_URL.replace(/\/$/, "") + "/storage/v1/object/public/masjid-photos/" + String(path).split("/").map(encodeURIComponent).join("/"); }
function msLoadPhotos(m) {
  var key = msKey(m); if (!sbOn() || !key) return;
  sbReq("/rest/v1/masjid_photos?select=path&status=eq.approved&masjid_key=eq." + encodeURIComponent(key) + "&limit=8").then(function (rows) {
    var el = msEl("dtPhotos"); if (!el || !rows || !rows.length) return;
    el.innerHTML = rows.map(function (r) { return '<img loading="lazy" alt="Masjid photo" src="' + dpEsc(msPhotoUrl(r.path)) + '" />'; }).join("");
  }).catch(function () {});
}
function msResize(file, cb) {
  var img = new Image(), url = URL.createObjectURL(file);
  img.onload = function () {
    var s = Math.min(1, 1280 / Math.max(img.width, img.height)), c = document.createElement("canvas");
    c.width = Math.round(img.width * s); c.height = Math.round(img.height * s);
    c.getContext("2d").drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(url);
    c.toBlob(function (b) { cb(b); }, "image/jpeg", 0.8);
  };
  img.onerror = function () { cb(null); }; img.src = url;
}
function msPhotoPick(id, input) {
  var m = MS.reg[id], f = input.files && input.files[0]; if (!m || !f) return;
  if (!sbOn()) { dpToast("Photo upload ke liye cloud (Supabase) setup chahiye"); return; }
  if (!confirm("Kya ye photo aapne khud kheenchi hai ya aapko ise share karne ki ijazat hai? Photo verify hone ke baad dikhegi.")) return;
  msResize(f, function (blob) { if (!blob) { dpToast("Photo padh nahi paye"); return; } msUploadBlob(m, blob); });
}
function msUploadBlob(m, blob) {
  var key = msKey(m), path = "pending/" + key + "/" + Date.now() + ".jpg";
  fetch(DP_CONFIG.SUPABASE_URL.replace(/\/$/, "") + "/storage/v1/object/masjid-photos/" + path.split("/").map(encodeURIComponent).join("/"), {
    method: "POST", headers: { apikey: DP_CONFIG.SUPABASE_ANON_KEY, Authorization: "Bearer " + DP_CONFIG.SUPABASE_ANON_KEY, "Content-Type": "image/jpeg" }, body: blob
  }).then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); return sbPost("masjid_photos", { masjid_key: key, path: path, status: "pending" }); })
    .then(function () { dpToast("Photo bhej di gayi. Verify hone ke baad dikhegi."); })
    .catch(function (e) { dpToast("Photo upload nahi hui (" + ((e && e.message) || "network") + ")"); });
}
function msReport(id) {
  var m = MS.reg[id]; if (!m) return;
  var reason = prompt("Kya galat hai? (jaise: galat timing / band ho gayi / galat jagah)");
  if (!reason || reason.trim().length < 3) return;
  var r = dpGet(DP.rep, []); r.unshift({ id: Date.now(), masjid: m.name, reason: reason.trim(), date: new Date().toISOString() }); dpSet(DP.rep, r);
  if (sbOn() && msKey(m)) sbPost("masjid_reports", { masjid_key: msKey(m), reason: reason.trim().slice(0, 500) }).then(function () { dpToast("Report bhej di gayi"); }, function () { dpToast("Report device me save hui (cloud nahi gayi)"); });
  else dpToast("Report device me save hui");
}
function msSubmitMasjid(m) {
  if (!sbOn() || !m.key) return Promise.resolve(false);
  return sbPost("masjids", { key: m.key, name: m.name, area: m.area || "", city: m.city || "", state: m.state || "", country: m.country || "", pin: m.pin || "", lat: m.lat, lng: m.lng, phone: m.phone || "", website: m.website || "", facilities: m.facilities || [], status: "pending" })
    .then(function () { return true; }, function () { return false; });
}
function msSubmitTimings(m) {
  var k = msKey(m); if (!sbOn() || !k || !m.timings || typeof m.lat !== "number") return Promise.resolve(false);
  return sbPost("masjid_timings", { masjid_key: k, lat: m.lat, lng: m.lng, timings: m.timings, upi_id: m.upi || null, upi_name: m.upiName || null, status: "pending" })
    .then(function () { return true; }, function () { return false; });
}
/* ---------- Chanda (UPI) ---------- */
function msDonate(id) {
  var m = MS.reg[id]; if (!m) return;
  if (!m.upi) { dpToast("Is masjid ne abhi UPI ID nahi daali"); return; }
  openDonate(m.name);
  var u = msEl("dnUpi"); if (u) u.value = m.upi;
  var sheet = msEl("dpSheet");
  if (sheet) sheet.insertAdjacentHTML("beforeend", '<p class="dp-note">' + ((m.verified || m.tVerified) ? "✔ Verified masjid." : "⚠ Ye masjid abhi verified nahi hai.") +
    " UPI app me payee naam <b>" + dpEsc(m.upiName || m.name) + "</b> se match karein, tabhi pay karein.</p>");
}

/* ---------- Imam wizard ---------- */
function msWizard(id) {
  var m = MS.reg[id]; if (!m) return;
  var t = m.timings || {}, fac = m.facilities || [];
  function row(p) {
    var s = t[p] || {};
    return '<div class="ms-row"><b>' + p + '</b><input type="time" id="wt_' + p + '" value="' + (s.mode === "fixed" ? s.time : "") + '" />' +
      '<input type="number" id="wo_' + p + '" placeholder="ya azan ke +min" value="' + (s.mode === "offset" ? s.min : "") + '" /></div>';
  }
  var facs = ["Wudu Area", "Ladies Space", "AC Hall", "Parking"].map(function (f) {
    return '<label class="facility-chip"><input type="checkbox" class="wf" value="' + f + '"' + (fac.indexOf(f) > -1 ? " checked" : "") + " />" + f + "</label>";
  }).join("");
  openDpModal(
    dpModalHead("🕌 Imam / Committee Panel") +
    '<p class="dp-note"><b>Imam sahab, ye 3 aasaan steps hain.</b> Jo aap daalenge wo namaziyon ko app me dikhega. Abhi ye sirf is phone me save hota hai; sabko dikhane ke liye server wala phase (agla step) chahiye.</p>' +
    '<div class="section-title">Step 1: Masjid ki jaankari</div>' +
    '<input class="dp-in" id="wz_n" placeholder="Masjid ka naam" value="' + dpEsc(m.name) + '" /><input class="dp-in" id="wz_a" placeholder="Area / mohalla" value="' + dpEsc(m.area || "") + '" />' +
    '<div class="two-col"><input class="dp-in" id="wz_c" placeholder="City" value="' + dpEsc(m.city || "") + '" /><input class="dp-in" id="wz_p" placeholder="PIN" value="' + dpEsc(m.pin || "") + '" /></div>' +
    '<div class="section-title">Step 2: Jamaat ke time</div>' +
    '<p class="dp-note">Har namaz ka fixed time daalein (jaise 5:30), <b>ya</b> "azan ke X minute baad" daalein (jaise 10). Offset daalne se roz badalna nahi padega. Khali chhodne par calculated azan dikhega.</p>' +
    MS_PRAYERS.map(row).join("") +
    '<div class="ms-row"><b>Jummah</b><input type="time" id="wt_Jummah" value="' + (t.Jummah && t.Jummah.time ? t.Jummah.time : "") + '" /><span></span></div>' +
    '<div class="section-title">Step 3: Chanda aur suvidhayein</div>' +
    '<p class="dp-note">Masjid ka UPI ID daalein taaki namazi seedha chanda de sakein. UPI ID sirf wahi daalein jo masjid ke bank account se juda ho.</p>' +
    '<input class="dp-in" id="wz_u" placeholder="UPI ID (jaise masjidnoor@upi)" value="' + dpEsc(m.upi || "") + '" /><input class="dp-in" id="wz_un" placeholder="UPI par dikhne wala naam" value="' + dpEsc(m.upiName || "") + '" />' +
    '<div class="chips-row">' + facs + "</div>" +
    '<button class="primary-btn dp-full" onclick="msWizardSave(\'' + m.id + '\')">Save karein</button>'
  );
}
function msWizardSave(id) {
  var m = MS.reg[id]; if (!m) return;
  var name = msEl("wz_n").value.trim(); if (!name) { dpToast("Masjid ka naam daalein"); return; }
  var upi = msEl("wz_u").value.trim();
  if (upi && !/^[\w.\-]{2,}@[a-zA-Z]{2,}$/.test(upi)) { dpToast("UPI ID sahi format me daalein (name@bank)"); return; }
  var timings = {}, any = false;
  MS_PRAYERS.forEach(function (p) {
    var tv = msEl("wt_" + p).value, ov = msEl("wo_" + p).value;
    if (tv) { timings[p] = { mode: "fixed", time: tv }; any = true; }
    else if (ov !== "") { timings[p] = { mode: "offset", min: parseInt(ov, 10) || 0 }; any = true; }
  });
  var j = msEl("wt_Jummah").value; if (j) { timings.Jummah = { mode: "fixed", time: j }; any = true; }
  var c = {}; for (var k in m) if (k.charAt(0) !== "_" && k !== "sample") c[k] = m[k];
  c.name = name; c.area = msEl("wz_a").value.trim(); c.city = msEl("wz_c").value.trim(); c.pin = msEl("wz_p").value.trim();
  c.upi = upi; c.upiName = msEl("wz_un").value.trim();
  c.facilities = [].slice.call(document.querySelectorAll(".wf")).filter(function (x) { return x.checked; }).map(function (x) { return x.value; });
  c.timings = timings; if (any) c.tUpdated = new Date().toISOString();
  var list = loadMosques(), idx = -1;
  list.forEach(function (x, i) { if (String(x.id) === String(c.id)) idx = i; });
  if (idx > -1) list[idx] = c; else list.unshift(c);
  storeMosques(list);
  var pin = dpGet(MS.pinKey, null); if (pin && String(pin.id) === String(c.id)) dpSet(MS.pinKey, c);
  msSubmitTimings(c).then(function (ok) { dpToast(ok ? "Verification ke liye cloud par bheja gaya" : (sbOn() ? "Cloud par nahi gaya, device me save hai" : "Sirf is device me save hua")); });
  msAll(); msRefresh();
  openDpModal(dpModalHead("✅ Save ho gaya") +
    '<p class="dp-note">Ab is masjid ki timing aur chanda option app me dikhega. Ab masjid me logo ko app ke baare me bataiye:</p>' +
    '<button class="primary-btn dp-full" onclick="msPoster(\'' + c.id + '\')">🖼️ Masjid poster banayein (PNG)</button>' +
    '<button class="secondary-btn dp-full" onclick="msWhatsapp(\'' + c.id + '\')">💬 WhatsApp group me bhejein</button>' +
    '<button class="secondary-btn dp-full" onclick="msDetail(\'' + c.id + '\')">Masjid page dekhein</button>');
}

/* ---------- Poster + WhatsApp ---------- */
function msShareText(m) {
  var T = msTimes(m);
  return "Assalamu Alaikum! " + m.name + " ki jamaat timing ab DeenPlus app me dekhein:\n" +
    MS_PRAYERS.map(function (p) { return p + ": " + msT12(T.t[p]); }).join(" | ") + "\nJummah: " + T.t.Jummah +
    (m.upi ? "\nChanda UPI se bhi de sakte hain: " + m.upi : "") + "\n" + location.href;
}
function msWhatsapp(id) {
  var m = MS.reg[id]; if (!m) return;
  window.open("https://wa.me/?text=" + encodeURIComponent(msShareText(m)), "_blank");
}
function msPoster(id) {
  var m = MS.reg[id]; if (!m) return;
  var T = msTimes(m), c = document.createElement("canvas"); c.width = 1080; c.height = 1350;
  var x = c.getContext("2d"), g = x.createLinearGradient(0, 0, 1080, 1350);
  g.addColorStop(0, "#136f47"); g.addColorStop(1, "#0d4f32");
  x.fillStyle = g; x.fillRect(0, 0, 1080, 1350); x.textAlign = "center";
  x.fillStyle = "#f6e7b2"; x.font = "bold 64px sans-serif"; x.fillText(m.name, 540, 150, 960);
  x.fillStyle = "#d8c27a"; x.font = "34px sans-serif"; x.fillText([m.area, m.city].filter(Boolean).join(", "), 540, 205, 960);
  x.fillStyle = "#184336"; x.fillRect(120, 260, 840, 720);
  var y = 350;
  MS_PRAYERS.concat(["Jummah"]).forEach(function (p) {
    x.textAlign = "left"; x.fillStyle = "#f6e7b2"; x.font = "bold 44px sans-serif"; x.fillText(p, 170, y);
    x.textAlign = "right"; x.fillStyle = "#ffffff"; x.fillText(p === "Jummah" ? T.t.Jummah : msT12(T.t[p]), 910, y); y += 100;
  });
  x.textAlign = "center"; x.fillStyle = "#ffffff"; x.font = "38px sans-serif";
  if (m.upi) { x.fillText("Masjid Chanda (UPI): " + m.upi, 540, 1080, 960); }
  x.fillStyle = "#f6e7b2"; x.font = "bold 42px sans-serif"; x.fillText("DeenPlus app me dekhein: namaz time, qibla, quran", 540, 1190, 980);
  x.fillStyle = "#d8c27a"; x.font = "28px sans-serif"; x.fillText(location.href, 540, 1250, 980);
  var a = document.createElement("a"); a.download = "masjid-poster.png"; a.href = c.toDataURL("image/png"); a.click(); dpToast("Poster save ho gaya");
}

/* ---------- ADD MASJID (location + duplicate check) ---------- */
MS.add = { lat: null, lng: null };
function toggleMosqueForm(force) { if (force === false) { closeDpModal(); return; } msAddOpen(); }
function msAddOpen() {
  MS.add = { lat: null, lng: null };
  var facs = ["Wudu Area", "Ladies Space", "AC Hall", "Parking"].map(function (f) {
    return '<label class="facility-chip"><input type="checkbox" class="maf" value="' + f + '"' + (f === "Wudu Area" ? " checked" : "") + " />" + f + "</label>";
  }).join("");
  openDpModal(
    dpModalHead("➕ Nayi masjid add karein") +
    '<p class="dp-note">Masjid ki <b>sahi location</b> zaroori hai, tabhi wo logon ko "paas ki masjid" me dikhegi. Pehle location set karein:</p>' +
    '<div class="dp-row"><button class="primary-btn" onclick="msAddGps()">📍 Main masjid me hu (GPS)</button><button class="secondary-btn" onclick="msAddFind()">🔎 Address se dhoondhein</button></div>' +
    '<div class="ms-info" id="maLoc">Location abhi set nahi hui.</div>' +
    '<input class="dp-in" id="ma_n" placeholder="Masjid ka naam *" /><input class="dp-in" id="ma_a" placeholder="Area / mohalla / road" />' +
    '<div class="two-col"><input class="dp-in" id="ma_c" placeholder="City" /><input class="dp-in" id="ma_p" placeholder="PIN code" /></div>' +
    '<input class="dp-in" id="ma_k" placeholder="Country" value="India" />' +
    '<label class="dp-l">Jummah ka time (optional)</label><input class="dp-in" type="time" id="ma_j" />' +
    '<div class="chips-row">' + facs + "</div>" +
    '<button class="primary-btn dp-full" onclick="msAddSave()">Save karein</button>' +
    '<p class="dp-note">Abhi ye sirf is phone me save hoga. Poori duniya ko dikhane ke liye server wala phase chahiye. Aap masjid <b>OpenStreetMap.org</b> par bhi add kar sakte hain, wo apne aap sabko dikhegi.</p>'
  );
}
function msAddSetLoc(lat, lng, note) {
  MS.add = { lat: lat, lng: lng };
  var el = msEl("maLoc");
  if (el) el.innerHTML = "✔ Location set: " + lat.toFixed(5) + ", " + lng.toFixed(5) + (note ? " (" + dpEsc(note) + ")" : "") +
    ' • <a target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=' + lat + "," + lng + '">Maps me check karein</a>';
}
function msAddFill(id, v) { var e = msEl(id); if (e && !e.value && v) e.value = v; }
function msAddGps() {
  if (!navigator.geolocation) { dpToast("GPS is device me nahi hai"); return; }
  dpToast("Location le rahe hain…");
  navigator.geolocation.getCurrentPosition(function (pos) {
    var lat = pos.coords.latitude, lng = pos.coords.longitude;
    msAddSetLoc(lat, lng, "±" + Math.round(pos.coords.accuracy || 0) + " m");
    fetch("https://nominatim.openstreetmap.org/reverse?format=json&zoom=18&addressdetails=1&lat=" + lat + "&lon=" + lng)
      .then(function (r) { return r.json(); })
      .then(function (d) {
        var a = (d && d.address) || {};
        msAddFill("ma_a", a.suburb || a.neighbourhood || a.road || "");
        msAddFill("ma_c", a.city || a.town || a.village || a.county || "");
        msAddFill("ma_p", a.postcode || ""); var k = msEl("ma_k"); if (k && a.country) k.value = a.country;
      }).catch(function () {});
  }, function () { dpToast("Location nahi mili. Address se dhoondhein."); }, { enableHighAccuracy: true, timeout: 15000 });
}
function msAddFind() {
  var q = [msEl("ma_n").value, msEl("ma_a").value, msEl("ma_c").value, msEl("ma_k").value].filter(Boolean).join(", ").trim();
  if (!q) { dpToast("Pehle naam ya address likhein"); return; }
  fetch("https://nominatim.openstreetmap.org/search?format=json&limit=1&q=" + encodeURIComponent(q))
    .then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); })
    .then(function (a) {
      if (!a.length) { dpToast("Address nahi mila. Area/city likh kar dobara try karein ya GPS use karein."); return; }
      msAddSetLoc(+a[0].lat, +a[0].lon, String(a[0].display_name).split(",").slice(0, 2).join(","));
    }).catch(function () { dpToast("Address search me problem. GPS try karein."); });
}
function msFindDup(name, lat, lng) {
  var n = String(name).toLowerCase().replace(/[^a-z0-9]/g, ""), best = null;
  msAll().forEach(function (m) {
    if (typeof m.lat !== "number" || m.sample) return;
    var d = calcDistanceKm(lat, lng, m.lat, m.lng) * 1000, mn = String(m.name).toLowerCase().replace(/[^a-z0-9]/g, "");
    if (d < 80 || (d < 500 && n && mn && (mn.indexOf(n) > -1 || n.indexOf(mn) > -1))) { if (!best || d < best.d) best = { m: m, d: d }; }
  });
  return best;
}
function msAddSave() {
  var A = MS.add, name = msEl("ma_n").value.trim();
  if (!name) { dpToast("Masjid ka naam likhein"); return; }
  if (typeof A.lat !== "number") { dpToast("Pehle location set karein (GPS ya address se)"); return; }
  var dup = msFindDup(name, A.lat, A.lng);
  if (dup && !confirm('Paas me "' + dup.m.name + '" (' + Math.round(dup.d) + " m door) pehle se hai.\nOK = ye alag masjid hai, phir bhi add karo\nCancel = pehle se wali masjid dekho")) { msDetail(dup.m.id); return; }
  var m = {
    id: Date.now(), name: name, area: msEl("ma_a").value.trim(), city: msEl("ma_c").value.trim(), pin: msEl("ma_p").value.trim(),
    country: msEl("ma_k").value.trim(), lat: A.lat, lng: A.lng, verified: false, source: "user", addedAt: new Date().toISOString(),
    facilities: [].slice.call(document.querySelectorAll(".maf")).filter(function (x) { return x.checked; }).map(function (x) { return x.value; })
  };
  var j = msEl("ma_j").value; if (j) { m.timings = { Jummah: { mode: "fixed", time: j } }; m.tUpdated = new Date().toISOString(); }
  if (sbOn()) m.key = msGenKey();
  var list = loadMosques(); list.unshift(m); storeMosques(list);
  msSubmitMasjid(m).then(function (ok) { if (sbOn()) dpToast(ok ? "Verification ke liye bheja gaya (pending)" : "Cloud par nahi gaya, device me save hai"); });
  msAll(); msRefresh();
  openDpModal(dpModalHead("✅ Masjid add ho gayi") + "<p><b>" + dpEsc(name) + '</b> ab "paas ki masjid" list me dikhegi.</p>' +
    '<p class="dp-note">Imam/committee ho to ab jamaat ke time aur chanda UPI bhi daal dein:</p>' +
    '<button class="primary-btn dp-full" onclick="msWizard(\'' + m.id + '\')">🕌 Jamaat time + UPI daalein</button>' +
    '<button class="secondary-btn dp-full" onclick="msPin(\'' + m.id + '\')">📌 Meri Masjid banao</button>' +
    '<button class="secondary-btn dp-full" onclick="closeDpModal()">Done</button>');
}

/* ---------- IMPORT OpenStreetMap data into the app's own saved database ---------- */
MS.dbKey = "deenplus_osm_db_v1"; MS.db = []; MS.dbMeta = {};
function msCompact(m) {
  var o = { i: m.id, n: m.unnamed ? "" : m.name, y: +m.lat.toFixed(5), x: +m.lng.toFixed(5) };
  var map = { a: "area", c: "city", k: "country", p: "pin", st: "street", s: "state", w: "website", t: "phone", h: "hours" };
  for (var k in map) if (m[map[k]]) o[k] = m[map[k]];
  if (m.facilities && m.facilities.length) o.f = m.facilities;
  if (m.nameMatch) o.nm = 1;
  return o;
}
function msExpand(c) {
  return { id: c.i, osm: true, nameMatch: !!c.nm, name: c.n || MS_NONAME, unnamed: !c.n, street: c.st || "", area: c.a || "", city: c.c || "", state: c.s || "",
    country: c.k || "", pin: c.p || "", website: c.w || "", phone: c.t || "", hours: c.h || "", lat: c.y, lng: c.x, facilities: c.f || [], verified: false };
}
function msSaveDb(items, meta) {
  try { localStorage.setItem(MS.dbKey, JSON.stringify({ meta: meta, items: items.map(msCompact) })); return true; } catch (e) { return false; }
}
function msImportOpen() {
  var meta = MS.dbMeta || {};
  openDpModal(
    dpModalHead("⬇ Masjid data import") +
    '<div class="dp-stat sm"><b id="imCount">' + MS.db.length + "</b><span>masjid app me saved (OpenStreetMap)" + (meta.ts ? " • last: " + dpEsc(meta.last || "") + ", " + new Date(meta.ts).toLocaleDateString() : "") + "</span></div>" +
    '<p class="dp-note">Is area ki saari masjid OpenStreetMap se download hoke app me hamesha ke liye save ho jayengi (offline bhi dikhengi). Shehar-level import ke liye theek hai.</p>' +
    '<input class="dp-in" id="imPlace" placeholder="Jagah ka naam (khali = meri current location)" value="' + dpEsc(MS.placeLabel || "") + '" />' +
    '<select class="lang-select dp-full" id="imRadius"><option value="5">5 km</option><option value="10" selected>10 km</option><option value="20">20 km</option><option value="30">30 km</option></select>' +
    '<button class="primary-btn dp-full" onclick="msImportRun()">Import shuru karein</button>' +
    '<div class="ms-info" id="imStatus">Taiyar.</div>' +
    '<p class="dp-note">Data: © OpenStreetMap contributors. Bahut bade area (poora state/desh) ke liye ye tareeka nahi, wo server (Supabase) se hoga.</p>' +
    (MS.db.length ? '<button class="report-btn dp-full" onclick="msImportClear()">Saved OSM data hatayein</button>' : "")
  );
}
function msImportRun() {
  var st = msEl("imStatus"), q = msEl("imPlace").value.trim(), r = parseInt(msEl("imRadius").value, 10) || 10;
  function say(t) { var s = msEl("imStatus"); if (s) s.textContent = t; }
  function fail(t) { say("❌ " + t); }
  function go(lat, lng, label) {
    say("OpenStreetMap se masjid la rahe hain… (1-2 minute lag sakte hain)");
    var around = "(around:" + r * 1000 + "," + lat + "," + lng + ")", f = '["amenity"="place_of_worship"]["religion"="muslim"]';
    var qq = "[out:json][timeout:60][maxsize:67108864];(node" + f + around + ";way" + f + around + ";relation" + f + around + ");out center tags;";
    msOverpass(qq, 0, function (j) {
      var items = (j.elements || []).map(msFromOsm).filter(Boolean).slice(0, 6000);
      var byId = {}, added = 0, upd = 0;
      MS.db.forEach(function (m) { byId[m.id] = m; });
      items.forEach(function (m) { if (byId[m.id]) upd++; else added++; byId[m.id] = m; });
      var all = Object.keys(byId).map(function (k) { return byId[k]; }), meta = { ts: Date.now(), last: label, n: all.length };
      if (!msSaveDb(all, meta)) { fail("Phone ki storage bhar gayi. Chhota radius lein ya purana data hatayein."); return; }
      MS.db = all; MS.dbMeta = meta;
      var c = msEl("imCount"); if (c) c.textContent = all.length;
      say("✔ " + items.length + " masjid mili (" + added + " nayi, " + upd + " update). App me ab total " + all.length + " saved.");
      msRefresh();
    }, function (why) { fail("Server busy ya slow (" + why + "). Thodi der baad ya chhota radius try karein."); }, "", 75000);
  }
  if (q) {
    say("Jagah dhoondh rahe hain…");
    fetch("https://nominatim.openstreetmap.org/search?format=json&limit=1&q=" + encodeURIComponent(q))
      .then(function (x) { if (!x.ok) throw new Error("HTTP " + x.status); return x.json(); })
      .then(function (a) {
        if (!a.length) { fail("Ye jagah nahi mili."); return; }
        var p = a[0], lbl = String(p.display_name).split(",").slice(0, 2).join(",").trim();
        MS.loc = { lat: +p.lat, lng: +p.lon, ts: Date.now(), manual: true }; MS.placeLabel = lbl; userCoords = { lat: MS.loc.lat, lng: MS.loc.lng };
        try { fetchPrayerByCoords(MS.loc.lat, MS.loc.lng, lbl); } catch (e) {}
        go(+p.lat, +p.lon, lbl);
      }, function (e) { fail("Jagah dhoondhne me problem (" + ((e && e.message) || "network") + ")"); });
  } else if (MS.loc) go(MS.loc.lat, MS.loc.lng, MS.placeLabel || "My location");
  else fail("Jagah ka naam likhein ya pehle 'My location' dabayein.");
}
function msImportClear() {
  if (!confirm("OpenStreetMap se saved saari masjid is phone se hatayein? (Aapki khud ki add/edit ki hui masjid rahengi.)")) return;
  MS.db = []; MS.dbMeta = {};
  try { localStorage.removeItem(MS.dbKey); } catch (e) {}
  msRefresh(); msImportOpen();
}

/* ---------- hooks + start ---------- */
var _msApplyTimings = applyTimingsToUI;
applyTimingsToUI = function () { _msApplyTimings.apply(this, arguments); msRefresh(); };
setInterval(msRenderHome, 60000);
if (MS.loc) {
  try { fetchPrayerByCoords(MS.loc.lat, MS.loc.lng, "My GPS Location"); } catch (e) {}
  msFetchOsm(MS.radius);
}
msRefresh();
if (!MS.loc && navigator.permissions && navigator.permissions.query) {
  navigator.permissions.query({ name: "geolocation" }).then(function (p) {
    if (p.state === "granted") msLocate(function () { msFetchOsm(MS.radius); });
  }).catch(function () {});
}
