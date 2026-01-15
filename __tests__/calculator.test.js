import { divide } from "../src/calculator.js";

describe("divide", () => {
  test("divides two numbers correctly (positive)", () => {
    expect(divide(6, 3)).toBe(2);
  });

  test("throws when first argument is not a number", () => {
    expect(() => divide("6", 3)).toThrow(TypeError);
    expect(() => divide("6", 3)).toThrow("Both arguments must be numbers");
  });

  test("throws when second argument is not a number", () => {
    expect(() => divide(6, "3")).toThrow(TypeError);
    expect(() => divide(6, "3")).toThrow("Both arguments must be numbers");
  });

  test("throws when either argument is NaN (first is NaN)", () => {
    expect(() => divide(NaN, 2)).toThrow(TypeError);
    expect(() => divide(NaN, 2)).toThrow("Arguments cannot be NaN");
  });

  test("throws when either argument is NaN (second is NaN)", () => {
    expect(() => divide(1, NaN)).toThrow(TypeError);
    expect(() => divide(1, NaN)).toThrow("Arguments cannot be NaN");
  });

  test("throws RangeError on division by zero", () => {
    expect(() => divide(1, 0)).toThrow(RangeError);
    expect(() => divide(1, 0)).toThrow("Division by zero is not allowed");
  });
});
