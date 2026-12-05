import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  Calendar,
  MessageCircle,
  ArrowRight,
  CheckCircle2,
  Info,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import BookingCTA from "@/components/BookingCTA";
import MotionReveal from "@/components/MotionReveal";
import PrintCatalogueButton from "@/components/PrintCatalogueButton";

export const metadata: Metadata = {
  title:
    "Digital Service Catalogue | Hair, Skin, Makeup, Nails & Bridal | B★STAR Salon Bengaluru",
  description:
    "Explore B★STAR Unisex Salon's official digital service catalogue in Battarahalli, TC Palya, KR Puram, Hoodi & Ramamurthy Nagar, Bengaluru. Browse Essential, Premium & Luxe treatments.",
  alternates: {
    canonical: "https://bstarsalon.com/services-and-prices",
  },
  openGraph: {
    title: "B★STAR Unisex Salon — Official Digital Service Catalogue",
    description:
      "Browse Hair, Skin, Makeup, Nails, Bridal, and Men's Grooming services with Essential, Premium & Luxe care levels at B★STAR Unisex Salon, Bengaluru.",
    url: "https://bstarsalon.com/services-and-prices",
    type: "website",
    images: [
      {
        url: "https://bstarsalon.com/images/bstar-og-share.jpg",
        width: 1200,
        height: 630,
        alt: "B★STAR Unisex Salon Digital Service Catalogue",
      },
    ],
  },
};

const MAIN_FIVE_SLUGS = ["hair", "skin", "makeup", "nails", "bridal"] as const;

