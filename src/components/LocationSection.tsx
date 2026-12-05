import React from "react";
import Link from "next/link";
import { MapPin, Clock, Phone, MessageCircle, Navigation, CheckCircle2 } from "lucide-react";
import { siteConfig } from "@/config/site";

export default function LocationSection() {
  return (
    <section
      id="location"
      className="py-20 md:py-28 bg-[#F8F5F0] text-[#202020] border-t border-[#E9E1D7]"
    >
      <div className="max-w-[1360px] mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Verified GBP Address & Hours */}
          <div className="lg:col-span-6 space-y-8">
            <div>
              <span className="editorial-kicker text-[#8E6D3B] block mb-2.5">
                Location &amp; Opening Hours
              </span>
              <h2 className="font-serif text-4xl sm:text-5xl text-[#202020] leading-[1.08]">
                Visit B<span className="text-[#8E6D3B]">★</span>STAR on TC Palya Main Road
              </h2>
              <p className="text-sm sm:text-base text-[#55514B] mt-3 leading-relaxed">
                Easy to spot right at Anandapura Bus Stop—above Krishna Sagar Hotel and next to Kanti Sweets in Battarahalli.
              </p>
            </div>

            <div className="bg-white rounded-3xl border border-[#E9E1D7] p-6 sm:p-8 space-y-6 shadow-sm">
              <div className="flex items-start gap-4">
                <MapPin className="w-5 h-5 text-[#8E6D3B] shrink-0 mt-1" />
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8E6D3B]">
                    Salon Address
                  </h3>
                  <p className="font-serif text-2xl text-[#202020] mt-1 leading-snug">
                    {siteConfig.location.fullAddress}
                  </p>
                  <p className="text-xs text-[#55514B] mt-1.5">
                    Google Plus Code: {siteConfig.location.plusCode}
                  </p>
                </div>
              </div>

              <div className="border-t border-[#E9E1D7] pt-5 flex items-start gap-4">
                <Clock className="w-5 h-5 text-[#8E6D3B] shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8E6D3B]">
                    Opening Hours
                  </h3>
                  <p className="font-serif text-2xl text-[#202020] mt-1">
                    {siteConfig.location.hours}
                  </p>
                  <p className="text-xs text-[#55514B] mt-1">
                    Open all 7 days including weekends and public holidays.
                  </p>
                </div>
              </div>

              <div className="border-t border-[#E9E1D7] pt-5 flex flex-wrap gap-3">
                <a
                  href={siteConfig.location.mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#202020] hover:bg-[#33302B] text-[#F8F5F0] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] transition-colors"
                >
                  <Navigation className="w-4 h-4 text-[#C5A46D]" />
                  <span>Google Maps Directions</span>
                </a>
                <a
                  href={`tel:${siteConfig.phoneRaw}`}
                  className="inline-flex items-center gap-2 rounded-full border border-[#E9E1D7] bg-[#F8F5F0] hover:border-[#C5A46D] text-[#202020] px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#8E6D3B]" />
                  <span>{siteConfig.phone}</span>
                </a>
                <a
                  href={siteConfig.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#C5A46D] hover:bg-[#B89458] text-[#202020] px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-[#55514B]">
              {siteConfig.paymentsAndAmenities.amenities.map((item) => (
                <div key={item} className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#8E6D3B] shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Interactive Map & Neighbourhood Coverage */}
          <div className="lg:col-span-6 space-y-6">
            <div className="bg-white rounded-3xl border border-[#E9E1D7] p-3 shadow-sm">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#E9E1D7]">
                <iframe
                  title="B★STAR Unisex Salon Google Map Location — Stylo Plaza, TC Palya Main Road, Battarahalli"
                  src={siteConfig.location.mapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full border-0"
                />
              </div>
            </div>

            <div id="neighborhoods" className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {siteConfig.coreServiceAreas.map((area) => (
                <Link
                  key={area.name}
                  href={area.href}
                  className="block bg-white rounded-2xl border border-[#E9E1D7] hover:border-[#C5A46D] p-4 transition-colors shadow-sm"
                >
                  <div className="flex items-center justify-between">
                    <h3 className="font-serif text-xl font-semibold text-[#202020]">
                      {area.name}
                    </h3>
                    <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8E6D3B]">
                      {area.pincode}
                    </span>
                  </div>
                  <p className="text-xs text-[#55514B] mt-1.5 leading-relaxed">
                    {area.summary}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
