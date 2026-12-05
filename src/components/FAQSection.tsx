"use client";

import React from "react";
import { siteConfig } from "@/config/site";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

interface FAQItem {
  question: string;
  answer: string;
}

export default function FAQSection({
  faqs = siteConfig.generalFaqs,
  eyebrow = "Clear Answers & Salon Guide",
  heading = "Frequently Asked Questions",
  includeSchema = true,
}: {
  faqs?: FAQItem[];
  eyebrow?: string;
  heading?: string;
  dark?: boolean;
  includeSchema?: boolean;
}) {
  const faqSchema = includeSchema
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: f.answer,
          },
        })),
      }
    : null;

  return (
    <section className="py-20 md:py-28 bg-[#F8F5F0] text-[#202020] border-t border-[#E9E1D7]">
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}
      <div className="max-w-4xl mx-auto px-6 lg:px-10">
        <div className="text-center mb-12">
          <span className="editorial-kicker block mb-2.5 text-[#8E6D3B]">
            {eyebrow}
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl leading-tight text-[#202020]">
            {heading}
          </h2>
        </div>

        <div className="bg-white rounded-3xl border border-[#E9E1D7] px-6 sm:px-8 py-2 shadow-sm">
          <Accordion type="single" collapsible defaultValue="faq-0" className="w-full">
            {faqs.map((faq, idx) => (
              <AccordionItem key={faq.question} value={`faq-${idx}`} className="border-[#E9E1D7]">
                <AccordionTrigger className="hover:text-[#8E6D3B]">{faq.question}</AccordionTrigger>
                <AccordionContent className="text-[#55514B]">{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
