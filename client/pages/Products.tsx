import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ProductCard } from "@/components/ProductCard";
import { ChevronDown } from "lucide-react";
import { useState } from "react";

export default function Products() {
  const [sortBy, setSortBy] = useState("featured");

  const products = [
    {
      id: "1",
      name: "Summit Series Box",
      price: 159999,
      rating: 5,
      reviews: 234,
      badge: "Bestseller",
      image: "/products/product-1.png",
    },
    {
      id: "2",
      name: "Odyssey Pro Box",
      price: 189999,
      rating: 5,
      reviews: 156,
      image: "/products/product-2.png",
    },
    {
      id: "3",
      name: "Explorer Lite Box",
      price: 109999,
      rating: 5,
      reviews: 89,
      badge: "New",
      image: "/products/product-3.png",
    },
    {
      id: "4",
      name: "Trailblazer Compact",
      price: 74999,
      rating: 4,
      reviews: 67,
      image: "/products/product-4.png",
    },
    {
      id: "5",
      name: "Nomad Accessory Kit",
      price: 37999,
      rating: 5,
      reviews: 198,
      badge: "Essential",
      image: "/products/product-1.png",
    },
    {
      id: "6",
      name: "Outback Universal Mount",
      price: 59999,
      rating: 5,
      reviews: 112,
      image: "/products/product-2.png",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero */}
      <section className="relative pt-40 pb-16 px-4 overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <img
            src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=1600&h=900&fit=crop"
            alt="Mountain landscape"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/60"></div>
        </div>
        <div className="container-custom text-white">
          <h1 className="text-5xl md:text-6xl font-bold mb-4">The Expedition Lineup</h1>
          <p className="text-white/80 max-w-2xl text-lg">
            Every box engineered for a specific adventure. Pick your journey.
          </p>
        </div>
      </section>

      {/* Filters & Sorting */}
      <section className="py-12 px-4 border-b border-border sticky top-20 bg-background/95 backdrop-blur-sm z-40">
        <div className="container-custom flex justify-between items-center gap-4 flex-col md:flex-row">
          <div className="flex gap-3 flex-wrap w-full md:w-auto">
            <button className="px-4 py-2 rounded-lg border border-accent text-accent hover:bg-accent/10 transition-colors">
              All Gear
            </button>
            <button className="px-4 py-2 rounded-lg border border-border hover:border-accent text-foreground hover:text-accent transition-colors">
              Roof Boxes
            </button>
            <button className="px-4 py-2 rounded-lg border border-border hover:border-accent text-foreground hover:text-accent transition-colors">
              Accessories
            </button>
            <button className="px-4 py-2 rounded-lg border border-border hover:border-accent text-foreground hover:text-accent transition-colors">
              Racks & Mounts
            </button>
          </div>
          <div className="relative">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="appearance-none px-4 py-2 pr-10 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-accent cursor-pointer"
            >
              <option value="featured">Featured</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="newest">Newest</option>
              <option value="rating">Highest Rated</option>
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none text-muted-foreground" />
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-20 md:py-32 px-4">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                {...product}
                highlight={false}
              />
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
