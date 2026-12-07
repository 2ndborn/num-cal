import { alphabet } from "../data/alphabet.js";
import { birthDay } from "../data/birthDay.js";
import { challengeData } from "../data/challengeData.js";
import { destinyNum } from "../data/destinyNum.js";
import { lifePathNum } from "../data/lifePathNum.js";
import { mature } from "../data/mature.js";
import { personNum } from "../data/personNum.js";
import { pinnacleData } from "../data/pinnacleData.js";
import { soulResults } from "../data/soulUrge.js";
const { jsPDF } = window.jspdf;

const day = document.getElementById("day");
const mon = document.getElementById("mon");
const year = document.getElementById("year");
const nameInput = document.getElementById("name-input");
const inputs = [...document.querySelectorAll("input")];
const btn = document.getElementById("btn");
const topBtn = document.getElementById("topBtn");
const cards = document.getElementById("cards");
const pinCards = document.getElementById("pin-cards");
const ChallengeCards = document.getElementById("challenge-cards");
const prv = document.getElementById("prv");
const nxt = document.getElementById("nxt");
const pinPrv = document.getElementById("pin-prv");
const pinNxt = document.getElementById("pin-nxt");
const challengePrv = document.getElementById("challenge-prv");
const challengeNxt = document.getElementById("challenge-nxt");
const sections = document.querySelectorAll(".results-section");
const coreDot = document.getElementById("core-dot");
const pinDot = document.getElementById("pin-dot");
const chalDot = document.getElementById("chal-dot");
const hr = [... document.querySelectorAll(".hr")];
const hamBtn = document.getElementById("ham-bars");
const screen = window.matchMedia("(max-width: 769px)");
const save = document.getElementById("save");
const table = document.getElementById("tables");


document.addEventListener("DOMContentLoaded", () => {
    nameInput.focus();
})

day.addEventListener("input", () => {
    if (day.value.length === day.maxLength) mon.focus();
}) // moves to month input if max length is reached

mon.addEventListener("input", () => {
    if (mon.value.length === mon.maxLength) year.focus();
}) // moves to year input if max length is reached.

const cleanText = (text) => {
    return text
    .replace(/\s+/g, " ").trim()
}

const age = () => {
    const today = new Date();
    
    let age = today.getFullYear() - Number(year.value);

    const birthdayPassed = 
        today.getMonth() + 1 > Number(mon.value) ||
        // If the month has passed then 1st condition is true
        (
            today.getMonth() + 1 === Number(mon.value) &&
            today.getDate() >= Number(day.value)
            // If the month is equal and the date is equal or passed 
            // then this condition is true
        )

    if (!birthdayPassed) {
        age--
        // if birthday not passed reduce age.
    }

    return age
}

const lifePath = () => {
    const dayTotal = dayMonthReduce(day.value)// reduces day except 11, 22
    const dayTot = Array.from(day.value, Number).reduce((acc, num) => acc + num, 0); // used for the ternary operator in allResult()
    const monthTotal = dayMonthReduce(mon.value); // reduces month except 11, 22
    const yearTotal = Array.from(year.value, Number).reduce((acc, num) => acc + num, 0);
    const years = reduceMajor(year.value)
    const total = dayTotal + monthTotal + yearTotal;
        return {
        dayMajor: Number(day.value), 
        dayMinor: dayTot, 
        major: total, 
        minor: reduceMinor(total),
        day: dayTotal,
        month: monthTotal,
        year: years
    }
}

const nameNumbers = () => {
    const spaces = nameInput.value.trim().toLowerCase().replace(/\s+/g, "")
    const array = Array.from(spaces); // changes input to ["a","b"]
    console.log("array:", array)
    const total = destiny(array);
    const soul = soulUrge(array)
    const person = personality(array)
    return {
        major: reduceMajor(total), 
        minor: reduceMinor(total),
        soulMajor: reduceMajor(soul), 
        soulU: reduceMinor(soul),
        persoMajor: reduceMajor(person), 
        perso: reduceMinor(person),
    }
}

