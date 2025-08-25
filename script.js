// script.js
const topBtn = document.getElementById("topBtn");

window.onscroll = function () {
  topBtn.style.display = (document.documentElement.scrollTop > 100) ? "block" : "none";
};

topBtn.onclick = function () {
  document.documentElement.scrollTop = 0;
};