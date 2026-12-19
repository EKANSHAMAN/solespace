
import { Link } from "react-router-dom";
import { ArrowLeft, LockKeyhole } from "lucide-react";

import AddressSection from "../components/checkout/AddressSection";

export default function Checkout() {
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

        <div className="max-w-3xl">
          <AddressSection />
        </div>
      </div>
    </main>
  );
}