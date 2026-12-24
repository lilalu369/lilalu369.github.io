// ===============================
// 側邊選單
// ===============================

const menuButton = document.getElementById("menuButton");
const closeMenuButton = document.getElementById("closeMenu");
const sideMenu = document.getElementById("sideMenu");
const menuOverlay = document.getElementById("menuOverlay");

function openMenu() {
  sideMenu.classList.add("open");
  menuOverlay.classList.add("open");
  menuButton.setAttribute("aria-expanded", "true");
}

function closeMenu() {
  sideMenu.classList.remove("open");
  menuOverlay.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
}

menuButton.addEventListener("click", openMenu);
closeMenuButton.addEventListener("click", closeMenu);
menuOverlay.addEventListener("click", closeMenu);


// ===============================
// 頁面切換
// ===============================

function showPage(pageName) {
  const pages = document.querySelectorAll(".page");

  pages.forEach((page) => {
    page.classList.remove("active");
  });

  const targetPage = document.getElementById(pageName);

  if (targetPage) {
    targetPage.classList.add("active");
  }

  closeMenu();

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}


// ===============================
// 回到頁面頂端
// ===============================

const backToTopButton = document.getElementById("backToTop");

backToTopButton.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});


// ===============================
// 語言切換
// ===============================

const languageSelect = document.getElementById("languageSelect");

const translations = {

  // ===========================
  // 日本語
  // ===========================

  ja: {
    news: "NEWS",
    schedule: "EVENT SCHEDULE",
    singers: "VIRTUAL SINGERS",
    theme: "THEME SONG",
    visual: "MAIN VISUAL",

    home: "HOME",
    info: "INFO",
    goods: "GOODS",
    special: "SPECIAL",

    gallery: "GALLERY",
    costume: "衣装デザイン",

    costume01: "衣装デザイン 01",
    costume02: "衣装デザイン 02",

    themeImage: "テーマソング画像",

    newsText: [
      "最新情報は近日公開予定です。",
      "イベント詳細は近日公開予定です。",
      "グッズ情報は近日公開予定です。"
    ],

    comingSoon: "近日公開予定"
  },


  // ===========================
  // English
  // ===========================

  en: {
    news: "NEWS",
    schedule: "EVENT SCHEDULE",
    singers: "VIRTUAL SINGERS",
    theme: "THEME SONG",
    visual: "MAIN VISUAL",

    home: "HOME",
    info: "INFO",
    goods: "GOODS",
    special: "SPECIAL",

    gallery: "GALLERY",
    costume: "COSTUME DESIGN",

    costume01: "COSTUME DESIGN 01",
    costume02: "COSTUME DESIGN 02",

    themeImage: "Theme Song Image",

    newsText: [
      "Information will be announced soon.",
      "Event details coming soon.",
      "New goods information coming soon."
    ],

    comingSoon: "Coming soon"
  },


  // ===========================
  // 中文簡體
  // ===========================

  "zh-CN": {
    news: "最新消息",
    schedule: "活动日程",
    singers: "虚拟歌手",
    theme: "主题曲",
    visual: "主视觉",

    home: "首页",
    info: "活动资讯",
    goods: "周边商品",
    special: "特别企划",

    gallery: "画廊",
    costume: "服装设计",

    costume01: "服装设计 01",
    costume02: "服装设计 02",

    themeImage: "主题曲图片",

    newsText: [
      "最新消息即将公开。",
      "活动详情即将公开。",
      "周边商品资讯即将公开。"
    ],

    comingSoon: "即将公开"
  },


  // ===========================
  // 中文繁體
  // ===========================

  "zh-TW": {
    news: "最新消息",
    schedule: "活動日程",
    singers: "虛擬歌手",
    theme: "主題曲",
    visual: "主視覺",

    home: "首頁",
    info: "活動資訊",
    goods: "周邊商品",
    special: "特別企劃",

    gallery: "畫廊",
    costume: "衣裝設計",

    costume01: "衣裝設計 01",
    costume02: "衣裝設計 02",

    themeImage: "主題曲圖片",

    newsText: [
      "最新消息即將公開。",
      "活動詳情即將公開。",
      "周邊商品資訊即將公開。"
    ],

    comingSoon: "即將公開"
  }
};