const destiny = (input) => {
    const find = input.map(arr => alphabet.find(a => a.name === arr));
    // Maps through the object to find letters that match letters in arr
    console.log("value:", find)
    const mp = find.map(f => f.number)
    // Maps those objects to create an array with number values
    console.log("map:", mp)
    const total = mp.reduce((acc, num) => acc + num, 0)
    return total
}

const soulUrge = (input) => {
    const vowels = input.map(arr => alphabet.find(a => a.name === arr))
    .filter(obj => obj && obj.vowel).map(v => v.number);
    console.log("urge:", vowels)
    const total = vowels.reduce((a, b) => a + b, 0);
    return total
}

const personality = (input) => {
    const consonants = input.map(arr => alphabet.find(a => a.name === arr))
    .filter(obj => obj && !obj.vowel).map(v => v.number);
    console.log("personality:", consonants)
    const total = consonants.reduce((a, b) => a + b, 0);
    console.log("num:", total)
    return total
}

const maturityNumber = (lp, dn) => {
    const life = reduceMajor(lp.major);
    const destiny = reduceMajor(dn.major);
    console.log("Mat:", `${life} and ${destiny}`)
    const total = life + destiny
    console.log("Mattotol:", total)
    return reduceMajor(total)
}

const getTypeLabel = (type) => {
    if (type === "master") return "(Master Number)";
    if (type === "karmic") return "(Karmic Debt)";
    return "";
};

const getMonth = (mon) => {
    const month = Number(mon)

    const months = ["January", "February", "March", "April",
    "May", "June", "July", "August",
    "September", "October", "November", "December"] 

    return months[month -1]
}

const getSuffix = (day) => {
    day = Number(day)
    const first = [1, 21, 31];
    const second = [2, 22];
    const third = [3, 23];

    if (first.includes(day)) {
        return "st"
    } else if (second.includes(day)) {
        return "nd"
    } else if (third.includes(day)) {
        return "rd"
    } else {
        return "th"
    }
}

const pinnacleNumber = (day, mon, year) => {
    const one = day + mon;
    console.log("pinone:", `${day} + ${mon}`)
    const two = day + year;
    const three = one + two;
    const four = mon + year;
    return {
        first: getResults(pinnacleData, one),
        second: getResults(pinnacleData, two),
        third: getResults(pinnacleData, three),
        fourth: getResults(pinnacleData, four)
    }
}

const challengeNumber = (day, mon, year) => {
    const one = reduceMinor(Math.abs(day - mon));
    const two = reduceMinor(Math.abs(day - year));
    const three = reduceMinor(Math.abs(one - two));
    const four = reduceMinor(Math.abs(mon - year));
    return {
        first: getResults(challengeData, one),
        second: getResults(challengeData, two),
        third: getResults(challengeData, three),
        fourth: getResults(challengeData, four),
    }
}

const reduceMinor = (n) => {
    n = Number(n); 
    
    while (n > 9) {
        n = Array.from(String(n), Number)
        .reduce((acc, num) => acc + num, 0);
    }
    return n
}

const reduceMajor = (n) => {
    while (n > 9 && n !== 11 && n !== 22 && n !== 33) {
        n = Array.from(String(n), Number)
        .reduce((acc, num) => acc + num, 0);
    }
    return n
}

const dayMonthReduce = (n) => {
    n = Number(n);
    while (n > 9 && n !== 11 && n !== 22) {
        n = Array.from(String(n), Number)
        .reduce((a, b) => a + b, 0);
    }
    return n
}

const getResults = (data, num) => {
    // finds the content that matches the number
    return (
        data.find(item => item.num === Number(num)) || 
        data.find(item => item.reduced === reduceMinor(num))
    )
}

const formatNumbers = (result) => {
    return result.num !== result.reduced ?  
    `${result.num}/${result.reduced}` : `${result.reduced}`
}

