import { alphabet } from "../data/alphabet.js";
import { initMobileMenu } from "../ui/mobileMenu.js";
import { formatNumbers } from "../utils/formatters.js";

const hamBtn = document.getElementById("ham-bars");
const menu = document.getElementById("menu");
const grid = document.querySelector(".grid");

initMobileMenu(hamBtn, menu);

const alphabetValues = () => {
    return alphabet.map(a => `
        <div>${a.name.toUpperCase()} = ${formatNumbers(a)}</div>`
    ).join("");
}
console.log(alphabetValues())
grid.innerHTML = alphabetValues();