// ===============================
// 共用翻譯功能
// ===============================

function translateElement(element, words) {
  if (!element) return;

  // 保存最初的文字，避免切換語言後
  // 無法辨識原本的標題

  if (!element.dataset.originalText) {
    element.dataset.originalText =
      element.textContent.trim();
  }

  const originalText =
    element.dataset.originalText.toUpperCase();

  const translationKeys = {

    "NEWS": "news",

    "EVENT SCHEDULE": "schedule",

    "VIRTUAL SINGERS": "singers",

    "THEME SONG": "theme",

    "MAIN VISUAL": "visual",

    "INFO": "info",

    "GOODS": "goods",

    "SPECIAL": "special",

    "GALLERY": "gallery",

    "衣裝設計": "costume",

    "衣装デザイン": "costume",

    "COSTUME DESIGN": "costume",

    "COSTUME DESIGN 01": "costume01",

    "COSTUME DESIGN 02": "costume02"
  };

  const key = translationKeys[originalText];

  if (key && words[key]) {
    element.textContent = words[key];
  }
}


// ===============================
// 切換語言時更新文字
// ===============================

function changeLanguage(language) {

  const words = translations[language];

  if (!words) return;


  // ===========================
  // 首頁區塊標題
  // ===========================

  const headings = document.querySelectorAll(
    ".section-heading h2, .theme-content h2"
  );

  headings.forEach((heading) => {
    translateElement(heading, words);
  });


  // ===========================
  // 側邊選單
  // ===========================

  const menuLinks = document.querySelectorAll(
    ".side-menu a"
  );

  const menuLabels = [
    words.home,
    words.info,
    words.goods,
    words.special
  ];

  menuLinks.forEach((link, index) => {
    if (menuLabels[index]) {
      link.textContent = menuLabels[index];
    }
  });


  // ===========================
  // NEWS 文字
  // ===========================

  const newsDescriptions =
    document.querySelectorAll(".news-item p");

  newsDescriptions.forEach((paragraph, index) => {
    if (words.newsText[index]) {
      paragraph.textContent =
        words.newsText[index];
    }
  });


  // ===========================
  // 子頁面標題
  // ===========================

  const infoTitle = document.querySelector(
    "#info .subpage-hero h1"
  );

  const goodsTitle = document.querySelector(
    "#goods .subpage-hero h1"
  );

  const specialTitle = document.querySelector(
    "#special .subpage-hero h1"
  );

  if (infoTitle) {
    infoTitle.textContent = words.info;
  }

  if (goodsTitle) {
    goodsTitle.textContent = words.goods;
  }

  if (specialTitle) {
    specialTitle.textContent = words.special;
  }


  // ===========================
  // SPECIAL 頁面
  // ===========================

  const specialHeadings =
    document.querySelectorAll(
      "#special h2, #special h3, #special h4"
    );

  specialHeadings.forEach((heading) => {
    translateElement(heading, words);
  });


  // ===========================
  // 衣裝設計圖片說明
  // ===========================

  const costumeTexts =
    document.querySelectorAll(
      "#special p, #special span, #special figcaption"
    );

  costumeTexts.forEach((text) => {
    translateElement(text, words);
  });


  // ===========================
  // THEME SONG 圖片預留區
  // ===========================

  const themeImage =
    document.querySelector(".theme-image");

  if (themeImage) {
    themeImage.setAttribute(
      "aria-label",
      words.themeImage
    );
  }


  // ===========================
  // 更新瀏覽器頁面語言
  // ===========================

  document.documentElement.lang = language;


  // ===========================
  // 儲存使用者選擇的語言
  // ===========================

  localStorage.setItem(
    "selectedLanguage",
    language
  );
}


// ===============================
// 語言選擇事件
// ===============================

languageSelect.addEventListener(
  "change",
  (event) => {
    changeLanguage(event.target.value);
  }
);


// ===============================
// 開啟網站時讀取之前選擇的語言
// 預設語言：日本語
// ===============================

const savedLanguage =
  localStorage.getItem("selectedLanguage") || "ja";

if (translations[savedLanguage]) {
  languageSelect.value = savedLanguage;
  changeLanguage(savedLanguage);
} else {
  languageSelect.value = "ja";
  changeLanguage("ja");
}
