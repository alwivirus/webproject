"use client";

import React, { useState } from "react";
import { FAQ_ITEMS } from "@/data/catalog";
import { ChevronDownIcon } from "./BrandIcons";

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="border-t border-neutral-800/80 bg-[#0e0e0e] py-20 sm:py-24"
    >
      <div className="mx-auto w-full max-w-[1160px] px-5 sm:px-6">
        <div className="reveal mb-11 flex flex-col justify-between gap-4 lg:flex-row lg:items-end lg:gap-8">
          <div className="max-w-[520px]">
            <span className="mb-2.5 inline-block font-mono text-[11px] uppercase tracking-[0.14em] text-neutral-500">
              INFORMATION // FAQ
            </span>
            <h2 className="font-display text-3xl font-bold tracking-[-0.03em] text-white sm:text-4xl">
              Pertanyaan Umum
            </h2>
          </div>
          <p className="max-w-[490px] text-sm leading-relaxed text-neutral-400 sm:text-[0.95rem]">
            Ringkasan informasi seputar pembelian Optimizer, aktivasi Lisensi Login, dan cara akses stok Akun Game VELZXD.
          </p>
        </div>

        <div className="reveal flex max-w-[860px] flex-col gap-3">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.question}
                className="overflow-hidden rounded-2xl border border-neutral-800 bg-[#121212]"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left text-sm font-semibold text-white transition hover:bg-white/[0.02] sm:px-6 sm:text-[0.96rem]"
                >
                  <span>{item.question}</span>
                  <ChevronDownIcon
                    className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                      isOpen ? "rotate-180 text-white" : "text-neutral-500"
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="border-t border-neutral-800 px-5 pb-5 pt-4 text-sm leading-relaxed text-neutral-400 sm:px-6">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