const nameFormat = (names) => {
    return names.trim().split(" ")
    .filter(Boolean).map(word =>
        word.charAt(0).toUpperCase() +
        word.slice(1).toLowerCase()
    ).join(" ")
} 

const renderHeader = (name, lp, age) => `
    <h3>Name: ${nameFormat(name.value)}</h3>
    <h3>DoB: ${lp.dayMajor}${getSuffix(day.value)} ${getMonth(mon.value)} ${year.value}</h3>
    <h3>Age: ${age} years old</h3>
`

const renderCoreCard = (result) => `
    <div class="card-header">
        <div>
            <p class="slide-title">${result.name}</p>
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
    `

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

const createCarousel = (container, data, renderer, prevBtn, nextBtn, dots) => {
    let index = 0

    const renderDots = (data) => {
    return data.map((_, i )=> `
            <div class="dot ${i === index ? "active" : ""}"></div>
        `).join("")
    }
    
    const showCard = () => {
        container.innerHTML = `${renderer(data[index])}`
        dots.innerHTML = `${renderDots(data, index)}`
    }

    prevBtn.addEventListener("click", () => {
        index = (index - 1 + data.length) % data.length;
        showCard()
    })

    nextBtn.addEventListener("click", () => {
        index = (index + 1) % data.length;
        showCard()
    })

    showCard();
}

const summaryRender = (results) => {
    return results.map(r => `
        <tr>
            <td>${r.name}</td>
            <td>${formatNumbers(r.data)}</td>
            <td>${r.data.title}</td>
        </tr>
    `).join("");
};

const getCoreResults = (
    life,
    birthDate,
    destiny,
    soul,
    person,
    maturity
) => [
        { id: 0, name: "Life Path Number", data: life, },
        { id: 1, name: "Birth Day Number", data: birthDate, },
        { id: 2, name: "Destiny Number", data: destiny, },
        { id: 3, name: "Soul Urge Number", data: soul, },
        { id: 4, name: "Personality Number", data: person, },
        { id: 5, name: "Maturity Number", data: maturity, }
    ];

const getPinnacleResults = (pinnacle, lp) => [
    { title: "1st Pinnacle", data: pinnacle.first, start: "Birth", end: 36 - lp.minor },
    { title: "2nd Pinnacle", data: pinnacle.second, start: 36 - lp.minor, end: 36 - lp.minor + 9 },
    { title: "3rd Pinnacle", data: pinnacle.third, start: 36 - lp.minor + 9, end: 36 - lp.minor + 18 },
    { title: "4th Pinnacle", data: pinnacle.fourth, start: 36 - lp.minor + 18, end: "Onward" }
];

const getChallengeResults = (challenge, lp) => [
    { title: "1st Challenge", data: challenge.first, start: "Birth", end: 36 - lp.minor },
    { title: "2nd Challenge", data: challenge.second, start: 36 - lp.minor, end: 36 - lp.minor + 9 },
    { title: "3rd Challenge", data: challenge.third, start: 36 - lp.minor + 9, end: 36 - lp.minor + 18 },
    { title: "4th Challenge", data: challenge.fourth, start: 36 - lp.minor + 18, end: "Onward" }
];

const buildReading = () => {
    const lp = lifePath();
    const dob = `${lp.dayMajor}${getSuffix(day.value)} ${getMonth(mon.value)} ${year.value}`
    console.log("DOB:", dob)
    const dn = nameNumbers();
    const mat = maturityNumber(lp, dn);
    const life = getResults(lifePathNum, lp.major)
    const birthDate = getResults(birthDay, lp.dayMajor)
    const destiny = getResults(destinyNum, dn.major, dn.minor);
    const soul = getResults(soulResults, dn.soulU);
    const person = getResults(personNum, dn.perso);
    const maturity = getResults(mature, mat);
    const pinnacle = pinnacleNumber(lp.day, lp.month, lp.year)
    const challenge = challengeNumber(lp.day, lp.month, lp.year) 

    return {
        lp, dn, mat, life, birthDate, destiny, dob,
        soul, person, maturity, pinnacle, challenge
    }
}

