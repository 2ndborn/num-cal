import { initMobileMenu } from "../ui/mobileMenu.js";
import { revealBtn, scrollToTop } from "../ui/scrollBtn.js";

const hamBtn = document.getElementById("ham-bars");
const menu = document.getElementById("menu");
const topBtn = document.getElementById("topBtn");

initMobileMenu(hamBtn, menu);
revealBtn(topBtn);
scrollToTop(topBtn);