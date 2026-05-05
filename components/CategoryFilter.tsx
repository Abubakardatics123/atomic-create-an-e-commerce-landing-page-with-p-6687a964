"use client";

import React from "react";
import { categories } from "@/lib/products";

interface CategoryFilterProps {
  active: string;
  onChange: (cat: string) => void;
  counts: Record<string, number>;
}

export default function CategoryFilter({ active, onChange, counts }: CategoryFilterProps) {
  return (
    <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-hide">
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => onChange(cat)}
          className={
            "flex-shrink-0 flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 " +
            (active === cat
              ? "bg-indigo-600 text-white shadow-md shadow-indigo-200"
              : "bg-white text-slate-600 border border-slate-200 hover:border-indigo-300 hover:text-indigo-600")
          }
        >
          {cat}
          <span
            className={
              "text-xs px-1.5 py-0.5 rounded-full font-semibold " +
              (active === cat ? "bg-indigo-500 text-indigo-100" : "bg-slate-100 text-slate-500")
            }
          >
            {counts[cat] ?? 0}
          </span>
        </button>
      ))}
    </div>
  );
}
