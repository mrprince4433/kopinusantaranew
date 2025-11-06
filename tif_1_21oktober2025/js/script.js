// toggle class active
const navbarNav = document.querySelector(".navbar-nav");
// ketika hamburger menu di klik
document.querySelector("#hamburger-menu").onclick = () => {
  navbarNav.classList.toggle("active");
};

// klik diluar side untuk menghilangkankan hamburgermenu
const hamburger = document.querySelector("#hamburger-menu");

document.addEventListener("click", function (e) {
  if (!hamburger.contains(e.target) && !navbarNav.contains(e.target)) {
    navbarNav.classList.remove("active");
  }
});

const fbUrl = "https://www.facebook.com/share/1Bgdmu4s4W/";
const igUrl = "https://www.instagram.com/syahdanard_?igsh=ZDAzYXV6djJzaGFi";

document.getElementById("fbLink").addEventListener("click", function () {
  window.open(fbUrl, "_blank");
});

document.getElementById("igLink").addEventListener("click", function () {
  window.open(igUrl, "_blank");
});
