
/* ===== BASIC ===== */
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

html {
    scroll-behavior: smooth;
}

body {
    font-family: Arial, "Noto Sans JP",
    "Microsoft JhengHei", sans-serif;
    color: #285b63;
    background: #f7fffd;
}

button, a {
    font: inherit;
}

button {
    cursor: pointer;
}

/* ===== HEADER ===== */
.header {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 75px;
    padding: 0 7%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    background: rgba(255,255,255,0.92);
    backdrop-filter: blur(12px);
    z-index: 100;
    box-shadow: 0 2px 15px #b5e9e433;
}

.logo {
    text-decoration: none;
    color: #35bdb9;
    font-size: 22px;
    font-weight: 900;
    letter-spacing: 2px;
}

.logo span {
    color: #ff8fbb;
}

.menu-button {
    background: #40c8bf;
    color: white;
    border: none;
    border-radius: 50%;
    width: 45px;
    height: 45px;
    font-size: 23px;
}

/* ===== SIDE MENU ===== */
.side-menu {
    position: fixed;
    top: 0;
    right: -350px;
    width: 320px;
    height: 100vh;
    padding: 85px 35px 30px;
    background: white;
    z-index: 201;
    transition: 0.4s;
    overflow-y: auto;
    box-shadow: -5px 0 30px #245d6515;
}

.side-menu.open {
    right: 0;
}

.menu-overlay {
    position: fixed;
    inset: 0;
    background: #173c42a0;
    z-index: 200;
    opacity: 0;
    visibility: hidden;
    transition: 0.3s;
}

.menu-overlay.open {
    opacity: 1;
    visibility: visible;
}

.close-button {
    position: absolute;
    top: 22px;
    right: 30px;
    border: none;
    background: none;
    font-size: 26px;
    color: #35bdb9;
}

.menu-label {
    color: #ff8fbb;
    font-size: 12px;
    font-weight: bold;
    letter-spacing: 3px;
    margin: 15px 0;
}

.nav-button {
    display: block;
    width: 100%;
    padding: 15px 0;
    text-align: left;
    border: none;
    border-bottom: 1px solid #e4f4f1;
    background: none;
    color: #285b63;
    font-size: 19px;
    font-weight: bold;
    letter-spacing: 2px;
}

.nav-button:hover {
    color: #ff83b5;
    padding-left: 10px;
}

.menu-divider {
    height: 1px;
    background: #dcefeb;
    margin: 30px 0;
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
}

.menu-footer {
    margin-top: 40px;
    color: #ff9bc0;
    font-size: 12px;
    letter-spacing: 2px;
}

/* ===== PAGE SWITCHING ===== */
.page {
    display: none;
    padding-top: 75px;
    animation: fadeIn 0.5s ease;
}

.page.active {
    display: block;
}

@keyframes fadeIn {
    from {
        opacity: 0;
        transform: translateY(10px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

/* ===== HOME HERO ===== */
.hero {
    min-height: 650px;
    padding: 100px 10%;
    display: flex;
    align-items: center;
    position: relative;
    overflow: hidden;
    background: linear-gradient(
        125deg,
        #c6fff0,
        #d9f1ff 55%,
        #ffe1ef
    );
}

.hero-content {
    position: relative;
    z-index: 2;
}

.hero-small {
    color: #299f9d;
    letter-spacing: 4px;
    font-size: 13px;
    font-weight: bold;
}

.hero h1 {
    color: #38bebb;
    font-size: clamp(65px, 11vw, 120px);
    line-height: 0.9;
    margin: 25px 0;
    letter-spacing: -4px;
    text-shadow: 5px 5px white;
}

.hero-description {
    font-size: 19px;
    letter-spacing: 3px;
    margin-bottom: 35px;
}

.hero-button {
    display: inline-block;
    background: #39c4bb;
    color: white;
    text-decoration: none;
    border-radius: 30px;
    padding: 15px 30px;
    font-size: 12px;
    letter-spacing: 2px;
    transition: 0.3s;
}

.hero-button:hover {
    background: #ff8fbb;
    transform: translateY(-4px);
}

.hero-circle {
    position: absolute;
    width: 430px;
    height: 430px;
    border-radius: 50%;
    right: 8%;
    top: 17%;
    background: linear-gradient(
        135deg,
        #55ddd0,
        #a5e9f6,
        #ffbad8
    );
    box-shadow: 0 0 100px #8de9df;
    animation: float 5s ease-in-out infinite;
}

.hero-star {
    position: absolute;
    color: white;
    z-index: 2;
    font-size: 55px;
}

.star1 {
    right: 16%;
    top: 20%;
}

.star2 {
    right: 36%;
    bottom: 20%;
}

.star3 {
    right: 7%;
    bottom: 22%;
}

@keyframes float {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-20px); }
}

/* ===== SECTION ===== */
.content-section,
.singer-section,
.theme-section,
.visual-section {
    padding: 100px 9%;
}

.section-heading {
    text-align: center;
    margin-bottom: 55px;
}

.section-heading span,
.theme-content > span {
    color: #f28eb8;
    letter-spacing: 4px;
    font-size: 12px;
    font-weight: bold;
}

.section-heading h2 {
    font-size: 36px;
    margin: 15px 0;
    color: #36b9b6;
}

.section-heading p {
    color: #77999a;
    line-height: 2;
}

/* ===== SCHEDULE ===== */
.schedule-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 20px;
}

