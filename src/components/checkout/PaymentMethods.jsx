
import { useEffect, useMemo, useState } from "react";
import {
  CreditCard,
  Smartphone,
  Landmark,
  Banknote,
  CheckCircle2,
} from "lucide-react";

const paymentOptions = [
  { id: "upi", label: "UPI", icon: Smartphone },
  { id: "card", label: "Card", icon: CreditCard },
  { id: "netbanking", label: "Net Banking", icon: Landmark },
  { id: "cod", label: "Cash on Delivery", icon: Banknote },
];

const banks = [
  "HDFC Bank",
  "ICICI Bank",
  "State Bank of India",
  "Axis Bank",
  "Kotak Mahindra Bank",
  "Punjab National Bank",
  "Bank of Baroda",
  "Canara Bank",
  "Union Bank of India",
  "IDFC First Bank",
  "IndusInd Bank",
  "Yes Bank",
];

function detectCardType(number) {
  const digits = number.replace(/\D/g, "");

  if (/^4/.test(digits)) return "Visa";

  if (/^(5[1-5]|2(2[2-9]|[3-6]\d|7[01]|720))/.test(digits)) {
    return "Mastercard";
  }

  if (/^(60|6521|6522|81|82|508)/.test(digits)) {
    return "RuPay";
  }

  return "";
}

function isValidCardNumber(number) {
  const digits = number.replace(/\D/g, "");

  if (!/^\d{13,19}$/.test(digits)) return false;

  let sum = 0;
  let doubleDigit = false;

  for (let i = digits.length - 1; i >= 0; i--) {
    let digit = Number(digits[i]);

    if (doubleDigit) {
      digit *= 2;
      if (digit > 9) digit -= 9;
    }

    sum += digit;
    doubleDigit = !doubleDigit;
  }

  return sum % 10 === 0;
}

function isValidExpiry(value) {
  if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(value)) {
    return false;
  }

  const [month, year] = value.split("/").map(Number);
  const now = new Date();
  const currentYear = now.getFullYear() % 100;
  const currentMonth = now.getMonth() + 1;

  return (
    year > currentYear ||
    (year === currentYear && month >= currentMonth)
  );
}

