
import { useEffect } from "react";
import { Link, Navigate, useLocation } from "react-router-dom";
import {
  Check,
  Package,
  ArrowRight,
  MapPin,
  CalendarDays,
  CreditCard,
  ShoppingBag,
} from "lucide-react";

import { useCart } from "../context/CartContext";

const formatPrice = (amount) =>
  `₹${Number(amount).toLocaleString("en-IN")}`;

function getPaymentLabel(method) {
  const labels = {
    upi: "UPI",
    card: "Credit / Debit Card",
    netbanking: "Net Banking",
    cod: "Cash on Delivery",
  };

  return labels[method] || method;
}

export default function OrderSuccess() {
  const location = useLocation();
  const order = location.state?.order;

  const { clearCart } = useCart();

  useEffect(() => {
    if (order) {
      clearCart();
    }
  }, [order, clearCart]);

  if (!order || !order.items?.length) {
    return <Navigate to="/" replace />;
  }

  const orderDate = new Date(order.date);

  const estimatedDate = new Date(orderDate);
  estimatedDate.setDate(estimatedDate.getDate() + 5);

  const formattedOrderDate = orderDate.toLocaleDateString(
    "en-IN",
    {
      day: "numeric",
      month: "long",
      year: "numeric",
    }
  );

  const formattedDeliveryDate = estimatedDate.toLocaleDateString(
    "en-IN",
    {
      day: "numeric",
      month: "long",
      year: "numeric",
    }
  );

  const address = order.address;

  return (
    <main className="min-h-screen bg-[#faf9f6] px-4 py-12 sm:px-6">
      <div className="mx-auto max-w-3xl">

        {/* Success header */}
        <div className="text-center">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-green-100">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-600 text-white">
              <Check size={28} strokeWidth={3} />
            </div>
          </div>

          <p className="mt-7 text-xs font-semibold uppercase tracking-[0.2em] text-orange-600">
            SOLESPACE / ORDER CONFIRMED
          </p>

          <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            You're all set.
          </h1>

          <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-gray-500">
            Your order has been placed successfully.
            Get ready to step into something great.
          </p>
        </div>

        {/* Order ID */}
        <div className="mt-10 border border-gray-200 bg-white p-6 text-center">
          <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
            Order ID
          </p>

          <p className="mt-2 text-2xl font-bold tracking-wider">
            {order.orderId}
          </p>

          <p className="mt-2 text-xs text-gray-500">
            Placed on {formattedOrderDate}
          </p>
        </div>

        {/* Delivery estimate */}
        <div className="mt-5 flex items-center gap-4 border border-green-200 bg-green-50 p-5">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-green-100 text-green-700">
            <Package size={22} />
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-green-700">
              Estimated delivery
            </p>

            <p className="mt-1 font-bold text-gray-900">
              {formattedDeliveryDate}
            </p>
          </div>
        </div>

        {/* Purchased items */}
        <section className="mt-8 border border-gray-200 bg-white p-5 sm:p-7">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-lg font-bold">
              Your order
            </h2>

            <span className="text-xs text-gray-500">
              {order.items.reduce(
                (total, item) => total + item.quantity,
                0
              )}{" "}
              items
            </span>
          </div>

          <div className="space-y-5">
            {order.items.map((item) => (
              <div
                key={`${item.id}-${item.size}`}
                className="flex gap-4"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-20 w-20 shrink-0 bg-gray-100 object-cover"
                />

                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                    {item.brand}
                  </p>

                  <p className="mt-1 text-sm font-bold">
                    {item.name}
                  </p>

                  <p className="mt-1 text-xs text-gray-500">
                    Size: {item.size} · Qty: {item.quantity}
                  </p>
                </div>

                <p className="shrink-0 text-sm font-bold">
                  {formatPrice(item.price * item.quantity)}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-6 flex justify-between border-t border-gray-200 pt-5">
            <span className="font-semibold">Amount paid / payable</span>

            <span className="text-lg font-bold">
              {formatPrice(order.amount)}
            </span>
          </div>
        </section>

        {/* Delivery and payment information */}
        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          <section className="border border-gray-200 bg-white p-5">
            <div className="mb-4 flex items-center gap-2">
              <MapPin size={18} />
              <h3 className="font-bold">Delivery address</h3>
            </div>

            <p className="text-sm font-semibold">
              {address.fullName}
            </p>

            <p className="mt-2 text-sm leading-6 text-gray-500">
              {address.house}, {address.street}
              {address.landmark && `, ${address.landmark}`}
              , {address.city}, {address.state} - {address.pincode}
            </p>

            <p className="mt-2 text-sm text-gray-500">
              Mobile: {address.phone}
            </p>
          </section>

          <section className="border border-gray-200 bg-white p-5">
            <div className="mb-4 flex items-center gap-2">
              <CreditCard size={18} />
              <h3 className="font-bold">Payment details</h3>
            </div>

            <p className="text-sm text-gray-500">
              Payment method
            </p>

            <p className="mt-1 text-sm font-semibold">
              {getPaymentLabel(order.paymentMethod)}
            </p>

            {order.paymentMethod === "cod" && (
              <p className="mt-3 text-xs text-orange-700">
                Please pay {formatPrice(order.amount)} when your order arrives.
              </p>
            )}

            <div className="mt-4 flex items-center gap-2 text-xs text-green-700">
              <Check size={15} />
              Order confirmed (mock checkout)
            </div>
          </section>
        </div>

        {/* Footer actions */}
        <div className="mt-9 text-center">
          <Link
            to="/"
            onClick={clearCart}
            className="inline-flex items-center justify-center gap-3 bg-black px-8 py-4 text-sm font-bold text-white transition hover:bg-orange-600"
          >
            <ShoppingBag size={17} />
            Continue shopping
            <ArrowRight size={17} />
          </Link>

          <p className="mt-4 flex items-center justify-center gap-2 text-xs text-gray-500">
            <CalendarDays size={14} />
            Thanks for shopping with SOLESPACE.
          </p>
        </div>
      </div>
    </main>
  );
}
