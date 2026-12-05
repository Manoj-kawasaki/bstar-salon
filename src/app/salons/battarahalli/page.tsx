import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { MapPin, Phone, MessageCircle, Clock, Calendar, ArrowRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import FAQSection from "@/components/FAQSection";
import BookingCTA from "@/components/BookingCTA";

export const metadata: Metadata = {
  title:
    "Unisex Salon in Battarahalli, Bengaluru (560036) | B★STAR Unisex Salon",
  description:
    "Visit B★STAR Unisex Salon in Battarahalli, Bengaluru 560036 (Stylo Plaza Building, above Krishna Sagar Hotel, next to Kanti Sweets). Haircuts, balayage, keratin (₹5,000), HydraFacial (₹4,000), men's grooming (₹200) & bridal makeup (₹8,000).",
  alternates: {
    canonical: "https://bstarsalon.com/salons/battarahalli",
  },
  openGraph: {
    title: "Unisex Salon in Battarahalli, Bengaluru | B★STAR Unisex Salon",
    description:
      "Serving Battarahalli 560036 since 2007 at Stylo Plaza Building, TC Palya Main Road. Open daily 9:00 AM – 9:00 PM.",
    url: "https://bstarsalon.com/salons/battarahalli",
    type: "website",
    images: [
      {
        url: "https://bstarsalon.com/images/bstar-salon-interior-enhanced.jpg",
        width: 906,
        height: 1023,
        alt: "B★STAR Unisex Salon in Battarahalli, Bengaluru",
      },
    ],
  },
};

const BATTARAHALLI_FAQS = [
  {
    question: "Where in Battarahalli is B★STAR Unisex Salon located?",
    answer:
      "We are on the first floor at No. 140, Stylo Plaza Building, above Krishna Sagar Hotel and next to Kanti Sweets, right at Anandapura Bus Stop on TC Palya Main Road, Battarahalli, Bengaluru 560036.",
  },
  {
    question: "What are the popular hair, facial, and bridal prices at B★STAR Battarahalli?",
    answer:
      "Men's Haircuts are ₹200, Women's Basic Haircuts start at ₹550, Global Hair Color starts at ₹2,600, Keratin Treatment is ₹5,000–₹6,000, Cleanups start at ₹450, HydraFacial and O3+ Bridal Facials are ₹4,000, Pre-Bridal Packages are ₹6,000, and Bridal Makeup with Hair & Saree Draping is ₹8,000.",
  },
  {
    question: "Is B★STAR Salon open on Sundays in Battarahalli?",
    answer:
      "Yes, we are open Monday to Sunday from 9:00 AM to 9:00 PM.",
  },
];

export default function BattarahalliSalonPage() {
  const pageSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://bstarsalon.com/" },
      { "@type": "ListItem", position: 2, name: "Battarahalli", item: "https://bstarsalon.com/salons/battarahalli" },
    ],
  };

  return (
    <div className="bg-[#F8F5F0] text-[#202020]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema) }}
      />

      <section className="bg-[#F8F5F0] text-[#202020] pt-32 pb-16 md:pt-40 md:pb-24 border-b border-[#E9E1D7]">
        <div className="max-w-[1360px] mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <span className="editorial-kicker text-[#8E6D3B] block">
              Battarahalli • Bengaluru 560036
            </span>
            <h1 className="font-serif text-4xl sm:text-6xl leading-[1.06]">
              B<span className="text-[#8E6D3B]">★</span>STAR Unisex Salon in Battarahalli
            </h1>
            <p className="text-base sm:text-lg text-[#55514B] leading-relaxed max-w-2xl">
              Serving Battarahalli and nearby KR Puram &amp; Medahalli residents since 2007 from Stylo Plaza Building—above Krishna Sagar Hotel and next to Kanti Sweets.
            </p>
            <div className="flex flex-wrap gap-3.5 pt-2">
              <Link
                href="/book"
                className="inline-flex items-center gap-2 rounded-full bg-[#202020] hover:bg-[#33302B] text-[#F8F5F0] px-7 py-4 text-xs font-semibold uppercase tracking-[0.18em]"
              >
                <Calendar className="w-4 h-4 text-[#C5A46D]" />
                <span>Book Appointment</span>
              </Link>
              <a
                href={siteConfig.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#C5A46D] hover:bg-[#B89458] text-[#202020] px-6 py-4 text-xs font-semibold uppercase tracking-[0.18em]"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Salon</span>
              </a>
              <a
                href={`tel:${siteConfig.phoneRaw}`}
                className="inline-flex items-center gap-2 rounded-full border border-[#E9E1D7] bg-white hover:border-[#C5A46D] text-[#202020] px-6 py-4 text-xs font-semibold uppercase tracking-[0.18em]"
              >
                <Phone className="w-4 h-4 text-[#8E6D3B]" />
                <span>{siteConfig.phone}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 relative aspect-[4/4.2] overflow-hidden rounded-3xl border border-[#E9E1D7] bg-white p-2 shadow-sm">
            <div className="relative w-full h-full overflow-hidden rounded-2xl">
              <Image
                src="/images/salon/salon-interior-real.jpg"
                alt="Interior of B★STAR Unisex Salon in Battarahalli, Bengaluru"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-24">
        <div className="max-w-[1360px] mx-auto px-6 lg:px-12 space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {siteConfig.categories.map((cat) => (
              <Link
                key={cat.slug}
                href={`/services/${cat.slug}`}
                className="bg-white rounded-3xl border border-[#E9E1D7] hover:border-[#C5A46D] p-7 flex flex-col justify-between shadow-sm transition-colors"
              >
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8E6D3B]">
                    Department {cat.number}
                  </span>
                  <h2 className="font-serif text-3xl text-[#202020] mt-1">{cat.title}</h2>
                  <p className="text-sm text-[#55514B] mt-2 leading-relaxed">{cat.shortDesc}</p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#202020] mt-6 pt-4 border-t border-[#E9E1D7]">
                  <span>View Services &amp; Prices</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#8E6D3B]" />
                </span>
              </Link>
            ))}

            <Link
              href="/services"
              className="bg-[#EFE8DD] text-[#202020] rounded-3xl border border-[#DDD4C8] p-7 flex flex-col justify-between shadow-sm"
            >
              <div>
                <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8E6D3B]">
                  Complete Tariff
                </span>
                <h2 className="font-serif text-3xl mt-1">Full Services &amp; Price Menu</h2>
                <p className="text-sm text-[#55514B] mt-2 leading-relaxed">
                  Compare every haircut, colour, facial, waxing, pedicure, and bridal package rate.
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#202020] mt-6 pt-4 border-t border-[#DDD4C8]">
                <span>Open Full Menu</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#8E6D3B]" />
              </span>
            </Link>
          </div>

          <div className="bg-white rounded-3xl border border-[#E9E1D7] p-7 grid grid-cols-1 md:grid-cols-2 gap-6 shadow-sm">
            <div className="flex items-start gap-3.5">
              <MapPin className="w-5 h-5 text-[#8E6D3B] shrink-0 mt-1" />
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8E6D3B]">
                  Exact Battarahalli Address
                </h3>
                <p className="text-sm text-[#202020] mt-1 leading-relaxed">
                  {siteConfig.location.fullAddress}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3.5">
              <Clock className="w-5 h-5 text-[#8E6D3B] shrink-0 mt-1" />
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8E6D3B]">
                  Salon Timings
                </h3>
                <p className="text-sm text-[#202020] mt-1">{siteConfig.location.hours}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <FAQSection
        faqs={BATTARAHALLI_FAQS}
        eyebrow="Battarahalli Salon Guide"
        heading="Visiting B★STAR in Battarahalli"
      />

      <BookingCTA />
    </div>
  );
}
