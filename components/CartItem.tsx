"use client";

import React from "react";
import Link from "next/link";
import { Minus, Plus, Trash2, ShoppingCart, ArrowLeft, ShoppingBag } from "lucide-react";
import { CartItem as CartItemType } from "@/lib/types";
import { useCart } from "@/context/CartContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

// ─── CartItem component ───────────────────────────────────────────────────────

interface CartItemProps {
  item: CartItemType;
}

export default function CartItem({ item }: CartItemProps) {
  const { updateQuantity, removeItem } = useCart();

  return (
    <div className="flex gap-4 py-5 border-b border-slate-100 last:border-0">
      <div className="w-20 h-20 flex-shrink-0 rounded-xl overflow-hidden bg-slate-50">
        <img src={item.product.image} alt={item.product.name} className="w-full h-full object-cover" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-xs text-indigo-600 font-medium mb-0.5">{item.product.category}</p>
        <h4 className="text-sm font-semibold text-slate-900 leading-snug line-clamp-2 mb-2">
          {item.product.name}
        </h4>
        <p className="text-base font-bold text-slate-900">
          ${(item.product.price * item.quantity).toFixed(2)}
        </p>
        {item.quantity > 1 && (
          <p className="text-xs text-slate-400">${item.product.price.toFixed(2)} each</p>
        )}
      </div>
      <div className="flex flex-col items-end justify-between gap-2">
        <button
          onClick={() => removeItem(item.product.id)}
          className="p-1.5 rounded-lg text-slate-400 hover:text-red-500 hover:bg-red-50 transition-colors"
          aria-label="Remove item"
        >
          <Trash2 className="w-4 h-4" />
        </button>
        <div className="flex items-center gap-1 bg-slate-100 rounded-lg p-1">
          <button
            onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
            className="w-6 h-6 flex items-center justify-center rounded-md hover:bg-white transition-colors text-slate-600"
            aria-label="Decrease quantity"
          >
            <Minus className="w-3 h-3" />
          </button>
          <span className="w-6 text-center text-sm font-semibold text-slate-900">{item.quantity}</span>
          <button
            onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
            className="w-6 h-6 flex items-center justify-center rounded-md hover:bg-white transition-colors text-slate-600"
            aria-label="Increase quantity"
          >
            <Plus className="w-3 h-3" />
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── CartPage ─────────────────────────────────────────────────────────────────

export function CartPage() {
  const { items, totalItems, totalPrice, clearCart } = useCart();

  const shipping = totalPrice >= 50 ? 0 : 5.99;
  const tax = totalPrice * 0.08;
  const orderTotal = totalPrice + shipping + tax;

  return (
    <>
      <Navbar searchQuery="" onSearchChange={() => {}} />
      <main className="min-h-screen bg-slate-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <ShoppingCart className="w-6 h-6 text-indigo-600" />
              <h1 className="text-2xl font-bold text-slate-900">
                Shopping Cart
                {totalItems > 0 && (
                  <span className="ml-2 text-base font-normal text-slate-500">
                    ({totalItems} item{totalItems !== 1 ? "s" : ""})
                  </span>
                )}
              </h1>
            </div>
            <Link href="/" className="flex items-center gap-2 text-sm text-slate-500 hover:text-indigo-600 transition-colors">
              <ArrowLeft className="w-4 h-4" />
              Continue Shopping
            </Link>
          </div>

          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-24 text-center">
              <div className="w-24 h-24 bg-indigo-50 rounded-full flex items-center justify-center mb-6">
                <ShoppingBag className="w-10 h-10 text-indigo-300" />
              </div>
              <h2 className="text-xl font-semibold text-slate-700 mb-2">Your cart is empty</h2>
              <p className="text-slate-400 text-sm mb-8 max-w-xs">
                Looks like you haven&apos;t added anything yet. Explore our products and find something you love!
              </p>
              <Link
                href="/"
                className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold px-8 py-3 rounded-full transition-colors shadow-lg shadow-indigo-200"
              >
                <ShoppingBag className="w-4 h-4" />
                Start Shopping
              </Link>
            </div>
          ) : (
            <div className="grid lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
                  <div className="flex items-center justify-between mb-2">
                    <h2 className="font-semibold text-slate-900">Items</h2>
                    <button
                      onClick={clearCart}
                      className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-red-500 transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      Clear all
                    </button>
                  </div>
                  {items.map((item) => (
                    <CartItem key={item.product.id} item={item} />
                  ))}
                </div>

                {totalPrice < 50 ? (
                  <div className="mt-4 bg-amber-50 border border-amber-200 rounded-xl p-4">
                    <p className="text-sm text-amber-800 font-medium">
                      Add <span className="font-bold">${(50 - totalPrice).toFixed(2)}</span> more to unlock{" "}
                      <span className="font-bold">free shipping!</span>
                    </p>
                    <div className="mt-2 h-2 bg-amber-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-amber-400 rounded-full transition-all duration-500"
                        style={{ width: Math.min((totalPrice / 50) * 100, 100) + "%" }}
                      />
                    </div>
                  </div>
                ) : (
                  <div className="mt-4 bg-green-50 border border-green-200 rounded-xl p-4">
                    <p className="text-sm text-green-700 font-semibold">🎉 You qualify for free shipping!</p>
                  </div>
                )}
              </div>

              <div className="lg:col-span-1">
                <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 sticky top-24">
                  <h2 className="font-semibold text-slate-900 mb-5">Order Summary</h2>
                  <div className="space-y-3 text-sm mb-5">
                    <div className="flex justify-between text-slate-600">
                      <span>Subtotal ({totalItems} items)</span>
                      <span className="font-medium text-slate-900">${totalPrice.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-slate-600">
                      <span>Shipping</span>
                      <span className={shipping === 0 ? "text-green-600 font-medium" : "font-medium text-slate-900"}>
                        {shipping === 0 ? "FREE" : "$" + shipping.toFixed(2)}
                      </span>
                    </div>
                    <div className="flex justify-between text-slate-600">
                      <span>Estimated Tax (8%)</span>
                      <span className="font-medium text-slate-900">${tax.toFixed(2)}</span>
                    </div>
                    <div className="border-t border-slate-100 pt-3 flex justify-between">
                      <span className="font-bold text-slate-900">Total</span>
                      <span className="font-bold text-xl text-slate-900">${orderTotal.toFixed(2)}</span>
                    </div>
                  </div>

                  <div className="mb-5">
                    <div className="flex gap-2">
                      <input
                        type="text"
                        placeholder="Promo code"
                        className="flex-1 px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                      />
                      <button className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-medium rounded-lg transition-colors">
                        Apply
                      </button>
                    </div>
                    <p className="text-xs text-slate-400 mt-1.5">Try: SUMMER40</p>
                  </div>

                  <button className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-semibold py-3.5 rounded-xl transition-colors shadow-lg shadow-indigo-200 mb-3">
                    Proceed to Checkout
                  </button>
                  <p className="text-center text-xs text-slate-400">🔒 Secure checkout powered by SSL</p>
                  <div className="mt-4 flex items-center justify-center gap-2">
                    {["VISA", "MC", "AMEX", "PayPal"].map((brand) => (
                      <span key={brand} className="px-2 py-1 bg-slate-100 rounded text-[10px] font-bold text-slate-500">
                        {brand}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
