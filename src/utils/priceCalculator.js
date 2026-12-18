
export function calculateOrderSummary(items, couponDiscount = 0) {
  const totalMRP = items.reduce(
    (total, item) => total + item.mrp * item.quantity,
    0
  );

  const subtotal = items.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const productDiscount = totalMRP - subtotal;

  // Free delivery on orders of ₹999 or more
  const deliveryFee = subtotal >= 999 || subtotal === 0 ? 0 : 49;

  // Prevent invalid or excessive coupon discounts
  const validCouponDiscount = Math.min(
    Math.max(0, couponDiscount),
    subtotal
  );

  const amountPayable =
    subtotal - validCouponDiscount + deliveryFee;

  return {
    totalMRP,
    subtotal,
    productDiscount,
    couponDiscount: validCouponDiscount,
    deliveryFee,
    amountPayable,
    totalSavings: productDiscount + validCouponDiscount,
    amountForFreeDelivery: Math.max(0, 999 - subtotal),
  };
}