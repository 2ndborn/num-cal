import { alphabet } from "../data/alphabet.js";
import { birthDay } from "../data/birthDay.js";
import { challengeData } from "../data/challengeData.js";
import { destinyNum } from "../data/destinyNum.js";
import { lifePathNum } from "../data/lifePathNum.js";
import { mature } from "../data/mature.js";
import { personNum } from "../data/personNum.js";
import { pinnacleData } from "../data/pinnacleData.js";
import { soulResults } from "../data/soulUrge.js";

const birth = document.getElementById("birthday");
const day = document.getElementById("day");
const mon = document.getElementById("mon");
const year = document.getElementById("year");
const nameInput = document.getElementById("name-input");
const inputs = [...document.querySelectorAll("input")]
const results = document.getElementById("results");
const btn = document.getElementById("btn");
const topBtn = document.getElementById("topBtn");

document.addEventListener("DOMContentLoaded", () => {
    day.focus();
})

day.addEventListener("input", () => {
    if (day.value.length === day.maxLength) mon.focus();
}) // moves to month input if max length is reached

mon.addEventListener("input", () => {
    if (mon.value.length === mon.maxLength) year.focus();
}) // moves to year input if max length is reached.

year.addEventListener("input", () => {
    if (year.value.length === year.maxLength) nameInput.focus();
}) // moves to nameInput input if max length is reached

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

const allResults = () => {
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
    console.log("Maturity:", maturity)  
    const pinnacle = pinnacleNumber(lp.day, lp.month, lp.year)
    const challenge = challengeNumber(lp.day, lp.month, lp.year)
    console.log("Challenge:", challenge)  
    results.innerHTML = `
        <h3>Name: ${nameInput.value}</h3>
        <h3>DoB: ${lp.dayMajor}${getSuffix(day.value)} ${getMonth(mon.value)} ${year.value}</h3>
        <h3>Age: ${ages}</h3>
        <h2><span>Life Path Number: </span>${formatNumbers(life)} ${getTypeLabel(life.type)} - ${life?.title}</h2>
        <h4>Keywords: ${life?.keywords.join(" | ")}</h4>
        <p>${life?.content}</p>
        <h2><span>Birthday Number: </span>${formatNumbers(birthDate)} ${getTypeLabel(birthDate.type)} - ${birthDate?.title}</h2>
        <h4>Keywords: ${birthDate?.keywords.join(" | ")}</h4>
        <p>${birthDate?.content}</p>
        <h2><span>Destiny Number: </span>${formatNumbers(destiny)} ${getTypeLabel(destiny.type)} - ${destiny?.title}</h2>
        <h4>Keywords: ${destiny?.keywords.join(" | ")}</h4>
        <p>${destiny?.content}</p>
        <h2><span>Soul Urge Number: </span>${formatNumbers(soul)} ${getTypeLabel(soul.type)} - ${soul?.title}</h2>
        <h4>Keywords: ${soul?.keywords.join(" | ") || ""}</h4>
        <p>${soul?.content || "You have no vowels in your name."}</p>
        <h2><span>Personality Number: </span>${formatNumbers(person)} ${getTypeLabel(person.type)} - ${person?.title}</h2>
        <h4>Keywords: ${person.keywords.join(" | ")}</h4>
        <p>${person?.content}</p>
        <h2><span>Maturity Number: </span>${formatNumbers(maturity)} ${getTypeLabel(maturity.type)} - ${maturity?.title}</h2>
        <h4>Keywords: ${maturity.keywords.join(" | ")}</h4>
        <p>${maturity?.content}</p>
        
        <h2><span>Pinnacle Numbers: </span></h2>
        <p>Pinnacle numbers represent the four major seasons or "climates" of your 
        life, showing the overarching themes, external opportunities, and kinds of 
        growth you encounter during each phase.</p>
        <h3>1st Pinnacle <i>(from Birth to ${36 - lp.minor})</i> - ${formatNumbers(pinnacle?.first)} ${getTypeLabel(pinnacle?.first?.type)}:</h3>
        <h4>Keywords: ${pinnacle?.first.keywords.join(" | ")}</h4>
        <p>${pinnacle?.first?.content}</p>
        <h3>2nd Pinnacle <i>(from ${36 - lp.minor} to ${36 - lp.minor + 9})</i> - ${pinnacle?.second?.num !== pinnacle.second.reduced ? `${pinnacle?.second.num} / ` : ""}${pinnacle?.second.reduced} ${getTypeLabel(pinnacle?.second?.type)}:</h3>
        <h4>Keywords: ${pinnacle?.second.keywords.join(" | ")}</h4>
        <p>${pinnacle?.second.content}</p>
        <h3>3rd Pinnacle <i>(from ${36 - lp.minor + 9} to ${36 - lp.minor + 18})</i> - ${formatNumbers(pinnacle?.third)} ${getTypeLabel(pinnacle?.third?.type)}:</h3>
        <h4>Keywords: ${pinnacle?.third.keywords.join(" | ")}</h4>
        <p>${pinnacle?.third.content}</p>
        <h3>4th Pinnacle <i>(from ${36 - lp.minor + 18} onward)</i> - ${pinnacle?.fourth?.num !== pinnacle.fourth.reduced ? `${pinnacle?.fourth.num} / ` : ""}${pinnacle?.fourth.reduced} ${getTypeLabel(pinnacle?.fourth?.type)}:</h3>
        <h4>Keywords: ${pinnacle?.fourth?.keywords.join(" | ")}</h4>
        <p>${pinnacle?.fourth?.content}</p>
        
        <h2><span>Challenge Numbers: </span></h2>
        <p>Challenge numbers represent the internal lessons, blind spots, and personal 
        muscles you are asked to build during each of your four life chapters so you 
        can make the most of the corresponding Pinnacle.</p>
        <h3>1st Challenge <i>(from Birth  to ${36 - lp.minor})</i> - ${challenge?.first?.num}:</h3>
        <h4>Keywords: ${challenge?.first?.keywords.join(" | ")}</h4>
        <p>${challenge.first?.content}</p>
        <p><strong>Mastery</strong>: ${challenge?.first?.mastery}</p>
        <h4>2nd Challenge <i>(from ${36 - lp.minor} to ${36 - lp.minor + 9})</i> - ${challenge?.second.num}:</h4>
        <h4>Keywords: ${challenge?.second?.keywords.join(" | ")}</h4>
        <p>${challenge?.second?.content}</p>
        <p><strong>Mastery</strong>: ${challenge?.second?.mastery}</p>
        <h4>3rd Challenge <i>(from ${36 - lp.minor + 9} to ${36 - lp.minor + 18})</i> - ${challenge?.third.num}:</h4>
        <h4>Keywords: ${challenge?.third?.keywords.join(" | ")}</h4>
        <p>${challenge?.third?.content}</p>
        <p><strong>Mastery</strong>: ${challenge?.third?.mastery}</p>
        <h4>4th Challenge <i>(from ${36 - lp.minor + 18} onward)</i> - ${challenge?.fourth?.num}:</h4>
        <h4>Keywords: ${challenge?.fourth?.keywords.join(" | ")}</h4>
        <p>${challenge?.fourth?.content}</p>
        <p><strong>Mastery</strong>: ${challenge?.fourth?.mastery}</p>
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
    allResults();
    results.scrollIntoView({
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