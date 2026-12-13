import { alphabet } from "../data/alphabet.js";
import { initMobileMenu } from "../ui/mobileMenu.js";
import { revealBtn, scrollToTop } from "../ui/scrollBtn.js";
import { formatNumbers } from "../utils/formatters.js";

const hamBtn = document.getElementById("ham-bars");
const menu = document.getElementById("menu");
const topBtn = document.getElementById("topBtn");
const grid = document.querySelector(".grid");

initMobileMenu(hamBtn, menu);
revealBtn(topBtn);
scrollToTop(topBtn);

const alphabetValues = () => {
    return alphabet.map(a => `
        <div>${a.name.toUpperCase()} = ${formatNumbers(a)}</div>`
    ).join("");
};

grid.innerHTML = alphabetValues();

const media = () => {
    // resets the menu state when returning to desktop
    if (!screen.matches) {
        menu.classList.remove("toggle");
        hamBtn.classList.remove("active");
    }
};

screen.addEventListener("change", media);