"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ShieldCheck, Sparkles, ArrowRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { siteConfig } from "@/config/site";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function ProductShowcaseSection({
  showFullPageLink = false,
}: {
  showFullPageLink?: boolean;
}) {
  const [selectedId, setSelectedId] = useState(siteConfig.salonProducts[0].id);
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          "[data-product-reveal]",
          { y: 22, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            stagger: 0.08,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 82%",
              once: true,
            },
          }
        );
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      className="py-20 md:py-28 bg-white border-t border-b border-[#E9E1D7]"
    >
      <div className="max-w-[1360px] mx-auto px-6 lg:px-12">
        <div
          data-product-reveal
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
        >
          <div className="max-w-2xl">
            <span className="editorial-kicker text-[#8E6D3B] block mb-2.5">
              Professional Salon Haircare Showcase
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl text-[#202020] leading-[1.08]">
              Genuine Formulations Featured at B<span className="text-[#8E6D3B]">★</span>STAR
            </h2>
            <p className="text-sm sm:text-base text-[#55514B] mt-3 leading-relaxed">
              Inspect the front and back packaging of professional haircare products featured in our salon care routine. Packaging, brand names, and net volumes are presented authentically as supplied.
            </p>
          </div>

          <div className="inline-flex items-center gap-2 rounded-full border border-[#E9E1D7] bg-[#F8F5F0] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8E6D3B] self-start md:self-auto">
            <ShieldCheck className="w-4 h-4 text-[#8E6D3B]" />
            <span>Authentic Front &amp; Back Packaging</span>
          </div>
        </div>

        {/* All Products Displayed Cleanly + Interactive Tab Focus */}
        <Tabs value={selectedId} onValueChange={setSelectedId} className="w-full">
          <TabsList aria-label="Select haircare product" data-product-reveal>
            {siteConfig.salonProducts.map((prod) => (
              <TabsTrigger key={prod.id} value={prod.id}>
                {prod.brand} ({prod.size})
              </TabsTrigger>
            ))}
          </TabsList>

          {siteConfig.salonProducts.map((product) => (
            <TabsContent key={product.id} value={product.id}>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start pt-2">
                {/* Front & Back Genuine Product Photographs */}
                <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <figure className="luxury-card bg-[#F8F5F0] rounded-3xl border border-[#E9E1D7] hover:border-[#C5A46D] p-4 group transition-all duration-300">
                    <div className="relative aspect-square w-full overflow-hidden rounded-2xl bg-[#EFE7D6]">
                      <Image
                        src={product.frontImage}
                        alt={product.frontAlt}
                        fill
                        quality={95}
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-contain transition-transform duration-500 ease-out group-hover:scale-105"
                      />
                      <span className="absolute top-3 left-3 rounded-full bg-[#202020] text-[#F8F5F0] text-[10px] font-semibold uppercase tracking-[0.18em] px-3 py-1 shadow-sm">
                        Front View
                      </span>
                    </div>
                    <figcaption className="pt-3.5 flex items-center justify-between text-xs text-[#55514B]">
                      <span className="font-semibold text-[#202020]">Original Front Packaging</span>
                      <span>{product.size}</span>
                    </figcaption>
                  </figure>

                  <figure className="luxury-card bg-[#F8F5F0] rounded-3xl border border-[#E9E1D7] hover:border-[#C5A46D] p-4 group transition-all duration-300">
                    <div className="relative aspect-square w-full overflow-hidden rounded-2xl bg-[#EFE7D6]">
                      <Image
                        src={product.backImage}
                        alt={product.backAlt}
                        fill
                        quality={95}
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-contain transition-transform duration-500 ease-out group-hover:scale-105"
                      />
                      <span className="absolute top-3 left-3 rounded-full bg-[#202020] text-[#DFC69B] text-[10px] font-semibold uppercase tracking-[0.18em] px-3 py-1 shadow-sm">
                        Back View
                      </span>
                    </div>
                    <figcaption className="pt-3.5 flex items-center justify-between text-xs text-[#55514B]">
                      <span className="font-semibold text-[#202020]">Original Back Packaging</span>
                      <span>{product.size}</span>
                    </figcaption>
                  </figure>
                </div>

                {/* Product Identity & Salon Authenticity Card */}
                <div className="lg:col-span-4 bg-[#F8F5F0] rounded-3xl border border-[#E9E1D7] p-6 sm:p-8 space-y-6 shadow-sm">
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8E6D3B]">
                      {product.brand}
                    </span>
                    <h3 className="font-serif text-3xl text-[#202020] mt-1.5 leading-snug">
                      {product.name}
                    </h3>
                    <p className="text-sm font-medium text-[#55514B] mt-1">
                      {product.subtitle}
                    </p>
                  </div>

                  <div className="border-t border-b border-[#E9E1D7] py-4 flex items-center justify-between text-sm">
                    <span className="uppercase tracking-[0.16em] text-xs font-semibold text-[#55514B]">
                      Net Content
                    </span>
                    <span className="font-serif text-2xl font-semibold text-[#202020]">
                      {product.size}
                    </span>
                  </div>

                  <p className="text-sm text-[#55514B] leading-relaxed">
                    {product.salonUsageNote}
                  </p>

                  <div className="rounded-2xl bg-white border border-[#E9E1D7] p-4 space-y-2">
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#8E6D3B]">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>In-Salon Care Guidance</span>
                    </div>
                    <p className="text-xs text-[#55514B] leading-relaxed">
                      Ask your B★STAR stylist during your wash or hair spa appointment about how this formulation fits your hair texture.
                    </p>
                  </div>

                  {showFullPageLink && (
                    <Link
                      href="/products"
                      className="group/btn inline-flex items-center justify-center gap-2 w-full rounded-full bg-[#202020] hover:bg-[#33302B] text-[#F8F5F0] text-xs font-semibold uppercase tracking-[0.18em] px-6 py-3.5 transition-all duration-300 shadow-sm hover:shadow-md"
                    >
                      <span>View Full Product Showcase</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#C5A46D] transition-transform duration-300 group-hover/btn:translate-x-1" />
                    </Link>
                  )}
                </div>
              </div>
            </TabsContent>
          ))}
        </Tabs>

        {/* Side-by-Side Quick Reference Cards So Both Products Are Always Visible Without Clicking */}
        <div
          data-product-reveal
          className="mt-12 pt-10 border-t border-[#E9E1D7] grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {siteConfig.salonProducts.map((prod) => (
            <button
              key={prod.id}
              type="button"
              onClick={() => setSelectedId(prod.id)}
              className={`text-left flex flex-col sm:flex-row items-center gap-5 rounded-2xl border p-5 transition-all duration-300 cursor-pointer ${
                selectedId === prod.id
                  ? "bg-white border-[#C5A46D] shadow-sm"
                  : "bg-[#F8F5F0] border-[#E9E1D7] hover:border-[#C5A46D]/60"
              }`}
            >
              <div className="flex items-center gap-2 shrink-0">
                <div className="relative w-20 h-20 rounded-xl overflow-hidden bg-[#EFE7D6] border border-[#E9E1D7]">
                  <Image
                    src={prod.frontImage}
                    alt={prod.frontAlt}
                    fill
                    quality={95}
                    sizes="80px"
                    className="object-contain"
                  />
                </div>
                <div className="relative w-20 h-20 rounded-xl overflow-hidden bg-[#EFE7D6] border border-[#E9E1D7]">
                  <Image
                    src={prod.backImage}
                    alt={prod.backAlt}
                    fill
                    quality={95}
                    sizes="80px"
                    className="object-contain"
                  />
                </div>
              </div>
              <div className="text-center sm:text-left">
                <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8E6D3B]">
                  {prod.brand} • {prod.size}
                </span>
                <h4 className="font-serif text-xl text-[#202020] mt-0.5">{prod.name}</h4>
                <p className="text-xs text-[#55514B] mt-1">{prod.subtitle}</p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
