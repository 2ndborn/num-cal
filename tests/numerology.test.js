import '@testing-library/jest-dom'
import { dayMonthReduce, lifePath, nameNumbers, reduceMajor, reduceMinor } from "../assets/calculations/numerology.js";
import { formatNumbers, nameFormat } from '../assets/utils/formatters.js';
import { getSuffix } from '../assets/utils/dateHelpers.js';

test('reduces 28 to 1', () => {
    expect(reduceMinor(28)).toBe(1);
});

test('reduces 15 to 6', () => { 
    expect(reduceMinor(15)).toBe(6);
});

test('preserves master number 11', () => { 
    expect(reduceMajor(11)).toBe(11);
});

test('preserves master number 22', () => { 
    expect(reduceMajor(22)).toBe(22);
});

test('preserves master number 33', () => { 
    expect(reduceMajor(33)).toBe(33);
});

test('reduces 23 to 5', () => { 
    expect(reduceMajor(23)).toBe(5);
});

test('reduces 12 to 3', () => { 
    expect(dayMonthReduce(12)).toBe(3);
});

test('preserves master number 11', () => { 
    expect(dayMonthReduce(11)).toBe(11);
});

test('preserves master number 22', () => { 
    expect(dayMonthReduce(22)).toBe(22);
});

test('formats full name', () => {
    expect(nameFormat("jOhn SMitH")).toBe("John Smith");
});

test('returns major/minor format', () => {
    expect(formatNumbers({
        num: 26,
        reduced: 8
    })).toBe("26/8");
});

test('returns a single digit when equal', () => {
    expect(formatNumbers({
        num: 8,
        reduced: 8
    })).toBe("8");
});

test('should return st for 1', () => {
    expect(getSuffix(1)).toBe("st");
});

test('should return nd for 2', () => {
    expect(getSuffix(2)).toBe("nd");
});

test('should return rd for 3', () => {
    expect(getSuffix(3)).toBe("rd");
});

test('should return th for 4', () => {
    expect(getSuffix(4)).toBe("th");
});

test('calculate life path total to 26/8', () => {
    const results = lifePath("24", "10", "1981");
    expect(results.major).toBe(26);
    expect(results.minor).toBe(8);
});

test('calculate life path total to 26/8 with integers', () => {
    const results = lifePath(24, 10, 1981);
    expect(results.major).toBe(26);
    expect(results.minor).toBe(8);
});

test('calculates all core name numbers for John Smith', () => {
    expect(nameNumbers("John Smith")).toEqual({
        major: 8,
        minor: 8,
        soulU: 6,
        soulMajor: 6,
        perso: 2,
        persoMajor: 11
    });
});

test('ignores spacing and capitalization', () => {
    expect(nameNumbers("JOHN    SMITH"))
    .toEqual(nameNumbers("John Smith"))

    expect(nameNumbers("John Smith"))
    .toEqual(nameNumbers("John Smith"))
})