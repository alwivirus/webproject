"use client";

import React from "react";
import {
  ACTIVATION_STEPS,
  LICENSE_TIERS,
  OPTIMIZER_FEATURES,
  SOCIABUZZ_CONFIG,
} from "@/data/catalog";
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  CheckIcon,
  DesktopPcIcon,
  KeyIcon,
  SociaBuzzIcon,
} from "./BrandIcons";

interface OptimizerSectionProps {
  onOpenOrder: (product: string, tier: string) => void;
}

export default function OptimizerSection({
  onOpenOrder,
}: OptimizerSectionProps) {
  return (
    <section
      id="optimizer"
      className="relative overflow-hidden border-t border-white/[0.08] py-20 sm:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-1/3 h-[340px] w-[340px] rounded-full bg-white/[0.025] blur-[120px]"
      />

      <div className="relative mx-auto w-full max-w-[1160px] px-5 sm:px-6">
        {/* Section Header */}
        <div className="reveal mb-12 flex flex-col justify-between gap-4 lg:flex-row lg:items-end lg:gap-8">
          <div className="max-w-[520px]">
            <span className="mb-2.5 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-neutral-500">
              <span className="h-px w-5 bg-neutral-600" />
              PRODUK 01 // SOFTWARE &amp; ACCESS
            </span>
            <h2 className="font-display text-3xl font-bold tracking-[-0.03em] text-white sm:text-4xl">
              Optimizer
            </h2>
          </div>
          <p className="max-w-[480px] text-sm leading-relaxed text-neutral-400 sm:text-[0.95rem]">
            Paket optimasi performa <strong className="text-white">PC &amp; Laptop (Windows)</strong> terstruktur dari{" "}
            <strong className="text-white">VELZXD</strong> yang terdiri dari aplikasi{" "}
            <strong className="text-white">Optimizer Desktop</strong> dan{" "}
            <strong className="text-white">Lisensi Login</strong> resmi untuk membuka seluruh fitur performa.
          </p>
        </div>

        {/* Two Core Cards: Desktop App + Lisensi Login */}
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Card 1: Optimizer PC / Laptop */}
          <article className="reveal group relative flex flex-col overflow-hidden rounded-2xl border border-white/[0.09] bg-gradient-to-b from-white/[0.045] to-white/[0.012] p-6 shadow-[0_18px_50px_rgba(0,0,0,0.5)] transition duration-300 hover:-translate-y-1 hover:border-white/25 sm:p-7">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent opacity-50 transition group-hover:opacity-100"
            />

            <div className="mb-6 flex items-center justify-between">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/15 bg-white/[0.06] text-white">
                <DesktopPcIcon className="h-5 w-5" />
              </div>
              <span className="rounded-full bg-white px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.1em] text-black">
                PC / LAPTOP
              </span>
            </div>

            <h3 className="mb-2.5 font-display text-2xl font-bold tracking-[-0.02em] text-white">
              Optimizer PC / Laptop
            </h3>
            <p className="mb-6 text-sm leading-relaxed text-neutral-400">
              Aplikasi desktop ringan khusus Windows (PC &amp; Laptop) yang dirancang untuk memaksimalkan performa sistem, memangkas delay, dan menjaga FPS tetap stabil saat bermain game.
            </p>

            <ul className="mb-6 flex flex-col gap-3">
              {OPTIMIZER_FEATURES.map((feat) => (
                <li
                  key={feat}
                  className="flex items-start gap-2.5 text-sm text-neutral-200"
                >
                  <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-white" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>

            <div className="mt-auto flex items-center justify-between border-t border-white/[0.08] pt-4 text-xs text-neutral-500">
              <span>
                Format: <strong className="font-semibold text-neutral-200">Desktop App (.EXE)</strong>
              </span>
              <span>
                Platform: <strong className="font-semibold text-neutral-200">PC / Laptop (Windows)</strong>
              </span>
            </div>

            <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
              <button
                type="button"
                onClick={() =>
                  onOpenOrder(
                    "Optimizer PC / Laptop + Lisensi Login",
                    "Paket Lengkap (App PC/Laptop + Lisensi)"
                  )
                }
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white px-4 py-3.5 text-sm font-semibold text-black shadow-[0_8px_28px_rgba(255,255,255,0.14)] transition hover:bg-neutral-200"
              >
                <span>Order via WA</span>
                <ArrowRightIcon className="h-4 w-4" />
              </button>

              <a
                href={SOCIABUZZ_CONFIG.shopUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.06] px-4 py-3.5 text-sm font-semibold text-white transition hover:border-white/35 hover:bg-white/[0.11]"
              >
                <SociaBuzzIcon className="h-4 w-4 shrink-0" />
                <span>SociaBuzz</span>
                <span className="rounded bg-white/15 px-1.5 py-0.5 font-mono text-[10px] text-neutral-200">
                  +1K
                </span>
                <ArrowUpRightIcon className="h-3.5 w-3.5 shrink-0" />
              </a>
            </div>
            <p className="mt-2.5 text-center font-mono text-[10px] text-neutral-500">
              {SOCIABUZZ_CONFIG.feeNote}
            </p>
          </article>

          {/* Card 2: Lisensi Login */}
          <article className="reveal group relative flex flex-col overflow-hidden rounded-2xl border border-white/[0.15] bg-gradient-to-b from-white/[0.07] to-white/[0.015] p-6 shadow-[0_18px_50px_rgba(0,0,0,0.55)] transition duration-300 hover:-translate-y-1 hover:border-white/35 sm:p-7">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/45 to-transparent"
            />

            <div className="mb-6 flex items-center justify-between">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-black shadow-[0_0_24px_rgba(255,255,255,0.2)]">
                <KeyIcon className="h-5 w-5" />
              </div>
              <span className="rounded-full border border-white/20 bg-white/[0.05] px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-neutral-200">
                KOMPONEN 02
              </span>
            </div>

            <h3 className="mb-2.5 font-display text-2xl font-bold tracking-[-0.02em] text-white">
              Lisensi Login
            </h3>
            <p className="mb-6 text-sm leading-relaxed text-neutral-400">
              Kunci autentikasi resmi untuk masuk ke dalam aplikasi Optimizer. Setiap lisensi terdaftar langsung oleh Owner VELZXD sehingga aman, eksklusif, dan mendapat dukungan update.
            </p>

            <div className="mb-6 flex flex-col gap-2.5">
              {LICENSE_TIERS.map((tier) => (
                <div
                  key={tier.id}
                  className={`flex items-center justify-between gap-3 rounded-xl border px-4 py-3.5 transition ${
                    tier.featured
                      ? "border-white/30 bg-white/[0.08]"
                      : "border-white/[0.08] bg-black/40 hover:border-white/20"
                  }`}
                >
                  <div>
                    <strong className="flex items-center gap-2 text-sm font-semibold text-white">
                      <span>{tier.name}</span>
                      {tier.badge && (
                        <span className="rounded bg-white px-1.5 py-0.5 font-mono text-[10px] font-bold tracking-[0.06em] text-black">
                          {tier.badge}
                        </span>
                      )}
                    </strong>
                    <span className="mt-0.5 block text-xs text-neutral-400">
                      {tier.description}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      onOpenOrder("Lisensi Login Optimizer", tier.duration)
                    }
                    className={`shrink-0 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${
                      tier.featured
                        ? "bg-white text-black hover:bg-neutral-200"
                        : "border border-white/15 bg-white/[0.07] text-white hover:border-white/35"
                    }`}
                  >
                    Pilih
                  </button>
                </div>
              ))}
            </div>

            <div className="mt-auto flex items-center justify-between border-t border-white/[0.08] pt-4 text-xs text-neutral-500">
              <span>
                Aktivasi: <strong className="font-semibold text-neutral-200">Instan via Admin</strong>
              </span>
              <span>
                Tipe: <strong className="font-semibold text-neutral-200">Key Login Resmi</strong>
              </span>
            </div>
          </article>
        </div>

        {/* 3-Step Activation Flow */}
        <div className="reveal mt-7 overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.02]">
          <div className="flex items-center justify-between border-b border-white/[0.08] px-6 py-3.5 font-mono text-[11px] uppercase tracking-[0.12em] text-neutral-500">
            <span>ALUR AKTIVASI OPTIMIZER</span>
            <span>3 LANGKAH MUDAH</span>
          </div>

          <div className="grid divide-y divide-white/[0.08] lg:grid-cols-3 lg:divide-x lg:divide-y-0">
            {ACTIVATION_STEPS.map((item) => (
              <div key={item.step} className="p-6">
                <span className="mb-3.5 inline-block rounded-md border border-white/20 bg-white/[0.04] px-2.5 py-0.5 font-mono text-xs text-white">
                  {item.step}
                </span>
                <h4 className="mb-1.5 font-display text-base font-semibold text-white">
                  {item.title}
                </h4>
                <p className="text-xs leading-relaxed text-neutral-400">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
