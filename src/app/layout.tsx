import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileStickyBar from "@/components/MobileStickyBar";
import SmoothScrollProvider from "@/components/SmoothScrollProvider";
import { siteConfig } from "@/config/site";

export const viewport: Viewport = {
  themeColor: "#F8F5F0",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
};

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "64x64" },
      { url: "/favicon.png", type: "image/png", sizes: "512x512" },
    ],
    apple: [{ url: "/favicon.png", sizes: "512x512", type: "image/png" }],
  },
  title: {
    default:
      "B★STAR Unisex Salon | Luxury Hair, Skin & Bridal Salon in Battarahalli, Bengaluru",
    template: "%s",
  },
  description:
    "B★STAR Unisex Salon at Stylo Plaza, TC Palya Main Road, Battarahalli, Bengaluru 560036. Personalised haircuts, balayage, keratin, HydraFacial, O3+ facials, men's grooming & bridal makeup. Open daily 9 AM – 9 PM.",
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
  alternates: {
    canonical: "https://bstarsalon.com/",
  },
  robots: {
    index: true,
    follow: true,
    "max-video-preview": -1,
    "max-image-preview": "large",
    "max-snippet": -1,
  },
  openGraph: {
    title:
      "B★STAR Unisex Salon | Hair, Skin & Bridal Salon in Battarahalli, Bengaluru",
    description:
      "Discover personalised hair, skin, grooming, nails, and bridal services at Stylo Plaza, TC Palya Main Road, Battarahalli, Bengaluru. Call or WhatsApp +91 99029 49549.",
    url: siteConfig.url,
    siteName: siteConfig.name,
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: `${siteConfig.url}/images/bstar-og-share.jpg`,
        width: 1200,
        height: 630,
        alt: "B★STAR Unisex Salon — Stylo Plaza, TC Palya Main Road, Battarahalli, Bengaluru",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "B★STAR Unisex Salon | Hair, Skin & Bridal Salon in Battarahalli, Bengaluru",
    description:
      "Personalised hair, skin, men's grooming, nails & bridal makeup at Stylo Plaza, TC Palya Main Road, Battarahalli. Open daily 9:00 AM – 9:00 PM.",
    images: [`${siteConfig.url}/images/bstar-og-share.jpg`],
  },
  other: {
    "geo.region": "IN-KA",
    "geo.placename": "Battarahalli, Anandapura, TC Palya, Bengaluru",
    "geo.position": "13.0226386;77.6892602",
    ICBM: "13.0226386, 77.6892602",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["HairSalon", "BeautySalon"],
        "@id": "https://bstarsalon.com/#salon",
        name: "B★STAR Unisex Salon",
        legalName: "B★STAR UNISEX SALON",
        alternateName: [
          "B★Star Unisex Salon",
          "B-Star Unisex Salon",
          "B Star Salon Battarahalli",
          "B★STAR Salon TC Palya",
        ],
        url: "https://bstarsalon.com/",
        logo: {
          "@type": "ImageObject",
          "@id": "https://bstarsalon.com/#logo",
          url: "https://bstarsalon.com/images/bstar-logo.png",
          caption: "B★STAR Unisex Salon Official Logo",
          width: 1024,
          height: 1024,
        },
        image: [
          "https://bstarsalon.com/images/salon/hero-bstar-salon.jpg",
          "https://bstarsalon.com/images/salon/salon-interior-real.jpg",
          "https://bstarsalon.com/images/salon/service-colour-treatment.jpg",
          "https://bstarsalon.com/images/salon/service-bridal-makeup.jpg",
        ],
        description:
          "Since 2007, B★STAR Unisex Salon has served Battarahalli, Anandapura, TC Palya Main Road, and KR Puram in Bengaluru with professional haircuts, hair colouring, highlights, balayage, keratin treatments, HydraFacial, O3+ facials, men's grooming, manicures, pedicures, and bridal makeup.",
        telephone: "+91-9902949549",
        priceRange: "₹₹",
        currenciesAccepted: "INR",
        paymentAccepted:
          "Cash, UPI, Google Pay, PhonePe, Credit Card, Debit Card, NFC Mobile Payments",
        foundingDate: "2007",
        hasMenu: "https://bstarsalon.com/services",
        hasMap: "https://www.google.com/maps?cid=16646599397714059580",
        address: {
          "@type": "PostalAddress",
          "@id": "https://bstarsalon.com/#address",
          streetAddress:
            "No. 140, Stylo Plaza Building, TC Palya Main Road, Above Krishna Sagar Hotel, Anandapura",
          addressLocality: "Bengaluru",
          addressRegion: "Karnataka",
          postalCode: "560036",
          addressCountry: "IN",
        },
        geo: {
          "@type": "GeoCoordinates",
          "@id": "https://bstarsalon.com/#geo",
          latitude: 13.0226386,
          longitude: 77.6892602,
        },
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
              "Sunday",
            ],
            opens: "09:00",
            closes: "21:00",
          },
        ],
        areaServed: [
          { "@type": "Place", name: "Battarahalli, Bengaluru" },
          { "@type": "Place", name: "Anandapura, Bengaluru" },
          { "@type": "Place", name: "TC Palya Main Road, Bengaluru" },
          { "@type": "Place", name: "KR Puram, Bengaluru" },
        ],
        sameAs: [
          "https://www.google.com/maps?cid=16646599397714059580",
          "https://www.instagram.com/bstarsalon/",
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "B★STAR Unisex Salon Service Menu",
          itemListElement: [
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Women's Haircuts & Styling",
                url: "https://bstarsalon.com/services/hair",
              },
              priceSpecification: {
                "@type": "PriceSpecification",
                minPrice: "550",
                priceCurrency: "INR",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Keratin Hair Treatment",
                url: "https://bstarsalon.com/services/hair",
              },
              priceSpecification: {
                "@type": "PriceSpecification",
                minPrice: "5000",
                maxPrice: "6000",
                priceCurrency: "INR",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "HydraFacial & O3+ Bridal Facial",
                url: "https://bstarsalon.com/services/skin",
              },
              priceSpecification: {
                "@type": "PriceSpecification",
                price: "4000",
                priceCurrency: "INR",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Men's Haircut",
                url: "https://bstarsalon.com/services/grooming",
              },
              priceSpecification: {
                "@type": "PriceSpecification",
                price: "200",
                priceCurrency: "INR",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Bridal Make Up, Hair Styling & Saree Draping Package",
                url: "https://bstarsalon.com/services/bridal",
              },
              priceSpecification: {
                "@type": "PriceSpecification",
                price: "8000",
                priceCurrency: "INR",
              },
            },
          ],
        },
      },
      {
        "@type": "WebSite",
        "@id": "https://bstarsalon.com/#website",
        url: "https://bstarsalon.com/",
        name: "B★STAR Unisex Salon",
        publisher: { "@id": "https://bstarsalon.com/#salon" },
        inLanguage: "en-IN",
      },
    ],
  };

  return (
    <html lang="en-IN" data-brand-category="salon">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-FMWYGMPVWB"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){window.dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-FMWYGMPVWB');
          `}
        </Script>
      </head>
      <body
        className={`${cormorant.variable} ${jakarta.variable} min-h-screen bg-[#F8F5F0] text-[#202020] font-sans antialiased flex flex-col`}
      >
        <SmoothScrollProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-[#0A0A0A] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:uppercase focus:tracking-widest focus:text-[#FAF9F6]"
          >
            Skip to main content
          </a>
          <Header />
          <main id="main-content" className="flex-1 pb-20 md:pb-0">
            {children}
          </main>
          <Footer />
          <MobileStickyBar />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
