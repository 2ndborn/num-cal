import { initMobileMenu } from "../ui/mobileMenu.js";
import { revealBtn, scrollToTop } from "../ui/scrollBtn.js";
import { isDateValid } from "../utils/dateHelpers.js";

const hamBtn = document.getElementById("ham-bars");
const menu = document.getElementById("menu");
const topBtn = document.getElementById("topBtn");
const nameInputOne = document.getElementById("name-input-one");
const nameInputTwo = document.getElementById("name-input-two");
const comDayOne = document.getElementById("com-day-one");
const comMonOne = document.getElementById("com-mon-one");
const comYearOne = document.getElementById("com-year-one");
const comDayTwo = document.getElementById("com-day-two");
const comMonTwo = document.getElementById("com-mon-two");
const comYearTwo = document.getElementById("com-year-two");
const inputs = [...document.querySelectorAll("input")];
const comBtn = document.getElementById("com-btn");

initMobileMenu(hamBtn, menu);
revealBtn(topBtn);
scrollToTop(topBtn);

document.addEventListener("DOMContentLoaded", () => {
    nameInputOne.focus();
});

comDayOne.addEventListener("input", () => {
    if (comDayOne.value.length === comDayOne.maxLength) comMonOne.focus();
}); // moves to month input if max length is reached

comMonOne.addEventListener("input", () => {
    if (comMonOne.value.length === comMonOne.maxLength) comYearOne.focus();
}); // moves to year input if max length is reached.

comYearOne.addEventListener("input", () => {
    if (comYearOne.value.length === comYearOne.maxLength) nameInputTwo.focus();
}); // moves to name input two if max length is reached.

comDayTwo.addEventListener("input", () => {
    if (comDayTwo.value.length === comDayTwo.maxLength) comMonTwo.focus();
}); // moves to month input if max length is reached

comMonTwo.addEventListener("input", () => {
    if (comMonTwo.value.length === comMonTwo.maxLength) comYearTwo.focus();
}); // moves to year input if max length is reached.

const validForm = () => {
    const valid = 
        isDateValid(comDayOne.value, comMonOne.value, comYearOne.value) &&
        isDateValid(comDayTwo.value, comMonTwo.value, comYearTwo.value) &&
        nameInputOne.value.trim() !== "" && nameInputTwo.value.trim() !== "";
    comBtn.disabled = !valid;
};

inputs.forEach(input => {
    input.addEventListener("input", validForm);
});