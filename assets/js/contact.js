import { initMobileMenu } from "../ui/mobileMenu.js";
import { revealBtn, scrollToTop } from "../ui/scrollBtn.js";
import { yearToDate } from "../utils/dateHelpers.js";

const hamBtn = document.getElementById("ham-bars");
const menu = document.getElementById("menu");
const est = document.getElementById("est");
const topBtn = document.getElementById("topBtn");

initMobileMenu(hamBtn, menu);
revealBtn(topBtn);
scrollToTop(topBtn);
est.innerHTML = yearToDate();