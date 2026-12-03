console.log("main.js is geladen");

const menuKnop = document.querySelector("#menu-knop");
const menu = document.querySelector("#menu");

menuKnop.addEventListener("click", function () {
  menu.classList.toggle("open");
});