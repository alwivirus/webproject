"use client";

import React from "react";
import { ACCOUNT_GUARANTEES, WHATSAPP_HUBS } from "@/data/catalog";
import {
  ArrowUpRightIcon,
  BroadcastIcon,
  ShieldLockIcon,
  WhatsAppIcon,
} from "./BrandIcons";

export default function AkunGameSection() {
  return (
    <section
      id="akun-game"
      className="relative overflow-hidden border-t border-white/[0.08] bg-[#0b0b0b] py-20 sm:py-24"
    >
      {/* Subtle monochrome top glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-[280px] w-[720px] -translate-x-1/2 rounded-full bg-white/[0.03] blur-[110px]"
      />

      <div className="relative mx-auto w-full max-w-[1160px] px-5 sm:px-6">
        {/* Section Header */}
        <div className="reveal mb-12 flex flex-col justify-between gap-4 lg:flex-row lg:items-end lg:gap-8">
          <div className="max-w-[520px]">
            <span className="mb-2.5 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-neutral-500">
              <span className="h-px w-5 bg-neutral-600" />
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

        {/* Official WhatsApp Group & Channel Cards (No Raw URLs Exposed) */}
        <div className="grid gap-6 lg:grid-cols-2">
          {WHATSAPP_HUBS.map((hub) => {
            const isGroup = hub.variant === "group";
            return (
              <article
                key={hub.id}
                className="reveal group relative flex flex-col overflow-hidden rounded-2xl border border-white/[0.09] bg-gradient-to-b from-white/[0.045] to-white/[0.012] p-6 shadow-[0_18px_50px_rgba(0,0,0,0.55)] transition duration-300 hover:-translate-y-1 hover:border-white/25 sm:p-7"
              >
                {/* Top Hairline Shimmer */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent opacity-60 transition group-hover:opacity-100"
                />

                <div className="mb-6 flex items-center justify-between gap-4">
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-xl transition duration-300 group-hover:scale-105 ${
                      isGroup
                        ? "bg-white text-black shadow-[0_0_24px_rgba(255,255,255,0.22)]"
                        : "border border-white/15 bg-white/[0.06] text-white"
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
                          : "border border-white/20 bg-white/[0.04] text-neutral-200"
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

                {/* Clean Private-Access Status Bar (Replaces Raw URL) */}
                <div className="mt-auto mb-5 flex items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-black/50 px-3.5 py-3">
                  <div className="flex min-w-0 items-center gap-2 text-xs text-neutral-300">
                    <ShieldLockIcon className="h-4 w-4 shrink-0 text-white" />
                    <span className="truncate">{hub.accessMeta}</span>
                  </div>
                  <span className="shrink-0 rounded-md border border-white/15 bg-white/[0.05] px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-neutral-200">
                    {hub.statusLabel}
                  </span>
                </div>

                <a
                  href={hub.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-semibold transition ${
                    isGroup
                      ? "bg-white text-black shadow-[0_8px_30px_rgba(255,255,255,0.14)] hover:bg-neutral-200"
                      : "border border-white/15 bg-white/[0.07] text-white hover:border-white/35 hover:bg-white/[0.12]"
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
              className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-5 transition hover:border-white/20"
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
