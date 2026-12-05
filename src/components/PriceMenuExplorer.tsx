"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Search, Calendar } from "lucide-react";
import { siteConfig } from "@/config/site";

const FILTER_TABS = [
  { id: "all", label: "All Services" },
  { id: "hair", label: "Hair Services" },
  { id: "skin", label: "Skin & Beauty" },
  { id: "grooming", label: "Men's Grooming" },
  { id: "nails", label: "Nails & Spa" },
  { id: "bridal", label: "Bridal & Makeup" },
] as const;

export default function PriceMenuExplorer() {
  const [activeTab, setActiveTab] = useState<string>("all");
  const [query, setQuery] = useState("");

  const filteredSections = useMemo(() => {
    const q = query.trim().toLowerCase();
    return siteConfig.priceMenuSections
      .filter((sec) => activeTab === "all" || sec.categorySlug === activeTab)
      .map((sec) => ({
        ...sec,
        rows: q
          ? sec.rows.filter(
              (r) =>
                r.name.toLowerCase().includes(q) ||
                sec.groupTitle.toLowerCase().includes(q) ||
                r.price.toLowerCase().includes(q)
            )
          : sec.rows,
      }))
      .filter((sec) => sec.rows.length > 0);
  }, [activeTab, query]);

  return (
    <div className="space-y-10">
      {/* Filter & Search Bar */}
      <div className="bg-white rounded-3xl border border-[#E9E1D7] p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4 shadow-sm">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter price menu by category">
          {FILTER_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2.5 rounded-full text-xs font-semibold uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                activeTab === tab.id
                  ? "bg-[#202020] text-[#F8F5F0]"
                  : "bg-[#F8F5F0] text-[#55514B] hover:text-[#202020] border border-[#E9E1D7]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="relative w-full lg:w-80">
          <Search className="w-4 h-4 text-[#8E6D3B] absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            aria-label="Search salon service or price"
            placeholder="Search haircut, keratin, O3+, pedicure..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full h-11 pl-10 pr-4 rounded-full bg-[#F8F5F0] border border-[#E9E1D7] text-sm text-[#202020] placeholder:text-[#55514B]/65 focus:outline-none focus:border-[#C5A46D]"
          />
        </div>
      </div>

      {/* Price Tables */}
      {filteredSections.length === 0 ? (
        <div className="bg-white rounded-3xl border border-[#E9E1D7] p-10 text-center">
          <p className="font-serif text-2xl text-[#202020]">
            No matching services found for &ldquo;{query}&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setActiveTab("all");
            }}
            className="mt-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#8E6D3B] underline cursor-pointer"
          >
            Reset Search &amp; Filters
          </button>
        </div>
      ) : (
        <div className="space-y-8">
          {filteredSections.map((group) => (
            <section
              key={group.id}
              className="bg-white rounded-3xl border border-[#E9E1D7] p-6 sm:p-8 shadow-sm"
            >
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-4 mb-4 border-b border-[#E9E1D7]">
                <div>
                  <Link
                    href={`/services/${group.categorySlug}`}
                    className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8E6D3B] hover:underline"
                  >
                    {group.categoryLabel} →
                  </Link>
                  <h2 className="font-serif text-2xl sm:text-3xl text-[#202020] mt-1">
                    {group.groupTitle}
                  </h2>
                </div>

                <div className="flex items-center gap-4 text-xs text-[#55514B]">
                  {group.secondaryColumnLabel && (
                    <span className="font-semibold uppercase tracking-wider">
                      {group.priceColumnLabel} / {group.secondaryColumnLabel}
                    </span>
                  )}
                  {group.memberPrivilege && (
                    <span className="rounded-full bg-[#F8F5F0] border border-[#E9E1D7] text-[#8E6D3B] px-3.5 py-1 font-medium">
                      {group.memberPrivilege}
                    </span>
                  )}
                </div>
              </div>

              <div className="divide-y divide-[#E9E1D7]">
                {group.rows.map((row) => (
                  <div
                    key={row.name}
                    className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                  >
                    <div>
                      <span className="text-sm sm:text-base font-medium text-[#202020]">
                        {row.name}
                      </span>
                      {row.note && (
                        <span className="text-xs text-[#55514B] ml-2">({row.note})</span>
                      )}
                    </div>

                    <div className="flex items-center justify-between sm:justify-end gap-5 shrink-0">
                      <span className="font-serif text-xl sm:text-2xl font-semibold text-[#202020]">
                        {row.price}
                        {row.secondaryPrice ? (
                          <span className="text-[#55514B] font-normal">
                            {" "}
                            / {row.secondaryPrice}
                          </span>
                        ) : null}
                      </span>

                      <Link
                        href={`/book?service=${encodeURIComponent(
                          `${row.name} (${row.price})`
                        )}`}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#202020] hover:bg-[#C5A46D] text-[#F8F5F0] hover:text-[#202020] px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] transition-colors"
                      >
                        <Calendar className="w-3 h-3" />
                        <span>Book</span>
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
