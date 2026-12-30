import { describe, it, expect } from "vitest"
import { formatNaira, toNaira, toKobo } from "../src/money.ts"


describe("the test for this practical", () => {
it("give back 0 kobo", () => {
  expect(toKobo(0)).toBe(0);
});

it("give back the value in kobo", () => {
  expect(toKobo(2589766)).toBe(258976600);
});

it("replace decimal with whole number", () => {
  expect(toKobo(2500.75)).toBe(250075);
});

})

describe("the test for the toNaira fucntion", () => {
it("give back 0 naira", () => {
  expect(toNaira(0)).toBe(0);
});

it("give back the value in naira", () => {
  expect(toNaira(678)).toBe(6.78);
});

it("gives back the correct value", () => {
  expect(toNaira(2995)).toBe(29.95);
});

})

describe("the test naira formatted", () => {
it("give back naira as text with decimal and coma at a thousand", () => {
  expect(formatNaira(250075)).toBe('₦2,500.75');
});

it("give back 0 ", () => {
  expect(formatNaira(0)).toBe('₦0.00');
});

it("give back large sum ", () => {
  expect(formatNaira(100000000)).toBe('₦1,000,000.00');
});


})

