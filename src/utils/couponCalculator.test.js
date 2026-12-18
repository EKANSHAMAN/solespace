
import { describe, it, expect } from "vitest";

import {
  validateCoupon,
  calculateCouponDiscount,
} from "./couponCalculator";

import { coupons } from "../data/coupons";

describe("Coupon Calculator", () => {
  it("should apply flat ₹200 discount", () => {
    const coupon = coupons.find((c) => c.code === "SOLE200");

    expect(calculateCouponDiscount(coupon, 5000)).toBe(200);
  });

  it("should cap percentage discount at maximum limit", () => {
    const coupon = coupons.find((c) => c.code === "KICKS15");

    expect(calculateCouponDiscount(coupon, 10000)).toBe(300);
  });

  it("should reject coupon when minimum order is not reached", () => {
    const coupon = coupons.find((c) => c.code === "STEP500");

    const result = validateCoupon(coupon, 5000);

    expect(result.valid).toBe(false);
    expect(result.reason).toContain("Add ₹2,999 more");
  });

  it("should reject invalid coupon", () => {
    const result = validateCoupon(null, 5000);

    expect(result.valid).toBe(false);
    expect(result.reason).toBe("Invalid coupon code.");
  });

  it("should reject expired coupon", () => {
    const expiredCoupon = {
      ...coupons[0],
      expiry: "2020-01-01",
    };

    const result = validateCoupon(expiredCoupon, 5000);

    expect(result.valid).toBe(false);
    expect(result.reason).toBe("This coupon has expired.");
  });
});
