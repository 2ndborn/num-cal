import { alphabet } from "../data/alphabet.js";
import { challengeData } from "../data/challengeData.js";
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

export const getResults = (data, num) => {
    // finds the content that matches the number
    return (
        data.find(item => item.num === Number(num)) || 
        data.find(item => item.reduced === reduceMinor(num))
    )
}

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
    const soul = soulUrge(array);
    const person = personality(array);
    const karmicResult = karmicNumber(array);
    return {
        major: total.compound, 
        minor: total.final,
        soulMajor: reduceMajor(soul), 
        soulU: reduceMinor(soul),
        persoMajor: reduceMajor(person), 
        perso: reduceMinor(person),
        karmic: karmicResult
    }
}

export const destiny = (names) => {
    const totals = names.map(name => {
        const numbers = Array.from(name)
        .map(num => alphabet.find(a => a.name === num))
        .map(obj => obj.reduced)
        const sum = numbers.reduce((a, b) => a + b, 0)
        return reduceMajor(sum)
    })

    const compound = totals.reduce((a, b) => a + b, 0);
    const final = reduceMinor(compound);

    return {totals, compound, final}

    // const find = input.map(arr => alphabet.find(a => a.name === arr));
    // // Maps through the object to find letters that match letters in arr
    // console.log("value:", find)
    // const mp = find.map(f => f.num)
    // // Maps those objects to create an array with number values
    // console.log("map:", mp)
    // const total = mp.reduce((acc, num) => acc + num, 0)
    // return total
}

export const soulUrge = (input) => {
    const vowels = input.map(arr => alphabet.find(a => a.name === arr))
    .filter(obj => obj && obj.vowel).map(v => v.num);
    console.log("urge:", vowels)
    const total = vowels.reduce((a, b) => a + b, 0);
    return total
}

export const personality = (input) => {
    const consonants = input.map(arr => alphabet.find(a => a.name === arr))
    .filter(obj => obj && !obj.vowel).map(v => v.num);
    console.log("personality:", consonants)
    const total = consonants.reduce((a, b) => a + b, 0);
    console.log("num:", total)
    return total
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