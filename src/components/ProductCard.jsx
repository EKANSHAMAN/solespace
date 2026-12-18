
import { useState } from "react";
import { Heart, ShoppingBag, ArrowUpRight } from "lucide-react";

function ProductCard({ product, onAddToBag }) {
  const [selectedSize, setSelectedSize] = useState("");

  const discount = Math.round(
    ((product.mrp - product.price) / product.mrp) * 100
  );

  const formatPrice = (price) =>
    `₹${price.toLocaleString("en-IN")}`;

  return (
    <article className="group">
      {/* Product Image */}
      <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-[#f3f2ef]">

        <img
          src={product.image}
          alt={`${product.brand} ${product.name}`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {product.isNew && (
          <span className="absolute left-3 top-3 bg-white px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider">
            New Arrival
          </span>
        )}

        <button
          type="button"
          aria-label={`Add ${product.name} to wishlist`}
          className="absolute right-3 top-3 rounded-full bg-white p-2.5 transition hover:bg-orange-500 hover:text-white"
        >
          <Heart size={17} />
        </button>

        <span className="absolute bottom-3 left-3 rounded-md bg-black px-2.5 py-1 text-xs font-semibold text-white">
          {discount}% OFF
        </span>
      </div>

      {/* Product Information */}
      <div className="pt-4">
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-gray-500">
              {product.brand}
            </p>

            <h3 className="mt-1 text-base font-semibold text-gray-900">
              {product.name}
            </h3>
          </div>

          <ArrowUpRight
            size={19}
            className="shrink-0 text-gray-400 transition group-hover:text-orange-500"
          />
        </div>

        {/* Price */}
        <div className="mt-3 flex items-center gap-2">
          <span className="font-bold text-gray-900">
            {formatPrice(product.price)}
          </span>

          <span className="text-sm text-gray-400 line-through">
            {formatPrice(product.mrp)}
          </span>
        </div>

        {/* Size Selection */}
        <div className="mt-4">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-gray-500">
            Select Size (UK)
          </p>

          <div className="flex flex-wrap gap-2">
            {product.sizes.map((size) => (
              <button
                key={size}
                type="button"
                onClick={() => setSelectedSize(size)}
                aria-pressed={selectedSize === size}
                className={`h-9 min-w-9 rounded-md border px-2 text-xs font-medium transition ${
                  selectedSize === size
                    ? "border-black bg-black text-white"
                    : "border-gray-200 bg-white hover:border-black"
                }`}
              >
                {size}
              </button>
            ))}
          </div>
        </div>

        {/* Add to Bag */}
        <button
          type="button"
          disabled={!selectedSize}
          onClick={() => onAddToBag(product, selectedSize)}
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-black py-3 text-sm font-semibold text-white transition hover:bg-orange-500 disabled:cursor-not-allowed disabled:bg-gray-300"
        >
          <ShoppingBag size={16} />
          {selectedSize ? "Add to Bag" : "Select a Size"}
        </button>
      </div>
    </article>
  );
}

export default ProductCard;