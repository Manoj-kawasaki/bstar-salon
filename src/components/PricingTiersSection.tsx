import React from "react";
import Link from "next/link";
import { CheckCircle2, Info, Calendar, MessageCircle } from "lucide-react";
import type { PricingTierOption } from "@/config/site";
import { siteConfig } from "@/config/site";
import MotionReveal from "@/components/MotionReveal";

interface PricingTiersSectionProps {
  categoryTitle: string;
  tiers?: PricingTierOption[];
  conditions?: string[];
}

export default function PricingTiersSection({
  categoryTitle,
  tiers,
  conditions,
}: PricingTiersSectionProps) {
  if (!tiers || tiers.length === 0) return null;

  return (
    <section className="py-16 md:py-24 bg-[#F8F5F0] text-[#202020] border-t border-[#E9E1D7]">
      <div className="max-w-[1360px] mx-auto px-6 lg:px-12 space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <span className="editorial-kicker text-[#8E6D3B] block mb-2">
              Three Service Levels • B★STAR Catalogue
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl text-[#202020] leading-[1.08]">
              {categoryTitle}: Essential, Premium &amp; Luxe
            </h2>
            <p className="text-sm sm:text-base text-[#55514B] mt-3 leading-relaxed">
              Compare everyday Essential care, enhanced Premium treatments, and signature Luxe rituals—every price below is taken directly from our official salon ratecard.
            </p>
          </div>

          <Link
            href="/services"
            className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8E6D3B] hover:text-[#202020] transition-colors shrink-0"
          >
            View Full Price List →
          </Link>
        </div>

        {/* 3-Column Tier Comparison Cards */}
        <MotionReveal className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {tiers.map((tier) => {
            const isLuxe = tier.level === "LUXE";
            const isPremium = tier.level === "PREMIUM";

            return (
              <div
                key={tier.level}
                data-reveal-item
                className={`luxury-card rounded-3xl border p-7 sm:p-8 flex flex-col justify-between shadow-sm ${
                  isLuxe
                    ? "bg-[#202020] text-[#F8F5F0] border-[#202020]"
                    : isPremium
                    ? "bg-white text-[#202020] border-[#C5A46D]"
                    : "bg-white text-[#202020] border-[#E9E1D7]"
                }`}
              >
                <div className="space-y-5">
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`text-[11px] font-semibold uppercase tracking-[0.22em] px-3.5 py-1.5 rounded-full ${
                        isLuxe
                          ? "bg-[#C5A46D] text-[#202020]"
                          : isPremium
                          ? "bg-[#EFE8DD] text-[#8E6D3B]"
                          : "bg-[#F8F5F0] text-[#55514B]"
                      }`}
                    >
                      {tier.level}
                    </span>
                  </div>

                  <div>
                    <h3
                      className={`font-serif text-2xl sm:text-3xl leading-snug ${
                        isLuxe ? "text-[#F8F5F0]" : "text-[#202020]"
                      }`}
                    >
                      {tier.tagline}
                    </h3>
                    <p
                      className={`text-sm mt-2 leading-relaxed ${
                        isLuxe ? "text-[#F8F5F0]/80" : "text-[#55514B]"
                      }`}
                    >
                      {tier.description}
                    </p>
                  </div>

                  {/* Itemized Price Rows (Reference Catalogue Style) */}
                  <div
                    className={`border-t pt-4 divide-y ${
                      isLuxe
                        ? "border-white/15 divide-white/10"
                        : "border-[#E9E1D7] divide-[#E9E1D7]/70"
                    }`}
                  >
                    {tier.inclusions.map((inc) => (
                      <div
                        key={inc.name}
                        className="py-2.5 flex items-start gap-2 text-sm"
                      >
                        <CheckCircle2
                          className={`w-4 h-4 shrink-0 mt-0.5 ${
                            isLuxe ? "text-[#C5A46D]" : "text-[#8E6D3B]"
                          }`}
                        />
                        <span
                          className={
                            isLuxe ? "text-[#F8F5F0]/90" : "text-[#202020]"
                          }
                        >
                          {inc.name}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-5 border-t border-current/10 space-y-4">
                  {tier.note && (
                    <p
                      className={`text-xs ${
                        isLuxe ? "text-[#F8F5F0]/70" : "text-[#55514B]"
                      }`}
                    >
                      {tier.note}
                    </p>
                  )}

                  <div className="flex flex-wrap gap-2.5">
                    <Link
                      href={`/book?service=${encodeURIComponent(
                        `${categoryTitle} — ${tier.level}`
                      )}`}
                      className={`luxury-btn flex-1 inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.16em] ${
                        isLuxe
                          ? "bg-[#C5A46D] hover:bg-[#B89458] text-[#202020]"
                          : "bg-[#202020] hover:bg-[#33302B] text-[#F8F5F0]"
                      }`}
                    >
                      <Calendar className="w-3.5 h-3.5" />
                      <span>Book {tier.level}</span>
                    </Link>

                    <a
                      href={siteConfig.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Chat on WhatsApp about ${categoryTitle} ${tier.level}`}
                      className={`luxury-btn inline-flex items-center justify-center rounded-full px-4 py-3 text-xs border ${
                        isLuxe
                          ? "border-white/25 text-[#F8F5F0] hover:border-[#C5A46D]"
                          : "border-[#E9E1D7] text-[#202020] hover:border-[#C5A46D]"
                      }`}
                    >
                      <MessageCircle className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </MotionReveal>

        {/* Reference-Inspired Pricing Note & Conditions Box */}
        {conditions && conditions.length > 0 && (
          <div className="rounded-2xl bg-[#EFE8DD] border border-[#DDD4C8] p-6 sm:p-8 space-y-3">
            <div className="flex items-center gap-2 border-b border-[#DDD4C8] pb-3">
              <Info className="w-4 h-4 text-[#8E6D3B] shrink-0" />
              <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#202020]">
                Pricing Notes &amp; Service Conditions
              </h3>
            </div>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2 text-xs sm:text-sm text-[#55514B]">
              {conditions.map((cond) => (
                <li key={cond} className="flex items-start gap-2">
                  <span className="text-[#8E6D3B] font-bold">•</span>
                  <span>{cond}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
