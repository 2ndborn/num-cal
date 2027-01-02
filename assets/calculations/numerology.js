import { alphabet } from "../data/alphabet.js";
import { challengeData } from "../data/challengeData.js";
import { destinyComData } from "../data/destinyComData.js";
import { lifePathComData } from "../data/lifePathComData.js";
import { birthdayComData } from "../data/birthComData.js";
import {soulComData} from "../data/soulComData.js";
import {personComData} from "../data/personComData.js";
import { pinnacleData } from "../data/pinnacleData.js";

export const reduceMinor = (n) => {
    n = Number(n); 
    
    while (n > 9) {
        n = Array.from(String(n), Number)
        .reduce((acc, num) => acc + num, 0);
    }
    return n
}

export const reduceMajor = (n) => {
    while (n > 9 && n !== 11 && n !== 22 && n !== 33) {
        n = Array.from(String(n), Number)
        .reduce((acc, num) => acc + num, 0);
    }
    return n
}

export const dayMonthReduce = (n) => {
    n = Number(n);
    while (n > 9 && n !== 11 && n !== 22) {
        n = Array.from(String(n), Number)
        .reduce((a, b) => a + b, 0);
    }
    return n
}

export const reduceCompound = (n) => {
    n = Number(n);
    while (n > 78) {
        n = Array.from(String(n), Number)
            .reduce((a, b) => a + b, 0);
    }
    return n
}

export const getResults = (data, num) => {
    // finds the content that matches the number
    return (
        data.find(item => item.num === Number(num)) || 
        data.find(item => item.reduced === reduceMinor(num))
    )
}

export const isVowel = (name, index) => {
    const letter = name[index];

    if ("aeiou".includes(letter)) return true;

    if (letter !== "y") return false;

    const previous = name[index - 1];
    const next = name[index + 1];

    const vowels = "aeiou";

    return !vowels.includes(previous) &&
           !vowels.includes(next);
};

export const lifePath = (day, month, year) => {
    const dayTotal = dayMonthReduce(day)// reduces day except 11, 22
    const dayTot = Array.from(String(day), Number).reduce((acc, num) => acc + num, 0); // used for the ternary operator in allResult()
    const monthTotal = dayMonthReduce(month); // reduces month except 11, 22
    const yearTotal = Array.from(String(year), Number).reduce((acc, num) => acc + num, 0);
    const years = reduceMajor(year)
    const total = dayTotal + monthTotal + yearTotal;
        return {
        dayMajor: Number(day), 
        dayMinor: dayTot, 
        major: total, 
        minor: reduceMinor(total),
        day: dayTotal,
        month: monthTotal,
        year: years
    }
}

export const nameNumbers = (name) => {
    const names = name.trim().toLowerCase().split(/\s+/g)
    const array = Array.from(names.join("")); // changes input to ["a","b"]
    console.log("array:", array)
    const total = destiny(names);
    const soul = soulUrge(names);
    const person = personality(names);
    const karmicResult = karmicNumber(array);
    return {
        major: total.compound, 
        minor: total.final,
        soulMajor: soul.compound, 
        soulMinor: soul.final,
        personMajor: person.compound, 
        personMinor: person.final,
        karmic: karmicResult,
        firstName: names[0]
    }
}

export const destiny = (names) => {
    const totals = names.map(name => {
        const numbers = Array.from(name)
        .map(num => alphabet.find(a => a.name === num))
        .map(obj => obj.reduced)
        const sum = numbers.reduce((a, b) => a + b, 0);
        console.log("destinySum:", sum)
        return reduceMajor(sum)
    })

    const calculate = totals.reduce((a, b) => a + b, 0);
    // If totals total is 79 or greater reduce again.
    const compound = reduceCompound(calculate);

    const final = reduceMinor(compound);

    return {totals, calculate, compound, final};
}

export const soulUrge = (names) => {
    const totals = names.map(name => {
        const numbers = Array.from(name)
        .filter((_, index) => isVowel(name, index))
        .map(letter => alphabet.find(a => a.name === letter))
        .map(obj => obj.reduced)
        const sum = numbers.reduce((a, b) => a + b, 0);
        console.log("soulSum:", sum)
        return reduceMajor(sum);
    })

    const calculate = totals.reduce((a, b) => a + b, 0);
    // If totals total is 79 or greater reduce again.
    const compound = reduceCompound(calculate);

    const final = reduceMinor(compound);
    console.log({totals, compound, final})
    return {
        totals, calculate, compound, final
    }
}

