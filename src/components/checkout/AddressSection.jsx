
import { useState } from "react";
import {
  MapPin,
  Plus,
  Pencil,
  Trash2,
  Check,
} from "lucide-react";

import { useCheckout } from "../../context/CheckoutContext";
import AddressForm from "./AddressForm";

export default function AddressSection() {
  const {
    addresses,
    selectedAddress,
    selectedAddressId,
    addAddress,
    selectAddress,
    updateAddress,
    deleteAddress,
  } = useCheckout();

  const [showForm, setShowForm] = useState(false);
  const [editingAddress, setEditingAddress] = useState(null);

  const handleAdd = (address) => {
    addAddress(address);
    setShowForm(false);
  };

  const handleEdit = (address) => {
    setEditingAddress(address);
    setShowForm(true);
  };

  const handleUpdate = (address) => {
    updateAddress(address);
    setEditingAddress(null);
    setShowForm(false);
  };

  const handleDelete = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this address?"
    );

    if (confirmed) {
      deleteAddress(id);
    }
  };

  const closeForm = () => {
    setShowForm(false);
    setEditingAddress(null);
  };

  return (
    <section>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-orange-600">
            Step 01
          </p>

          <h2 className="text-2xl font-bold tracking-tight">
            Delivery address
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            Where should we deliver your sneakers?
          </p>
        </div>

        {!showForm && (
          <button
            onClick={() => setShowForm(true)}
            className="flex items-center gap-2 border border-black px-4 py-3 text-sm font-semibold transition hover:bg-black hover:text-white"
          >
            <Plus size={17} />
            Add address
          </button>
        )}
      </div>

      {showForm ? (
        <AddressForm
          key={editingAddress?.id ?? "new-address"}
          initialAddress={editingAddress}
          onSave={editingAddress ? handleUpdate : handleAdd}
          onCancel={closeForm}
        />
      ) : addresses.length === 0 ? (
        <div className="border border-dashed border-gray-300 p-10 text-center">
          <MapPin className="mx-auto mb-3 text-gray-400" size={32} />

          <h3 className="font-semibold">No saved addresses</h3>

          <p className="mt-2 text-sm text-gray-500">
            Add an address to continue with your order.
          </p>
        </div>
      ) : (
        <div className="grid gap-4">
          {addresses.map((address) => {
            const isSelected = selectedAddressId === address.id;

            return (
              <div
                key={address.id}
                className={`relative border p-5 transition ${
                  isSelected
                    ? "border-black bg-orange-50/40"
                    : "border-gray-200 bg-white hover:border-gray-400"
                }`}
              >
                <button
                  onClick={() => selectAddress(address.id)}
                  className="flex w-full items-start gap-4 text-left"
                >
                  <span
                    className={`mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                      isSelected
                        ? "border-black bg-black text-white"
                        : "border-gray-300"
                    }`}
                  >
                    {isSelected && <Check size={13} />}
                  </span>

                  <div className="min-w-0 flex-1">
                    <div className="mb-2 flex flex-wrap items-center gap-2">
                      <span className="font-bold">
                        {address.fullName}
                      </span>

                      <span className="bg-gray-100 px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-gray-600">
                        {address.type}
                      </span>

                      {isSelected && (
                        <span className="text-[10px] font-bold uppercase tracking-wider text-orange-600">
                          Selected
                        </span>
                      )}
                    </div>

                    <p className="text-sm leading-6 text-gray-600">
                      {address.house}, {address.street}
                      {address.landmark && `, ${address.landmark}`}
                      , {address.city}, {address.state} - {address.pincode}
                    </p>

                    <p className="mt-2 text-sm text-gray-600">
                      Mobile: {address.phone}
                    </p>
                  </div>
                </button>

                <div className="mt-4 flex gap-4 border-t border-gray-200 pt-3 pl-9">
                  <button
                    onClick={() => handleEdit(address)}
                    className="flex items-center gap-1.5 text-xs font-semibold text-gray-600 hover:text-black"
                  >
                    <Pencil size={13} />
                    Edit
                  </button>

                  <button
                    onClick={() => handleDelete(address.id)}
                    className="flex items-center gap-1.5 text-xs font-semibold text-gray-600 hover:text-red-600"
                  >
                    <Trash2 size={13} />
                    Delete
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
