import { buildReading, getChallengeResults, getCoreResults, getKarmicResults, getPinnacleResults } from "../calculations/buildReading.js";
import { createPDF } from "../pdf/pdfGenerator.js";
import { createCarousel } from "../ui/carousel.js";
import { initMobileMenu } from "../ui/mobileMenu.js";
import { refresh, revealBtn, scrollToTop } from "../ui/scrollBtn.js";
import { age, yearToDate } from "../utils/dateHelpers.js";
import { formatNumbers, nameFormat } from "../utils/formatters.js";

const day = document.getElementById("day");
const mon = document.getElementById("mon");
const year = document.getElementById("year");
const nameInput = document.getElementById("name-input");
const inputs = [...document.querySelectorAll("input")];
const btn = document.getElementById("btn");
const topBtn = document.getElementById("topBtn");
const cards = document.getElementById("cards");
const karCards = document.getElementById("kar-cards");
const pinCards = document.getElementById("pin-cards");
const ChallengeCards = document.getElementById("challenge-cards");
const prv = document.getElementById("prv");
const nxt = document.getElementById("nxt");
const karprv = document.getElementById("kar-prv");
const karNxt = document.getElementById("kar-nxt");
const pinPrv = document.getElementById("pin-prv");
const pinNxt = document.getElementById("pin-nxt");
const challengePrv = document.getElementById("challenge-prv");
const challengeNxt = document.getElementById("challenge-nxt");
const sections = document.querySelectorAll(".results-section");
const coreDot = document.getElementById("core-dot");
const karDot = document.getElementById("kar-dot");
const pinDot = document.getElementById("pin-dot");
const chalDot = document.getElementById("chal-dot");
const hr = [... document.querySelectorAll(".hr")];
const hamBtn = document.getElementById("ham-bars");
const mediaQuery = window.matchMedia("(max-width: 769px)");
const save = document.getElementById("save");
const menu = document.getElementById("menu");
const table = document.getElementById("tables");
const est = document.getElementById("est");
const refreshed = document.getElementById("refreshed");
const cancel = document.getElementById("cancel");
const share = document.getElementById("share-result");

document.addEventListener("DOMContentLoaded", () => {
    nameInput.focus();
});

day.addEventListener("input", () => {
    if (day.value.length === day.maxLength) mon.focus();
}); // moves to month input if max length is reached

mon.addEventListener("input", () => {
    if (mon.value.length === mon.maxLength) year.focus();
}); // moves to year input if max length is reached.


refreshed.addEventListener("click", refresh);
cancel.addEventListener("click", refresh);

const shares = async () => {
    const reading = buildReading(
        nameInput.value,
        day.value,
        mon.value,
        year.value
    );

    const message = `
    ${nameFormat(nameInput.value)}

    Life Path: ${reading.life.num} - ${reading.life.title}
    Birthday: ${reading.birthDate.num} - ${reading.birthDate.title}
    Destiny: ${reading.destiny.num} - ${reading.destiny.title}
    Soul Urge: ${reading.soul.num} - ${reading.soul.title}
    Personality: ${reading.person.num} - ${reading.person.title}

    Calculate yours at: ${window.location.href}
    `;

    if (navigator.share) {
        await navigator.share({
            title: "Numerology reading",
            text: message
        })
    } else {
        await navigator.clipboard.writeText(message);
        alert("Results copied to clipboard");
    }
};

share.addEventListener("click", shares);

const getTypeLabel = (type) => {
    if (type === "master") return "(Master Number)";
    if (type === "karmic") return "(Karmic Debt)";
    return "";
};  

const renderCoreCard = (result) => `
    <div class="card-header">
        <div>
            <p class="slide-title">${result?.name}</p>
            <p>${result.data.title} ${getTypeLabel(result.data.type)}</p>
        </div>
        <div>
            <span>${formatNumbers(result.data)}</span>
        </div>
    </div>
    <div class="card-body">
        <div>
            <h4>Keywords:</h4>
            <p>${result.data.keywords.join(" | ")}</p>
        </div>
        
        <h4>Description:</h4>
        <p>${result.data.content}</p>
    </div>
    `;

const renderKarmicCard = (result) => `
    <div class="card-header">
        <div>
            <p class="slide-title">Karmic Lesson Number</p>
            <p>${result.title}</p>
        </div>
        <div>
            <span>${result.num === 0 ? "N/A" : result.num}</span>
        </div>
    </div>
    <div class="card-body">
        <div>
        ${result.keywords.length ?
            `<h4>Keywords:</h4>
            <p>${result.keywords.join(" | ")}</p>
            ` : ""
        }  
        </div>
        
        <h4>Description:</h4>
        <p>${result.content}</p>
    </div>
    `;

