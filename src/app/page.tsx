import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Sparkles, ShieldCheck } from "lucide-react";
import Hero from "@/components/Hero";
import ProductShowcaseSection from "@/components/ProductShowcaseSection";
import ReviewsShowcase from "@/components/ReviewsShowcase";
import LocationSection from "@/components/LocationSection";
import AppointmentBookingForm from "@/components/AppointmentBookingForm";
import FAQSection from "@/components/FAQSection";
import MotionReveal from "@/components/MotionReveal";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title:
    "B★STAR Unisex Salon | Luxury Hair, Skin & Bridal Salon in Battarahalli, Bengaluru",
  description:
    "Your Style. Your Confidence. Your B★STAR. Discover personalised hair, skin, men's grooming, nails & bridal makeup at Stylo Plaza, TC Palya Main Road, Battarahalli, Bengaluru 560036. Open Mon–Sun 9 AM – 9 PM.",
  alternates: {
    canonical: "https://bstarsalon.com/",
  },
  openGraph: {
    title:
      "B★STAR Unisex Salon | Hair, Skin & Bridal Salon in Battarahalli, Bengaluru",
    description:
      "Personalised haircuts, balayage, keratin, HydraFacial, O3+ facials, men's grooming, nails & bridal makeup on TC Palya Main Road, Battarahalli. Call +91 99029 49549.",
    url: "https://bstarsalon.com/",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "https://bstarsalon.com/images/bstar-og-share.jpg",
        width: 1200,
        height: 630,
        alt: "B★STAR Unisex Salon — Battarahalli, TC Palya Main Road, Bengaluru",
      },
    ],
  },
};

const POPULAR_SERVICES = [
  {
    category: "Hair Services",
    title: "Women's Layer Cut & Styling",
    tierLabel: "Essential • Premium",
    detail: "Consultation, nourishing wash, precision layer trim, and salon finish.",
    href: "/services/hair",
  },
  {
    category: "Hair Colour & Texture",
    title: "Global Colour, Highlights & Keratin",
    tierLabel: "Premium • Luxe",
    detail: "Ammonia-free colour options, dimensional highlights, balayage & frizz-free keratin.",
    href: "/services/hair",
  },
  {
    category: "Skin & Beauty",
    title: "Clinical HydraFacial & O3+ Glow",
    tierLabel: "Clinical • Luxe",
    detail: "Deep pore purification, brightening O3+ rituals, cleanups & detan care.",
    href: "/services/skin",
  },
  {
    category: "Men's Grooming",
    title: "Men's Haircut, Beard & Head Massage",
    tierLabel: "Essential • Care",
    detail: "Precision haircuts, beard designing, relaxing head massage & scalp spa.",
    href: "/services/grooming",
  },
  {
    category: "Nails & Spa",
    title: "Spa & Crystal Pedicure-Manicure Combos",
    tierLabel: "Spa • Luxe",
    detail: "Classic, Chocolate, Paraffin & Crystal Spa hand-and-foot rituals plus extensions.",
    href: "/services/nails",
  },
  {
    category: "Bridal & Makeup",
    title: "Pre-Bridal & Wedding Makeup Packages",
    tierLabel: "Bridal Studio",
    detail: "7-service Pre-Bridal Package and complete Bridal Makeup, Hair & Saree Draping.",
    href: "/services/bridal",
  },
];

