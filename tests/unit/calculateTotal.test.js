import { describe, test, expect } from "vitest";
import { calculateTotal } from "../../src/utils/calculateTotal.js";

describe("calculateTotal", () => {
  test("คำนวณราคารวมถูกต้องเมื่อ quantity มากกว่า 1", () => {
    expect(calculateTotal(100, 3)).toBe(300);
  });

  test("คำนวณราคารวมถูกต้องเมื่อ quantity เป็น 1", () => {
    expect(calculateTotal(100, 1)).toBe(100);
  });

  test("คืนค่า 0 เมื่อ price เป็น 0 แต่ quantity ถูกต้อง", () => {
    expect(calculateTotal(0, 5)).toBe(0);
  });

  test("คืนค่า 0 เมื่อ quantity เป็น 0", () => {
    expect(calculateTotal(100, 0)).toBe(0);
  });

  test("คืนค่า 0 เมื่อ quantity น้อยกว่า 0", () => {
    expect(calculateTotal(100, -2)).toBe(0);
  });

  test('throw error เมื่อ price ติดลบ', () => {
    expect(() => calculateTotal(-10, 2)).toThrow("ราคาต้องไม่ติดลบ");
  });
});
