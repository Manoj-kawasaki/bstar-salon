"use client";

import React, { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { Calendar, Compass, Phone, Star, MapPin, Clock, MessageCircle } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { siteConfig } from "@/config/site";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          "[data-hero-motion]",
          { y: 18 },
          {
            y: 0,
            duration: 0.72,
            stagger: 0.08,
            ease: "power3.out",
            clearProps: "transform",
          }
        );

        gsap.fromTo(
          "[data-hero-image]",
          { scale: 1.04 },
          {
            scale: 1,
            duration: 1.05,
            ease: "power2.out",
            clearProps: "transform",
          }
        );

        // Subtle desktop-only scroll parallax on hero frame
        mm.add("(min-width: 1024px)", () => {
          gsap.to("[data-hero-frame]", {
            y: -18,
            ease: "none",
            scrollTrigger: {
              trigger: heroRef.current,
              start: "top top",
              end: "bottom top",
              scrub: 0.6,
            },
          });
        });
      });
    },
    { scope: heroRef }
  );

  return (
    <section
      ref={heroRef}
      className="relative bg-[#F8F5F0] text-[#202020] pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden border-b border-[#E9E1D7]"
    >
      {/* Soft Warm Ivory Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 w-[480px] h-[480px] rounded-full bg-[#C5A46D]/12 blur-[110px]"
      />

      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Editorial Copy */}
          <div className="lg:col-span-7 space-y-7">
            <div
              data-hero-motion
              className="inline-flex flex-wrap items-center gap-2.5 rounded-full border border-[#E9E1D7] bg-white px-4 py-2 text-[11px] uppercase tracking-[0.18em] text-[#8E6D3B] font-semibold shadow-sm"
            >
              <span>B★STAR Unisex Salon</span>
              <span className="text-[#C5A46D]">•</span>
              <span>Stylo Plaza, Battarahalli, Bengaluru</span>
            </div>

            <h1
              data-hero-motion
              className="font-serif text-5xl sm:text-6xl xl:text-7xl font-semibold leading-[1.04] tracking-tight text-[#202020]"
            >
              Your Style. Your Confidence. Your B
              <span className="text-[#8E6D3B]">★</span>STAR.
            </h1>

            <p
              data-hero-motion
              className="text-base sm:text-xl text-[#55514B] max-w-2xl leading-relaxed font-normal"
            >
              Discover personalised hair, skin and beauty services designed to bring out your best.
            </p>

            {/* Primary Required CTAs */}
            <div
              data-hero-motion
              className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3.5 pt-2"
            >
              <Link
                href="/book"
                className="luxury-btn inline-flex items-center justify-center gap-2.5 rounded-full bg-[#202020] hover:bg-[#33302B] text-[#F8F5F0] px-8 py-4 text-xs font-semibold uppercase tracking-[0.18em] shadow-sm hover:shadow-md"
              >
                <Calendar className="w-4 h-4 text-[#C5A46D]" />
                <span>Book Appointment</span>
              </Link>

              <Link
                href="/services"
                className="luxury-btn inline-flex items-center justify-center gap-2.5 rounded-full bg-[#C5A46D] hover:bg-[#B89458] text-[#202020] px-8 py-4 text-xs font-semibold uppercase tracking-[0.18em] shadow-sm hover:shadow-md"
              >
                <Compass className="w-4 h-4" />
                <span>Explore Services</span>
              </Link>

              <a
                href={`tel:${siteConfig.phoneRaw}`}
                className="luxury-btn inline-flex items-center justify-center gap-2.5 rounded-full border border-[#E9E1D7] bg-white hover:border-[#C5A46D] text-[#202020] px-7 py-4 text-xs font-semibold uppercase tracking-[0.18em] shadow-sm hover:shadow-md"
              >
                <Phone className="w-4 h-4 text-[#8E6D3B]" />
                <span>Call Salon</span>
              </a>
            </div>

            {/* Direct WhatsApp Sub-Link & Verified Facts */}
            <div
              data-hero-motion
              className="pt-5 border-t border-[#E9E1D7] grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-[#55514B]"
            >
              <a
                href={siteConfig.googleReviewStats.googleReviewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-[#202020] transition-colors"
              >
                <Star className="w-4 h-4 text-[#C5A46D] shrink-0" fill="#C5A46D" />
                <span>
                  <strong className="text-[#202020]">
                    {siteConfig.googleReviewStats.rating}★
                  </strong>{" "}
                  ({siteConfig.googleReviewStats.reviewCount} Google Reviews)
                </span>
              </a>

              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#8E6D3B] shrink-0" />
                <span>Mon–Sun: 9:00 AM – 9:00 PM</span>
              </div>

              <a
                href={siteConfig.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 font-semibold text-[#8E6D3B] hover:underline"
              >
                <MessageCircle className="w-4 h-4 text-[#8E6D3B] shrink-0" />
                <span>WhatsApp +91 99029 49549</span>
              </a>
            </div>
          </div>

          {/* Right Primary Salon Photograph — New Clean B★STAR Hero Visual */}
          <div className="lg:col-span-5" data-hero-frame>
            <figure className="luxury-card relative rounded-3xl border border-[#E9E1D7] bg-white p-3 shadow-md">
              <div className="relative aspect-[4/3] sm:aspect-[16/10] lg:aspect-[4/3.6] w-full overflow-hidden rounded-2xl">
                <Image
                  src="/images/salon/hero-bstar-salon.jpg"
                  alt="B★STAR Unisex Salon — Personalised Hair, Skin & Beauty Care at Stylo Plaza, Battarahalli, Bengaluru"
                  fill
                  priority
                  quality={95}
                  fetchPriority="high"
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  data-hero-image
                  className="object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#202020]/90 via-[#202020]/45 to-transparent p-5">
                  <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-[#DFC69B] font-semibold">
                    <MapPin className="w-3.5 h-3.5 text-[#C5A46D]" />
                    <span>B★STAR Unisex Salon • Stylo Plaza</span>
                  </div>
                  <p className="text-xs text-[#F8F5F0]/90 mt-1">
                    Above Krishna Sagar Hotel, next to Kanti Sweets, Anandapura Bus Stop, TC Palya Main Road
                  </p>
                </div>
              </div>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
