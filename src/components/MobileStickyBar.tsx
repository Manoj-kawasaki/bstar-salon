"use client";

import React from "react";
import Link from "next/link";
import { Phone, MessageCircle, Calendar, MapPin } from "lucide-react";
import { siteConfig } from "@/config/site";

export default function MobileStickyBar() {
  return (
    <div
      aria-label="Quick salon actions"
      className="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-[#F8F5F0]/95 backdrop-blur-md border-t border-[#E9E1D7] px-2 pt-2 pb-safe shadow-[0_-8px_24px_rgba(32,32,32,0.06)]"
    >
      <div className="grid grid-cols-4 gap-1.5">
        <Link
          href="/book"
          className="flex flex-col items-center justify-center py-2 rounded-xl bg-[#202020] text-[#F8F5F0] font-semibold text-[10px] uppercase tracking-wider"
        >
          <Calendar className="w-4 h-4 mb-0.5 text-[#C5A46D]" />
          <span>Book</span>
        </Link>
        <a
          href={siteConfig.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center py-2 rounded-xl bg-[#C5A46D] text-[#202020] font-semibold text-[10px] uppercase tracking-wider"
        >
          <MessageCircle className="w-4 h-4 mb-0.5" />
          <span>WhatsApp</span>
        </a>
        <a
          href={`tel:${siteConfig.phoneRaw}`}
          className="flex flex-col items-center justify-center py-2 rounded-xl border border-[#E9E1D7] bg-white text-[#202020] font-medium text-[10px] uppercase tracking-wider"
        >
          <Phone className="w-4 h-4 mb-0.5 text-[#8E6D3B]" />
          <span>Call</span>
        </a>
        <a
          href={siteConfig.location.mapsDirectionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center py-2 rounded-xl border border-[#E9E1D7] bg-white text-[#202020] font-medium text-[10px] uppercase tracking-wider"
        >
          <MapPin className="w-4 h-4 mb-0.5 text-[#8E6D3B]" />
          <span>Map</span>
        </a>
      </div>
    </div>
  );
}
