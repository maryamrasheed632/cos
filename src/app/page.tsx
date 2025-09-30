

import ProductCard from "@/components/productCard";

import Hero from "@/components/hero";
import Footer from "@/components/footer";

export default function HomePage() {
  const products = [
    { name: "Rose Glow Serum", price: "$35", image: "/rose.jpeg" },
    { name: "Herbal Face Cream", price: "$28", image: "/cream.jpeg" },
    { name: "Natural Lip Balm", price: "$12", image: "/balm.jpeg" },
  ];

  return (
    <div>
      <Hero />
      <section id="products" className="max-w-7xl mx-auto px-6 py-12">
        <h2 className="text-3xl font-bold text-pink-700 mb-8">Our Products</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {products.map((p, idx) => (
            <ProductCard key={idx} {...p} />
          ))}
        </div>
      </section>
      <Footer />
    </div>
  );
}
