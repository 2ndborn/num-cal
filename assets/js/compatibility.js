import { buildCompatibilityReading, getCompatibilityResults } from "../calculations/buildReading.js";
import { createCarousel } from "../ui/carousel.js";
import { initMobileMenu } from "../ui/mobileMenu.js";
import { revealBtn, scrollToTop } from "../ui/scrollBtn.js";
import { isDateValid, yearToDate } from "../utils/dateHelpers.js";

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
const hr = [... document.querySelectorAll(".hr")];
const sections = document.querySelectorAll(".results-section");
const comBtn = document.getElementById("com-btn");
const cards = document.getElementById("cards");
const dots = document.getElementById("dot");
const prv = document.getElementById("prv");
const nxt = document.getElementById("nxt");
const table = document.getElementById("tables");
const est = document.getElementById("est");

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

const getRatingClass = (rating) => {
    if (rating === null) return "";

    if (rating < 2.5) return "rating-red";
    if (rating < 4) return "rating-amber";

    return "rating-green";
}

const renderCompatibilityCard = (result) => {
    if (!result.data) {
        return `<div class="card-header">
                <p class="slide-title">${result.name}</p>
            </div>

            <div class="card-body">
                <h4>Compatibility Reading Unavailable</h4>
                <p>
                    A Soul Urge compatibility reading cannot be calculated
                    because one or both names contain no vowels.
                    This does not indicate incompatibility.
                </p>
            </div>
        `
    }
    return`
    <div class="card-header">
        <div>
            <p class="slide-title">${result.name}: ${result.key}</p>
            <p class="com-names">
                ${result.firstNameOne.charAt(0).toUpperCase() + result.firstNameOne.slice(1)}: ${result.numberOne}
                &
                ${result.firstNameTwo.charAt(0).toUpperCase() + result.firstNameTwo.slice(1)}: ${result.numberTwo}
            </p>
            <p>${result.data.title}</p>
        </div>
        <div>
            <span id="rating" class="${getRatingClass(result.data.rating)}">
                ${result.data.rating}
            </span>
        </div>
    </div>
    <div class="card-body">
        <p><strong>Strengths:</strong> ${result.data.strengths}</p>
        <p><strong>Challenges:</strong> ${result.data.challenges}</p>
        <p><strong>Advice:</strong> ${result.data.advice}</p>
        <p><strong>Summary:</strong> ${result.data.summary}</p>
    </div>
    `;
}

const summaryRender = (results) => {
    return results.map(r => `
        <tr>
            <td>${r.name}</td>
            <td>${r?.key ?? "N/A"}</td>
            <td>${r.data?.title ?? "Not available"}</td>
        </tr>
    `).join("");
};

const allResults = () => {
    const reading = buildCompatibilityReading(
        nameInputOne.value, nameInputTwo.value,
        comDayOne.value,
        comMonOne.value,
        comYearOne.value,

        comDayTwo.value,
        comMonTwo.value,
        comYearTwo.value
    );
    console.log(reading.soul)

    const comResults = getCompatibilityResults(reading);
    console.log("reading:", comResults)

    createCarousel(cards, comResults, renderCompatibilityCard, prv, nxt, dots);

    table.innerHTML = `${summaryRender(comResults)}`;
};

const showResults = () => {
    sections.forEach((section, i) => {
        section.classList.add("visible");
        setTimeout(() => {
            section.classList.add("show");
        }, i * 300);
    });

    hr.forEach((line, i) => {
        line.classList.add("visible");
        setTimeout(() => {
            line.classList.add("show");
        }, i * 300);
    });

    allResults();
    sections[0].scrollIntoView({
        behavior: "smooth"
    });
};

comBtn.addEventListener("click", showResults);
est.innerHTML = yearToDate();