console.log("main.js is geladen");

const menuKnop = document.querySelector("#menu-knop");
const menu = document.querySelector("#menu");

menuKnop.addEventListener("click", function () {
menuKnop.addEventListener("click", toggleMenu);

function toggleMenu() {
  menu.classList.toggle("open");
}

// elementen van het inzednformulier 
const openKnop = document.querySelector(".inzendformulier");
const sluitKnop = document.querySelector("#sluit-inzendformulier");
const overlay = document.querySelector("#formulier-overlay");

// formulier openen
openKnop.addEventListener("click", function () {
    overlay.hidden = false;
});

// formulier sluiten
sluitKnop.addEventListener("click", function () {
    overlay.hidden = true;
});