.schedule-card {
    background: white;
    padding: 35px 25px;
    border-radius: 15px;
    border-top: 5px solid #50d0c4;
    box-shadow: 0 8px 30px #80cfc51c;
    transition: 0.3s;
}

.schedule-card:hover {
    transform: translateY(-8px);
}

.schedule-card span {
    color: #ff8fbb;
    font-size: 12px;
    letter-spacing: 2px;
}

.schedule-card h3 {
    font-size: 30px;
    margin: 15px 0;
    color: #35bdb9;
}

.schedule-card p {
    font-size: 13px;
    margin-top: 12px;
}

/* ===== VIRTUAL SINGERS ===== */
.singer-section {
    background: #e9faf7;
}

.singer-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 20px;
}

.singer-card {
    min-height: 190px;
    border-radius: 15px;
    padding: 25px;
    background: white;
    transition: 0.3s;
    position: relative;
    overflow: hidden;
}

.singer-card:hover {
    transform: translateY(-8px);
}

.singer-icon {
    font-size: 55px;
    font-weight: 900;
    opacity: 0.15;
    text-align: right;
}

.singer-card h3 {
    font-size: 17px;
    margin-top: 15px;
}

.singer-card p {
    margin-top: 8px;
    color: #77999a;
}

.miku { border-left: 6px solid #39c8bd; }
.rin { border-left: 6px solid #f6c94c; }
.len { border-left: 6px solid #e8c33d; }
.luka { border-left: 6px solid #ef91ae; }
.kaito { border-left: 6px solid #6ca9e9; }
.meiko { border-left: 6px solid #d97d66; }

/* ===== THEME SONG ===== */
.theme-section {
    background: linear-gradient(120deg, #41c9bf, #75bce9);
    color: white;
}

.theme-content {
    max-width: 750px;
    margin: auto;
}

.theme-content > span {
    color: #fff1f8;
}

.theme-content h2 {
    font-size: 45px;
    margin: 20px 0;
}

.theme-content > p {
    margin-bottom: 30px;
}

.music-box {
    background: #ffffff30;
    border: 1px solid #ffffff60;
    border-radius: 15px;
    padding: 25px;
    display: flex;
    align-items: center;
    gap: 25px;
    backdrop-filter: blur(10px);
}

.music-disc {
    width: 65px;
    height: 65px;
    border-radius: 50%;
    background: white;
    color: #40c7bf;
    display: grid;
    place-items: center;
    font-size: 30px;
}

/* ===== MAIN VISUAL ===== */
.visual-section {
    text-align: center;
}

.visual-placeholder {
    min-height: 420px;
    border-radius: 20px;
    background: linear-gradient(
        135deg,
        #c4f6e9,
        #9de2f2,
        #f9cce2
    );
    display: grid;
    place-items: center;
    overflow: hidden;
    position: relative;
}

.visual-placeholder::before,
.visual-placeholder::after {
    content: "✦";
    position: absolute;
    color: white;
    font-size: 100px;
}

.visual-placeholder::before {
    top: 15%;
    left: 15%;
}

.visual-placeholder::after {
    bottom: 10%;
    right: 15%;
}

.visual-text {
    color: white;
    text-shadow: 2px 2px 10px #58aaa7;
}

.visual-text h2 {
    font-size: clamp(45px, 9vw, 85px);
    line-height: 0.95;
    margin: 20px 0;
}

.visual-text p {
    letter-spacing: 5px;
}

/* ===== SUBPAGE HERO ===== */
.subpage-hero {
    min-height: 350px;
    padding: 100px 20px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    text-align: center;
    background: linear-gradient(120deg, #c8f9ed, #dceeff, #ffe1ed);
}

.subpage-hero span {
    color: #e88bb3;
    letter-spacing: 5px;
    font-size: 13px;
}

.subpage-hero h1 {
    color: #36bdb9;
    font-size: clamp(60px, 10vw, 95px);
    margin: 15px 0;
}

.subpage-hero p {
    letter-spacing: 2px;
}

.goods-hero {
    background: linear-gradient(120deg, #fff0db, #fce1ed);
}

.special-hero {
    background: linear-gradient(120deg, #d8eaff, #e9dfff);
}

/* ===== INFO ===== */
.info-item {
    display: flex;
    gap: 30px;
    padding: 30px;
    border-bottom: 1px solid #d7eeea;
}

.info-item > span {
    color: #f28eb8;
    font-size: 28px;
    font-weight: bold;
}

.info-item h3 {
    margin-bottom: 10px;
}

.info-item p {
    color: #77999a;
}

/* ===== GOODS ===== */
.goods-grid,
.special-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 20px;
}

.goods-card {
    background: white;
    padding: 15px;
    border-radius: 15px;
    text-align: center;
    box-shadow: 0 5px 20px #80cfc51c;
}

.goods-image {
    height: 200px;
    display: grid;
    place-items: center;
    background: linear-gradient(135deg, #d5f8f1, #fce3ef);
    color: #41c4bc;
    font-size: 75px;
    margin-bottom: 20px;
    border-radius: 10px;
}

.goods-card h3 {
    font-size: 15px;
}

.goods-card p {
    color: #f28eb8;
    font-size: 11px;
    margin: 10px;
    letter-spacing: 2px;
}

/* ===== SPECIAL ===== */
.special-card {
    padding: 40px 25px;
    border-radius: 15px;
    background: #eff9ff;
    transition: 0.3s;
}

.special-card:hover {
    transform: translateY(-8px);
    background: #e1f8f5;
}

.special-card span {
    color: #f28eb8;
    font-size: 30px;
}

.special-card h3 {
    margin: 20px 0 10px;
    color: #36bdb9;
}

.special-card p {
    color: #77999a;
}

/* ===== FOOTER ===== */
footer {
    background: #285c65;
    color: white;
    text-align: center;
    padding: 55px 20px;
}

footer h2 {
    color: #72e1d3;
    letter-spacing: 3px;
    margin-bottom: 15px;
}

footer p {
    font-size: 12px;
    line-height: 2.5;
}

.copyright {
    margin-top: 25px;
    opacity: 0.7;
}

.disclaimer {
    opacity: 0.65;
}

/* ===== MOBILE ===== */
@media (max-width: 700px) {
    .hero {
        min-height: 570px;
        padding: 70px 8%;
    }

    .hero-circle {
        width: 220px;
        height: 220px;
        right: -65px;
        top: 65px;
        opacity: 0.65;
    }

    .hero h1 {
        font-size: 65px;
    }

    .schedule-grid,
    .singer-grid,
    .goods-grid,
    .special-grid {
        grid-template-columns: 1fr;
    }

    .content-section,
    .singer-section,
    .theme-section,
    .visual-section {
        padding: 75px 7%;
    }

    .section-heading h2 {
        font-size: 27px;
    }

    .visual-placeholder {
        min-height: 300px;
    }

    .side-menu {
        width: min(320px, 85%);
    }

    .info-item {
        padding: 25px 10px;
        gap: 18px;
    }
}
