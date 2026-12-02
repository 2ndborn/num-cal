import { alphabet } from "../data/alphabet.js";
import { birthDay } from "../data/birthDay.js";
import { challengeData } from "../data/challengeData.js";
import { destinyNum } from "../data/destinyNum.js";
import { lifePathNum } from "../data/lifePathNum.js";
import { mature } from "../data/mature.js";
import { personNum } from "../data/personNum.js";
import { pinnacleData } from "../data/pinnacleData.js";
import { soulResults } from "../data/soulUrge.js";

const day = document.getElementById("day");
const mon = document.getElementById("mon");
const year = document.getElementById("year");
const nameInput = document.getElementById("name-input");
const inputs = [...document.querySelectorAll("input")]
const result = document.getElementById("result");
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
const summary = document.getElementById("summary");
const coreNumbers = document.querySelector(".core-numbers");
const pinnacleNumbers = document.querySelector(".pinnacle-numbers");
const challengeNumbers = document.querySelector(".challenge-numbers");

document.addEventListener("DOMContentLoaded", () => {
    nameInput.focus();
})

day.addEventListener("input", () => {
    if (day.value.length === day.maxLength) mon.focus();
}) // moves to month input if max length is reached

mon.addEventListener("input", () => {
    if (mon.value.length === mon.maxLength) year.focus();
}) // moves to year input if max length is reached.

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

const renderSection = (title, result) => `
    <h2>
        ${title}: ${formatNumbers(result)}
        ${getTypeLabel(result.type)}
        - ${result.title}
    </h2>
    <h4>
        Keywords: ${result.keywords.join(" | ")}
    </h4>
    <p>${result.content}</p>
`;

const renderCoreCard = (result) => {
    return `
    <div class="card-header">
        <div>
            <p>${result.name}</p>
            <p>${result.core.title}${getTypeLabel(result.core.type)}</p>
        </div>
        <div>
            <span>${formatNumbers(result.core)}</span>
        </div>
    </div>

    <div class="card-body">
        <h4>Keywords:</h4>
        <p>${result.core.keywords.join(" | ")}</p>
        <h4>Description:</h4>
        <p>${result.core.content}</p>
    </div>
    `
};

