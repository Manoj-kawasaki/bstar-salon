"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { MapPin, ZoomIn } from "lucide-react";
import { siteConfig } from "@/config/site";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import BookingCTA from "@/components/BookingCTA";

export default function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [lightboxItem, setLightboxItem] = useState<
    (typeof siteConfig.gallery)[number] | null
  >(null);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(siteConfig.gallery.map((g) => g.category)));
    return ["All", ...unique];
  }, []);

  const filteredItems = useMemo(() => {
    if (selectedCategory === "All") return siteConfig.gallery;
    return siteConfig.gallery.filter((g) => g.category === selectedCategory);
  }, [selectedCategory]);

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://bstarsalon.com/" },
      { "@type": "ListItem", position: 2, name: "Gallery", item: "https://bstarsalon.com/gallery" },
    ],
  };

  return (
    <div className="bg-[#F8F5F0] text-[#202020]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* Page Header */}
      <section className="bg-[#F8F5F0] text-[#202020] pt-32 pb-16 md:pt-40 md:pb-20 border-b border-[#E9E1D7]">
        <div className="max-w-[1360px] mx-auto px-6 lg:px-12">
          <span className="editorial-kicker text-[#8E6D3B] block mb-3">
            Salon Interior &amp; Styling Portfolio
          </span>
          <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl leading-[1.05] max-w-4xl">
            Inside B<span className="text-[#8E6D3B]">★</span>STAR &amp; Our Salon Work
          </h1>
          <p className="text-base sm:text-xl text-[#55514B] max-w-2xl mt-5 leading-relaxed">
            Step inside our actual Stylo Plaza salon on TC Palya Main Road and browse hair, skin, grooming, nail, and bridal styling showcases.
          </p>
        </div>
      </section>

      {/* Featured Genuine Salon Interior Spotlight */}
      <section className="py-16 md:py-24 bg-white border-b border-[#E9E1D7]">
        <div className="max-w-[1360px] mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6">
            <div className="relative aspect-[4/4.2] w-full overflow-hidden rounded-3xl border border-[#E9E1D7] bg-[#F8F5F0] p-2 shadow-sm">
              <div className="relative w-full h-full overflow-hidden rounded-2xl">
                <Image
                  src="/images/salon/salon-interior-real.jpg"
                  alt="Genuine photograph of the B★STAR Unisex Salon interior overlooking TC Palya Main Road at Stylo Plaza Building, Battarahalli"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-5">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#F8F5F0] border border-[#E9E1D7] text-[#8E6D3B] text-[11px] font-semibold uppercase tracking-[0.18em] px-4 py-1.5">
              <MapPin className="w-3.5 h-3.5" />
              <span>Actual B★STAR Salon Environment</span>
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl text-[#202020] leading-[1.08]">
              Our First-Floor Studio at Stylo Plaza Building
            </h2>
            <p className="text-base text-[#55514B] leading-relaxed">
              This is our actual salon floor on TC Palya Main Road, Battarahalli—featuring full-height styling mirrors, hydraulic salon chairs, linear architectural ceiling lighting, air-conditioning, and natural daylight overlooking Anandapura Bus Stop.
            </p>
            <p className="text-sm text-[#55514B] leading-relaxed">
              We never substitute fabricated rooms for our real workspace—what you see here is the exact welcoming environment where our team serves guests every day from 9:00 AM to 9:00 PM.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                href="/book"
                className="rounded-full bg-[#202020] hover:bg-[#33302B] text-[#F8F5F0] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] transition-colors"
              >
                Book Your Visit
              </Link>
              <Link
                href="/contact"
                className="rounded-full border border-[#E9E1D7] bg-[#F8F5F0] hover:border-[#C5A46D] text-[#202020] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] transition-colors"
              >
                Directions &amp; Landmarks
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Filterable Gallery Grid */}
      <section className="py-20 md:py-28">
        <div className="max-w-[1360px] mx-auto px-6 lg:px-12 space-y-10">
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter gallery by category">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={selectedCategory === cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2.5 rounded-full text-xs font-semibold uppercase tracking-[0.16em] transition-colors cursor-pointer ${
                  selectedCategory === cat
                    ? "bg-[#202020] text-[#F8F5F0]"
                    : "bg-white border border-[#E9E1D7] text-[#55514B] hover:text-[#202020]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxItem(item)}
                className="group text-left bg-white rounded-3xl border border-[#E9E1D7] hover:border-[#C5A46D] overflow-hidden flex flex-col shadow-sm transition-all cursor-pointer"
              >
                <div className="relative aspect-[4/4.3] w-full overflow-hidden bg-[#EFE8DD]">
                  <Image
                    src={item.image}
                    alt={`${item.title} — B★STAR Unisex Salon Bengaluru`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 right-3 rounded-full bg-[#202020]/80 text-[#F8F5F0] p-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <ZoomIn className="w-4 h-4 text-[#C5A46D]" />
                  </span>
                </div>

                <div className="p-5">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8E6D3B]">
                    {item.category}
                  </span>
                  <h3 className="font-serif text-2xl text-[#202020] mt-1">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#55514B] mt-1.5 leading-relaxed">
                    {item.caption}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Accessible Lightbox Dialog */}
      <Dialog
        open={Boolean(lightboxItem)}
        onOpenChange={(open) => {
          if (!open) setLightboxItem(null);
        }}
      >
        <DialogContent>
          {lightboxItem && (
            <>
              <DialogHeader>
                <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8E6D3B]">
                  {lightboxItem.category}
                </span>
                <DialogTitle>{lightboxItem.title}</DialogTitle>
                <DialogDescription>{lightboxItem.caption}</DialogDescription>
              </DialogHeader>
              <div className="relative aspect-[4/4.2] w-full overflow-hidden rounded-2xl bg-[#EFE8DD] mt-3">
                <Image
                  src={lightboxItem.image}
                  alt={lightboxItem.title}
                  fill
                  sizes="(max-width: 768px) 95vw, 640px"
                  className="object-contain"
                />
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      <BookingCTA />
    </div>
  );
}