export default function ServicesAndPricesPage() {
  const mainCategories = MAIN_FIVE_SLUGS.map((slug) =>
    siteConfig.categories.find((c) => c.slug === slug)
  ).filter((c): c is NonNullable<typeof c> => Boolean(c));

  const groomingCategory = siteConfig.categories.find((c) => c.slug === "grooming");
  const orderedCategories = groomingCategory
    ? [...mainCategories, groomingCategory]
    : mainCategories;

  return (
    <div className="bg-[#F8F5F0] text-[#202020]">
      {/* 1. Editorial Catalogue Cover (PDF-Style Cover Spread) */}
      <section className="relative bg-[#141312] text-[#F8F5F0] pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden">
        <div className="max-w-[1360px] mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-3.5">
              <div className="relative w-14 h-14 bg-black rounded-xl overflow-hidden border border-[#C5A46D]/60 shrink-0 shadow-sm">
                <Image
                  src="/images/bstar-logo.png"
                  alt="B★STAR Unisex Salon Official Logo"
                  fill
                  priority
                  sizes="56px"
                  className="object-contain p-0.5"
                />
              </div>
              <div>
                <span className="text-[11px] uppercase tracking-[0.22em] text-[#DFC69B] font-semibold block">
                  Official Digital Service Catalogue
                </span>
                <span className="text-xs text-[#F8F5F0]/75">
                  Est. 2007 • TC Palya Main Road, Battarahalli, Bengaluru
                </span>
              </div>
            </div>

            <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl leading-[1.04] tracking-tight">
              The B<span className="text-[#C5A46D]">★</span>STAR Service Catalogue
            </h1>

            <p className="text-base sm:text-lg text-[#F8F5F0]/80 max-w-2xl leading-relaxed">
              Welcome to B★STAR Unisex Salon. Flip through our curated treatment guide across Hair, Skin, Makeup, Nails, Bridal, and Men&apos;s Grooming—organised into <strong className="text-[#DFC69B]">Essential</strong>, <strong className="text-[#DFC69B]">Premium</strong>, and <strong className="text-[#DFC69B]">Luxe</strong> experiences.
            </p>

            <div className="flex flex-wrap gap-3.5 pt-2 print:hidden">
              <Link
                href="/services"
                className="luxury-btn inline-flex items-center gap-2 rounded-full bg-[#C5A46D] hover:bg-[#B89458] text-[#202020] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em]"
              >
                <span>Check Price Menu</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/book"
                className="luxury-btn inline-flex items-center gap-2 rounded-full border border-white/25 hover:border-[#C5A46D] text-[#F8F5F0] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em]"
              >
                <Calendar className="w-4 h-4 text-[#C5A46D]" />
                <span>Book Appointment</span>
              </Link>
              <a
                href={siteConfig.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="luxury-btn inline-flex items-center gap-2 rounded-full border border-white/25 hover:border-[#C5A46D] text-[#F8F5F0] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em]"
              >
                <MessageCircle className="w-4 h-4 text-[#C5A46D]" />
                <span>Chat on WhatsApp</span>
              </a>
              <PrintCatalogueButton />
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3.6] rounded-3xl overflow-hidden border border-white/15 shadow-2xl">
              <Image
                src="/images/salon/hero-bstar-salon.jpg"
                alt="B★STAR Unisex Salon Luxury Studio Bengaluru"
                fill
                priority
                quality={95}
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Quick Category Navigation Bar */}
      <nav
        aria-label="Catalogue Categories"
        className="sticky top-[68px] z-30 bg-white/95 backdrop-blur-md border-b border-[#E9E1D7] print:hidden"
      >
        <div className="max-w-[1360px] mx-auto px-6 lg:px-12 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            {orderedCategories.map((cat) => (
              <a
                key={cat.slug}
                href={`#${cat.slug}`}
                className="rounded-full border border-[#E9E1D7] bg-[#F8F5F0] hover:border-[#C5A46D] hover:bg-white text-[#202020] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] transition-colors"
              >
                {cat.navTitle}
              </a>
            ))}
          </div>

          <Link
            href="/services"
            className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8E6D3B] hover:text-[#202020] transition-colors"
          >
            Open Full Price Menu →
          </Link>
        </div>
      </nav>

      {/* 3. Category-by-Category Editorial Catalogue Spreads (No Prices — Pure Service Catalogue) */}
      <div className="divide-y divide-[#E9E1D7]">
        {orderedCategories.map((cat, idx) => (
          <section
            key={cat.slug}
            id={cat.slug}
            className={`py-16 md:py-24 scroll-mt-28 ${
              idx % 2 === 0 ? "bg-[#F8F5F0]" : "bg-white"
            }`}
          >
            <div className="max-w-[1360px] mx-auto px-6 lg:px-12 space-y-12">
              {/* Category Header */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7 space-y-4">
                  <span className="editorial-kicker text-[#8E6D3B] block">
                    {cat.number} • {cat.heroEyebrow}
                  </span>
                  <h2 className="font-serif text-4xl sm:text-5xl text-[#202020] leading-[1.06]">
                    {cat.title}
                  </h2>
                  <p className="text-sm sm:text-base text-[#55514B] leading-relaxed max-w-2xl">
                    {cat.longDesc}
                  </p>
                  <div className="pt-2 flex flex-wrap gap-3 print:hidden">
                    <Link
                      href={`/services/${cat.slug}`}
                      className="luxury-btn inline-flex items-center gap-2 rounded-full bg-[#202020] hover:bg-[#33302B] text-[#F8F5F0] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em]"
                    >
                      <span>Explore {cat.navTitle}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#C5A46D]" />
                    </Link>
                    <Link
                      href={`/services#${cat.slug}`}
                      className="luxury-btn inline-flex items-center gap-2 rounded-full border border-[#DDD4C8] bg-white hover:border-[#C5A46D] text-[#202020] px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em]"
                    >
                      <span>View {cat.navTitle} Prices</span>
                    </Link>
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <div className="relative aspect-[16/10] overflow-hidden rounded-3xl border border-[#E9E1D7] bg-white p-2 shadow-sm">
                    <div className="relative w-full h-full overflow-hidden rounded-2xl">
                      <Image
                        src={cat.image}
                        alt={cat.imageAlt}
                        fill
                        quality={95}
                        sizes="(max-width: 1024px) 100vw, 42vw"
                        className="object-cover"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Essential / Premium / Luxe Service Levels (Catalogue Style — No Prices) */}
              {cat.pricingTiers && cat.pricingTiers.length > 0 && (
                <MotionReveal className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  {cat.pricingTiers.map((tier) => (
                    <div
                      key={tier.level}
                      data-reveal-item
                      className={`rounded-2xl border p-6 space-y-4 ${
                        tier.level === "LUXE"
                          ? "bg-[#202020] text-[#F8F5F0] border-[#202020]"
                          : tier.level === "PREMIUM"
                          ? "bg-[#EFE8DD] text-[#202020] border-[#C5A46D]"
                          : "bg-white text-[#202020] border-[#E9E1D7]"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span
                          className={`text-[10px] font-semibold uppercase tracking-[0.22em] px-3 py-1 rounded-full ${
                            tier.level === "LUXE"
                              ? "bg-[#C5A46D] text-[#202020]"
                              : "bg-white/80 text-[#8E6D3B]"
                          }`}
                        >
                          {tier.level}
                        </span>
                      </div>
                      <h3 className="font-serif text-xl font-semibold">
                        {tier.tagline}
                      </h3>
                      <p
                        className={`text-xs leading-relaxed ${
                          tier.level === "LUXE"
                            ? "text-[#F8F5F0]/75"
                            : "text-[#55514B]"
                        }`}
                      >
                        {tier.description}
                      </p>
                      <ul className="space-y-2 text-xs border-t border-current/15 pt-3">
                        {tier.inclusions.map((inc) => (
                          <li key={inc.name} className="flex items-start gap-2">
                            <CheckCircle2
                              className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${
                                tier.level === "LUXE"
                                  ? "text-[#C5A46D]"
                                  : "text-[#8E6D3B]"
                              }`}
                            />
                            <span
                              className={
                                tier.level === "LUXE"
                                  ? "text-[#F8F5F0]/90"
                                  : "text-[#202020]"
                              }
                            >
                              {inc.name}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </MotionReveal>
              )}

              {/* Note & Service Conditions Box */}
              {cat.pricingConditions && cat.pricingConditions.length > 0 && (
                <div className="rounded-2xl bg-[#EFE8DD]/80 border border-[#DDD4C8] p-5 sm:p-6">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#202020] mb-2">
                    <Info className="w-4 h-4 text-[#8E6D3B]" />
                    <span>Note &amp; Service Conditions</span>
                  </div>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-1.5 text-xs text-[#55514B]">
                    {cat.pricingConditions.map((c) => (
                      <li key={c}>• {c}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </section>
        ))}
      </div>

      <BookingCTA />
    </div>
  );
}