const allResults = () => {
    const reading = buildReading();
    
    const cores = getCoreResults(reading.life, reading.birthDate, reading.destiny, reading.soul, reading.person, reading.maturity);
    const pinnacles = getPinnacleResults(reading.pinnacle, reading.lp);
    const challenges = getChallengeResults(reading.challenge, reading.lp);

    table.innerHTML = `${summaryRender(cores)}`
    createCarousel(cards, cores, renderCoreCard, prv, nxt, coreDot);
    createCarousel(pinCards, pinnacles, renderPinnacle, pinPrv, pinNxt, pinDot);
    createCarousel(ChallengeCards, challenges, renderChallenge, challengePrv, challengeNxt, chalDot);
}

const isDateValid = (day, month, year) => {
    const date = new Date(
        Number(year), 
        Number(month) - 1, 
        Number(day)
    )

    return (
        date.getFullYear() === Number(year) &&
        date.getMonth() === Number(month) - 1 &&
        date.getDate() === Number(day)
    )
}

const validForm = () => {
    const valid = isDateValid(day.value, mon.value, year.value) &&
    nameInput.value.trim()
    btn.disabled = !valid
}

inputs.forEach(input => {
    input.addEventListener("input", validForm)
})

const showResults = () => {
    sections.forEach((section, i) => {
        section.classList.add("visible")
        setTimeout(() => {
            section.classList.add("show")
        }, i * 300)
    })
    hr.forEach((line, i) => {
        line.classList.add("visible");
        setTimeout(() => {
            line.classList.add("show")
        }, i * 300)
    });

    allResults();
    sections[0].scrollIntoView({
        behavior: "smooth"
    });
};

btn.addEventListener("click", showResults);

inputs.forEach(input => {
    input.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
            showResults();
        }
    });
});

topBtn.addEventListener("click", () => {
    window.scrollTo({top: 0, behavior: "smooth"})
});

window.addEventListener("scroll", () => {
    topBtn.classList.toggle("show", window.scrollY > 10)
});

hamBtn.addEventListener("click", () => {
    const menu = document.getElementById("menu");
    hamBtn.classList.toggle("active")    
    menu.classList.toggle("toggle");
        console.log("clicked")
})

const media = () => {
    // resets the menu state when returning to desktop
    if (!screen.matches) {
        menu.classList.remove("toggle");
        hamBars.classList.remove("active");
    }
};

screen.addEventListener("change", media);

const ensurePageSpace = (doc, y, heightNeeded) => {
    // Find the height of the pdf document.
    const pageHeight = doc.internal.pageSize.height;
    console.log({
        y, heightNeeded,
        limit: pageHeight - 20,
        total: y + heightNeeded
    })

    if(y + heightNeeded > pageHeight - 20) {
        console.log("New Page")
        doc.addPage();
        return 20
    }
    return y
}

const getBlockHeight = (text) => {
    return 8 + (text.length * 5) + 10;
}

