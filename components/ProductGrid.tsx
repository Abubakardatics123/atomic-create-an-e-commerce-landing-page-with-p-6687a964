"use client";

import React, { useState } from "react";
import { Product } from "@/lib/types";
import { Search, Star, ShoppingCart, Heart } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useToast } from "@/context/ToastContext";

// ─── ProductCard ────────────────────────────────────────────────────────────

type BadgeKey = "sale" | "new" | "hot";
const badgeConfig: Record<BadgeKey, { label: string; className: string }> = {
  sale: { label: "SALE", className: "bg-red-500 text-white" },
  new: { label: "NEW", className: "bg-indigo-600 text-white" },
  hot: { label: "HOT", className: "bg-amber-400 text-slate-900" },
};

function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();
  const { showToast } = useToast();
  const [wishlisted, setWishlisted] = useState(false);
  const [adding, setAdding] = useState(false);

  const discount = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : null;

  const handleAddToCart = () => {
    setAdding(true);
    addItem(product);
    showToast(product.name + " added to cart!");
    setTimeout(() => setAdding(false), 600);
  };

  const badgeKey = product.badge as BadgeKey | undefined;
  const addBtnClass = adding
    ? "bg-green-500 text-white scale-95"
    : "bg-slate-900 hover:bg-indigo-600 text-white hover:shadow-lg hover:shadow-indigo-200";

  return (
    <div className="group bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col">
      <div className="relative overflow-hidden bg-slate-50 aspect-square">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {badgeKey && (
          <span className={"absolute top-3 left-3 text-[10px] font-bold px-2 py-1 rounded-full tracking-wider " + badgeConfig[badgeKey].className}>
            {badgeConfig[badgeKey].label}
          </span>
        )}
        {discount && (
          <span className="absolute top-3 right-3 bg-red-500 text-white text-[10px] font-bold px-2 py-1 rounded-full">
            -{discount}%
          </span>
        )}
        <button
          onClick={() => setWishlisted(!wishlisted)}
          className="absolute bottom-3 right-3 w-8 h-8 bg-white rounded-full shadow-md flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-200 hover:scale-110"
          aria-label="Add to wishlist"
        >
          <Heart className={"w-4 h-4 transition-colors " + (wishlisted ? "fill-red-500 text-red-500" : "text-slate-400")} />
        </button>
      </div>

      <div className="p-4 flex flex-col flex-1">
        <p className="text-xs text-indigo-600 font-medium uppercase tracking-wide mb-1">
          {product.category}
        </p>
        <h3 className="text-sm font-semibold text-slate-900 leading-snug mb-2 line-clamp-2 flex-1">
          {product.name}
        </h3>
        <div className="flex items-center gap-1.5 mb-3">
          <div className="flex items-center gap-0.5">
            {[1, 2, 3, 4, 5].map((star) => {
              const filled = star <= Math.round(product.rating);
              return (
                <Star key={star} className={"w-3 h-3 " + (filled ? "fill-amber-400 text-amber-400" : "text-slate-200 fill-slate-200")} />
              );
            })}
          </div>
          <span className="text-xs text-slate-500">
            {product.rating} ({product.reviewCount.toLocaleString()})
          </span>
        </div>
        <div className="flex items-baseline gap-2 mb-4">
          <span className="text-lg font-bold text-slate-900">${product.price.toFixed(2)}</span>
          {product.originalPrice && (
            <span className="text-sm text-slate-400 line-through">${product.originalPrice.toFixed(2)}</span>
          )}
        </div>
        <button
          onClick={handleAddToCart}
          disabled={adding}
          className={"w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 " + addBtnClass}
        >
          <ShoppingCart className="w-4 h-4" />
          {adding ? "Added!" : "Add to Cart"}
        </button>
      </div>
    </div>
  );
}

// ─── ProductGrid ─────────────────────────────────────────────────────────────

interface ProductGridProps {
  products: Product[];
}

export default function ProductGrid({ products }: ProductGridProps) {
  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center">
        <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-4">
          <Search className="w-7 h-7 text-slate-400" />
        </div>
        <h3 className="text-lg font-semibold text-slate-700 mb-2">No products found</h3>
        <p className="text-slate-400 text-sm">Try adjusting your search or filter.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
