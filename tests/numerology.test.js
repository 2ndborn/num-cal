import '@testing-library/jest-dom'
import { describe, expect, jest } from "@jest/globals";
import { dayMonthReduce, destiny, getCompatibilityKey, getCompatibilityNumbers, getResults, karmicNumber, lifePath, nameNumbers, reduceMajor, reduceMinor } from "../assets/calculations/numerology.js";
import { soulResults } from '../assets/data/soulUrge.js';
import { getKarmicResults } from '../assets/calculations/buildReading.js';
import { destinyComData } from '../assets/data/destinyComData.js';
import { soulComData } from '../assets/data/soulComData.js';
import { lifePathComData } from '../assets/data/lifePathComData.js';
import { personComData } from '../assets/data/personComData.js';
import { birthdayComData } from '../assets/data/birthComData.js';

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
            karmic: [3, 7],
            firstName: "john"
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
        expect(result.key).toBe("4-9")
        expect(result2.key).toBe("4-9")
        expect(result.interpretation.rating).toEqual(3.5)
        expect(result.key).toEqual(result2.key)
    })

    test("returns missing when no matching interpretation exists", () => {
        const result = getCompatibilityKey(4, 11, destinyComData);

        expect(result.status).toBe("missing");
    });

    test("returns success when a master number exists for lifePath", () => {
        const result = getCompatibilityKey(4, 11, lifePathComData);

        expect(result.status).toBe("success");
    });

    test("test interpretations with the same number", () => {
        const result = getCompatibilityKey(4, 4, destinyComData);
        expect(result.key).toBe("4-4");
        expect(result.interpretation.rating).toBe(4.0);
        expect(result.interpretation.title).toBe("The Foundation Builders");
        expect(result.status).toBe("success")
    })

    test("test returns the first name only", () => {
        const result = getCompatibilityNumbers("john smith", "jane smith", destinyComData);
        expect(result.firstNameOne).toBe("john");
        expect(result.firstNameTwo).toBe("jane");
    })

    test("returns unavailable for missing Soul Urge numbers", () => {
        const result = getCompatibilityNumbers(
            "jhn smth", "jn smth", soulComData
        );

        expect(result.personOne.soulMinor).toBe(0);
        expect(result.personTwo.soulMinor).toBe(0);
        expect(result.soulCompatibility.status).toBe("unavailable");
    });

    test("returns unavailable when only one name has no vowels", () => {
        const result = getCompatibilityNumbers(
            "john smith", "jn smth", soulComData
        );

        expect(result.soulCompatibility.status).toBe("unavailable");
    });
})

describe("compatibility dataset", () => {
    const datasets = [
        ["Life Path", lifePathComData],
        ["Birthday", birthdayComData],
        ["Destiny", destinyComData],
        ["Soul Urge", soulComData],
        ["Personaliy", personComData],
    ]

    test.each(datasets)(
        "%s contains valid interpretations", 
        (name, dataset) => {
            Object.values(dataset).forEach(data => {
                expect(data).toHaveProperty("title");
                expect(data).toHaveProperty("rating");
                expect(data).toHaveProperty("summary");
                expect(data).toHaveProperty("strengths");
                expect(data).toHaveProperty("challenges");
                expect(data).toHaveProperty("advice");
                expect(typeof data.rating).toBe("number");
                expect(data.rating).toBeGreaterThanOrEqual(0);
                expect(data.rating).toBeLessThanOrEqual(5);
                ["title", "summary", "strengths", "challenges", "advice"]
                    .forEach(property => {
                        expect(typeof data[property]).toBe("string");
                        expect(data[property].trim().length).toBeGreaterThan(0);
                    });
            })
        }
    )
})

describe("Compatibility Dataset Coverage", () => {
    const datasets = [
        ["Destiny", destinyComData, 45],
        ["Soul Urge", soulComData, 45],
        ["Personality", personComData, 45],
        ["Life Path", lifePathComData, 78],
        ["Birthday", birthdayComData, 66]
    ];

    test.each(datasets)(
        "%s contains %i combinations",
        (name, dataset, expectedCount) => {
            expect(Object.keys(dataset)).toHaveLength(expectedCount)
        }
    )
})