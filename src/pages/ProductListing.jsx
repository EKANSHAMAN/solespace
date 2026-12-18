function ProductListing() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-16">
      <p className="text-orange-500 font-semibold tracking-widest text-sm">
        STEP INTO YOUR STYLE
      </p>

      <h1 className="text-5xl md:text-7xl font-black mt-4 tracking-tight">
        FIND YOUR
        <br />
        <span className="text-orange-500">NEXT PAIR.</span>
      </h1>

      <p className="text-gray-500 mt-5 max-w-lg">
        Discover sneakers that define your personality.
        Explore the latest collection at SOLESPACE.
      </p>

      <button className="mt-8 bg-black text-white px-8 py-4 rounded-full hover:bg-orange-500 transition">
        Explore Collection →
      </button>
    </section>
  )
}

export default ProductListing