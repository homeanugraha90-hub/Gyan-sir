import React from "react";

const categories = [
  "Grapes", "Mango", "Pineapple", "Banana", "Lemon", "Peach"
];

const products = [
  {
    title: "Organic Juice",
    price: "$12.00",
    image: "https://via.placeholder.com/300x200?text=Juice",
  },
  {
    title: "Fresh Cucumber",
    price: "$6.00",
    image: "https://via.placeholder.com/300x200?text=Cucumber",
  },
  {
    title: "Tomato Puree",
    price: "$8.00",
    image: "https://via.placeholder.com/300x200?text=Tomato",
  },
];

const blogPosts = [
  {
    title: "How to Stay Green & Healthy",
    image: "https://via.placeholder.com/400x250?text=Green",
  },
  {
    title: "Eat Fresh Every Day",
    image: "https://via.placeholder.com/400x250?text=Apple",
  },
  {
    title: "Juices & Detox Recipes",
    image: "https://via.placeholder.com/400x250?text=Juice",
  },
];

export default function Services() {
  return (
    <div className="bg-white">

      {/* Hero Section */}
      <div className="h-[400px] bg-cover bg-center flex items-center justify-center text-white text-center"
        style={{ backgroundImage: "url('https://via.placeholder.com/1200x400?text=Vegetables')" }}
      >
        <div className="bg-black bg-opacity-50 w-full h-full absolute top-0 left-0 z-0"></div>
        <h1 className="relative z-10 text-4xl font-bold">Vegetables for Life Healthy</h1>
      </div>

      {/* Top Categories */}
      <div className="py-12 text-center">
        <h2 className="text-2xl font-bold mb-6">Top Favorite Fruits</h2>
        <div className="flex flex-wrap justify-center gap-4">
          {categories.map((cat, i) => (
            <button key={i} className="bg-green-100 hover:bg-green-200 px-5 py-2 rounded-full text-[#1f231f] font-semibold">
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Promo Banners */}
      <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-6 pb-12">
        <div className="bg-green-100 p-6 rounded-lg text-center">
          <h3 className="text-xl font-bold mb-2">DISCOUNT 20%</h3>
          <p>Get fresh salad packs now.</p>
        </div>
        <div className="bg-blue-100 p-6 rounded-lg text-center">
          <h3 className="text-xl font-bold mb-2">FRESH JUICES</h3>
          <p>Nutritional drinks & vitamins.</p>
        </div>
      </div>

      {/* Product Section */}
      <section className="max-w-7xl mx-auto px-4 py-8">
        <h2 className="text-xl font-bold mb-4 text-[#a75c22]">Fruits Juices</h2>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
          {products.map((prod, i) => (
            <div key={i} className="border rounded-lg p-4 text-center shadow hover:shadow-md transition">
              <img src={prod.image} alt={prod.title} className="mx-auto mb-4 w-full h-40 object-cover rounded" />
              <h4 className="font-bold">{prod.title}</h4>
              <p className="text-[#98602c] mt-2">{prod.price}</p>
              <button className="mt-3 bg-[#bb966e] text-white px-10 py-2 rounded hover:bg-[#a75c22]">Add to Cart</button>
            </div>
          ))}
        </div>
      </section>

      {/* Flash Deals */}
      <section className="bg-green-50 py-10 px-4">
        <h2 className="text-xl font-bold text-center mb-6">Flash Deals</h2>
        <div className="max-w-5xl mx-auto grid sm:grid-cols-2 gap-6">
          {products.slice(0, 2).map((prod, i) => (
            <div key={i} className="bg-white border rounded-lg p-6 text-center">
              <img src={prod.image} alt={prod.title} className="w-full h-40 object-cover rounded mb-4" />
              <h4 className="font-semibold">{prod.title}</h4>
              <p className="text-[#98602c]">{prod.price}</p>
              <button className="mt-3 bg-[#bb966e] text-white px-10 py-2 rounded hover:bg-[#a75c22]">Shop Now</button>
            </div>
          ))}
        </div>
      </section>

      {/* New Arrivals */}
      <section className="max-w-7xl mx-auto px-4 py-10">
        <h2 className="text-xl font-bold mb-6">New Arrivals</h2>
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
          {products.concat(products).slice(0, 8).map((prod, i) => (
            <div key={i} className="border rounded-lg p-4 text-center">
              <img src={prod.image} alt={prod.title} className="mx-auto mb-3 w-full h-32 object-cover rounded" />
              <h4 className="font-bold text-sm">{prod.title}</h4>
              <p className="text-[#98602c] text-sm">{prod.price}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Latest Post */}
      <section className="max-w-7xl mx-auto px-4 py-10">
        <h2 className="text-xl font-bold mb-6 text-center">Latest Post</h2>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
          {blogPosts.map((post, i) => (
            <div key={i} className="border rounded-lg p-4">
              <img src={post.image} alt={post.title} className="w-full h-36 object-cover rounded mb-3" />
              <h4 className="font-semibold text-center">{post.title}</h4>
            </div>
          ))}
        </div>
      </section>

      {/* Newsletter */}
      <section className="bg-[#f5f1e9] py-12 text-center">
        <h2 className="text-2xl font-bold mb-4">Sign Up For Newsletters</h2>
        <p className="text-gray-600 mb-6">Get email updates on fresh offers, sales, and more!</p>
        <form className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-xl mx-auto">
          <input
            type="email"
            placeholder="Enter your email"
            className="px-10 outline-none py-2 rounded border border-[gray] w-full sm:w-auto"
          />
          <button className="bg-[#a75c22] text-white px-6 py-2 rounded hover:bg-[#98602c]">
            Subscribe
          </button>
        </form>
      </section>
    </div>
  );
}