const renderPinnacle = (slide) => `
    <div class="card-header">
        <div>
            <p class="slide-title">${slide.title} - <i>(${slide.start} to ${slide.end})</i></p>
            <p>${getTypeLabel(slide.data.type)}</p>
        </div>
        <div>
            <span>${formatNumbers(slide.data)}</span>
        </div>
    </div>
    <div class="card-body">
        <div>
            <h4>Keywords:</h4>
            <p>${slide.data.keywords.join(" | ")}</p>
        </div>
        <h4>Description:</h4>
        <p>${slide.data.content}</p>
    </div>
`;

const renderChallenge = (slide) => `
    <div class="card-header">
        <div>
            <p class="slide-title">${slide.title} - <i>(${slide.start} to ${slide.end})</i></p>
        </div>
        <div>
            <span>${slide.data.num}</span>
        </div>
    </div>
    <div class="card-body">
        <div>
            <h4>Keywords:</h4>
            <p>${slide.data.keywords.join(" | ")}</p>
        </div> 
        <div>
            <h4>Description:</h4>
            <p>${slide.data.content}</p>
        </div>
        <h4>Mastery:</h4>
        <p>${slide.data.mastery}</p>
    </div>
`;

const summaryRender = (results) => {
    return results.map(r => `
        <tr>
            <td>${r.name}</td>
            <td>${formatNumbers(r.data)}</td>
            <td>${r.data.title}</td>
        </tr>
    `).join("");
};

const allResults = () => {
    const reading = buildReading(
        nameInput.value, day.value,
        mon.value, year.value
    );
    
    const cores = getCoreResults(
        reading.life, reading.birthDate, reading.destiny, reading.soul, 
        reading.person, reading.maturity
    );
    const karmics = getKarmicResults(reading.karmic);
    const pinnacles = getPinnacleResults(reading.pinnacle, reading.lp);
    const challenges = getChallengeResults(reading.challenge, reading.lp);

    table.innerHTML = `${summaryRender(cores)}`;
    createCarousel(cards, cores, renderCoreCard, prv, nxt, coreDot);
    createCarousel(karCards, karmics, renderKarmicCard, karprv, karNxt, karDot);
    createCarousel(pinCards, pinnacles, renderPinnacle, pinPrv, pinNxt, pinDot);
    createCarousel(
        ChallengeCards, challenges, renderChallenge, challengePrv, challengeNxt, 
        chalDot
    );
};

const isDateValid = (day, month, year) => {
    if (year.length !== 4) {
        return false
    }
    
    const date = new Date(
        Number(year), 
        Number(month) - 1, 
        Number(day)
    );

    return (
        date.getFullYear() === Number(year) &&
        date.getMonth() === Number(month) - 1 &&
        date.getDate() === Number(day)
    );
};

const validForm = () => {
    const valid = isDateValid(day.value, mon.value, year.value) &&
    nameInput.value.trim();
    console.log(isDateValid(day.value, mon.value, year.value))
    btn .disabled = !valid;
};

inputs.forEach(input => {
    input.addEventListener("input", validForm);
});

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

btn.addEventListener("click", showResults);

inputs.forEach(input => {
    input.addEventListener("keydown", (e) => {
        if (e.key === "Enter" && !btn.disabled) {
            showResults();
        }
    });
});

revealBtn(topBtn);
scrollToTop(topBtn);
est.innerHTML = yearToDate();

initMobileMenu(hamBtn, menu);

const media = () => {
    // resets the menu state when returning to desktop
    if (!screen.matches) {
        menu.classList.remove("toggle");
        hamBtn.classList.remove("active");
    }
};

mediaQuery.addEventListener("change", media);

save.addEventListener("click", () => {
    const reading = buildReading(
        nameInput.value, day.value, 
        mon.value, year.value);
    
    const cores = getCoreResults(
        reading.life, reading.birthDate, reading.destiny, reading.soul, reading.person, 
        reading.maturity
    );
    const karmics = getKarmicResults(reading.karmic);
    const pinnacles = getPinnacleResults(reading.pinnacle, reading.lp);
    const challenges = getChallengeResults(reading.challenge, reading.lp);
    const birthday = reading.dob;
    createPDF(
        nameFormat(nameInput.value),
        birthday,
        age(day.value, mon.value, year.value),
        cores,
        karmics,
        pinnacles,
        challenges
    );
});