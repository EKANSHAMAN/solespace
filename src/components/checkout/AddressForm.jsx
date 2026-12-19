import { useEffect, useState } from "react";
import { X } from "lucide-react";

const emptyAddress = {
  fullName: "",
  phone: "",
  pincode: "",
  city: "",
  state: "",
  house: "",
  street: "",
  landmark: "",
  type: "Home",
};

export default function AddressForm({
  initialAddress,
  onSave,
  onCancel,
}) {
  const [form, setForm] = useState(
    initialAddress || emptyAddress
  );
  const [errors, setErrors] = useState({});

  useEffect(() => {
    setForm(initialAddress || emptyAddress);
    setErrors({});
  }, [initialAddress]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  const validate = () => {
    const newErrors = {};

    if (!form.fullName.trim()) {
      newErrors.fullName = "Full name is required";
    }

    if (!/^[6-9]\d{9}$/.test(form.phone)) {
      newErrors.phone = "Enter a valid 10-digit mobile number";
    }

    if (!/^\d{6}$/.test(form.pincode)) {
      newErrors.pincode = "Enter a valid 6-digit pincode";
    }

    if (!form.city.trim()) {
      newErrors.city = "City is required";
    }

    if (!form.state.trim()) {
      newErrors.state = "State is required";
    }

    if (!form.house.trim()) {
      newErrors.house = "House/Flat number is required";
    }

    if (!form.street.trim()) {
      newErrors.street = "Street/Area is required";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate()) return;

    onSave({
      ...form,
      fullName: form.fullName.trim(),
      city: form.city.trim(),
      state: form.state.trim(),
      house: form.house.trim(),
      street: form.street.trim(),
      landmark: form.landmark.trim(),
    });
  };

  const inputClass =
    "w-full border border-gray-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-black";

  const renderInput = (
    name,
    label,
    placeholder,
    type = "text"
  ) => (
    <div>
      <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-gray-600">
        {label}
      </label>

      <input
        type={type}
        name={name}
        value={form[name]}
        onChange={handleChange}
        placeholder={placeholder}
        className={`${inputClass} ${
          errors[name] ? "border-red-500" : ""
        }`}
      />

      {errors[name] && (
        <p className="mt-1 text-xs text-red-600">
          {errors[name]}
        </p>
      )}
    </div>
  );

  return (
    <div className="border border-gray-200 bg-white p-5 sm:p-7">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h3 className="text-lg font-bold">
            {initialAddress ? "Edit address" : "Add new address"}
          </h3>
          <p className="mt-1 text-sm text-gray-500">
            Enter your delivery details below.
          </p>
        </div>

        <button
          type="button"
          onClick={onCancel}
          aria-label="Close address form"
          className="p-2 text-gray-500 hover:text-black"
        >
          <X size={20} />
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          {renderInput("fullName", "Full name", "Your full name")}
          {renderInput("phone", "Mobile number", "10-digit mobile number", "tel")}
          {renderInput("pincode", "Pincode", "6-digit pincode")}
          {renderInput("city", "City", "Your city")}
          {renderInput("state", "State", "Your state")}
          {renderInput("house", "House / Flat", "House or flat number")}
        </div>

        {renderInput("street", "Street / Area", "Street, locality or area")}

        {renderInput(
          "landmark",
          "Landmark (optional)",
          "Nearby landmark"
        )}

        <div>
          <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-gray-600">
            Address type
          </label>

          <div className="flex gap-3">
            {["Home", "Work", "Other"].map((type) => (
              <button
                key={type}
                type="button"
                onClick={() =>
                  setForm((prev) => ({ ...prev, type }))
                }
                className={`border px-5 py-2 text-sm transition ${
                  form.type === type
                    ? "border-black bg-black text-white"
                    : "border-gray-200 text-gray-600 hover:border-black"
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row">
          <button
            type="button"
            onClick={onCancel}
            className="border border-gray-300 px-6 py-3 text-sm font-semibold hover:border-black"
          >
            Cancel
          </button>

          <button
            type="submit"
            className="bg-black px-6 py-3 text-sm font-semibold text-white transition hover:bg-orange-600"
          >
            {initialAddress ? "Save changes" : "Save address"}
          </button>
        </div>
      </form>
    </div>
  );
}
