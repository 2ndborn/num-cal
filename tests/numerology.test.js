import '@testing-library/jest-dom'
import { describe, expect, jest } from "@jest/globals";
import { dayMonthReduce, destiny, getCompatibilityKey, getResults, karmicNumber, lifePath, nameNumbers, reduceMajor, reduceMinor } from "../assets/calculations/numerology.js";
import { soulResults } from '../assets/data/soulUrge.js';
import { getKarmicResults } from '../assets/calculations/buildReading.js';
import { destinyComData } from '../assets/data/destinyComData.js';

describe("reduceMinor", () => {
    test('reduces 28 to 1', () => {
        expect(reduceMinor(28)).toBe(1);
    });
    
    test('reduces 15 to 6', () => { 
        expect(reduceMinor(15)).toBe(6);
    });

    test("returns single digit unchanged", () => {
        expect(reduceMinor(8)).toBe(8);
    });

    test("reduces large numbers repeatedly", () => {
        expect(reduceMinor(999)).toBe(9);
    });
});

describe("reduceMajor", () => {
    test('preserves master number 11', () => { 
        expect(reduceMajor(11)).toBe(11);
    });
    
    test('preserves master number 22', () => { 
        expect(reduceMajor(22)).toBe(22);
    });
    
    test('preserves master number 33', () => { 
        expect(reduceMajor(33)).toBe(33);
    });
    
    test('reduces compound number 23 to 5', () => { 
        expect(reduceMajor(23)).toBe(5);
    });
});

describe("dayMonthReduce", () => {
    test('reduces 12 to 3', () => { 
        expect(dayMonthReduce(12)).toBe(3);
    });
    
    test('preserves master number 11', () => { 
        expect(dayMonthReduce(11)).toBe(11);
    });
    
    test('preserves master number 22', () => { 
        expect(dayMonthReduce(22)).toBe(22);
    });
});

describe("lifePath", () => {
    test('calculates life path 26/8 from string inputs', () => {
        const results = lifePath("24", "10", "1981");
        expect(results.major).toBe(26);
        expect(results.minor).toBe(8);
    });
    
    test('calculates life path 26/8 from numeric inputs ', () => {
        const results = lifePath(24, 10, 1981);
        expect(results.major).toBe(26);
        expect(results.minor).toBe(8);
    });
});

describe("nameNumbers", () => {
    test('calculates all core name numbers for John Smith', () => {
        expect(nameNumbers("John Smith")).toEqual({
            major: 8,
            minor: 8,
            soulMinor: 6,
            soulMajor: 15,
            personMinor: 2,
            personMajor: 11,
            karmic: [3, 7]
        });
    });
    
    test('ignores spacing and capitalization', () => {
        expect(nameNumbers("JOHN SMITH"))
        .toEqual(nameNumbers("John Smith"))

        expect(nameNumbers(" John   Smith  "))
            .toEqual(nameNumbers("John Smith"))
    });

    test("returns fallback Soul Urge data when no vowels exist", () => {
        const result = nameNumbers("MC");
        expect(result.soulMinor).toBe(0);
        expect(result.soulMajor).toBe(0);
    });
    test("returns Not Available for names without vowels", () => {
        const result = getResults(soulResults, 0);
    
        expect(result.title).toBe("Not Available");
    });
});

describe("karmic lesson", () => {
    test("identifies missing Karmic Lesson numbers", () => {
        const result = nameNumbers("mc");

        expect(result.karmic).toEqual([1, 2, 5, 6, 7, 8, 9]);
    })

    test("returns empty array when all numbers are present", () => {
        const result = karmicNumber(
            ["a", "b", "c", "d", "e", "f", "g", "h", "i"]
        );

        expect(result).toEqual([]);
    })

    test("does not duplicate missing numbers", () => {
        const result = karmicNumber(["a", "a", "b"]);

        expect(result).toEqual([3, 4, 5, 6, 7, 8, 9]);
    });

    test("reduces compound number if value is above 78", () => {
        const result = nameNumbers("iiiiiiiiiirrrrrrrrr");

        expect(result.major).toBe(9);
        expect(result.soulMajor).toBe(9);
        expect(result.personMajor).toBe(9);
    })
})

describe("getKarmicResults", () => {
    test("returns fallback when no Karmic Lessons are missing", () => {
        const result = getKarmicResults([]);

        expect(result).toHaveLength(1);
        expect(result[0].num).toBe(0);
        expect(result[0].title).toBe("Not Available");
    });
});

describe("getCompatibilityKey", () => {
    test("returns the correct interpretation regardless of order", () => {
        const result = getCompatibilityKey(4, 9, destinyComData);
        const result2 = getCompatibilityKey(9, 4, destinyComData);
        expect(result.title).toBe("The Practical Humanitarians")
        expect(result.rating).toEqual(3.5)
        expect(result).toEqual(result2)
    })

    test("returns null when no matching interpretation exists", () => {
        const result = getCompatibilityKey(4, 11, destinyComData);

        expect(result).toBeNull();
    });

    test("test interpretations with the same number", () => {
        const result = getCompatibilityKey(4, 4, destinyComData);
        expect(result.title).toBe("The Foundation Builders");
        expect(result.rating).toEqual(4.0);
    })
})
