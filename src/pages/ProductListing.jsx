
import { useState } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { products } from "../data/products";
import ProductCard from "../components/ProductCard";

function ProductListing() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sortBy, setSortBy] = useState("featured");

  const categories = [
    "All",
    "Lifestyle",
    "Running",
    "Basketball",
    "Casual",
  ];

  const filteredProducts = products
    .filter((product) => {
      const searchTerm = search.toLowerCase().trim();

      const matchesSearch =
        product.name.toLowerCase().includes(searchTerm) ||
        product.brand.toLowerCase().includes(searchTerm);

      const matchesCategory =
        category === "All" || product.category === category;

      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "price-low":
          return a.price - b.price;

        case "price-high":
          return b.price - a.price;

        case "discount":
          return (
            (b.mrp - b.price) / b.mrp -
            (a.mrp - a.price) / a.mrp
          );

        default:
          return 0;
      }
    });

  const handleAddToBag = (product, size) => {
    console.log("Selected product:", product.name);
    console.log("Selected size:", size);
  };

  return (
    <div className="bg-white">

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <p className="text-orange-500 font-bold tracking-[0.2em] text-xs">
          STEP INTO YOUR STYLE
        </p>

        <h1 className="text-5xl md:text-7xl font-black mt-5 tracking-tight">
          FIND YOUR
          <br />
          <span className="text-orange-500">NEXT PAIR.</span>
        </h1>

        <p className="text-gray-500 mt-5 max-w-lg leading-relaxed">
          Discover sneakers that define your personality.
          Explore the latest collection at SOLESPACE.
        </p>

        <a
          href="#products"
          className="inline-block mt-8 bg-black text-white px-8 py-4 rounded-full text-sm font-semibold hover:bg-orange-500 transition"
        >
          Explore Collection →
        </a>
      </section>

      {/* Product Collection */}
      <section
        id="products"
        className="max-w-7xl mx-auto px-6 pb-24"
      >
        {/* Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-orange-500 text-xs font-bold tracking-widest uppercase">
              Curated for you
            </p>

            <h2 className="text-3xl md:text-4xl font-black mt-2">
              The Collection<span className="text-orange-500">.</span>
            </h2>
          </div>

          <p className="text-sm text-gray-500">
            {filteredProducts.length} of {products.length} pairs
          </p>
        </div>

        {/* Search and Sorting */}
        <div className="flex flex-col md:flex-row gap-4 mb-6">

          {/* Search */}
          <div className="relative flex-1">
            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search sneakers or brands..."
              className="w-full rounded-full border border-gray-200 py-3 pl-11 pr-10 text-sm outline-none focus:border-orange-500"
            />

            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                aria-label="Clear search"
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
              >
                <X size={17} />
              </button>
            )}
          </div>

          {/* Sorting */}
          <div className="relative">
            <SlidersHorizontal
              size={17}
              className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
            />

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Sort products"
              className="w-full md:w-56 appearance-none rounded-full border border-gray-200 py-3 pl-11 pr-10 text-sm outline-none focus:border-orange-500 bg-white cursor-pointer"
            >
              <option value="featured">Featured</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="discount">Highest Discount</option>
            </select>
          </div>
        </div>

        {/* Category Filters */}
        <div className="flex gap-2 overflow-x-auto pb-4 mb-6">
          {categories.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setCategory(item)}
              className={`shrink-0 rounded-full px-5 py-2.5 text-sm font-medium transition ${
                category === item
                  ? "bg-black text-white"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-12">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToBag={handleAddToBag}
              />
            ))}
          </div>
        ) : (
          <div className="py-24 text-center">
            <h3 className="text-2xl font-bold">
              No sneakers found.
            </h3>

            <p className="mt-3 text-gray-500">
              Try another search or change your filters.
            </p>

            <button
              type="button"
              onClick={() => {
                setSearch("");
                setCategory("All");
                setSortBy("featured");
              }}
              className="mt-6 rounded-full bg-black px-7 py-3 text-sm font-semibold text-white hover:bg-orange-500 transition"
            >
              Clear all filters
            </button>
          </div>
        )}
      </section>
    </div>
  );
}

export default ProductListing;
