import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Calendar, MessageCircle } from "lucide-react";
import { siteConfig } from "@/config/site";
import ProductShowcaseSection from "@/components/ProductShowcaseSection";
import BookingCTA from "@/components/BookingCTA";

export const metadata: Metadata = {
  title:
    "Product Showcase | Bio'Keratin & Godrej Professional Haircare | B★STAR Salon",
  description:
    "Explore genuine professional haircare products featured at B★STAR Unisex Salon, Battarahalli, Bengaluru: Bio'Keratin Premium Shampoo (Keratin & Argan Oil, 300 ml) and Godrej Professional ProBio Honey Moisture Leave-In Spray Conditioner (110 ml).",
  alternates: {
    canonical: "https://bstarsalon.com/products",
  },
  openGraph: {
    title: "Product Showcase | B★STAR Unisex Salon Bengaluru",
    description:
      "Front and back packaging showcase of Bio'Keratin Premium Shampoo (300 ml) and Godrej Professional ProBio Honey Moisture Leave-In Spray Conditioner (110 ml) at B★STAR Salon.",
    url: "https://bstarsalon.com/products",
    type: "website",
    images: [
      {
        url: "https://bstarsalon.com/images/products/biokeratin-shampoo-front.jpg",
        width: 1024,
        height: 1024,
        alt: "Bio'Keratin Premium Shampoo Keratin & Argan Oil 300 ml at B★STAR Unisex Salon",
      },
    ],
  },
};

export default function ProductShowcasePage() {
  const pageSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://bstarsalon.com/" },
          {
            "@type": "ListItem",
            position: 2,
            name: "Product Showcase",
            item: "https://bstarsalon.com/products",
          },
        ],
      },
      {
        "@type": "ItemList",
        name: "Professional Haircare Featured at B★STAR Unisex Salon",
        itemListElement: siteConfig.salonProducts.map((prod, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          item: {
            "@type": "Product",
            name: `${prod.name} (${prod.size})`,
            brand: {
              "@type": "Brand",
              name: prod.brand,
            },
            image: [
              `https://bstarsalon.com${prod.frontImage}`,
              `https://bstarsalon.com${prod.backImage}`,
            ],
            description: `${prod.name} — ${prod.subtitle}, Net Content ${prod.size}.`,
          },
        })),
      },
    ],
  };

  return (
    <div className="bg-[#F8F5F0] text-[#202020]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema) }}
      />

      {/* Hero Header */}
      <section className="bg-[#F8F5F0] text-[#202020] pt-32 pb-16 md:pt-40 md:pb-20 border-b border-[#E9E1D7]">
        <div className="max-w-[1360px] mx-auto px-6 lg:px-12">
          <span className="editorial-kicker text-[#8E6D3B] block mb-3">
            Salon Haircare Showcase
          </span>
          <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl leading-[1.05] max-w-4xl">
            Professional Haircare Featured at B<span className="text-[#8E6D3B]">★</span>STAR
          </h1>
          <p className="text-base sm:text-xl text-[#55514B] max-w-2xl mt-5 leading-relaxed">
            View the genuine front and back packaging of professional shampoo and leave-in conditioning formulations showcased at our Battarahalli salon.
          </p>
        </div>
      </section>

      {/* Interactive Showcase + Studio Render */}
      <ProductShowcaseSection showFullPageLink={false} />

      {/* Dedicated Full-Resolution Side-by-Side Front & Back Showcase */}
      <section className="py-20 md:py-28 bg-[#F8F5F0]">
        <div className="max-w-[1360px] mx-auto px-6 lg:px-12 space-y-16">
          {siteConfig.salonProducts.map((product, index) => (
            <article
              key={product.id}
              className="bg-white rounded-3xl border border-[#E9E1D7] p-6 sm:p-10 lg:p-12 space-y-8 shadow-sm"
            >
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#E9E1D7] pb-6">
                <div>
                  <span className="editorial-kicker text-[#8E6D3B] block mb-1.5">
                    Product 0{index + 1} • {product.brand}
                  </span>
                  <h2 className="font-serif text-3xl sm:text-4xl text-[#202020]">
                    {product.name}
                  </h2>
                  <p className="text-sm sm:text-base text-[#55514B] mt-1">
                    {product.subtitle}
                  </p>
                </div>

                <div className="bg-[#F8F5F0] rounded-2xl border border-[#E9E1D7] text-[#202020] px-5 py-3 self-start md:self-auto">
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#8E6D3B] font-semibold block">
                    Net Volume
                  </span>
                  <span className="font-serif text-2xl font-semibold">{product.size}</span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <figure className="space-y-3">
                  <div className="relative aspect-square w-full overflow-hidden rounded-2xl bg-[#EFE7D6] border border-[#E9E1D7]">
                    <Image
                      src={product.frontImage}
                      alt={product.frontAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 45vw"
                      className="object-contain"
                    />
                  </div>
                  <figcaption className="text-xs font-semibold uppercase tracking-[0.16em] text-[#202020] flex items-center justify-between">
                    <span>Front Packaging — {product.name}</span>
                    <span className="text-[#8E6D3B]">{product.size}</span>
                  </figcaption>
                </figure>

                <figure className="space-y-3">
                  <div className="relative aspect-square w-full overflow-hidden rounded-2xl bg-[#EFE7D6] border border-[#E9E1D7]">
                    <Image
                      src={product.backImage}
                      alt={product.backAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 45vw"
                      className="object-contain"
                    />
                  </div>
                  <figcaption className="text-xs font-semibold uppercase tracking-[0.16em] text-[#202020] flex items-center justify-between">
                    <span>Back Label — {product.name}</span>
                    <span className="text-[#8E6D3B]">{product.size}</span>
                  </figcaption>
                </figure>
              </div>

              <div className="bg-[#F8F5F0] rounded-2xl border border-[#E9E1D7] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-sm text-[#55514B] leading-relaxed">
                  {product.salonUsageNote}
                </p>
                <div className="flex flex-wrap gap-3 shrink-0">
                  <Link
                    href="/book?service=Hair%20Services"
                    className="inline-flex items-center gap-2 rounded-full bg-[#202020] text-[#F8F5F0] px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em]"
                  >
                    <Calendar className="w-3.5 h-3.5 text-[#C5A46D]" />
                    <span>Book Hair Care</span>
                  </Link>
                  <a
                    href={siteConfig.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-[#E9E1D7] bg-white text-[#202020] px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em]"
                  >
                    <MessageCircle className="w-3.5 h-3.5 text-[#8E6D3B]" />
                    <span>Enquire at Salon</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <BookingCTA />
    </div>
  );
}