const createCarousel = (container, data, renderer, prevBtn, nextBtn) => {
    let index = 0

    const showCard = () => {
        container.innerHTML = `${renderer(data[index])}`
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

const renderPinnacle = (slide) => `
    <div class="card-header">
        <div>
            <p>${slide.title} - <i>(${slide.start} to ${slide.end})</i></p>
            <p>${getTypeLabel(slide.data.type)}</p>
        </div>
        <div>
            <span>${formatNumbers(slide.data)}</span>
        </div>
    </div>

    <div class="card-body"> 
        <h4>Keywords:</h4>
        <p>${slide.data.keywords.join(" | ")}</p>
        <h4>Description:</h4>
        <p>${slide.data.content}</p>
    </div>
`;

const renderChallenge = (slide) => `
    <div class="card-header">
        <div>
            <p>${slide.title} - <i>(${slide.start} to ${slide.end})</i></p>
        </div>
        <div>
            <span>${slide.data.num}</span>
        </div>
    </div>

    <div class="card-body"> 
        <h4>Keywords:</h4>
        <p>${slide.data.keywords.join(" | ")}</p>
        <h4>Description:</h4>
        <p>${slide.data.content}</p>
        <h4>Mastery:</h4>
        <p>${slide.data.mastery}</p>
    </div>
`;

// const renderChallenges = (label, challenge, start, end) => `
//     <h3>
//         ${label}
//         <i>(${start} to ${end})</i>
//         -
//         ${challenge.num}
//     </h3>
//     <h4>
//         Keywords: ${challenge.keywords.join(" | ")}
//     </h4>
//     <p>${challenge.content}</p>
//     <p><strong>Mastery</strong>: ${challenge.mastery}</p>
// `;

const renderAllPinnacles = (pinnacles, lp) => {
    const pinnaclePeriods = [
        ["1st Pinnacle", pinnacles.first, "Birth", 36 - lp.minor],
        ["2nd Pinnacle", pinnacles.second, 36 - lp.minor, 36 - lp.minor + 9],
        ["3rd Pinnacle", pinnacles.third, 36 - lp.minor + 9, 36 - lp.minor + 18],
        ["4th Pinnacle", pinnacles.fourth, 36 - lp.minor + 18, "Onward"]
    ];

    return pinnaclePeriods.map(([title, data, start, end]) => 
        renderPinnacle(title, data, start, end)).join("")
}

const renderAllChallenges = (challenges, lp) => {
    const challengePeriods = [
        ["1st Challenge", challenges.first, "Birth", 36 - lp.minor],
        ["2nd Challenge", challenges.second, 36 - lp.minor, 36 - lp.minor + 9],
        ["3rd Challenge", challenges.third, 36 - lp.minor + 9, 36 - lp.minor + 18],
        ["4th Challenge", challenges.fourth, 36 - lp.minor + 18, "Onward"]
    ];

    return challengePeriods.map(([title, data, start, end]) => 
        renderChallenges(title, data, start, end)).join("")
}

const summaryRender = (results) => {
    return results.map(r => `
        <tr>
            <td>${r.name}</td>
            <td>${formatNumbers(r.core)}</td>
            <td>${r.core.title}</td>
        </tr>
    `).join("");
};

const allResults = () => {
    const table = document.getElementById("tables");
    const ages = age()
    const lp = lifePath();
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
    const results = [
        {id: 0, name: "Life Path Number", core: life, }, 
        {id: 1, name: "Birth Day Number", core: birthDate, }, 
        {id: 2, name: "Destiny Number", core: destiny, }, 
        {id: 3, name: "Soul Urge Number", core: soul, }, 
        {id: 4, name: "Personality Number", core: person, }, 
        {id: 5, name: "Maturity Number", core: maturity, }
    ];

    const pinnaclePeriods = [
        {title: "1st Pinnacle", data: pinnacle.first, start: "Birth", end: 36 - lp.minor},
        {title: "2nd Pinnacle", data: pinnacle.second, start: 36 - lp.minor, end: 36 - lp.minor + 9},
        {title: "3rd Pinnacle", data: pinnacle.third, start: 36 - lp.minor + 9, end: 36 - lp.minor + 18},
        {title: "4th Pinnacle", data: pinnacle.fourth, start: 36 - lp.minor + 18, end: "Onward"}
    ]

    const challengePeriods = [
        {title: "1st Challenge", data: challenge.first, start: "Birth", end: 36 - lp.minor},
        {title: "2nd Challenge", data: challenge.second, start: 36 - lp.minor, end: 36 - lp.minor + 9},
        {title: "3rd Challenge", data: challenge.third, start: 36 - lp.minor + 9, end: 36 - lp.minor + 18},
        {title: "4th Challenge", data: challenge.fourth, start: 36 - lp.minor + 18, end: "Onward"}
    ];

    console.log("data:", challengePeriods)

    table.innerHTML = `${summaryRender(results)}`
    console.log("table", table);

    // cards.innerHTML = `${renderCard(results[index])}`
    createCarousel(cards, results, renderCoreCard, prv, nxt);
    createCarousel(pinCards, pinnaclePeriods, renderPinnacle, pinPrv, pinNxt);
    createCarousel(ChallengeCards, challengePeriods, renderChallenge, challengePrv, challengeNxt);

    // ${renderHeader(nameInput, lp, ages)}
    //     ${renderSection("Life Path Number", life)}
    //     ${renderSection("Birth Day Number", birthDate)}
    //     ${renderSection("Destiny Number", destiny)}
    //     ${renderSection("Soul Urge Number", soul)}
    //     ${renderSection("Personality Number", person)}
    //     ${renderSection("Maturity Number", maturity)}

    result.innerHTML = `
        <h2><span>Pinnacle Numbers: </span></h2>
        <p>Pinnacle numbers represent the four major seasons or "climates" of your 
        life, showing the overarching themes, external opportunities, and kinds of 
        growth you encounter during each phase.</p>
        ${renderAllPinnacles(pinnacle, lp)}
        <h2><span>Challenge Numbers: </span></h2>
        <p>Challenge numbers represent the internal lessons, blind spots, and personal 
        muscles you are asked to build during each of your four life chapters so you 
        can make the most of the corresponding Pinnacle.</p>
        ${renderAllChallenges(challenge, lp)}
    `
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
    summary.style.display = "flex";
    coreNumbers.style.display = "flex";
    pinnacleNumbers.style.display = "flex";
    challengeNumbers.style.display = "flex"

    setTimeout(() => {
        summary.classList.add("show");
    }, 10);

    setTimeout(() => {
        coreNumbers.classList.add("show");
    }, 10);

    setTimeout(() => {
        pinnacleNumbers.classList.add("show");
    }, 10);

    setTimeout(() => {
        challengeNumbers.classList.add("show");
    }, 10);

    allResults();
    result.scrollIntoView({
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
})

window.addEventListener("scroll", () => {
    console.log(window.scrollY)
    topBtn.classList.toggle("show", window.scrollY > 10)
    console.log(topBtn.className)
})