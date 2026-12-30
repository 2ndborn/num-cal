import { birthDay } from "../data/birthDay.js";
import { destinyNum } from "../data/destinyNum.js";
import { karmicData } from "../data/karmicData.js";
import { lifePathNum } from "../data/lifePathNum.js";
import { mature } from "../data/mature.js";
import { personNum } from "../data/personNum.js";
import { soulResults } from "../data/soulUrge.js";
import { getMonth, getSuffix } from "../utils/dateHelpers.js";
import { challengeNumber, getCompatibilityNumbers, getResults, lifePath, maturityNumber, nameNumbers, pinnacleNumber } from "./numerology.js";

export const getCoreResults = (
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

export const getCompatibilityResults = (
    reading
) => [
        {
            id: 0, 
            name: "The Life Path Numbers", 
            firstNameOne: reading.firstNameOne,
            firstNameTwo: reading.firstNameTwo,
            numberOne: reading.numOne,
            numberTwo: reading.numTwo,
            key: reading.life.key, 
            data: reading.life.interpretation 
        },
        {
            id: 1,
            name: "The Birth-Day Numbers",
            firstNameOne: reading.firstNameOne,
            firstNameTwo: reading.firstNameTwo,
            numberOne: reading.birthOne,
            numberTwo: reading.birthTwo,
            key: reading.birthday.key,
            data: reading.birthday.interpretation
        },
        {
            id: 2,
            name: "The Destiny Numbers",
            firstNameOne: reading.firstNameOne,
            firstNameTwo: reading.firstNameTwo,
            numberOne: reading.personOne.minor,
            numberTwo: reading.personTwo.minor,
            key: reading.destiny.key,
            data: reading.destiny.interpretation
        },
        {
            id: 3, 
            name: "The Soul Urge Numbers", 
            firstNameOne: reading.firstNameOne,
            firstNameTwo: reading.firstNameTwo,
            numberOne: reading.personOne.soulMinor,
            numberTwo: reading.personTwo.soulMinor,
            key: reading.soul.key, 
            data: reading.soul.interpretation,  
            status: reading.soul.status
        },
        {
            id: 4, 
            name: "The Personality Numbers", 
            firstNameOne: reading.firstNameOne,
            firstNameTwo: reading.firstNameTwo,
            numberOne: reading.personOne.personMinor,
            numberTwo: reading.personTwo.personMinor,
            key: reading.personality.key, 
            data: reading.personality.interpretation,
        },
    ];

export const getPinnacleResults = (pinnacle, lp) => [
    { title: "1st Pinnacle", data: pinnacle.first, start: "Birth", end: 36 - lp.minor },
    { title: "2nd Pinnacle", data: pinnacle.second, start: 36 - lp.minor, end: 36 - lp.minor + 9 },
    { title: "3rd Pinnacle", data: pinnacle.third, start: 36 - lp.minor + 9, end: 36 - lp.minor + 18 },
    { title: "4th Pinnacle", data: pinnacle.fourth, start: 36 - lp.minor + 18, end: "Onward" }
];

export const getChallengeResults = (challenge, lp) => [
    { title: "1st Challenge", data: challenge.first, start: "Birth", end: 36 - lp.minor },
    { title: "2nd Challenge", data: challenge.second, start: 36 - lp.minor, end: 36 - lp.minor + 9 },
    { title: "3rd Challenge", data: challenge.third, start: 36 - lp.minor + 9, end: 36 - lp.minor + 18 },
    { title: "4th Challenge", data: challenge.fourth, start: 36 - lp.minor + 18, end: "Onward" }
];

export const getKarmicResults = (result) => {
    if (result.length === 0) {
        return [karmicData.find(item => item.num === 0)]
    }

    return (
        result.map(
            num => karmicData.find(
                item => item.num === num))
    )
};

export const buildReading = (name, day, month, year) => {
    const lp = lifePath(day, month, year);
    const dob = `${lp.dayMajor}${getSuffix(day.value)} ${getMonth(mon.value)} ${year}`
    const dn = nameNumbers(name);
    const mat = maturityNumber(lp, dn);
    const life = getResults(lifePathNum, lp.major)
    const birthDate = getResults(birthDay, lp.dayMajor)
    const destiny = getResults(destinyNum, dn.major, dn.minor);
    const soul = getResults(soulResults, dn.soulMajor, dn.soulMinor);
    const person = getResults(personNum, dn.personMajor, dn.personMinor);
    const karmic = dn.karmic;
    const maturity = getResults(mature, mat);
    const pinnacle = pinnacleNumber(lp.day, lp.month, lp.year)
    const challenge = challengeNumber(lp.day, lp.month, lp.year) 

    return {
        lp, dn, mat, life, birthDate, destiny, dob,
        soul, person, maturity, pinnacle, challenge, karmic
    }
}

export const buildCompatibilityReading = (
    name1, name2,
    day1, month1, year1,
    day2, month2, year2
) => {
    const {
        firstNameOne,
        firstNameTwo,
        personOne,
        personTwo,
        numOne,
        numTwo,
        birthOne,
        birthTwo,
        lifePathCompatibility,
        birthDayCompatibility,
        destinyCompatibility,
        soulCompatibility,
        personCompatibility
    } = getCompatibilityNumbers(
        name1, name2,
        day1, month1, year1,
        day2, month2, year2
    );
    return {
        firstNameOne,
        firstNameTwo,
        personOne,
        personTwo,
        numOne,
        numTwo,
        birthOne,
        birthTwo,
        destiny: destinyCompatibility,
        life: lifePathCompatibility,
        birthday: birthDayCompatibility,
        soul: soulCompatibility,
        personality: personCompatibility
    }
}

export const meanRating = (data) => {
    const ratings = data
    .filter(com => typeof com.data?.rating === "number")
    .map(com => com.data.rating)

    if (ratings === 0) return null;

    return ratings.reduce((a, b) => a + b, 0) / ratings.length;
}