export const personality = (names) => {
    const totals = names.map(name => {
        const numbers = Array.from(name)
        .filter((_, index) => !isVowel(name, index))
        .map(letter => alphabet.find(a => a.name === letter))
        .map(obj => obj.reduced);
        const sum = numbers.reduce((a, b) => a + b, 0);
        console.log("personSum:", sum)
        return reduceMajor(sum);
    });

    const calculate = totals.reduce((a, b) => a + b, 0);
    // If totals total is 79 or greater reduce again.
    const compound = reduceCompound(calculate);

    const final = reduceMinor(compound);

    return {totals, calculate, compound, final}
}

export const karmicNumber = (input) => {
    // find all the letters in the name and their reduced value
    const present = input.map(
        arr => alphabet.find(a => a.name === arr)?.reduced
    );
    const number = [1, 2, 3, 4, 5, 6, 7, 8, 9];
    const missing = number.filter(num => !present.includes(num))
    return missing;
};  

export const maturityNumber = (lp, dn) => {
    const life = reduceMajor(lp.major);
    const destiny = reduceMajor(dn.major);
    console.log("Mat:", `${life} and ${destiny}`)
    const total = life + destiny
    console.log("Mattotol:", total)
    return reduceMajor(total)
}

export const pinnacleNumber = (day, mon, year) => {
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

export const challengeNumber = (day, mon, year) => {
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

export const getCompatibilityKey = (input1, input2, data) => {
    const key = [input1, input2]
    .sort((a, b) => a - b).join("-");

    const interpretation = data[key] ?? null;
    const status = interpretation === null ? "missing" : "success";

    return {
        key,
        interpretation,
        status
    };
}

export const getCompatibilityNumbers = (
    input1, 
    input2,
    day1, month1, year1,
    day2, month2, year2,
) => {
    const personOne = nameNumbers(input1);
    const personTwo = nameNumbers(input2);
    const lifeOne = lifePath(day1, month1, year1,);
    const lifeTwo = lifePath(day2, month2, year2,);
    const masterNumbers = [11, 22, 33];
    const numOne = masterNumbers.includes(lifeOne.major) 
        ? lifeOne.major : lifeOne.minor;
    
    const numTwo = masterNumbers.includes(lifeTwo.major) 
        ? lifeTwo.major : lifeTwo.minor;

    const birthOne = masterNumbers.includes(lifeOne.dayMajor) 
        ? lifeOne.dayMajor : lifeOne.dayMinor;
    
    const birthTwo = masterNumbers.includes(lifeTwo.dayMajor) 
        ? lifeTwo.dayMajor : lifeTwo.dayMinor;

    const destinyCompatibility = getCompatibilityKey(
        personOne.minor, 
        personTwo.minor,
        destinyComData
    );
    
    const lifePathCompatibility = getCompatibilityKey(
        numOne,
        numTwo,
        lifePathComData
    );

    const birthDayCompatibility = getCompatibilityKey(
        birthOne,
        birthTwo,
        birthdayComData
    );

    const soulCompatibility =
        personOne.soulMinor === 0 || personTwo.soulMinor === 0 ?
            {
                key: null,
                interpretation: null,
                status: "unavailable"
            } 
            : getCompatibilityKey(
                personOne.soulMinor,
                personTwo.soulMinor,
                soulComData
            );
    
    const personCompatibility = getCompatibilityKey(
        personOne.personMinor, 
        personTwo.personMinor,
        personComData
    );

    console.log("Soul Urge numbers:", {
        personOne: personOne.soulMinor,
        personTwo: personTwo.soulMinor
    });

    console.log("Soul compatibility:", soulCompatibility);
    
    return {
        firstNameOne: personOne.firstName,
        firstNameTwo: personTwo.firstName,
        personOne,
        personTwo,
        numOne,
        numTwo,
        birthOne,
        birthTwo,
        destinyCompatibility,
        lifePathCompatibility,
        birthDayCompatibility,
        soulCompatibility,
        personCompatibility
    }
}