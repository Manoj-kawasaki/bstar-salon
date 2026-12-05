import type { Metadata } from "next";
import ReviewAssistant from "@/components/ReviewAssistant";

export const metadata: Metadata = {
  title: "Share Your Visit Feedback | B★STAR Unisex Salon Battarahalli",
  description:
    "Share your genuine feedback for B★STAR Unisex Salon at Stylo Plaza Building, TC Palya Main Road, Battarahalli, Bengaluru.",
  alternates: {
    canonical: "https://bstarsalon.com/review",
  },
  robots: {
    index: false,
    follow: true,
  },
};

export default function ReviewPage() {
  return (
    <div className="min-h-screen bg-[#F8F5F0] text-[#202020] pt-28 pb-20 px-4 flex flex-col justify-start items-center">
      <ReviewAssistant />
    </div>
  );
}
