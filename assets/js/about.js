import { alphabet } from "../data/alphabet.js";
import { formatNumbers } from "../utils/formatters.js";

const grid = document.querySelector(".grid");

const alphabetValues = () => {
    return alphabet.map(a => `
        <div>${a.name.toUpperCase()} = ${formatNumbers(a)}</div>`
    ).join("");
}
console.log(alphabetValues())
grid.innerHTML = alphabetValues();