
import { products } from "../data/products";
import ProductCard from "../components/ProductCard";

function ProductListing() {

  // Temporary handler; cart integration will come next.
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
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-orange-500 text-xs font-bold tracking-widest uppercase">
              Curated for you
            </p>

            <h2 className="text-3xl md:text-4xl font-black mt-2">
              The Collection<span className="text-orange-500">.</span>
            </h2>
          </div>

          <p className="text-sm text-gray-500">
            {products.length} pairs to explore
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-12">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToBag={handleAddToBag}
            />
          ))}
        </div>
      </section>

    </div>
  );
}

export default ProductListing;
