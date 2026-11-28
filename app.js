var MOSQUE_KEY = "deenplus_global_mosques_v1";
var QURAN_LAST_KEY = "deenplus_quran_last_v1";
var QURAN_BM_KEY = "deenplus_quran_bookmarks_v1";
var DUA_FAV_KEY = "deenplus_dua_favs_v1";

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

var HADITH_DATA = [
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

function handleNavClick(name, btnEl) {
  if (navWasDragged) {
    navWasDragged = false;
    return;
  }
  showScreen(name);
  if (btnEl && typeof window.centerNavButton === "function") {
    window.centerNavButton(btnEl);
  }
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

  if (name === "mosques") {
    renderMosqueList();
  } else if (name === "quran") {
    renderLastReadBanner();
    renderSurahList();
  } else if (name === "more") {
    backToMoreHub();
  }
}

/* MORE HUB SUB-SCREENS (DUAS & HADITH) */
function backToMoreHub() {
  document.getElementById("moreMenuHub").classList.remove("hidden");
  document.getElementById("duasSubScreen").classList.add("hidden");
  document.getElementById("hadithSubScreen").classList.add("hidden");
}

function openDuasScreen() {
  showScreen("more");
  document.getElementById("moreMenuHub").classList.add("hidden");
  document.getElementById("hadithSubScreen").classList.add("hidden");
  document.getElementById("duasSubScreen").classList.remove("hidden");
  renderDuasList();
}

function openHadithScreen() {
  showScreen("more");
  document.getElementById("moreMenuHub").classList.add("hidden");
  document.getElementById("duasSubScreen").classList.add("hidden");
  document.getElementById("hadithSubScreen").classList.remove("hidden");
  renderHadithList();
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

  container.innerHTML = rows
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
    .join("");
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
  if (!banner || !label) return;

  try {
    var last = JSON.parse(localStorage.getItem(QURAN_LAST_KEY) || "null");
    if (last && last.surahNum) {
      label.textContent = "Last Read: Surah " + last.surahName + " (" + last.surahNum + ":" + last.ayahNum + ")";
      banner.classList.remove("hidden");
      return;
    }
  } catch (e) {}
  banner.classList.add("hidden");
}

function resumeLastRead() {
  try {
    var last = JSON.parse(localStorage.getItem(QURAN_LAST_KEY) || "null");
    if (last && last.surahNum) {
      openSurahReader(last.surahNum);
    }
  } catch (e) {}
}

function changeQuranLang() {
  var sel = document.getElementById("quranLangSelect");
  if (sel) quranLang = sel.value;
}

function syncReaderLang() {
  var rSel = document.getElementById("readerLangSelect");
  var qSel = document.getElementById("quranLangSelect");
  if (rSel) {
    quranLang = rSel.value;
    if (qSel) qSel.value = quranLang;
    renderSurahVerses();
  }
}

function renderSurahList() {
  var container = document.getElementById("surahListContainer");
  var input = document.getElementById("surahSearchInput");
  if (!container) return;

  var q = (input ? input.value : "").trim().toLowerCase();
  var matches = SURAHS_114.filter(function (s) {
    return (
      String(s[0]) === q ||
      s[1].toLowerCase().indexOf(q) !== -1 ||
      s[3].toLowerCase().indexOf(q) !== -1
    );
  });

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

/* Circular Option Sliding Inside Bottom Bar (Left <-> Right Wrap) */
function initCircularNavOptions() {
  var nav = document.getElementById("bottomNavBar");
  var track = document.getElementById("navTrack");
  if (!nav || !track) return;

  var buttons = Array.from(track.querySelectorAll(".nav-btn"));
  var count = buttons.length;
  if (count === 0) return;

  var itemWidth = 78;
  var gap = 8;
  var step = itemWidth + gap;
  var totalCycle = count * step;
  var offsetX = 0;
  var animFrame = null;

  function modPositive(val, m) {
    return ((val % m) + m) % m;
  }

  function renderPositions() {
    var barWidth = nav.clientWidth || 440;
    var centerShift = (barWidth - totalCycle) / 2;

    for (var i = 0; i < count; i++) {
      var baseX = i * step + offsetX + centerShift;
      var wrappedX = modPositive(baseX + step, totalCycle + step) - step;
      buttons[i].style.transform = "translateX(" + wrappedX + "px)";
    }
  }

  function animateTo(targetOffset) {
    if (animFrame) cancelAnimationFrame(animFrame);
    function stepAnim() {
      var diff = targetOffset - offsetX;
      if (Math.abs(diff) < 0.6) {
        offsetX = targetOffset;
        renderPositions();
        animFrame = null;
        return;
      }
      offsetX += diff * 0.22;
      renderPositions();
      animFrame = requestAnimationFrame(stepAnim);
    }
    animFrame = requestAnimationFrame(stepAnim);
  }

  window.centerNavButton = function (btnEl) {
    var idx = buttons.indexOf(btnEl);
    if (idx === -1) return;
    var barWidth = nav.clientWidth || 440;
    var centerShift = (barWidth - totalCycle) / 2;
    var desiredCenter = barWidth / 2 - itemWidth / 2;
    var currentPos = modPositive(idx * step + offsetX + centerShift + step, totalCycle + step) - step;
    var delta = desiredCenter - currentPos;

    if (Math.abs(delta) > totalCycle / 2) {
      delta += delta > 0 ? -totalCycle : totalCycle;
    }
    animateTo(offsetX + delta);
  };

  var dragging = false;
  var startX = 0;
  var startOffset = 0;

  function onPointerDown(e) {
    if (animFrame) cancelAnimationFrame(animFrame);
    dragging = true;
    navWasDragged = false;
    startX = e.clientX;
    startOffset = offsetX;
  }

  function onPointerMove(e) {
    if (!dragging) return;
    var dx = e.clientX - startX;
    if (Math.abs(dx) > 6) {
      navWasDragged = true;
    }
    offsetX = startOffset + dx;
    renderPositions();
  }

  function onPointerUp() {
    if (!dragging) return;
    dragging = false;
    var snapped = Math.round(offsetX / step) * step;
    animateTo(snapped);
  }

  nav.addEventListener("pointerdown", onPointerDown);
  window.addEventListener("pointermove", onPointerMove);
  window.addEventListener("pointerup", onPointerUp);
  window.addEventListener("resize", renderPositions);

  renderPositions();
}

setTodayDates();
applyTimingsToUI(currentTimings, null, "Ghaziabad, India");
fetchPrayerByCoords(userCoords.lat, userCoords.lng, "Ghaziabad, India");
startPrayerCountdown();
renderMosqueList();
renderLastReadBanner();
renderSurahList();
initCircularNavOptions();