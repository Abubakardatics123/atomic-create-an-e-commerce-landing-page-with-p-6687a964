"use client";

import React, { useState, useMemo } from "react";
import { usePathname } from "next/navigation";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import PromoBanner from "@/components/PromoBanner";
import CategoryFilter from "@/components/CategoryFilter";
import ProductGrid from "@/components/ProductGrid";
import Footer from "@/components/Footer";
import { CartPage } from "@/components/CartItem";
import { products, categories } from "@/lib/products";

export default function Page() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: products.length };
    categories.slice(1).forEach((cat) => {
      counts[cat] = products.filter((p) => p.category === cat).length;
    });
    return counts;
  }, []);

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const matchesCategory = activeCategory === "All" || p.category === activeCategory;
      const matchesSearch =
        searchQuery.trim() === "" ||
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.category.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  return (
    <>
      <PromoBanner />
      <Navbar searchQuery={searchQuery} onSearchChange={setSearchQuery} />
      <main>
        <Hero />

        <section id="products" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-1">
                Featured Products
              </h2>
              <p className="text-slate-500 text-sm">
                {filteredProducts.length} product{filteredProducts.length !== 1 ? "s" : ""} found
              </p>
            </div>
            <CategoryFilter
              active={activeCategory}
              onChange={setActiveCategory}
              counts={categoryCounts}
            />
          </div>
          <ProductGrid products={filteredProducts} />
        </section>

        <section className="bg-indigo-600 py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
              {[
                { emoji: "🚚", title: "Free Shipping", desc: "On orders over $50" },
                { emoji: "↩️", title: "Easy Returns", desc: "30-day return policy" },
                { emoji: "🔒", title: "Secure Checkout", desc: "256-bit SSL encryption" },
                { emoji: "🎧", title: "24/7 Support", desc: "Always here to help" },
              ].map((item) => (
                <div key={item.title} className="flex flex-col items-center gap-2">
                  <span className="text-3xl">{item.emoji}</span>
                  <h3 className="text-white font-semibold text-sm">{item.title}</h3>
                  <p className="text-indigo-200 text-xs">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
