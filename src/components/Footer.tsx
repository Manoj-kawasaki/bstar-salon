import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Phone, MapPin, Clock, MessageCircle, Calendar, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import MotionReveal from "@/components/MotionReveal";

export default function Footer() {
  return (
    <footer className="bg-[#EFE8DD] text-[#202020] border-t border-[#DDD4C8]">
      <MotionReveal className="max-w-[1440px] mx-auto px-6 lg:px-12 py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8">
          {/* Column 1: Brand & Address */}
          <div className="lg:col-span-4 space-y-6">
            <Link href="/" className="inline-flex items-center gap-3.5 group">
              <div className="relative w-14 h-14 bg-black rounded-xl overflow-hidden border border-[#C5A46D]/45 shrink-0 shadow-sm">
                <Image
                  src="/images/bstar-logo.png"
                  alt="B★STAR Unisex Salon official logo"
                  fill
                  sizes="56px"
                  className="object-contain p-0.5"
                />
              </div>
              <div>
                <span className="block font-serif text-2xl font-semibold tracking-[0.06em] text-[#202020] leading-none">
                  B<span className="text-[#8E6D3B]">★</span>STAR
                </span>
                <span className="block text-[10px] uppercase tracking-[0.2em] text-[#8E6D3B] font-semibold mt-1.5">
                  Unisex Salon • Est. 2007
                </span>
              </div>
            </Link>

            <p className="text-sm text-[#55514B] leading-relaxed max-w-sm">
              Personalised hair, skin, men&apos;s grooming, nails, spa, and bridal makeup in a calm, hygienic salon setting on TC Palya Main Road, Battarahalli.
            </p>

            <div className="space-y-3 text-sm text-[#202020]/85 pt-1">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#8E6D3B] shrink-0 mt-1" />
                <span>{siteConfig.location.fullAddress}</span>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="w-4 h-4 text-[#8E6D3B] shrink-0" />
                <span>{siteConfig.location.hours}</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#8E6D3B] shrink-0" />
                <a
                  href={`tel:${siteConfig.phoneRaw}`}
                  className="hover:text-[#8E6D3B] transition-colors font-semibold"
                >
                  {siteConfig.phone}
                </a>
              </div>
            </div>
          </div>

          {/* Column 2: Services */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8E6D3B]">
              Salon Services
            </h2>
            <ul className="space-y-2.5 text-sm text-[#202020]/80">
              <li>
                <Link href="/services/hair" className="hover:text-[#8E6D3B] transition-colors">
                  Hair Services
                </Link>
              </li>
              <li>
                <Link href="/services/skin" className="hover:text-[#8E6D3B] transition-colors">
                  Skin and Beauty Services
                </Link>
              </li>
              <li>
                <Link href="/services/grooming" className="hover:text-[#8E6D3B] transition-colors">
                  Men&apos;s Grooming
                </Link>
              </li>
              <li>
                <Link href="/services/nails" className="hover:text-[#8E6D3B] transition-colors">
                  Nails and Spa
                </Link>
              </li>
              <li>
                <Link href="/services/bridal" className="hover:text-[#8E6D3B] transition-colors">
                  Bridal and Makeup
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-[#8E6D3B] transition-colors font-semibold text-[#202020]">
                  Services and Price Menu →
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Explore B★STAR */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8E6D3B]">
              Explore
            </h2>
            <ul className="space-y-2.5 text-sm text-[#202020]/80">
              <li>
                <Link href="/" className="hover:text-[#8E6D3B] transition-colors">
                  Homepage
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[#8E6D3B] transition-colors">
                  About B★STAR
                </Link>
              </li>
              <li>
                <Link href="/products" className="hover:text-[#8E6D3B] transition-colors">
                  Product Showcase
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-[#8E6D3B] transition-colors">
                  Salon Gallery
                </Link>
              </li>
              <li>
                <Link href="/reviews" className="hover:text-[#8E6D3B] transition-colors">
                  Customer Reviews
                </Link>
              </li>
              <li>
                <Link href="/book" className="hover:text-[#8E6D3B] transition-colors">
                  Book Appointment
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#8E6D3B] transition-colors">
                  Contact &amp; Location
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Direct Booking & Google Profile */}
          <div className="lg:col-span-3 space-y-5">
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8E6D3B]">
              Book Your Visit
            </h2>
            <div className="flex flex-col gap-3">
              <Link
                href="/book"
                className="inline-flex items-center justify-center gap-2 bg-[#202020] hover:bg-[#33302B] text-[#F8F5F0] rounded-full text-xs font-semibold uppercase tracking-[0.18em] px-5 py-3.5 transition-colors"
              >
                <Calendar className="w-4 h-4 text-[#C5A46D]" />
                <span>Book Appointment</span>
              </Link>
              <a
                href={siteConfig.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-[#C5A46D] hover:bg-[#B89458] text-[#202020] rounded-full text-xs font-semibold uppercase tracking-[0.18em] px-5 py-3.5 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Salon</span>
              </a>
            </div>

            <div className="pt-2 space-y-2 text-xs text-[#55514B]">
              <a
                href={siteConfig.googleReviewStats.googleReviewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-semibold text-[#8E6D3B] hover:underline"
              >
                <span>
                  ★ {siteConfig.googleReviewStats.rating} on Google ({siteConfig.googleReviewStats.reviewCount} Reviews)
                </span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <div className="flex flex-wrap gap-4 pt-1">
                <a
                  href={siteConfig.location.mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-[#202020] transition-colors"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    className="w-4 h-4 shrink-0"
                  >
                    <path
                      fill="#EA4335"
                      d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"
                    />
                    <circle cx="12" cy="9" r="2.5" fill="#FFFFFF" />
                  </svg>
                  <span>Google Maps Directions ↗</span>
                </a>
                <a
                  href={siteConfig.socialLinks.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-[#202020] transition-colors"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    className="w-4 h-4 shrink-0"
                  >
                    <defs>
                      <linearGradient id="bstar-ig-grad" x1="0%" y1="100%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#F58529" />
                        <stop offset="50%" stopColor="#DD2A7B" />
                        <stop offset="100%" stopColor="#515BD4" />
                      </linearGradient>
                    </defs>
                    <rect x="2" y="2" width="20" height="20" rx="6" fill="url(#bstar-ig-grad)" />
                    <circle cx="12" cy="12" r="4.2" fill="none" stroke="#FFFFFF" strokeWidth="1.8" />
                    <circle cx="17.2" cy="6.8" r="1.2" fill="#FFFFFF" />
                  </svg>
                  <span>Instagram (@bstarsalon) ↗</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Local Neighbourhood Coverage */}
        <div className="mt-14 pt-8 border-t border-[#DDD4C8] flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8E6D3B] block mb-2">
              Serving East Bengaluru Neighbourhoods
            </span>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-[#55514B]">
              <Link href="/salons/battarahalli" className="hover:text-[#202020] underline-offset-4 hover:underline">
                Battarahalli (560036)
              </Link>
              <span className="text-[#8E6D3B]">•</span>
              <Link href="/contact#neighborhoods" className="hover:text-[#202020] underline-offset-4 hover:underline">
                Anandapura Bus Stop
              </Link>
              <span className="text-[#8E6D3B]">•</span>
              <Link href="/salons/tc-palya" className="hover:text-[#202020] underline-offset-4 hover:underline">
                TC Palya Main Road
              </Link>
              <span className="text-[#8E6D3B]">•</span>
              <Link href="/contact#neighborhoods" className="hover:text-[#202020] underline-offset-4 hover:underline">
                KR Puram (Krishnarajapura)
              </Link>
              <span className="text-[#8E6D3B]">•</span>
              <span>Ramamurthy Nagar</span>
              <span className="text-[#8E6D3B]">•</span>
              <span>NRI Layout</span>
            </div>
          </div>

          <p className="text-xs text-[#55514B] shrink-0">
            © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
        </div>
      </MotionReveal>
    </footer>
  );
}
