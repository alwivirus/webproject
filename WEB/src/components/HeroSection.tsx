"use client";

import React from "react";
import { MUSIC_TRACK } from "@/data/catalog";
import {
  ArrowUpRightIcon,
  ChevronRightIcon,
  PauseIcon,
  PlayIcon,
  SpotifyIcon,
} from "./BrandIcons";

interface HeroSectionProps {
  musicPlaying: boolean;
  onToggleMusic: () => void;
  onOpenMusicPlayer: () => void;
}

export default function HeroSection({
  musicPlaying,
  onToggleMusic,
  onOpenMusicPlayer,
}: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative overflow-hidden pb-16 pt-14 sm:pb-24 sm:pt-20"
    >
      {/* Subtle Architectural Grid & Monochrome Ambient Glow */}
      <div
        aria-hidden="true"
        className="hero-bg-grid pointer-events-none absolute inset-0"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-[420px] w-[780px] -translate-x-1/2 rounded-full bg-white/[0.045] blur-[130px]"
      />

      <div className="relative mx-auto w-full max-w-[1160px] px-5 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-[1.14fr_0.86fr] lg:gap-12">
          {/* Left Content */}
          <div className="reveal">
            <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-neutral-300 backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-white shadow-[0_0_0_4px_rgba(255,255,255,0.16)]" />
              <span>VELZXD OFFICIAL // OPEN ORDER</span>
            </div>

            <h1 className="mb-5 font-display text-4xl font-bold leading-[1.05] tracking-[-0.035em] text-white sm:text-5xl lg:text-[3.85rem]">
              Optimizer Performa &amp;{" "}
              <span className="bg-gradient-to-b from-neutral-300 to-neutral-600 bg-clip-text text-transparent">
                Akun Game
              </span>{" "}
              Dalam Satu Tempat.
            </h1>

            <p className="mb-8 max-w-[560px] text-base leading-relaxed text-neutral-400 sm:text-[1.04rem]">
              Website katalog resmi{" "}
              <strong className="font-semibold text-white">VELZXD</strong> — menyediakan{" "}
              <strong className="font-semibold text-white">Optimizer PC / Laptop</strong> lengkap dengan{" "}
              <strong className="font-semibold text-white">Lisensi Login</strong> terverifikasi, serta akses stok{" "}
              <strong className="font-semibold text-white">Akun Game</strong> langsung melalui Grup WhatsApp &amp; Saluran Official.
            </p>

            <div className="flex flex-wrap gap-3">
              <a
                href="#optimizer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white bg-white px-5 py-3.5 text-sm font-semibold text-black shadow-[0_10px_32px_rgba(255,255,255,0.16)] transition hover:bg-neutral-200"
              >
                <span>Lihat Produk Optimizer</span>
                <ArrowUpRightIcon className="h-4 w-4" />
              </a>

              <a
                href="#akun-game"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.05] px-5 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition hover:border-white/35 hover:bg-white/[0.1]"
              >
                <span>Akses Grup Akun Game</span>
              </a>
            </div>
          </div>

          {/* Right Directory Spec Panel + Mini Spotify Soundtrack Strip */}
          <aside
            aria-label="Ringkasan Layanan VELZXD"
            className="reveal relative overflow-hidden rounded-2xl border border-white/[0.12] bg-gradient-to-b from-white/[0.05] to-white/[0.012] shadow-[0_28px_80px_rgba(0,0,0,0.72)] backdrop-blur-md"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent"
            />

            <div className="flex items-center justify-between border-b border-white/[0.08] px-5 py-4">
              <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-neutral-400">
                DIRECTORY // 02 PRODUK UTAMA
              </span>
              <span className="rounded-full border border-white/20 bg-white/[0.05] px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-neutral-200">
                VERIFIED
              </span>
            </div>

            <div className="divide-y divide-white/[0.07]">
              <a
                href="#optimizer"
                className="group flex items-center gap-4 px-5 py-[18px] transition hover:bg-white/[0.04]"
              >
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/[0.04] font-mono text-xs text-neutral-300">
                  01
                </div>
                <div className="min-w-0 flex-1 py-0.5">
                  <strong className="block text-sm font-semibold text-white">
                    Optimizer PC / Laptop + Lisensi
                  </strong>
                  <span className="block text-xs text-neutral-400">
                    Aplikasi optimasi Windows + key akses resmi
                  </span>
                </div>
                <ChevronRightIcon className="h-4 w-4 text-neutral-500 transition-transform group-hover:translate-x-1 group-hover:text-white" />
              </a>

              <a
                href="#akun-game"
                className="group flex items-center gap-4 px-5 py-[18px] transition hover:bg-white/[0.04]"
              >
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/[0.04] font-mono text-xs text-neutral-300">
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
                className="group flex items-center gap-4 px-5 py-[18px] transition hover:bg-white/[0.04]"
              >
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/[0.04] font-mono text-xs text-neutral-300">
                  03
                </div>
                <div className="min-w-0 flex-1 py-0.5">
                  <strong className="block text-sm font-semibold text-white">
                    Profil Owner &amp; Developer
                  </strong>
                  <span className="block text-xs text-neutral-400">
                    Filter profil, sosial media, &amp; jalur WA resmi
                  </span>
                </div>
                <ChevronRightIcon className="h-4 w-4 text-neutral-500 transition-transform group-hover:translate-x-1 group-hover:text-white" />
              </a>
            </div>

            {/* Integrated Spotify Track Quick Control Bar */}
            <div className="flex items-center justify-between gap-3 border-t border-white/[0.08] bg-black/55 px-5 py-3.5">
              <button
                type="button"
                onClick={onOpenMusicPlayer}
                className="flex min-w-0 items-center gap-2.5 text-left group"
              >
                <SpotifyIcon className="h-4 w-4 shrink-0 text-white" />
                <div className="min-w-0 leading-tight">
                  <span className="block truncate text-xs font-semibold text-white group-hover:underline">
                    {MUSIC_TRACK.artist} — {MUSIC_TRACK.title}
                  </span>
                  <span className="block font-mono text-[10px] text-neutral-500">
                    {musicPlaying ? "SEDANG DIPUTAR" : "SOUNDTRACK WEB • KLIK PLAY"}
                  </span>
                </div>
              </button>

              <button
                type="button"
                onClick={onToggleMusic}
                aria-label={musicPlaying ? "Matikan Musik" : "Putar Musik"}
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-black transition hover:scale-105 hover:bg-neutral-200"
              >
                {musicPlaying ? (
                  <PauseIcon className="h-3.5 w-3.5" />
                ) : (
                  <PlayIcon className="ml-0.5 h-3.5 w-3.5" />
                )}
              </button>
            </div>
          </aside>
        </div>

        {/* Structured Highlights Strip */}
        <div className="reveal mt-14 grid overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.02] divide-y divide-white/[0.08] backdrop-blur-sm lg:grid-cols-3 lg:divide-x lg:divide-y-0">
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
