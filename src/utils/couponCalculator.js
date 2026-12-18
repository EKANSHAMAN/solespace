
export function validateCoupon(coupon, subtotal) {
  if (!coupon) {
    return {
      valid: false,
      reason: "Invalid coupon code.",
    };
  }

  const currentDate = new Date();
  const expiryDate = new Date(`${coupon.expiry}T23:59:59`);

  if (currentDate > expiryDate) {
    return {
      valid: false,
      reason: "This coupon has expired.",
    };
  }

  if (subtotal < coupon.minOrder) {
    const remaining = coupon.minOrder - subtotal;

    return {
      valid: false,
      reason: `Add ₹${remaining.toLocaleString("en-IN")} more to unlock this coupon.`,
    };
  }

  return {
    valid: true,
    reason: "Coupon applied successfully!",
  };
}

export function calculateCouponDiscount(coupon, subtotal) {
  if (!coupon || subtotal <= 0) return 0;

  const validation = validateCoupon(coupon, subtotal);

  if (!validation.valid) return 0;

  if (coupon.type === "FLAT") {
    return Math.min(coupon.discountValue, subtotal);
  }

  if (coupon.type === "PERCENTAGE") {
    const percentageDiscount = Math.round(
      (subtotal * coupon.discountValue) / 100
    );

    return Math.min(
      percentageDiscount,
      coupon.maxDiscount,
      subtotal
    );
  }

  return 0;
}

export function getCouponAvailability(coupon, subtotal) {
  return validateCoupon(coupon, subtotal);
}