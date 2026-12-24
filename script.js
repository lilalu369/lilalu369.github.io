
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
  ja: {
    news: "NEWS",
    schedule: "EVENT SCHEDULE",
    singers: "VIRTUAL SINGERS",
    theme: "THEME SONG",
    visual: "MAIN VISUAL",
    info: "INFO",
    goods: "GOODS",
    special: "SPECIAL",
    newsText: [
      "最新情報は近日公開予定です。",
      "イベント詳細は近日公開予定です。",
      "グッズ情報は近日公開予定です。"
    ],
    comingSoon: "近日公開予定"
  },

  en: {
    news: "NEWS",
    schedule: "EVENT SCHEDULE",
    singers: "VIRTUAL SINGERS",
    theme: "THEME SONG",
    visual: "MAIN VISUAL",
    info: "INFO",
    goods: "GOODS",
    special: "SPECIAL",
    newsText: [
      "Information will be announced soon.",
      "Event details coming soon.",
      "New goods information coming soon."
    ],
    comingSoon: "Coming soon"
  },

  "zh-CN": {
    news: "最新消息",
    schedule: "活动日程",
    singers: "虚拟歌手",
    theme: "主题曲",
    visual: "主视觉",
    info: "活动资讯",
    goods: "周边商品",
    special: "特别企划",
    newsText: [
      "最新消息即将公开。",
      "活动详情即将公开。",
      "周边商品资讯即将公开。"
    ],
    comingSoon: "即将公开"
  },

  "zh-TW": {
    news: "最新消息",
    schedule: "活動日程",
    singers: "虛擬歌手",
    theme: "主題曲",
    visual: "主視覺",
    info: "活動資訊",
    goods: "周邊商品",
    special: "特別企劃",
    newsText: [
      "最新消息即將公開。",
      "活動詳情即將公開。",
      "周邊商品資訊即將公開。"
    ],
    comingSoon: "即將公開"
  }
};


// 切換語言時更新文字
function changeLanguage(language) {
  const words = translations[language];

  if (!words) return;

  // 首頁區塊標題
  const headings = document.querySelectorAll(".section-heading h2");

  headings.forEach((heading) => {
    const originalText = heading.dataset.originalText ||
      heading.textContent.trim();

    heading.dataset.originalText = originalText;

    if (originalText === "NEWS") {
      heading.textContent = words.news;
    } else if (originalText === "EVENT SCHEDULE") {
      heading.textContent = words.schedule;
    } else if (originalText === "VIRTUAL SINGERS") {
      heading.textContent = words.singers;
    } else if (originalText === "THEME SONG") {
      heading.textContent = words.theme;
    } else if (originalText === "MAIN VISUAL") {
      heading.textContent = words.visual;
    }
  });

  // 側邊選單
  const menuLinks = document.querySelectorAll(".side-menu a");

  const menuLabels = [
    "HOME",
    words.info,
    words.goods,
    words.special
  ];

  menuLinks.forEach((link, index) => {
    if (index === 0) {
      link.textContent = "HOME";
    } else {
      link.textContent = menuLabels[index];
    }

  .language-list {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 10px;
    }

    .lang-button {
      padding: 12px 5px;
      border: 1px solid #bde8e2;
      border-radius: 8px;
      background: white;
      color: #367c7b;
      font-size: 12px;
  }

  .lang-button.active,
  .lang-button:hover {
      background: #3cc6bd;
      color: white;
      border-color: #3cc6bd;
  });

  // NEWS 文字
  const newsDescriptions = document.querySelectorAll(".news-item p");

  newsDescriptions.forEach((paragraph, index) => {
    if (words.newsText[index]) {
      paragraph.textContent = words.newsText[index];
    }
  });

  // 子頁標題
  const infoTitle = document.querySelector("#info .subpage-hero h1");
  const goodsTitle = document.querySelector("#goods .subpage-hero h1");
  const specialTitle = document.querySelector("#special .subpage-hero h1");

  if (infoTitle) infoTitle.textContent = words.info;
  if (goodsTitle) goodsTitle.textContent = words.goods;
  if (specialTitle) specialTitle.textContent = words.special;

  // 更新瀏覽器頁面語言
  document.documentElement.lang = language;

  // 儲存使用者選擇的語言
  localStorage.setItem("selectedLanguage", language);
}


// 語言選擇事件
languageSelect.addEventListener("change", (event) => {
  changeLanguage(event.target.value);
});


// 開啟網站時讀取之前選擇的語言
const savedLanguage = localStorage.getItem("selectedLanguage") || "ja";

languageSelect.value = savedLanguage;
changeLanguage(savedLanguage);
