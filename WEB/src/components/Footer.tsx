"use client";

import React from "react";
import { SITE_INFO } from "@/data/catalog";
import { VelzxdMark } from "./BrandIcons";

interface FooterProps {
  onReplayIntro: () => void;
}

export default function Footer({ onReplayIntro }: FooterProps) {
  return (
    <footer className="border-t border-neutral-800/80 bg-[#050505] pb-8 pt-14">
      <div className="mx-auto w-full max-w-[1160px] px-5 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-8 border-b border-neutral-800/80 pb-9 md:flex-row">
          <div className="max-w-[430px]">
            <div className="inline-flex items-center gap-3">
              <VelzxdMark className="h-8 w-8 text-white" />
              <span className="flex flex-col leading-tight">
                <strong className="font-display text-sm font-bold tracking-[0.12em] text-white">
                  {SITE_INFO.brand}
                </strong>
                <small className="font-mono text-[10px] tracking-[0.14em] text-neutral-500">
                  {SITE_INFO.subtitle}
                </small>
              </span>
            </div>

            <p className="mt-3.5 text-xs leading-relaxed text-neutral-500">
              Website katalog resmi milik {SITE_INFO.brand} (@emu_velz &amp; @fidz_alq). Seluruh transaksi resmi hanya melalui kontak dan tautan yang tercantum di halaman ini.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-sm text-neutral-400">
            <a href="#home" className="transition hover:text-white">
              Home
            </a>
            <a href="#optimizer" className="transition hover:text-white">
              Optimizer
            </a>
            <a href="#akun-game" className="transition hover:text-white">
              Akun Game
            </a>
            <a href="#owner" className="transition hover:text-white">
              Owner &amp; Dev
            </a>
            <button
              type="button"
              onClick={onReplayIntro}
              className="rounded-lg border border-neutral-800 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.08em] text-neutral-300 transition hover:border-white hover:text-white"
            >
              Putar Ulang Intro
            </button>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-3 pt-6 text-xs text-neutral-500 sm:flex-row sm:items-center">
          <span>
            &copy; {new Date().getFullYear()} {SITE_INFO.brand}. All rights reserved.
          </span>
          <span className="font-mono text-[11px] uppercase tracking-[0.12em]">
            NEXT.JS // MONOCHROME EDITION
          </span>
        </div>
      </div>
    </footer>
  );
}
