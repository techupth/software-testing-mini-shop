import { vi, describe, test, expect } from "vitest";
import { getUserDiscount } from "../../src/services/getUserDiscount.js";

describe("getUserDiscount", () => {
  test("return discount 20 สำหรับ gold user", () => {
    const userRepository = {
      findById: vi.fn().mockReturnValue({ id: 1, membership: "gold" }),
    };

    const discount = getUserDiscount(1, userRepository);

    expect(discount).toBe(20);
  });

  test("return discount 10 สำหรับ silver user", () => {
    const userRepository = {
      findById: vi.fn().mockReturnValue({ id: 2, membership: "silver" }),
    };

    const discount = getUserDiscount(2, userRepository);

    expect(discount).toBe(10);
  });

  test("return discount 0 สำหรับ basic user", () => {
    const userRepository = {
      findById: vi.fn().mockReturnValue({ id: 3, membership: "basic" }),
    };

    const discount = getUserDiscount(3, userRepository);

    expect(discount).toBe(0);
  });

  test("throw error เมื่อไม่พบ user (null)", () => {
    const userRepository = {
      findById: vi.fn().mockReturnValue(null),
    };

    expect(() => getUserDiscount(999, userRepository)).toThrow(
      "ไม่พบ user นี้ในระบบ"
    );
  });

  test("throw error เมื่อไม่พบ user (undefined)", () => {
    const userRepository = {
      findById: vi.fn().mockReturnValue(undefined),
    };

    expect(() => getUserDiscount(1000, userRepository)).toThrow(
      "ไม่พบ user นี้ในระบบ"
    );
  });

  test("เรียก findById ด้วย userId ที่ถูกต้องเพียง 1 ครั้ง", () => {
    const findById = vi
      .fn()
      .mockReturnValue({ id: 5, membership: "silver" });
    const userRepository = { findById };

    getUserDiscount(5, userRepository);

    expect(findById).toHaveBeenCalledWith(5);
    expect(findById).toHaveBeenCalledTimes(1);
  });
});
