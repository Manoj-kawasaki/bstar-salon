"use client";

import React from "react";
import { Printer } from "lucide-react";

export default function PrintCatalogueButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="luxury-btn inline-flex items-center gap-2 rounded-full border border-white/25 hover:border-[#C5A46D] text-[#F8F5F0] px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] cursor-pointer print:hidden"
    >
      <Printer className="w-4 h-4 text-[#C5A46D]" />
      <span>Save / Print PDF</span>
    </button>
  );
}
