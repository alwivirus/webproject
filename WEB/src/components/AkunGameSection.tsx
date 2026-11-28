"use client";

import React from "react";
import { ACCOUNT_GUARANTEES, WHATSAPP_HUBS } from "@/data/catalog";
import {
  ArrowUpRightIcon,
  BroadcastIcon,
  CopyIcon,
  WhatsAppIcon,
} from "./BrandIcons";

interface AkunGameSectionProps {
  onCopy: (value: string, label: string) => void;
}

export default function AkunGameSection({ onCopy }: AkunGameSectionProps) {
  return (
    <section
      id="akun-game"
      className="border-t border-neutral-800/80 bg-[#0e0e0e] py-20 sm:py-24"
    >
      <div className="mx-auto w-full max-w-[1160px] px-5 sm:px-6">
        {/* Section Header */}
        <div className="reveal mb-11 flex flex-col justify-between gap-4 lg:flex-row lg:items-end lg:gap-8">
          <div className="max-w-[520px]">
            <span className="mb-2.5 inline-block font-mono text-[11px] uppercase tracking-[0.14em] text-neutral-500">
              PRODUK 02 // GAME ACCOUNT HUB
            </span>
            <h2 className="font-display text-3xl font-bold tracking-[-0.03em] text-white sm:text-4xl">
              Akun Game
            </h2>
          </div>
          <p className="max-w-[490px] text-sm leading-relaxed text-neutral-400 sm:text-[0.95rem]">
            Seluruh daftar stok akun game, rincian spek akun, harga terbaru, dan informasi ready stock dibagikan secara resmi melalui{" "}
            <strong className="text-white">Grup WhatsApp</strong> dan{" "}
            <strong className="text-white">Saluran Official</strong> di bawah ini.
          </p>
        </div>

        {/* Official WhatsApp Group & Channel Cards */}
        <div className="grid gap-6 lg:grid-cols-2">
          {WHATSAPP_HUBS.map((hub) => {
            const isGroup = hub.variant === "group";
            return (
              <article
                key={hub.id}
                className="reveal flex flex-col rounded-2xl border border-neutral-800 bg-[#121212] p-6 transition hover:-translate-y-0.5 hover:border-neutral-600 sm:p-7"
              >
                <div className="mb-6 flex items-center justify-between gap-4">
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-xl ${
                      isGroup
                        ? "bg-white text-black"
                        : "border border-neutral-700 bg-[#1a1a1a] text-white"
                    }`}
                  >
                    {isGroup ? (
                      <WhatsAppIcon className="h-6 w-6" />
                    ) : (
                      <BroadcastIcon className="h-6 w-6" />
                    )}
                  </div>

                  <div className="flex flex-col items-end gap-1.5">
                    <span
                      className={`rounded-full px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.1em] ${
                        isGroup
                          ? "bg-white text-black"
                          : "border border-neutral-700 text-neutral-300"
                      }`}
                    >
                      {hub.badge}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-neutral-500">
                      {hub.category}
                    </span>
                  </div>
                </div>

                <h3 className="mb-2.5 font-display text-2xl font-bold tracking-[-0.02em] text-white">
                  {hub.title}
                </h3>
                <p className="mb-6 text-sm leading-relaxed text-neutral-400">
                  {hub.description}
                </p>

                {/* URL Preview + Copy */}
                <div className="mt-auto mb-5 flex items-center justify-between gap-2.5 rounded-lg border border-neutral-800 bg-[#090909] px-3 py-2.5">
                  <span className="truncate font-mono text-xs text-neutral-400">
                    {hub.displayUrl}
                  </span>
                  <button
                    type="button"
                    onClick={() => onCopy(hub.url, hub.copyLabel)}
                    title={`Salin ${hub.copyLabel}`}
                    aria-label={`Salin ${hub.copyLabel}`}
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-neutral-800 text-neutral-400 transition hover:border-neutral-600 hover:bg-neutral-900 hover:text-white"
                  >
                    <CopyIcon className="h-4 w-4" />
                  </button>
                </div>

                <a
                  href={hub.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex w-full items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold transition ${
                    isGroup
                      ? "bg-white text-black hover:bg-neutral-200"
                      : "border border-neutral-700 bg-[#1a1a1a] text-white hover:border-neutral-500 hover:bg-[#222222]"
                  }`}
                >
                  <span>{hub.ctaLabel}</span>
                  <ArrowUpRightIcon className="h-4 w-4" />
                </a>
              </article>
            );
          })}
        </div>

        {/* 4-Column Guarantees */}
        <div className="reveal mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ACCOUNT_GUARANTEES.map((item) => (
            <div
              key={item.code}
              className="rounded-xl border border-neutral-800 bg-[#121212] p-5"
            >
              <span className="mb-2 block font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-white">
                {item.code}
              </span>
              <p className="text-xs leading-relaxed text-neutral-400">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
