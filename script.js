
/* ===== MENU ===== */

const sideMenu = document.getElementById("sideMenu");
const menuOverlay = document.getElementById("menuOverlay");

function toggleMenu() {
    sideMenu.classList.toggle("open");
    menuOverlay.classList.toggle("open");
}

function closeMenu() {
    sideMenu.classList.remove("open");
    menuOverlay.classList.remove("open");
}

/* ===== PAGE NAVIGATION ===== */

function showPage(pageName) {
    document.querySelectorAll(".page").forEach(page => {
        page.classList.remove("active");
    });

    document.getElementById(pageName).classList.add("active");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

function navigate(pageName) {
    showPage(pageName);
    closeMenu();
}

/* ===== LANGUAGE DATA ===== */

const translations = {

    ja: {
        menu: "MENU",
        language: "LANGUAGE",
        heroSmall: "初音ミク ✦ LIVE & CREATE",
        heroDesc: "未来へつなぐ、音楽の魔法。",
        discover: "DISCOVER MORE ↓",

        scheduleTitle: "開催日程",
        scheduleDesc: "イベントの開催情報をご紹介します。",
        tokyoDate: "開催日：未定",
        tokyoPlace: "会場：未定",
        osakaDate: "開催日：未定",
        osakaPlace: "会場：未定",
        fukuokaDate: "開催日：未定",
        fukuokaPlace: "会場：未定",

        singerDesc: "バーチャル・シンガーたちをご紹介。",
        themeDesc: "イベントを彩るテーマソング。",
        songName: "楽曲情報は後日公開",
        visualDesc: "メインビジュアルをご紹介。",

        infoDesc: "イベントに関するお知らせ",
        infoTitle: "イベント情報",
        info1: "開催概要",
        info1Desc: "開催日程・会場などの詳細情報。",
        info2: "チケット情報",
        info2Desc: "チケット販売情報は後日公開。",
        info3: "アクセス",
        info3Desc: "会場へのアクセス情報。",

        goodsDesc: "オリジナルグッズをご紹介",
        goodsTitle: "OFFICIAL GOODS",
        coming: "COMING SOON",

        specialDesc: "特別なコンテンツをお届け",
        specialTitle: "SPECIAL",
        wallpaper: "スペシャル壁紙",
        gallery: "イラストギャラリー",
        movie: "スペシャルムービー",

        disclaimer: "本サイトは非公式のファン制作サイトです。"
    },

    en: {
        menu: "MENU",
        language: "LANGUAGE",
        heroSmall: "HATSUNE MIKU ✦ LIVE & CREATE",
        heroDesc: "The magic of music connects the future.",
        discover: "DISCOVER MORE ↓",

        scheduleTitle: "EVENT SCHEDULE",
        scheduleDesc: "Discover the event information.",
        tokyoDate: "Date: To be announced",
        tokyoPlace: "Venue: To be announced",
        osakaDate: "Date: To be announced",
        osakaPlace: "Venue: To be announced",
        fukuokaDate: "Date: To be announced",
        fukuokaPlace: "Venue: To be announced",

        singerDesc: "Meet the Virtual Singers.",
        themeDesc: "The theme song of the event.",
        songName: "Song information coming soon",
        visualDesc: "Discover the main visual.",

        infoDesc: "Event announcements and information",
        infoTitle: "EVENT INFORMATION",
        info1: "Event Overview",
        info1Desc: "Dates, venues and event details.",
        info2: "Ticket Information",
        info2Desc: "Ticket information coming soon.",
        info3: "Access",
        info3Desc: "Venue access information.",

        goodsDesc: "Discover original merchandise.",
        goodsTitle: "OFFICIAL GOODS",
        coming: "COMING SOON",

        specialDesc: "Explore special contents.",
        specialTitle: "SPECIAL CONTENTS",
        wallpaper: "Special Wallpapers",
        gallery: "Illustration Gallery",
        movie: "Special Movie",

        disclaimer: "This is an unofficial fan-made website."
    },

    "zh-CN": {
        menu: "菜单",
        language: "语言",
        heroSmall: "初音未来 ✦ LIVE & CREATE",
        heroDesc: "连接未来的音乐魔法。",
        discover: "探索更多 ↓",

        scheduleTitle: "活动场次",
        scheduleDesc: "为您介绍活动举办信息。",
        tokyoDate: "日期：待公布",
        tokyoPlace: "会场：待公布",
        osakaDate: "日期：待公布",
        osakaPlace: "会场：待公布",
        fukuokaDate: "日期：待公布",
        fukuokaPlace: "会场：待公布",

        singerDesc: "认识虚拟歌手们。",
        themeDesc: "为活动增添色彩的主题曲。",
        songName: "歌曲信息即将公开",
        visualDesc: "欣赏活动主视觉。",

        infoDesc: "活动相关资讯",
        infoTitle: "活动信息",
        info1: "活动概要",
        info1Desc: "活动日期、场地等详细信息。",
        info2: "门票信息",
        info2Desc: "门票销售资讯即将公开。",
        info3: "交通方式",
        info3Desc: "前往活动会场的交通信息。",

        goodsDesc: "原创周边商品介绍",
        goodsTitle: "官方周边",
        coming: "即将公开",

        specialDesc: "为您带来特别企划内容",
        specialTitle: "特别企划",
        wallpaper: "特别壁纸",
        gallery: "插画画廊",
        movie: "特别影片",

        disclaimer: "本网站为非官方粉丝制作网站。"
    },

    "zh-TW": {
        menu: "選單",
        language: "語言",
        heroSmall: "初音未來 ✦ LIVE & CREATE",
        heroDesc: "連結未來的音樂魔法。",
        discover: "探索更多 ↓",

        scheduleTitle: "活動場次",
        scheduleDesc: "為您介紹活動舉辦資訊。",
        tokyoDate: "日期：待公布",
        tokyoPlace: "會場：待公布",
        osakaDate: "日期：待公布",
        osakaPlace: "會場：待公布",
        fukuokaDate: "日期：待公布",
        fukuokaPlace: "會場：待公布",

        singerDesc: "認識虛擬歌手們。",
        themeDesc: "為活動增添色彩的主題曲。",
        songName: "歌曲資訊即將公開",
        visualDesc: "欣賞活動主視覺。",

        infoDesc: "活動相關資訊",
        infoTitle: "活動資訊",
        info1: "活動概要",
        info1Desc: "活動日期、場地等詳細資訊。",
        info2: "門票資訊",
        info2Desc: "門票販售資訊即將公開。",
        info3: "交通方式",
        info3Desc: "前往活動會場的交通資訊。",

        goodsDesc: "原創周邊商品介紹",
        goodsTitle: "官方周邊",
        coming: "即將公開",

        specialDesc: "為您帶來特別企劃內容",
        specialTitle: "特別企劃",
        wallpaper: "特別桌布",
        gallery: "插畫藝廊",
        movie: "特別影片",

        disclaimer: "本網站為非官方粉絲製作網站。"
    }
};


/* ===== CHANGE LANGUAGE ===== */

function changeLanguage(language) {

    const selectedLanguage = translations[language];

    document.documentElement.lang = language;

    document.querySelectorAll("[data-i18n]").forEach(element => {

        const key = element.dataset.i18n;

        if (selectedLanguage[key]) {
            element.textContent = selectedLanguage[key];
        }

    });

    // 更新選中的語言按鈕
    document.querySelectorAll(".lang-button").forEach(button => {
        button.classList.remove("active");
    });

    const languageButtons = document.querySelectorAll(".lang-button");

    const languageIndex = {
        ja: 0,
        en: 1,
        "zh-CN": 2,
        "zh-TW": 3
    };

    languageButtons[languageIndex[language]].classList.add("active");

    // 切換後關閉選單
    closeMenu();
}


/* ===== INITIAL LANGUAGE ===== */

// 預設使用日文
changeLanguage("ja");
