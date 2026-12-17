
// 點擊 JOIN US 按鈕
function showMessage() {
    alert("歡迎來到 MAGICAL MIRAI！✨");
}

// 手機版選單
const menuBtn = document.getElementById("menuBtn");
const nav = document.querySelector("nav");

menuBtn.addEventListener("click", function() {
    nav.classList.toggle("active");
});

// 點擊選單後自動關閉
const navLinks = document.querySelectorAll("nav a");

navLinks.forEach(function(link) {
    link.addEventListener("click", function() {
        nav.classList.remove("active");
    });
});
