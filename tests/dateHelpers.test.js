import { describe, jest } from "@jest/globals";
import { age, getSuffix } from '../assets/utils/dateHelpers.js';

describe("getSuffix", () => {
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

    test("returns th for 11", () => {
        expect(getSuffix(11)).toBe("th");
    });

    test("returns th for 12", () => {
        expect(getSuffix(12)).toBe("th");
    });

    test("returns th for 13", () => {
        expect(getSuffix(13)).toBe("th");
    });
});

describe("age", () => {
    beforeAll(() => {
        jest.useFakeTimers();
        jest.setSystemTime(
            new Date("2026-11-11")
        );
    });

    afterAll(() => {
        jest.useRealTimers();
    });

    test('If birthday has passed', () => {
        expect(age(24, 10, 1981)).toBe(45);
    });

    test('If birthday hasnt passed', () => {
        expect(age(24, 12, 1981)).toBe(44);
    });
});

test('If birthday has passed', () => {
    expect(age(24, 10, 1981, new Date("2026-11-11"))).toBe(45);
});

test('If birthday is today', () => {
    expect(age(11, 11, 1981, new Date("2026-11-11"))).toBe(45);
});

test('If birthday hasnt passed', () => {
    expect(age(24, 12, 1981, new Date("2026-11-11"))).toBe(44)
});

