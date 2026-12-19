import { Link } from "react-router-dom";
import {
    ArrowLeft,
    ArrowRight,
    Minus,
    Plus,
    ShoppingBag,
    Trash2,
    Tag,
    Truck,
} from "lucide-react";

import { useCart } from "../context/CartContext";
import { calculateOrderSummary } from "../utils/priceCalculator";

import { calculateCouponDiscount } from "../utils/couponCalculator";

function formatPrice(amount) {
    return `₹${amount.toLocaleString("en-IN")}`;
}

function Bag() {
    const {
        items,
        updateQuantity,
        removeFromCart,
        appliedCoupon,
        removeCoupon,
    } = useCart();

    const summarySubtotal = items.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );

    const couponDiscount = appliedCoupon
        ? calculateCouponDiscount(appliedCoupon, summarySubtotal)
        : 0;

    const summary = calculateOrderSummary(items, couponDiscount);

    if (items.length === 0) {
        return (
            <section className="min-h-[65vh] flex items-center justify-center px-6 py-16">
                <div className="max-w-md text-center">
                    <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-orange-50">
                        <ShoppingBag size={34} className="text-orange-500" />
                    </div>

                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-orange-500">
                        Nothing here yet
                    </p>

                    <h1 className="mt-3 text-3xl font-black">
                        Your bag is waiting.
                    </h1>

                    <p className="mt-4 text-sm leading-relaxed text-gray-500">
                        Looks like you haven't found your next pair yet.
                        Explore our collection and find something you love.
                    </p>

                    <Link
                        to="/"
                        className="mt-8 inline-flex items-center gap-2 rounded-full bg-black px-8 py-4 text-sm font-semibold text-white transition hover:bg-orange-500"
                    >
                        Explore Sneakers <ArrowRight size={17} />
                    </Link>
                </div>
            </section>
        );
    }

    return (
        <main className="min-h-screen bg-[#faf9f6]">
            <div className="mx-auto max-w-7xl px-6 py-12">

                {/* Page Header */}
                <Link
                    to="/"
                    className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-black"
                >
                    <ArrowLeft size={16} />
                    Continue shopping
                </Link>

                <div className="mt-8 mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                    <div>
                        <p className="text-xs font-bold uppercase tracking-widest text-orange-500">
                            Your selection
                        </p>

                        <h1 className="mt-2 text-4xl md:text-5xl font-black tracking-tight">
                            Shopping Bag<span className="text-orange-500">.</span>
                        </h1>
                    </div>

                    <p className="text-sm text-gray-500">
                        {items.reduce((total, item) => total + item.quantity, 0)} items in your bag
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

                    {/* Cart Items */}
                    <section className="lg:col-span-2 space-y-5">
                        {items.map((item) => (
                            <article
                                key={`${item.id}-${item.size}`}
                                className="flex flex-col sm:flex-row gap-5 rounded-2xl border border-gray-100 bg-white p-4 sm:p-5"
                            >
                                <img
                                    src={item.image}
                                    alt={`${item.brand} ${item.name}`}
                                    className="h-48 w-full sm:h-40 sm:w-36 rounded-xl bg-gray-100 object-cover"
                                />

                                <div className="flex flex-1 flex-col justify-between gap-5">

                                    <div className="flex justify-between gap-3">
                                        <div>
                                            <p className="text-xs font-bold uppercase tracking-wider text-gray-500">
                                                {item.brand}
                                            </p>

                                            <h3 className="mt-1 text-lg font-bold">
                                                {item.name}
                                            </h3>

                                            <p className="mt-2 text-sm text-gray-500">
                                                Size: UK {item.size}
                                            </p>

                                            <p className="mt-2 font-bold">
                                                {formatPrice(item.price)}
                                                <span className="ml-2 text-sm font-normal text-gray-400 line-through">
                                                    {formatPrice(item.mrp)}
                                                </span>
                                            </p>
                                        </div>

                                        <button
                                            type="button"
                                            onClick={() => removeFromCart(item.id, item.size)}
                                            aria-label={`Remove ${item.name}, size ${item.size}`}
                                            className="h-9 w-9 shrink-0 rounded-full border border-gray-200 flex items-center justify-center text-gray-500 hover:bg-red-50 hover:text-red-500 hover:border-red-200 transition"
                                        >
                                            <Trash2 size={16} />
                                        </button>
                                    </div>

                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-4 rounded-full border border-gray-200 px-3 py-2">
                                            <button
                                                type="button"
                                                disabled={item.quantity <= 1}
                                                onClick={() =>
                                                    updateQuantity(
                                                        item.id,
                                                        item.size,
                                                        item.quantity - 1
                                                    )
                                                }
                                                aria-label="Decrease quantity"
                                                className="disabled:opacity-30"
                                            >
                                                <Minus size={15} />
                                            </button>

                                            <span className="min-w-4 text-center text-sm font-bold">
                                                {item.quantity}
                                            </span>

                                            <button
                                                type="button"
                                                onClick={() =>
                                                    updateQuantity(
                                                        item.id,
                                                        item.size,
                                                        item.quantity + 1
                                                    )
                                                }
                                                aria-label="Increase quantity"
                                            >
                                                <Plus size={15} />
                                            </button>
                                        </div>

                                        <p className="font-bold">
                                            {formatPrice(item.price * item.quantity)}
                                        </p>
                                    </div>

                                </div>
                            </article>
                        ))}
                    </section>

                    {/* Order Summary */}
                    <aside className="h-fit rounded-2xl border border-gray-100 bg-white p-6 lg:sticky lg:top-6">

                        <h2 className="text-xl font-black">
                            Order Summary
                        </h2>

                        <div className="mt-7 space-y-4 text-sm">
                            <div className="flex justify-between">
                                <span className="text-gray-500">Total MRP</span>
                                <span>{formatPrice(summary.totalMRP)}</span>
                            </div>

                            <div className="flex justify-between text-green-600">
                                <span>Product Discount</span>
                                <span>-{formatPrice(summary.productDiscount)}</span>
                            </div>

                            <div className="flex justify-between">
                                <span className="text-gray-500">Coupon Discount</span>
                                <span>-{formatPrice(summary.couponDiscount)}</span>
                            </div>

                            <div className="flex justify-between">
                                <span className="text-gray-500">Delivery Fee</span>
                                <span>
                                    {summary.deliveryFee === 0
                                        ? "FREE"
                                        : formatPrice(summary.deliveryFee)}
                                </span>
                            </div>
                        </div>

                        {/* Delivery Progress Message */}
                        {summary.amountForFreeDelivery > 0 ? (
                            <div className="mt-6 rounded-xl bg-orange-50 p-4">
                                <div className="flex items-center gap-2 text-orange-600">
                                    <Truck size={17} />
                                    <p className="text-xs font-semibold">
                                        Add {formatPrice(summary.amountForFreeDelivery)} more for free delivery!
                                    </p>
                                </div>
                            </div>
                        ) : (
                            <div className="mt-6 rounded-xl bg-green-50 p-4">
                                <p className="text-xs font-semibold text-green-700">
                                    You've unlocked free delivery!
                                </p>
                            </div>
                        )}

                        {/* Coupon Section */}
                        {appliedCoupon ? (
                            <div className="mt-6 rounded-xl border border-green-200 bg-green-50 p-4">
                                <div className="flex items-center justify-between gap-3">
                                    <div>
                                        <p className="text-sm font-bold text-green-700">
                                            {appliedCoupon.code} applied!
                                        </p>

                                        <p className="mt-1 text-xs text-green-600">
                                            You saved {formatPrice(couponDiscount)}
                                        </p>
                                    </div>

                                    <button
                                        type="button"
                                        onClick={removeCoupon}
                                        className="text-xs font-semibold text-red-500 hover:underline"
                                    >
                                        Remove
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <Link
                                to="/coupons"
                                className="mt-6 flex items-center justify-between rounded-xl border border-dashed border-gray-300 p-4 hover:border-orange-500 transition"
                            >
                                <div className="flex items-center gap-3">
                                    <Tag size={19} className="text-orange-500" />
                                    <span className="text-sm font-semibold">
                                        Apply a coupon
                                    </span>
                                </div>

                                <ArrowRight size={17} />
                            </Link>
                        )}

                        <div className="my-6 border-t border-dashed border-gray-200" />

                        <div className="flex justify-between items-center">
                            <span className="font-bold">Amount Payable</span>
                            <span className="text-2xl font-black">
                                {formatPrice(summary.amountPayable)}
                            </span>
                        </div>

                        <p className="mt-2 text-xs text-green-600">
                            You save {formatPrice(summary.totalSavings)} on this order.
                        </p>

                        {items.length > 0 ? (
                            <Link
                                to="/checkout"
                                className="mt-5 flex w-full items-center justify-center bg-black px-6 py-4 text-sm font-bold text-white transition hover:bg-orange-600"
                            >
                                Proceed to checkout
                            </Link>
                        ) : (
                            <button
                                disabled
                                className="mt-5 w-full cursor-not-allowed bg-gray-300 px-6 py-4 text-sm font-bold text-gray-500"
                            >
                                Proceed to checkout
                            </button>
                        )}

                        <p className="mt-4 text-center text-xs text-gray-400">
                            Secure checkout · Easy shopping
                        </p>

                    </aside>
                </div>
            </div>
        </main>
    );
}

export default Bag;