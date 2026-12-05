"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Phone, ChevronDown, Calendar, MessageCircle, MapPin } from "lucide-react";
import { siteConfig } from "@/config/site";

const SERVICE_SUBLINKS = [
  { title: "Hair", href: "/services/hair", sub: "Cuts, Colour, Balayage & Keratin" },
  { title: "Skin", href: "/services/skin", sub: "HydraFacial, O3+, Waxing & Detan" },
  { title: "Makeup", href: "/services/makeup", sub: "Party Makeup, Occasion Glam & Draping" },
  { title: "Nails", href: "/services/nails", sub: "Manicure, Crystal Pedi & Extensions" },
  { title: "Bridal", href: "/services/bridal", sub: "Bridal & Pre-Bridal Packages" },
  { title: "Men's Grooming", href: "/services/grooming", sub: "Haircuts, Beard, Colour & Head Spa" },
  { title: "Digital Service Catalogue", href: "/services-and-prices", sub: "Essential, Premium & Luxe Care Guide" },
];

const PRIMARY_LINKS = [
  { title: "Home", href: "/" },
  { title: "About", href: "/about" },
  { title: "Price List", href: "/services-and-prices" },
  { title: "Products", href: "/products" },
  { title: "Gallery", href: "/gallery" },
  { title: "Reviews", href: "/reviews" },
  { title: "Contact", href: "/contact" },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  const isServicesRoute =
    pathname.startsWith("/services/") || pathname === "/services-and-prices";

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-[#F8F5F0]/95 backdrop-blur-md text-[#202020] border-b ${
          isScrolled
            ? "border-[#E9E1D7] py-3 shadow-sm"
            : "border-[#E9E1D7]/80 py-3.5 md:py-4"
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 2xl:px-10 flex items-center justify-between gap-3">
          {/* Original B★STAR Logo */}
          <Link
            href="/"
            className="flex items-center gap-2.5 sm:gap-3 group shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A46D] rounded-lg"
            aria-label="B★STAR Unisex Salon — Home"
          >
            <div className="relative w-10 h-10 sm:w-11 sm:h-11 shrink-0 bg-black rounded-lg overflow-hidden border border-[#C5A46D]/45 shadow-sm">
              <Image
                src="/images/bstar-logo.png"
                alt="B★STAR Unisex Salon official logo"
                fill
                priority
                sizes="44px"
                className="object-contain p-0.5"
              />
            </div>
            <div className="flex flex-col whitespace-nowrap">
              <span className="font-serif text-lg sm:text-xl font-semibold tracking-[0.06em] text-[#202020] leading-none">
                B<span className="text-[#8E6D3B]">★</span>STAR
              </span>
              <span className="text-[9px] uppercase tracking-[0.2em] text-[#8E6D3B] font-semibold mt-1">
                Unisex Salon • Bengaluru
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden xl:flex items-center gap-4 2xl:gap-7"
          >
            <Link
              href="/"
              className={`whitespace-nowrap text-[11px] 2xl:text-xs uppercase tracking-[0.12em] 2xl:tracking-[0.15em] font-semibold transition-colors py-1 ${
                pathname === "/"
                  ? "text-[#8E6D3B] border-b-2 border-[#C5A46D]"
                  : "text-[#202020]/75 hover:text-[#202020]"
              }`}
            >
              Home
            </Link>

            <Link
              href="/about"
              className={`whitespace-nowrap text-[11px] 2xl:text-xs uppercase tracking-[0.12em] 2xl:tracking-[0.15em] font-semibold transition-colors py-1 ${
                pathname === "/about"
                  ? "text-[#8E6D3B] border-b-2 border-[#C5A46D]"
                  : "text-[#202020]/75 hover:text-[#202020]"
              }`}
            >
              About
            </Link>

            {/* Accessible Services Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <button
                type="button"
                aria-expanded={servicesOpen}
                aria-haspopup="true"
                onClick={() => setServicesOpen((prev) => !prev)}
                className={`whitespace-nowrap inline-flex items-center gap-1 text-[11px] 2xl:text-xs uppercase tracking-[0.12em] 2xl:tracking-[0.15em] font-semibold transition-colors py-1 cursor-pointer ${
                  isServicesRoute
                    ? "text-[#8E6D3B] border-b-2 border-[#C5A46D]"
                    : "text-[#202020]/75 hover:text-[#202020]"
                }`}
              >
                <span>Services</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    servicesOpen ? "rotate-180 text-[#8E6D3B]" : ""
                  }`}
                />
              </button>

              {servicesOpen && (
                <div className="absolute left-0 top-full pt-3 w-80 z-50 animate-dropdown-in">
                  <div className="bg-white border border-[#E9E1D7] rounded-2xl shadow-xl p-2 divide-y divide-[#E9E1D7]/70">
                    {SERVICE_SUBLINKS.map((s) => (
                      <Link
                        key={s.href}
                        href={s.href}
                        className={`block px-4 py-3 rounded-xl transition-colors hover:bg-[#F8F5F0] ${
                          pathname === s.href ? "bg-[#F8F5F0] text-[#8E6D3B]" : "text-[#202020]"
                        }`}
                      >
                        <span className="block text-xs font-semibold uppercase tracking-[0.14em]">
                          {s.title}
                        </span>
                        <span className="block text-[11px] text-[#55514B] mt-0.5">
                          {s.sub}
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {PRIMARY_LINKS.slice(2).map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`whitespace-nowrap text-[11px] 2xl:text-xs uppercase tracking-[0.12em] 2xl:tracking-[0.15em] font-semibold transition-colors py-1 ${
                    active
                      ? "text-[#8E6D3B] border-b-2 border-[#C5A46D]"
                      : "text-[#202020]/75 hover:text-[#202020]"
                  }`}
                >
                  {item.title}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Action Cluster */}
          <div className="hidden lg:flex items-center gap-2.5 shrink-0">
            <a
              href={`tel:${siteConfig.phoneRaw}`}
              aria-label={`Call salon at ${siteConfig.phone}`}
              className="whitespace-nowrap inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-[#202020]/85 hover:text-[#8E6D3B] px-3 py-2 rounded-full border border-[#E9E1D7] bg-white transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#8E6D3B]" />
              <span className="hidden 2xl:inline">{siteConfig.phone}</span>
            </a>

            <Link
              href="/book"
              className="whitespace-nowrap inline-flex items-center gap-2 bg-[#202020] hover:bg-[#33302B] text-[#F8F5F0] text-[11px] font-semibold uppercase tracking-[0.14em] 2xl:tracking-[0.18em] px-5 py-2.5 rounded-full transition-all shadow-sm"
            >
              <Calendar className="w-3.5 h-3.5 text-[#C5A46D] shrink-0" />
              <span>Book Appointment</span>
            </Link>
          </div>

          {/* Mobile & Tablet Controls */}
          <div className="flex items-center gap-2 xl:hidden shrink-0">
            <Link
              href="/book"
              className="hidden sm:inline-flex lg:hidden whitespace-nowrap bg-[#202020] text-[#F8F5F0] text-[10px] font-semibold uppercase tracking-[0.16em] px-4 py-2 rounded-full"
            >
              Book
            </Link>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              className="p-2.5 min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-full border border-[#E9E1D7] bg-white text-[#202020] hover:text-[#8E6D3B] transition-colors cursor-pointer shrink-0"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full-Screen Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 z-[60] bg-[#F8F5F0] text-[#202020] flex flex-col overflow-y-auto animate-drawer-in"
        >
          <div className="flex items-center justify-between px-5 py-4 border-b border-[#E9E1D7] bg-white">
            <Link
              href="/"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-3"
            >
              <div className="relative w-11 h-11 bg-black rounded-lg overflow-hidden border border-[#C5A46D]/45">
                <Image
                  src="/images/bstar-logo.png"
                  alt="B★STAR Unisex Salon official logo"
                  fill
                  sizes="44px"
                  className="object-contain p-0.5"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-lg font-semibold tracking-[0.06em] text-[#202020] leading-none">
                  B<span className="text-[#8E6D3B]">★</span>STAR
                </span>
                <span className="text-[9px] uppercase tracking-[0.2em] text-[#8E6D3B] font-semibold mt-1">
                  Unisex Salon • Battarahalli
                </span>
              </div>
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Close navigation menu"
              className="p-2.5 min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-full border border-[#E9E1D7] bg-[#F8F5F0] text-[#202020] hover:text-[#8E6D3B] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex-1 px-6 py-7 space-y-8">
            <div>
              <p className="text-[10px] uppercase tracking-[0.22em] text-[#8E6D3B] font-semibold mb-3">
                Salon Pages
              </p>
              <div className="grid grid-cols-1 divide-y divide-[#E9E1D7] border-t border-b border-[#E9E1D7]">
                {siteConfig.allPagesList.map((page) => (
                  <Link
                    key={page.href}
                    href={page.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`py-3.5 flex items-center justify-between font-serif text-2xl transition-colors ${
                      pathname === page.href
                        ? "text-[#8E6D3B] font-semibold"
                        : "text-[#202020] hover:text-[#8E6D3B]"
                    }`}
                  >
                    <span>{page.title}</span>
                    <span className="text-xs font-sans uppercase tracking-widest text-[#8E6D3B]">
                      →
                    </span>
                  </Link>
                ))}
              </div>
            </div>

            <div className="space-y-3 pt-2">
              <Link
                href="/book"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full inline-flex items-center justify-center gap-2 bg-[#202020] text-[#F8F5F0] rounded-full py-3.5 px-6 text-xs font-semibold uppercase tracking-[0.18em]"
              >
                <Calendar className="w-4 h-4 text-[#C5A46D]" />
                <span>Book Appointment</span>
              </Link>
              <a
                href={siteConfig.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 bg-[#C5A46D] text-[#202020] rounded-full py-3.5 px-6 text-xs font-semibold uppercase tracking-[0.18em]"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Book on WhatsApp</span>
              </a>
              <div className="grid grid-cols-2 gap-3">
                <a
                  href={`tel:${siteConfig.phoneRaw}`}
                  className="inline-flex items-center justify-center gap-2 border border-[#E9E1D7] bg-white rounded-full py-3 px-4 text-xs font-semibold uppercase tracking-[0.14em]"
                >
                  <Phone className="w-3.5 h-3.5 text-[#8E6D3B]" />
                  <span>Call Salon</span>
                </a>
                <a
                  href={siteConfig.location.mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 border border-[#E9E1D7] bg-white rounded-full py-3 px-4 text-xs font-semibold uppercase tracking-[0.14em]"
                >
                  <MapPin className="w-3.5 h-3.5 text-[#8E6D3B]" />
                  <span>Directions</span>
                </a>
              </div>
            </div>

            <div className="text-xs text-[#55514B] space-y-1 pb-8">
              <p className="font-semibold text-[#202020]">{siteConfig.name}</p>
              <p>{siteConfig.location.fullAddress}</p>
              <p className="text-[#8E6D3B] font-medium pt-1">{siteConfig.location.hours}</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
