
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Clock,
  Copy,
  Tag,
  TicketPercent,
  X,
} from "lucide-react";

import { coupons } from "../data/coupons";
import { useCart } from "../context/CartContext";
import {
  calculateCouponDiscount,
  getCouponAvailability,
} from "../utils/couponCalculator";

function formatPrice(amount) {
  return `₹${amount.toLocaleString("en-IN")}`;
}

function Coupons() {
  const navigate = useNavigate();

  const {
    cartSubtotal,
    appliedCoupon,
    applyCoupon,
    removeCoupon,
  } = useCart();

  const [manualCode, setManualCode] = useState("");
  const [error, setError] = useState("");

  const availableCoupons = coupons.filter(
    (coupon) => getCouponAvailability(coupon, cartSubtotal).valid
  );

  const unavailableCoupons = coupons.filter(
    (coupon) => !getCouponAvailability(coupon, cartSubtotal).valid
  );

  const bestCoupon = availableCoupons.reduce(
    (best, coupon) => {
      const discount = calculateCouponDiscount(coupon, cartSubtotal);

      return !best || discount > best.discount
        ? { coupon, discount }
        : best;
    },
    null
  );

  const handleApplyCoupon = (coupon) => {
    const result = getCouponAvailability(coupon, cartSubtotal);

    if (!result.valid) {
      setError(result.reason);
      return;
    }

    setError("");
    applyCoupon(coupon);
    navigate("/bag");
  };

  const handleManualApply = () => {
    const enteredCode = manualCode.trim().toUpperCase();

    if (!enteredCode) {
      setError("Please enter a coupon code.");
      return;
    }

    const coupon = coupons.find(
      (item) => item.code === enteredCode
    );

    if (!coupon) {
      setError("Invalid coupon code. Please try another.");
      return;
    }

    handleApplyCoupon(coupon);
  };

  const renderCoupon = (coupon, isAvailable) => {
    const discount = calculateCouponDiscount(coupon, cartSubtotal);
    const availability = getCouponAvailability(coupon, cartSubtotal);
    const isApplied = appliedCoupon?.id === coupon.id;

    return (
      <article
        key={coupon.id}
        className={`relative overflow-hidden rounded-2xl border bg-white p-5 sm:p-6 ${
          bestCoupon?.coupon.id === coupon.id
            ? "border-orange-400"
            : "border-gray-200"
        }`}
      >
        {bestCoupon?.coupon.id === coupon.id && isAvailable && (
          <span className="absolute right-0 top-0 rounded-bl-xl bg-orange-500 px-4 py-2 text-[10px] font-bold uppercase tracking-wider text-white">
            Best Offer
          </span>
        )}

        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-orange-500">
            <TicketPercent size={24} />
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-lg font-black">
                {coupon.title}
              </h3>

              {isApplied && (
                <span className="rounded-full bg-green-50 px-2 py-1 text-[10px] font-bold text-green-700">
                  APPLIED
                </span>
              )}
            </div>

            <p className="mt-1 text-sm text-gray-500">
              {coupon.description}
            </p>

            <div className="mt-4 inline-flex items-center gap-2 rounded-md border border-dashed border-gray-300 bg-gray-50 px-3 py-2">
              <span className="text-sm font-black tracking-wider">
                {coupon.code}
              </span>

              <button
                type="button"
                aria-label={`Copy coupon ${coupon.code}`}
                onClick={() => {
                  navigator.clipboard?.writeText(coupon.code);
                }}
                className="text-gray-500 hover:text-orange-500"
              >
                <Copy size={14} />
              </button>
            </div>

            <div className="mt-4 space-y-2 text-xs text-gray-500">
              <p>
                Minimum order: {formatPrice(coupon.minOrder)}
              </p>

              <p className="flex items-center gap-1">
                <Clock size={13} />
                Valid until {coupon.expiry}
              </p>

              {isAvailable ? (
                <p className="font-semibold text-green-600">
                  You save {formatPrice(discount)} with this offer.
                </p>
              ) : (
                <p className="font-semibold text-red-500">
                  {availability.reason}
                </p>
              )}
            </div>
          </div>
        </div>

        <div className="mt-5 border-t border-gray-100 pt-4">
          {isApplied ? (
            <button
              type="button"
              onClick={() => {
                removeCoupon();
                navigate("/bag");
              }}
              className="flex w-full items-center justify-center gap-2 rounded-full border border-red-200 py-3 text-sm font-bold text-red-500 hover:bg-red-50 transition"
            >
              <X size={16} />
              Remove Coupon
            </button>
          ) : (
            <button
              type="button"
              disabled={!isAvailable}
              onClick={() => handleApplyCoupon(coupon)}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-black py-3 text-sm font-bold text-white transition hover:bg-orange-500 disabled:cursor-not-allowed disabled:bg-gray-200 disabled:text-gray-400"
            >
              {isAvailable ? (
                <>
                  Apply Coupon <ArrowRight size={16} />
                </>
              ) : (
                "Not Available"
              )}
            </button>
          )}
        </div>
      </article>
    );
  };

  return (
    <main className="min-h-screen bg-[#faf9f6]">
      <div className="mx-auto max-w-6xl px-6 py-12">

        <Link
          to="/bag"
          className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-black"
        >
          <ArrowLeft size={16} />
          Back to bag
        </Link>

        {/* Header */}
        <section className="mt-9 mb-10">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-orange-500">
            A little extra goodness
          </p>

          <h1 className="mt-3 text-4xl font-black tracking-tight sm:text-5xl">
            Offers & Rewards<span className="text-orange-500">.</span>
          </h1>

          <p className="mt-3 max-w-lg text-sm leading-relaxed text-gray-500">
            Good sneakers deserve good deals. Find an offer
            that makes your next pair even better.
          </p>
        </section>

        {/* Manual Code Entry */}
        <section className="mb-10 rounded-2xl bg-black p-6 text-white sm:p-8">
          <div className="flex items-center gap-3">
            <Tag size={22} className="text-orange-400" />

            <h2 className="text-xl font-bold">
              Have a coupon code?
            </h2>
          </div>

          <div className="mt-5 flex flex-col gap-3 sm:flex-row">
            <input
              type="text"
              value={manualCode}
              onChange={(e) => {
                setManualCode(e.target.value.toUpperCase());
                setError("");
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleManualApply();
              }}
              placeholder="ENTER YOUR CODE"
              aria-label="Enter coupon code"
              className="min-w-0 flex-1 rounded-xl border border-white/20 bg-white/10 px-4 py-4 text-sm font-bold tracking-widest text-white uppercase outline-none placeholder:text-gray-400 focus:border-orange-400"
            />

            <button
              type="button"
              onClick={handleManualApply}
              className="rounded-xl bg-orange-500 px-8 py-4 text-sm font-bold text-white transition hover:bg-orange-600"
            >
              Apply Code
            </button>
          </div>

          {error && (
            <p role="alert" className="mt-3 text-sm text-red-300">
              {error}
            </p>
          )}

          <p className="mt-4 text-xs text-gray-400">
            One coupon can be applied per order.
          </p>
        </section>

        {/* Applied Coupon */}
        {appliedCoupon && (
          <section className="mb-10 rounded-xl border border-green-200 bg-green-50 p-4">
            <div className="flex items-center gap-3 text-green-700">
              <Check size={20} />
              <div>
                <p className="font-bold">
                  {appliedCoupon.code} is currently applied.
                </p>
                <p className="mt-1 text-xs">
                  You can remove it from your order.
                </p>
              </div>
            </div>
          </section>
        )}

        {/* Available Coupons */}
        <section>
          <div className="mb-6 flex items-end justify-between gap-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-orange-500">
                Ready to use
              </p>

              <h2 className="mt-2 text-2xl font-black">
                Available Offers
              </h2>
            </div>

            <span className="text-sm text-gray-500">
              {availableCoupons.length} offers
            </span>
          </div>

          {availableCoupons.length > 0 ? (
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {availableCoupons.map((coupon) =>
                renderCoupon(coupon, true)
              )}
            </div>
          ) : (
            <p className="rounded-xl border border-gray-200 bg-white p-8 text-center text-sm text-gray-500">
              No offers available for your current order.
            </p>
          )}
        </section>

        {/* Unavailable Coupons */}
        {unavailableCoupons.length > 0 && (
          <section className="mt-12">
            <div className="mb-6">
              <p className="text-xs font-bold uppercase tracking-widest text-gray-400">
                More savings ahead
              </p>

              <h2 className="mt-2 text-2xl font-black">
                Unlock More Offers
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-5 opacity-75 md:grid-cols-2">
              {unavailableCoupons.map((coupon) =>
                renderCoupon(coupon, false)
              )}
            </div>
          </section>
        )}

        <div className="mt-12 text-center">
          <Link
            to="/bag"
            className="inline-flex items-center gap-2 text-sm font-semibold text-gray-600 hover:text-orange-500"
          >
            Return to your bag <ArrowRight size={16} />
          </Link>
        </div>

      </div>
    </main>
  );
}

export default Coupons;