export default function HomePage() {
  return (
    <>
      {/* 1. Hero Section */}
      <Hero />

      {/* 2. About the Salon */}
      <section className="py-20 md:py-28 bg-white text-[#202020] border-b border-[#E9E1D7]">
        <div className="max-w-[1360px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-6 space-y-6">
              <span className="editorial-kicker text-[#8E6D3B] block">
                About B★STAR Unisex Salon • Since 2007
              </span>
              <h2 className="font-serif text-4xl sm:text-5xl leading-[1.08] text-[#202020]">
                A Welcoming Neighbourhood Luxury Salon in East Bengaluru
              </h2>
              <p className="text-base text-[#55514B] leading-relaxed">
                Since 2007, B★STAR Unisex Salon has served families, professionals, and brides from our first-floor salon at Stylo Plaza Building on TC Palya Main Road—right above Krishna Sagar Hotel and next to Kanti Sweets at Anandapura Bus Stop.
              </p>
              <p className="text-base text-[#55514B] leading-relaxed">
                Every appointment pairs attentive consultation and sanitised styling stations with upfront ratecard pricing across women&apos;s and men&apos;s haircuts, colour, keratin, skin therapies, nail care, and bridal styling.
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-3">
                <div className="bg-[#F8F5F0] rounded-2xl border border-[#E9E1D7] p-4">
                  <span className="font-serif text-3xl font-semibold text-[#202020] block">
                    2007
                  </span>
                  <span className="text-xs text-[#55514B] uppercase tracking-wider">
                    Established
                  </span>
                </div>
                <div className="bg-[#F8F5F0] rounded-2xl border border-[#E9E1D7] p-4">
                  <span className="font-serif text-3xl font-semibold text-[#202020] block">
                    {siteConfig.googleReviewStats.rating}★
                  </span>
                  <span className="text-xs text-[#55514B] uppercase tracking-wider">
                    {siteConfig.googleReviewStats.reviewCount} Google Reviews
                  </span>
                </div>
                <div className="bg-[#F8F5F0] rounded-2xl border border-[#E9E1D7] p-4 col-span-2 sm:col-span-1">
                  <span className="font-serif text-3xl font-semibold text-[#202020] block">
                    9–9
                  </span>
                  <span className="text-xs text-[#55514B] uppercase tracking-wider">
                    Open Mon–Sun
                  </span>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap gap-4">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 rounded-full bg-[#202020] hover:bg-[#33302B] text-[#F8F5F0] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] transition-colors"
                >
                  <span>Read Our Story</span>
                  <ArrowRight className="w-4 h-4 text-[#C5A46D]" />
                </Link>
                <Link
                  href="/gallery"
                  className="inline-flex items-center gap-2 rounded-full border border-[#E9E1D7] bg-[#F8F5F0] hover:border-[#C5A46D] text-[#202020] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] transition-colors"
                >
                  <span>View Salon Gallery</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-2 gap-4 sm:gap-6">
              <div className="relative aspect-[3/4] overflow-hidden rounded-3xl border border-[#E9E1D7] bg-[#F8F5F0] shadow-sm">
                <Image
                  src="/images/salon/service-hairstylist-working.jpg"
                  alt="Professional hairstylist working with a client at B★STAR Unisex Salon"
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover"
                />
              </div>
              <div className="relative aspect-[3/4] overflow-hidden rounded-3xl border border-[#E9E1D7] bg-[#F8F5F0] mt-8 shadow-sm">
                <Image
                  src="/images/salon/salon-interior-real.jpg"
                  alt="B★STAR Unisex Salon interior floor at Stylo Plaza Battarahalli"
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Popular Services */}
      <section className="py-20 md:py-28 bg-[#F8F5F0] border-b border-[#E9E1D7]">
        <div className="max-w-[1360px] mx-auto px-6 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <span className="editorial-kicker text-[#8E6D3B] block mb-2.5">
                Signature Salon Menu
              </span>
              <h2 className="font-serif text-4xl sm:text-5xl text-[#202020] leading-[1.08]">
                Popular Services &amp; Transparent Pricing
              </h2>
              <p className="text-sm sm:text-base text-[#55514B] mt-3 leading-relaxed">
                Explore our most-requested treatments across all five B★STAR departments, priced directly from our official salon ratecard.
              </p>
            </div>

            <Link
              href="/services"
              className="inline-flex items-center gap-2 rounded-full bg-[#202020] hover:bg-[#33302B] text-[#F8F5F0] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] self-start md:self-auto transition-colors"
            >
              <span>Full Services &amp; Price Menu</span>
              <ArrowRight className="w-4 h-4 text-[#C5A46D]" />
            </Link>
          </div>

          <MotionReveal className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {POPULAR_SERVICES.map((item) => (
              <Link
                key={item.title}
                href={item.href}
                data-reveal-item
                className="luxury-card group bg-white rounded-3xl border border-[#E9E1D7] hover:border-[#C5A46D] p-7 flex flex-col justify-between shadow-sm"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8E6D3B] bg-[#F8F5F0] px-3 py-1 rounded-full">
                      {item.category}
                    </span>
                    <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8E6D3B]">
                      {item.tierLabel}
                    </span>
                  </div>
                  <h3 className="font-serif text-2xl sm:text-3xl text-[#202020] group-hover:text-[#8E6D3B] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#55514B] mt-3 leading-relaxed">
                    {item.detail}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#E9E1D7] flex items-center justify-between text-xs font-semibold uppercase tracking-[0.16em] text-[#202020]">
                  <span>Explore Category</span>
                  <span className="text-[#8E6D3B] group-hover:translate-x-1 transition-transform">
                    →
                  </span>
                </div>
              </Link>
            ))}
          </MotionReveal>
        </div>
      </section>

      {/* 4. Hair Transformations (Warm Sand Section) */}
      <section className="py-20 md:py-28 bg-[#EFE8DD] text-[#202020] border-b border-[#DDD4C8]">
        <div className="max-w-[1360px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 space-y-6">
              <span className="editorial-kicker text-[#8E6D3B] block">
                Hair Transformations
              </span>
              <h2 className="font-serif text-4xl sm:text-5xl leading-[1.08] text-[#202020]">
                Dimensional Balayage, Ammonia-Free Colour &amp; Frizz-Free Keratin
              </h2>
              <p className="text-sm sm:text-base text-[#55514B] leading-relaxed">
                From crisp ₹200 men&apos;s cuts and ₹550–₹800 women&apos;s designer haircuts to custom highlights (₹3,300), balayage, keratin smoothing (₹5,000), Smooth Straight (₹6,000), Hair Botox, and nourishing scalp spas, our stylists tailor every formula to your hair health.
              </p>

              <ul className="space-y-2.5 text-sm text-[#202020] pt-1">
                <li className="flex items-center gap-2.5">
                  <Sparkles className="w-4 h-4 text-[#8E6D3B] shrink-0" />
                  <span>Haircuts &amp; Blow-Dry Styling • Kids, Women &amp; Men</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Sparkles className="w-4 h-4 text-[#8E6D3B] shrink-0" />
                  <span>Root Touch-Up, Global Colour, Highlights &amp; Balayage</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Sparkles className="w-4 h-4 text-[#8E6D3B] shrink-0" />
                  <span>Keratin, Hair Smoothening, Re-Bonding &amp; Hair Botox</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Sparkles className="w-4 h-4 text-[#8E6D3B] shrink-0" />
                  <span>Anti-Dandruff, Hair-Fall &amp; Keratin Hair Spa Rituals</span>
                </li>
              </ul>

              <div className="pt-3 flex flex-wrap gap-3.5">
                <Link
                  href="/services/hair"
                  className="inline-flex items-center gap-2 rounded-full bg-[#202020] hover:bg-[#33302B] text-[#F8F5F0] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] transition-colors"
                >
                  <span>Explore Hair Services</span>
                  <ArrowRight className="w-4 h-4 text-[#C5A46D]" />
                </Link>
                <Link
                  href="/services/grooming"
                  className="inline-flex items-center gap-2 rounded-full border border-[#DDD4C8] bg-white hover:border-[#C5A46D] text-[#202020] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] transition-colors"
                >
                  <span>Men&apos;s Grooming</span>
                </Link>
              </div>
            </div>

            <MotionReveal className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div
                data-reveal-item
                className="luxury-card group relative aspect-[3/4] overflow-hidden rounded-3xl border border-[#DDD4C8] bg-white shadow-sm"
              >
                <Image
                  src="/images/salon/service-colour-treatment.jpg"
                  alt="Professional hair colour treatment and highlights at B★STAR Salon"
                  fill
                  quality={95}
                  sizes="(max-width: 640px) 100vw, 24vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#202020]/85 to-transparent p-4">
                  <span className="text-xs font-serif text-[#F8F5F0]">Colour &amp; Highlights</span>
                </div>
              </div>
              <div
                data-reveal-item
                className="luxury-card group relative aspect-[3/4] overflow-hidden rounded-3xl border border-[#DDD4C8] bg-white shadow-sm"
              >
                <Image
                  src="/images/salon/service-hair-smoothening.jpg"
                  alt="Hair smoothening and haircare result at B★STAR Salon"
                  fill
                  quality={95}
                  sizes="(max-width: 640px) 100vw, 24vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#202020]/85 to-transparent p-4">
                  <span className="text-xs font-serif text-[#F8F5F0]">Keratin &amp; Smoothening</span>
                </div>
              </div>
              <div
                data-reveal-item
                className="luxury-card group relative aspect-[3/4] overflow-hidden rounded-3xl border border-[#DDD4C8] bg-white shadow-sm"
              >
                <Image
                  src="/images/salon/closeup-hair-cutting.jpg"
                  alt="Precision hair cutting and styling close-up at B★STAR Salon"
                  fill
                  quality={95}
                  sizes="(max-width: 640px) 100vw, 24vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#202020]/85 to-transparent p-4">
                  <span className="text-xs font-serif text-[#F8F5F0]">Precision Cuts &amp; Styling</span>
                </div>
              </div>
            </MotionReveal>
          </div>
        </div>
      </section>

      {/* 5. Skin & Beauty Treatments + Nails & Spa */}
      <section className="py-20 md:py-28 bg-[#F8F5F0] text-[#202020]">
        <div className="max-w-[1360px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <MotionReveal className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div
                data-reveal-item
                className="luxury-card group bg-white rounded-3xl border border-[#E9E1D7] hover:border-[#C5A46D] p-3 shadow-sm"
              >
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                  <Image
                    src="/images/salon/skin-hydrafacial.jpg"
                    alt="HydraFacial and O3+ skin beauty service at B★STAR Unisex Salon"
                    fill
                    quality={95}
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>
                <div className="p-4">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8E6D3B]">
                    Clinical &amp; Botanical Skin
                  </span>
                  <h3 className="font-serif text-2xl text-[#202020] mt-1">
                    Threading, HydraFacial &amp; O3+
                  </h3>
                  <p className="text-xs text-[#55514B] mt-1.5">
                    Eyebrow threading (₹50), cleanups from ₹450, O3+ Whitening (₹3,000) &amp; 7-step HydraFacial (₹4,000).
                  </p>
                </div>
              </div>

              <div
                data-reveal-item
                className="luxury-card group bg-white rounded-3xl border border-[#E9E1D7] hover:border-[#C5A46D] p-3 shadow-sm"
              >
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                  <Image
                    src="/images/salon/nails-pedicure-spa.jpg"
                    alt="Spa pedicure, manicure and nail care at B★STAR Unisex Salon"
                    fill
                    quality={95}
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>
                <div className="p-4">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8E6D3B]">
                    Hands, Feet &amp; Essential Care
                  </span>
                  <h3 className="font-serif text-2xl text-[#202020] mt-1">
                    Waxing, Detan &amp; Spa Nails
                  </h3>
                  <p className="text-xs text-[#55514B] mt-1.5">
                    Honey/Flavour/Brazilian waxing, body detan &amp; Crystal Spa Mani-Pedi combos.
                  </p>
                </div>
              </div>
            </MotionReveal>

            <div className="lg:col-span-6 space-y-6">
              <span className="editorial-kicker text-[#8E6D3B] block">
                Skin, Beauty &amp; Nail Sanctuary
              </span>
              <h2 className="font-serif text-4xl sm:text-5xl text-[#202020] leading-[1.08]">
                Calm, Hygienic Skin Therapies &amp; Restorative Nail Care
              </h2>
              <p className="text-base text-[#55514B] leading-relaxed">
                Refresh dull, sun-exposed skin with targeted detan packs, gentle fruit or O3+ cleanups, anti-pigmentation facials, and deep-hydrating HydraFacials. Every session uses clean towels, single-use waxing strips, and gentle therapist technique.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-[#202020]">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#8E6D3B] shrink-0" />
                  <span>Facials (₹850 – ₹4,000)</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#8E6D3B] shrink-0" />
                  <span>Cleanups (₹450 – ₹1,000)</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#8E6D3B] shrink-0" />
                  <span>Threading (₹30 – ₹250) &amp; Waxing</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#8E6D3B] shrink-0" />
                  <span>Manicure, Pedicure &amp; Nail Extensions</span>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap gap-3.5">
                <Link
                  href="/services/skin"
                  className="inline-flex items-center gap-2 rounded-full bg-[#202020] hover:bg-[#33302B] text-[#F8F5F0] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] transition-colors"
                >
                  <span>Skin &amp; Beauty Services</span>
                  <ArrowRight className="w-4 h-4 text-[#C5A46D]" />
                </Link>
                <Link
                  href="/services/nails"
                  className="inline-flex items-center gap-2 rounded-full border border-[#E9E1D7] bg-white hover:border-[#C5A46D] text-[#202020] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] transition-colors"
                >
                  <span>Nails &amp; Spa</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Bridal Services (Warm Ivory & White Card Pairing) */}
      <section className="py-20 md:py-28 bg-[#EFE8DD] text-[#202020] border-t border-[#DDD4C8]">
        <div className="max-w-[1360px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 relative aspect-[4/3] overflow-hidden rounded-3xl border border-[#DDD4C8] bg-white shadow-sm">
              <Image
                src="/images/salon/service-bridal-makeup.jpg"
                alt="Elegant bridal makeup portrait at B★STAR Unisex Salon Battarahalli"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>

            <div className="lg:col-span-6 space-y-6">
              <span className="editorial-kicker text-[#8E6D3B] block">
                Bridal &amp; Occasion Artistry
              </span>
              <h2 className="font-serif text-4xl sm:text-5xl leading-[1.08] text-[#202020]">
                Complete Pre-Bridal Rituals, Wedding Makeup &amp; Saree Draping
              </h2>
              <p className="text-sm sm:text-base text-[#55514B] leading-relaxed">
                Look radiant and comfortable from Muhurtham morning through evening receptions. Our published bridal packages make wedding beauty planning straightforward and transparent.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-white rounded-2xl border border-[#E9E1D7] p-5 shadow-sm">
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#8E6D3B] font-semibold">
                    7-Service Pre-Bridal
                  </span>
                  <p className="font-serif text-3xl text-[#202020] mt-1">₹6,000</p>
                  <p className="text-xs text-[#55514B] mt-2 leading-relaxed">
                    Skin Brightening, Waxing, Hair Spa, Body Brightening, Spa Manicure, Spa Pedicure &amp; Hair Wash Blow Dry.
                  </p>
                </div>

                <div className="bg-white rounded-2xl border border-[#E9E1D7] p-5 shadow-sm">
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#8E6D3B] font-semibold">
                    Wedding Day Bridal Package
                  </span>
                  <p className="font-serif text-3xl text-[#202020] mt-1">₹8,000</p>
                  <p className="text-xs text-[#55514B] mt-2 leading-relaxed">
                    Complete Bridal Make Up, Traditional or Contemporary Hair Styling &amp; Saree Draping.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4 text-xs text-[#202020]">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#8E6D3B]" />
                  Party Makeup: ₹2,500
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#8E6D3B]" />
                  Light Occasion Makeup: ₹1,500
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#8E6D3B]" />
                  Saree Draping: From ₹500
                </span>
              </div>

              <div className="pt-2">
                <Link
                  href="/services/bridal"
                  className="inline-flex items-center gap-2 rounded-full bg-[#202020] hover:bg-[#33302B] text-[#F8F5F0] px-8 py-4 text-xs font-semibold uppercase tracking-[0.18em] transition-colors"
                >
                  <span>Explore Bridal &amp; Makeup</span>
                  <ArrowRight className="w-4 h-4 text-[#C5A46D]" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Genuine Product Showcase */}
      <ProductShowcaseSection showFullPageLink={true} />

      {/* 8. Genuine Customer Reviews */}
      <ReviewsShowcase limit={6} showViewAllLink={true} />

      {/* 9. Location & Opening Hours */}
      <LocationSection />

      {/* 10. Appointment Booking Section */}
      <section
        id="book-appointment"
        className="py-20 md:py-28 bg-white border-t border-[#E9E1D7]"
      >
        <div className="max-w-[1160px] mx-auto px-6 lg:px-12">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="editorial-kicker text-[#8E6D3B] block mb-2.5">
              Easy Appointment Scheduling
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl text-[#202020] leading-[1.08]">
              Book Your B<span className="text-[#8E6D3B]">★</span>STAR Salon Visit
            </h2>
            <p className="text-sm sm:text-base text-[#55514B] mt-3">
              Choose your service and preferred timing below, message us on WhatsApp, or call +91 99029 49549.
            </p>
          </div>

          <AppointmentBookingForm />
        </div>
      </section>

      {/* 11. Natural GEO Q&A */}
      <FAQSection
        faqs={siteConfig.generalFaqs}
        eyebrow="Questions & Salon Information"
        heading="Everything You Need to Know Before Visiting"
      />
    </>
  );
}
