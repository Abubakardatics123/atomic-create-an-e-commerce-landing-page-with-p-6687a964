"use client";

import React, { useState } from "react";
import { X } from "lucide-react";

export default function PromoBanner() {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <div className="bg-amber-400 text-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex items-center justify-center gap-3 relative">
        <p className="text-sm font-semibold text-center">
          🎉 Summer Sale — Up to{" "}
          <span className="underline underline-offset-2">40% off</span> sitewide!
          Use code{" "}
          <span className="font-black tracking-wide bg-slate-900 text-amber-400 px-1.5 py-0.5 rounded text-xs">
            SUMMER40
          </span>
        </p>
        <button
          onClick={() => setVisible(false)}
          className="absolute right-4 p-1 rounded-full hover:bg-amber-500 transition-colors"
          aria-label="Dismiss banner"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
