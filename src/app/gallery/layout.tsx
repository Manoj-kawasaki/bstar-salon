import type { Metadata } from "next";

export const metadata: Metadata = {
  title:
    "Salon Interior & Transformation Gallery | B★STAR Unisex Salon Battarahalli",
  description:
    "View the genuine B★STAR Unisex Salon interior at Stylo Plaza Building, TC Palya Main Road, Battarahalli, alongside hair, balayage, keratin, skin, grooming, nail, and bridal showcases.",
  alternates: {
    canonical: "https://bstarsalon.com/gallery",
  },
  openGraph: {
    title: "Salon Interior & Gallery | B★STAR Unisex Salon Bengaluru",
    description:
      "Actual Stylo Plaza salon floor and hair, skin, grooming, nail, and bridal styling portfolio at B★STAR Unisex Salon.",
    url: "https://bstarsalon.com/gallery",
    type: "website",
    images: [
      {
        url: "https://bstarsalon.com/images/bstar-salon-interior-enhanced.jpg",
        width: 906,
        height: 1023,
        alt: "Genuine interior of B★STAR Unisex Salon on TC Palya Main Road, Battarahalli",
      },
    ],
  },
};

export default function GalleryLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
