import React from "react";
import Link from "next/link";
import { ArrowRight, Star } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-amber-400/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-900/30 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text content */}
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 bg-indigo-600/20 border border-indigo-500/30 rounded-full px-4 py-1.5 mb-6">
              <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
              <span className="text-indigo-200 text-xs font-medium tracking-wide uppercase">
                New arrivals just dropped
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight tracking-tight mb-6">
              Discover Your{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-amber-400">
                Perfect Style
              </span>
            </h1>

            <p className="text-slate-300 text-lg leading-relaxed mb-8 max-w-lg mx-auto lg:mx-0">
              Shop the latest trends in electronics, fashion, and accessories. Curated collections, unbeatable prices, and free shipping on orders over $50.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <a
                href="#products"
                className="inline-flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold px-8 py-3.5 rounded-full transition-all duration-200 shadow-lg shadow-indigo-900/50 hover:shadow-indigo-600/40 hover:-translate-y-0.5"
              >
                Shop Now
                <ArrowRight className="w-4 h-4" />
              </a>
              <Link
                href="/cart"
                className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold px-8 py-3.5 rounded-full border border-white/20 transition-all duration-200 hover:-translate-y-0.5"
              >
                View Cart
              </Link>
            </div>

            {/* Trust badges */}
            <div className="mt-10 flex flex-wrap items-center gap-6 justify-center lg:justify-start">
              {[
                { label: "Free Shipping", sub: "Orders over $50" },
                { label: "Easy Returns", sub: "30-day policy" },
                { label: "Secure Pay", sub: "256-bit SSL" },
              ].map((badge) => (
                <div key={badge.label} className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-amber-400" />
                  <div>
                    <p className="text-white text-xs font-semibold">{badge.label}</p>
                    <p className="text-slate-400 text-xs">{badge.sub}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Hero image grid */}
          <div className="hidden lg:grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <div className="rounded-2xl overflow-hidden aspect-[4/5] bg-slate-800">
                <img
                  src="https://m.media-amazon.com/images/I/614XfrOiMRL._AC_UF894,1000_QL80_.jpg"
                  alt="Featured headphones"
                  className="w-full h-full object-cover opacity-90"
                />
              </div>
              <div className="rounded-2xl overflow-hidden aspect-square bg-slate-800">
                <img
                  src="https://m.media-amazon.com/images/I/614XfrOiMRL._AC_UF894,1000_QL80_.jpg"
                  alt="Featured watch"
                  className="w-full h-full object-cover opacity-90"
                />
              </div>
            </div>
            <div className="space-y-4 mt-8">
              <div className="rounded-2xl overflow-hidden aspect-square bg-slate-800">
                <img
                  src="https://feature.com/cdn/shop/files/PUMA-HP-Banner-Mobile-4.30.26-405341-03.jpg?v=1777611929&width=750"
                  alt="Featured sneakers"
                  className="w-full h-full object-cover opacity-90"
                />
              </div>
              <div className="rounded-2xl overflow-hidden aspect-[4/5] bg-slate-800">
                <img
                  src="https://feature.com/cdn/shop/files/PUMA-HP-Banner-Mobile-4.30.26-405341-03.jpg?v=1777611929&width=750"
                  alt="Featured speaker"
                  className="w-full h-full object-cover opacity-90"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
