import { describe, jest } from "@jest/globals";
import { formatNumbers, nameFormat } from "../assets/utils/formatters.js";

describe("formatNumbers", () => {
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
});

test('formats full name', () => {
    expect(nameFormat("jOhn SMitH")).toBe("John Smith");
});