const createPDF = (
    name,
    dob,
    age,
    cores,
    pinnacles,
    challenges
) => {
    const doc = new jsPDF();

    let y = 20;

    doc.setFontSize(20);
    doc.setFont("helvetica", "bold");
    doc.text("Numerology Reading", 20, y);

    y += 15

    doc.setFontSize(12);
    doc.setFont("helvetica", "bold");
    doc.text(`Name:`, 20, y);

    doc.setFont("helvetica", "normal");
    doc.text(`${name}`, 50, y);

    y += 10;

    doc.setFont("helvetica", "bold");
    doc.text(`DoB:`, 20, y);
    doc.setFont("helvetica", "normal");
    doc.text(`${dob}`, 50, y);

    y += 10

    doc.setFont("helvetica", "bold");
    doc.text(`Age:`, 20, y);    
    doc.setFont("helvetica", "normal");
    doc.text(`${age}`, 50, y);

    y += 20;

    doc.setFontSize(18);
    doc.setFont("helvetica", "bold");
    doc.text("Core Numbers", 20, y);

    y += 10

    cores.forEach(core => {
        doc.setFont("helvetica", "bold");
        doc.setFontSize(14);

        const heading = `${core.name}:`;
        const width = doc.getTextWidth(heading);
        
        // Measures the length of the text and splits them into arrays
        const text = doc.splitTextToSize(`${cleanText(core.data.content)}`, 170);

        const blockHeight = getBlockHeight(text);
        console.log("Block height:", blockHeight)

        y = ensurePageSpace(doc, y, blockHeight);
        console.log("Current y:", y)

        doc.text(heading, 20, y);
        doc.text(`${formatNumbers(core.data)}`, 25 + width, y);

        y += 8;

        doc.setFont("times", "normal");
        doc.text(text, 20, y);
        // Text length times a 5mm gap between lines + 10mm gap between paragraphs.
        y += blockHeight;
    });

    doc.addPage();

    y = 20;

    doc.setFontSize(18);
    doc.setFont("helvetica", "bold");
    doc.text("Pinnacle Numbers", 20, y);

    y += 15;

    pinnacles.forEach(pin => {
        doc.setFont("helvetica", "bold");
        doc.setFontSize(14);

        const heading = `${pin.title} - ${formatNumbers(pin.data)}:`;
        const width = doc.getTextWidth(heading);
        console.log("Width:", width)

        // Measures the length of the text and splits them into arrays
        const text = doc.splitTextToSize(`${cleanText(pin.data.content)}`, 170);

        const blockHeight = getBlockHeight(text);
        y = ensurePageSpace(doc, y, blockHeight);
        
        doc.text(heading, 20, y);
        doc.setFont("helvetica", "bolditalic")
        doc.text(`(Age: ${pin.start} - ${pin.end})`, 25 + width, y);

        y += 8;

        doc.setFont("times", "normal");
        doc.text(text, 20, y);

        // Text length times a 5mm gap between lines + 10mm gap between paragraphs.
        y += text.length * 5 + 10;
    });
    
    doc.addPage();

    y = 20;

    doc.setFontSize(18);
    doc.setFont("helvetica", "bold");
    doc.text("Challenge Numbers", 20, y);
    
    y += 15

    challenges.forEach(chall => {
        doc.setFont("helvetica", "bold");
        doc.setFontSize(14);

        const heading = `${chall.title} - ${chall.data.num}:`;
        const width = doc.getTextWidth(heading);

        // Measures the length of the text and splits them into arrays
        const text = doc.splitTextToSize(`${cleanText(chall.data.content)}`, 170);
        const blockHeight = getBlockHeight(text);
        
        y = ensurePageSpace(doc, y, blockHeight);
        
        doc.text(heading, 20, y);
        doc.setFont("helvetica", "bolditalic")
        doc.text(`(Age: ${chall.start} - ${chall.end})`, 25 + width, y);

        y += 8;

        doc.setFont("times", "normal");
        doc.text(text, 20, y);

        // Text length times a 5mm gap between lines + 10mm gap between paragraphs.
        y += text.length * 5 + 10;
    });

    doc.save(`${name}-numerology-report-pdf`)
}

save.addEventListener("click", () => {
    const reading = buildReading();
    
    const cores = getCoreResults(reading.life, reading.birthDate, reading.destiny, reading.soul, reading.person, reading.maturity);
    const pinnacles = getPinnacleResults(reading.pinnacle, reading.lp);
    const challenges = getChallengeResults(reading.challenge, reading.lp);
    const birthday = reading.dob;
    createPDF(
        nameFormat(nameInput.value),
        birthday,
        age(),
        cores,
        pinnacles,
        challenges
    )
})