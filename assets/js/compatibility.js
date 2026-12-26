import { initMobileMenu } from "../ui/mobileMenu.js";
import { revealBtn, scrollToTop } from "../ui/scrollBtn.js";

const hamBtn = document.getElementById("ham-bars");
const menu = document.getElementById("menu");
const topBtn = document.getElementById("topBtn");
const nameInputOne = document.getElementById("name-input-one");
const nameInputTwo = document.getElementById("name-input-two");
const comDayOne = document.getElementById("com-day-one");
const comMonOne = document.getElementById("com-day-one");
const comYearOne = document.getElementById("com-day-one");
const comDayTwo = document.getElementById("com-day-two");
const comMonTwo = document.getElementById("com-day-two");
const comYearTwo = document.getElementById("com-day-two");
const comBtn = document.getElementById("com-btn");

initMobileMenu(hamBtn, menu);
revealBtn(topBtn);
scrollToTop(topBtn);