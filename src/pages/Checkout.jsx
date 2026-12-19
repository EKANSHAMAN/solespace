
import { useCallback, useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  LockKeyhole,
  PackageCheck,
  ShieldCheck,
} from "lucide-react";

import { useCart } from "../context/CartContext";
import { useCheckout } from "../context/CheckoutContext";

import AddressSection from "../components/checkout/AddressSection";
import PaymentMethods from "../components/checkout/PaymentMethods";

import { calculateOrderSummary } from "../utils/priceCalculator";
import { calculateCouponDiscount } from "../utils/couponCalculator";

const formatPrice = (amount) =>
  `₹${amount.toLocaleString("en-IN")}`;

export default function Checkout() {
  const navigate = useNavigate();

  const {
    items,
    cartSubtotal,
    appliedCoupon,
  } = useCart();

  const { selectedAddress } = useCheckout();

  const [payment, setPayment] = useState(null);
  const [processing, setProcessing] = useState(false);

  const couponDiscount = appliedCoupon
    ? calculateCouponDiscount(appliedCoupon, cartSubtotal)
    : 0;

  const summary = calculateOrderSummary(
    items,
    couponDiscount
  );

  const handlePaymentChange = useCallback((paymentData) => {
    setPayment(paymentData);
  }, []);

  const canPay =
    Boolean(selectedAddress) &&
    Boolean(payment?.valid) &&
    !processing;

  const handlePayment = () => {
    if (!canPay) return;

    setProcessing(true);

    const order = {
      orderId: `SOLE${Date.now().toString().slice(-8)}`,
      amount: summary.amountPayable,
      paymentMethod: payment.method,
      address: selectedAddress,
      items: items.map((item) => ({
        id: item.id,
        name: item.name,
        brand: item.brand,
        image: item.image,
        price: item.price,
        size: item.size,
        quantity: item.quantity,
      })),
      date: new Date().toISOString(),
    };

    // Mock payment processing. No real transaction.
    setTimeout(() => {
      navigate("/success", {
        state: { order },
      });
    }, 1500);
  };

  if (items.length === 0) {
    return <Navigate to="/bag" replace />;
  }

  return (
    <main className="min-h-screen bg-[#faf9f6]">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <Link
          to="/bag"
          className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-gray-500 transition hover:text-black"
        >
          <ArrowLeft size={16} />
          Back to bag
        </Link>

        <div className="mb-10 flex flex-wrap items-end justify-between gap-4 border-b border-gray-200 pb-6">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-orange-600">
              SOLESPACE / CHECKOUT
            </p>

            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Almost yours.
            </h1>

            <p className="mt-2 text-sm text-gray-500">
              Complete your details to get your kicks delivered.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs text-gray-500">
            <LockKeyhole size={15} />
            Secure checkout
          </div>
        </div>

        <div className="grid items-start gap-10 lg:grid-cols-[1fr_380px]">
          {/* Left: Address and payment */}
          <div>
            <AddressSection />

            <PaymentMethods
              amountPayable={summary.amountPayable}
              onPaymentChange={handlePaymentChange}
            />
          </div>

          {/* Right: Order summary */}
          <aside className="border border-gray-200 bg-white p-5 sm:p-6 lg:sticky lg:top-6">
            <div className="mb-6 flex items-center gap-2">
              <PackageCheck size={20} />

              <h2 className="text-lg font-bold">
                Order summary
              </h2>
            </div>

            <div className="mb-6 space-y-4">
              {items.map((item) => (
                <div
                  key={`${item.id}-${item.size}`}
                  className="flex gap-4"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-20 w-20 bg-gray-100 object-cover"
                  />

                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                      {item.brand}
                    </p>

                    <p className="mt-1 text-sm font-semibold">
                      {item.name}
                    </p>

                    <p className="mt-1 text-xs text-gray-500">
                      Size: {item.size} · Qty: {item.quantity}
                    </p>

                    <p className="mt-2 text-sm font-bold">
                      {formatPrice(item.price * item.quantity)}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-3 border-t border-gray-200 pt-5 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500">Total MRP</span>
                <span>{formatPrice(summary.totalMRP)}</span>
              </div>

              <div className="flex justify-between">
                <span className="text-gray-500">
                  Product discount
                </span>
                <span className="text-green-700">
                  -{formatPrice(summary.productDiscount)}
                </span>
              </div>

              {summary.couponDiscount > 0 && (
                <div className="flex justify-between">
                  <span className="text-gray-500">
                    Coupon discount
                  </span>
                  <span className="text-green-700">
                    -{formatPrice(summary.couponDiscount)}
                  </span>
                </div>
              )}

              <div className="flex justify-between">
                <span className="text-gray-500">
                  Delivery fee
                </span>

                <span>
                  {summary.deliveryFee === 0
                    ? "FREE"
                    : formatPrice(summary.deliveryFee)}
                </span>
              </div>

              {appliedCoupon && summary.couponDiscount > 0 && (
                <p className="text-xs text-green-700">
                  Coupon {appliedCoupon.code} applied successfully.
                </p>
              )}
            </div>

            <div className="mt-5 flex justify-between border-t border-gray-200 pt-5 text-base font-bold">
              <span>Amount payable</span>

              <span>{formatPrice(summary.amountPayable)}</span>
            </div>

            {summary.amountForFreeDelivery > 0 && (
              <p className="mt-3 text-xs text-orange-700">
                Add {formatPrice(summary.amountForFreeDelivery)} more
                to unlock free delivery.
              </p>
            )}

            <div className="mt-6 border-t border-gray-200 pt-5">
              <div className="flex items-start gap-2 text-xs leading-5 text-gray-500">
                <ShieldCheck
                  size={17}
                  className="shrink-0 text-green-700"
                />

                <p>
                  Your order is protected. This is a demonstration
                  checkout and no actual payment will be collected.
                </p>
              </div>

              <button
                type="button"
                onClick={handlePayment}
                disabled={!canPay}
                className="mt-5 flex w-full items-center justify-center gap-2 bg-black px-5 py-4 text-sm font-bold text-white transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:bg-gray-300 disabled:text-gray-500"
              >
                {processing
                  ? "Processing your order..."
                  : `Pay ${formatPrice(summary.amountPayable)}`}
              </button>

              {!selectedAddress && (
                <p className="mt-3 text-center text-xs text-red-600">
                  Please select a delivery address.
                </p>
              )}

              {selectedAddress && !payment?.valid && (
                <p className="mt-3 text-center text-xs text-gray-500">
                  Complete your payment details to continue.
                </p>
              )}
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}