export default function PaymentMethods({
  amountPayable = 0,
  onPaymentChange,
}) {
  const [method, setMethod] = useState("upi");

  const [upiId, setUpiId] = useState("");

  const [card, setCard] = useState({
    number: "",
    expiry: "",
    cvv: "",
    name: "",
  });

  const [bank, setBank] = useState("");

  const [bankSearch, setBankSearch] = useState("");

  const [errors, setErrors] = useState({});

  const isCodAvailable = amountPayable < 5000;

  const cardType = detectCardType(card.number);

  const filteredBanks = useMemo(
    () =>
      banks.filter((item) =>
        item.toLowerCase().includes(bankSearch.toLowerCase())
      ),
    [bankSearch]
  );

  const validation = useMemo(() => {
    if (method === "upi") {
      return {
        valid: /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+$/.test(
          upiId.trim()
        ),
        details: { upiId: upiId.trim() },
      };
    }

    if (method === "card") {
      const valid =
        isValidCardNumber(card.number) &&
        isValidExpiry(card.expiry) &&
        /^\d{3,4}$/.test(card.cvv) &&
        card.name.trim().length >= 2;

      return {
        valid,
        details: {
          cardType,
          lastFourDigits: card.number.replace(/\D/g, "").slice(-4),
        },
      };
    }

    if (method === "netbanking") {
      return {
        valid: Boolean(bank),
        details: { bank },
      };
    }

    return {
      valid: isCodAvailable,
      details: {},
    };
  }, [method, upiId, card, bank, cardType, isCodAvailable]);

  useEffect(() => {
    onPaymentChange?.({
      method,
      valid: validation.valid,
      details: validation.details,
    });
  }, [method, validation, onPaymentChange]);

  const changeMethod = (nextMethod) => {
    setMethod(nextMethod);
    setErrors({});
  };

  const updateCard = (name, value) => {
    setCard((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const formatCardNumber = (value) => {
    return value
      .replace(/\D/g, "")
      .slice(0, 19)
      .replace(/(.{4})/g, "$1 ")
      .trim();
  };

  const formatExpiry = (value) => {
    const digits = value.replace(/\D/g, "").slice(0, 4);

    if (digits.length <= 2) return digits;

    return `${digits.slice(0, 2)}/${digits.slice(2)}`;
  };

  const handleCardNumber = (value) => {
    updateCard("number", formatCardNumber(value));
  };

  const handleExpiry = (value) => {
    updateCard("expiry", formatExpiry(value));
  };

  const handleCvv = (value) => {
    updateCard("cvv", value.replace(/\D/g, "").slice(0, 4));
  };

  const inputClass =
    "w-full border border-gray-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-black";

  return (
    <section className="mt-12">
      <div className="mb-6">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-orange-600">
          Step 02
        </p>

        <h2 className="text-2xl font-bold tracking-tight">
          Payment method
        </h2>

        <p className="mt-2 text-sm text-gray-500">
          Choose how you'd like to pay.
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {paymentOptions.map((option) => {
          const Icon = option.icon;
          const active = method === option.id;
          const disabled =
            option.id === "cod" && !isCodAvailable;

          return (
            <button
              key={option.id}
              type="button"
              disabled={disabled}
              onClick={() => changeMethod(option.id)}
              className={`flex items-center gap-3 border p-4 text-left transition ${
                active
                  ? "border-black bg-orange-50/40"
                  : "border-gray-200 bg-white hover:border-gray-400"
              } ${
                disabled
                  ? "cursor-not-allowed opacity-40"
                  : ""
              }`}
            >
              <Icon size={20} />

              <div className="flex-1">
                <p className="text-sm font-semibold">
                  {option.label}
                </p>

                {option.id === "cod" && !isCodAvailable && (
                  <p className="mt-1 text-xs text-red-600">
                    Available only below ₹5,000
                  </p>
                )}
              </div>

              {active && (
                <CheckCircle2 size={18} className="text-orange-600" />
              )}
            </button>
          );
        })}
      </div>

      <div className="mt-5 border border-gray-200 bg-white p-5 sm:p-7">
        {method === "upi" && (
          <div>
            <h3 className="font-bold">Pay using UPI</h3>

            <p className="mt-1 text-sm text-gray-500">
              Enter your UPI ID to continue.
            </p>

            <div className="mt-5 max-w-md">
              <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-gray-600">
                UPI ID
              </label>

              <input
                value={upiId}
                onChange={(e) => setUpiId(e.target.value)}
                placeholder="yourname@bank"
                className={inputClass}
              />

              {upiId && !validation.valid && (
                <p className="mt-2 text-xs text-red-600">
                  Enter a valid UPI ID, for example name@bank.
                </p>
              )}
            </div>

            <p className="mt-5 text-xs text-gray-500">
              Mock payment experience. No real transaction will occur.
            </p>
          </div>
        )}

        {method === "card" && (
          <div>
            <h3 className="font-bold">Credit / Debit Card</h3>

            <p className="mt-1 text-sm text-gray-500">
              Enter card details for this mock checkout.
            </p>

            <div className="mt-5 space-y-5">
              <div>
                <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-gray-600">
                  Card number
                </label>

                <input
                  value={card.number}
                  onChange={(e) => handleCardNumber(e.target.value)}
                  placeholder="0000 0000 0000 0000"
                  inputMode="numeric"
                  autoComplete="off"
                  className={inputClass}
                />

                <div className="mt-2 flex justify-between">
                  <p className="text-xs text-gray-500">
                    {cardType || "Visa / Mastercard / RuPay"}
                  </p>

                  {card.number && !isValidCardNumber(card.number) && (
                    <p className="text-xs text-red-600">
                      Invalid card number
                    </p>
                  )}
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-gray-600">
                    Expiry date
                  </label>

                  <input
                    value={card.expiry}
                    onChange={(e) => handleExpiry(e.target.value)}
                    placeholder="MM/YY"
                    inputMode="numeric"
                    autoComplete="off"
                    className={inputClass}
                  />

                  {card.expiry && !isValidExpiry(card.expiry) && (
                    <p className="mt-1 text-xs text-red-600">
                      Enter a valid future expiry date.
                    </p>
                  )}
                </div>

                <div>
                  <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-gray-600">
                    CVV
                  </label>

                  <input
                    type="password"
                    value={card.cvv}
                    onChange={(e) => handleCvv(e.target.value)}
                    placeholder="123"
                    inputMode="numeric"
                    autoComplete="off"
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-gray-600">
                  Cardholder name
                </label>

                <input
                  value={card.name}
                  onChange={(e) => updateCard("name", e.target.value)}
                  placeholder="Name on card"
                  autoComplete="off"
                  className={inputClass}
                />
              </div>
            </div>

            <p className="mt-5 text-xs text-gray-500">
              Card information is used only for local mock validation.
              Never enter real payment details.
            </p>
          </div>
        )}

        {method === "netbanking" && (
          <div>
            <h3 className="font-bold">Net Banking</h3>

            <p className="mt-1 text-sm text-gray-500">
              Select your bank to continue.
            </p>

            <input
              value={bankSearch}
              onChange={(e) => setBankSearch(e.target.value)}
              placeholder="Search your bank..."
              className={`${inputClass} mt-5`}
            />

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {filteredBanks.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setBank(item)}
                  className={`border p-3 text-left text-sm transition ${
                    bank === item
                      ? "border-black bg-orange-50/40 font-semibold"
                      : "border-gray-200 hover:border-gray-400"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>

            {filteredBanks.length === 0 && (
              <p className="mt-4 text-sm text-gray-500">
                No matching bank found.
              </p>
            )}

            {bank && (
              <p className="mt-4 text-sm font-medium text-green-700">
                Selected: {bank}
              </p>
            )}
          </div>
        )}

        {method === "cod" && (
          <div>
            <h3 className="font-bold">Cash on Delivery</h3>

            <p className="mt-2 text-sm leading-6 text-gray-600">
              Pay when your sneakers arrive at your doorstep.
              Please keep the exact amount ready.
            </p>

            {!isCodAvailable && (
              <p className="mt-3 text-sm text-red-600">
                COD is unavailable for orders of ₹5,000 or more.
              </p>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
