"use client";

import React from "react";
import {
  ACTIVATION_STEPS,
  LICENSE_TIERS,
  OPTIMIZER_FEATURES,
} from "@/data/catalog";
import {
  ApkIcon,
  ArrowRightIcon,
  CheckIcon,
  KeyIcon,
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
      className="border-t border-neutral-800/80 py-20 sm:py-24"
    >
      <div className="mx-auto w-full max-w-[1160px] px-5 sm:px-6">
        {/* Section Header */}
        <div className="reveal mb-11 flex flex-col justify-between gap-4 lg:flex-row lg:items-end lg:gap-8">
          <div className="max-w-[520px]">
            <span className="mb-2.5 inline-block font-mono text-[11px] uppercase tracking-[0.14em] text-neutral-500">
              PRODUK 01 // SOFTWARE &amp; ACCESS
            </span>
            <h2 className="font-display text-3xl font-bold tracking-[-0.03em] text-white sm:text-4xl">
              Optimizer
            </h2>
          </div>
          <p className="max-w-[480px] text-sm leading-relaxed text-neutral-400 sm:text-[0.95rem]">
            Paket optimasi perangkat terstruktur dari <strong className="text-white">VELZXD</strong> yang terdiri dari file aplikasi{" "}
            <strong className="text-white">Optimizer APK</strong> dan{" "}
            <strong className="text-white">Lisensi Login</strong> resmi untuk membuka seluruh fitur performa.
          </p>
        </div>

        {/* Two Core Cards: APK + Lisensi Login */}
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Card 1: Optimizer APK */}
          <article className="reveal flex flex-col rounded-2xl border border-neutral-800 bg-[#111111] p-6 transition hover:-translate-y-0.5 hover:border-neutral-600 sm:p-7">
            <div className="mb-6 flex items-center justify-between">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-neutral-700 bg-[#181818] text-white">
                <ApkIcon className="h-5 w-5" />
              </div>
              <span className="rounded-full bg-white px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.1em] text-black">
                KOMPONEN 01
              </span>
            </div>

            <h3 className="mb-2.5 font-display text-2xl font-bold tracking-[-0.02em] text-white">
              Optimizer APK
            </h3>
            <p className="mb-6 text-sm leading-relaxed text-neutral-400">
              Aplikasi ringan berbasis Android yang dirancang untuk memaksimalkan stabilitas sistem, mengurangi lag, dan menjaga frame rate tetap konsisten saat bermain game.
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

            <div className="mt-auto flex items-center justify-between border-t border-neutral-800 pt-4 text-xs text-neutral-500">
              <span>
                Format: <strong className="font-semibold text-neutral-200">.APK Official</strong>
              </span>
              <span>
                Platform: <strong className="font-semibold text-neutral-200">Android</strong>
              </span>
            </div>

            <div className="mt-5">
              <button
                type="button"
                onClick={() =>
                  onOpenOrder(
                    "Optimizer APK + Lisensi Login",
                    "Paket Lengkap (APK + Lisensi)"
                  )
                }
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-black transition hover:bg-neutral-200"
              >
                <span>Order Optimizer APK</span>
                <ArrowRightIcon className="h-4 w-4" />
              </button>
            </div>
          </article>

          {/* Card 2: Lisensi Login */}
          <article className="reveal flex flex-col rounded-2xl border border-neutral-700/80 bg-gradient-to-b from-[#171717] to-[#101010] p-6 transition hover:-translate-y-0.5 hover:border-neutral-500 sm:p-7">
            <div className="mb-6 flex items-center justify-between">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-black">
                <KeyIcon className="h-5 w-5" />
              </div>
              <span className="rounded-full border border-neutral-700 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-neutral-300">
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
                  className={`flex items-center justify-between gap-3 rounded-xl border px-4 py-3.5 ${
                    tier.featured
                      ? "border-white/30 bg-white/[0.06]"
                      : "border-neutral-800 bg-white/[0.02]"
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
                        : "border border-neutral-700 bg-[#1a1a1a] text-white hover:border-neutral-500"
                    }`}
                  >
                    Pilih
                  </button>
                </div>
              ))}
            </div>

            <div className="mt-auto flex items-center justify-between border-t border-neutral-800 pt-4 text-xs text-neutral-500">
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
        <div className="reveal mt-7 overflow-hidden rounded-2xl border border-neutral-800 bg-[#0e0e0e]">
          <div className="flex items-center justify-between border-b border-neutral-800 px-6 py-3.5 font-mono text-[11px] uppercase tracking-[0.12em] text-neutral-500">
            <span>ALUR AKTIVASI OPTIMIZER</span>
            <span>3 LANGKAH MUDAH</span>
          </div>

          <div className="grid divide-y divide-neutral-800 lg:grid-cols-3 lg:divide-x lg:divide-y-0">
            {ACTIVATION_STEPS.map((item) => (
              <div key={item.step} className="p-6">
                <span className="mb-3.5 inline-block rounded-md border border-neutral-700 px-2.5 py-0.5 font-mono text-xs text-white">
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
