"use client";

import React from "react";
import { ArrowUpRightIcon, ChevronRightIcon } from "./BrandIcons";

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative overflow-hidden pb-16 pt-14 sm:pb-20 sm:pt-20"
    >
      {/* Subtle Architectural Grid Backdrop */}
      <div
        aria-hidden="true"
        className="hero-bg-grid pointer-events-none absolute inset-0"
      />

      <div className="relative mx-auto w-full max-w-[1160px] px-5 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
          {/* Left Content */}
          <div className="reveal">
            <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-neutral-800 bg-[#121212] px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-neutral-300">
              <span className="h-2 w-2 rounded-full bg-white shadow-[0_0_0_4px_rgba(255,255,255,0.14)]" />
              <span>VELZXD OFFICIAL // OPEN ORDER</span>
            </div>

            <h1 className="mb-5 font-display text-4xl font-bold leading-[1.06] tracking-[-0.035em] text-white sm:text-5xl lg:text-[3.75rem]">
              Optimizer Performa &amp;{" "}
              <span className="text-neutral-500">Akun Game</span> Dalam Satu
              Tempat.
            </h1>

            <p className="mb-8 max-w-[560px] text-base leading-relaxed text-neutral-400 sm:text-[1.04rem]">
              Website katalog resmi <strong className="font-semibold text-white">VELZXD</strong> — menyediakan{" "}
              <strong className="font-semibold text-white">Optimizer APK</strong> lengkap dengan{" "}
              <strong className="font-semibold text-white">Lisensi Login</strong> terverifikasi, serta akses stok{" "}
              <strong className="font-semibold text-white">Akun Game</strong> langsung melalui Grup WhatsApp &amp; Saluran Official.
            </p>

            <div className="flex flex-wrap gap-3">
              <a
                href="#optimizer"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-white bg-white px-5 py-3 text-sm font-semibold text-black transition hover:bg-neutral-200"
              >
                <span>Lihat Produk Optimizer</span>
                <ArrowUpRightIcon className="h-4 w-4" />
              </a>

              <a
                href="#akun-game"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-neutral-800 bg-[#161616] px-5 py-3 text-sm font-semibold text-white transition hover:border-neutral-600 hover:bg-[#1f1f1f]"
              >
                <span>Akses Grup Akun Game</span>
              </a>
            </div>
          </div>

          {/* Right Directory Spec Card */}
          <aside
            aria-label="Ringkasan Layanan VELZXD"
            className="reveal overflow-hidden rounded-2xl border border-neutral-800 bg-gradient-to-b from-[#141414] to-[#0c0c0c] shadow-[0_24px_64px_rgba(0,0,0,0.6)]"
          >
            <div className="flex items-center justify-between border-b border-neutral-800/80 px-5 py-4">
              <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-neutral-500">
                DIRECTORY // 02 PRODUK UTAMA
              </span>
              <span className="rounded-full border border-neutral-700 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-neutral-300">
                VERIFIED
              </span>
            </div>

            <div className="divide-y divide-neutral-800/80">
              <a
                href="#optimizer"
                className="group flex items-center gap-4 px-5 py-[18px] transition hover:bg-white/[0.03]"
              >
                <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-neutral-800 font-mono text-xs text-neutral-400">
                  01
                </div>
                <div className="min-w-0 flex-1 py-0.5">
                  <strong className="block text-sm font-semibold text-white">
                    Optimizer APK + Lisensi Login
                  </strong>
                  <span className="block text-xs text-neutral-400">
                    Aplikasi optimasi performa + key akses resmi
                  </span>
                </div>
                <ChevronRightIcon className="h-4 w-4 text-neutral-500 transition-transform group-hover:translate-x-1 group-hover:text-white" />
              </a>

              <a
                href="#akun-game"
                className="group flex items-center gap-4 px-5 py-[18px] transition hover:bg-white/[0.03]"
              >
                <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-neutral-800 font-mono text-xs text-neutral-400">
                  02
                </div>
                <div className="min-w-0 flex-1 py-0.5">
                  <strong className="block text-sm font-semibold text-white">
                    Akun Game Official Hub
                  </strong>
                  <span className="block text-xs text-neutral-400">
                    Masuk via Grup WA &amp; Saluran Official
                  </span>
                </div>
                <ChevronRightIcon className="h-4 w-4 text-neutral-500 transition-transform group-hover:translate-x-1 group-hover:text-white" />
              </a>

              <a
                href="#owner"
                className="group flex items-center gap-4 px-5 py-[18px] transition hover:bg-white/[0.03]"
              >
                <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-neutral-800 font-mono text-xs text-neutral-400">
                  03
                </div>
                <div className="min-w-0 flex-1 py-0.5">
                  <strong className="block text-sm font-semibold text-white">
                    Direct Owner &amp; Developer
                  </strong>
                  <span className="block text-xs text-neutral-400">
                    TikTok, Instagram, WA Utama &amp; Cadangan
                  </span>
                </div>
                <ChevronRightIcon className="h-4 w-4 text-neutral-500 transition-transform group-hover:translate-x-1 group-hover:text-white" />
              </a>
            </div>

            <div className="flex items-center justify-between border-t border-neutral-800/80 bg-white/[0.015] px-5 py-3.5 text-xs text-neutral-400">
              <span>Transaksi Langsung &amp; Aman</span>
              <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-neutral-500">
                NO CLONE
              </span>
            </div>
          </aside>
        </div>

        {/* Structured Highlights Strip */}
        <div className="reveal mt-14 grid overflow-hidden rounded-2xl border border-neutral-800/90 bg-[#111111] divide-y divide-neutral-800/90 lg:grid-cols-3 lg:divide-x lg:divide-y-0">
          <div className="flex items-start gap-3.5 p-6">
            <span className="pt-0.5 font-mono text-xs text-neutral-500">01</span>
            <div>
              <strong className="mb-1 block text-sm font-semibold text-white">
                Sistem Lisensi Resmi
              </strong>
              <p className="text-xs leading-relaxed text-neutral-400">
                Akses login tervalidasi khusus pembeli resmi VELZXD Optimizer.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5 p-6">
            <span className="pt-0.5 font-mono text-xs text-neutral-500">02</span>
            <div>
              <strong className="mb-1 block text-sm font-semibold text-white">
                Update Stok Real-Time
              </strong>
              <p className="text-xs leading-relaxed text-neutral-400">
                Katalog akun game rutin masuk ke Grup &amp; Saluran WhatsApp resmi.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5 p-6">
            <span className="pt-0.5 font-mono text-xs text-neutral-500">03</span>
            <div>
              <strong className="mb-1 block text-sm font-semibold text-white">
                Support Langsung Dev
              </strong>
              <p className="text-xs leading-relaxed text-neutral-400">
                Bantuan instalasi &amp; kendala langsung ke kontak Owner VELZXD.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
