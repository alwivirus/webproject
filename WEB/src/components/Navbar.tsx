"use client";

import React, { useState } from "react";
import { SITE_INFO } from "@/data/catalog";
import {
  CloseIcon,
  MenuIcon,
  PlayIcon,
  SpotifyIcon,
  VelzxdMark,
} from "./BrandIcons";

interface NavbarProps {
  activeSection: string;
  onReplayIntro: () => void;
  musicPlaying: boolean;
  onToggleMusic: () => void;
  onOpenMusicPlayer: () => void;
}

const NAV_LINKS = [
  { href: "#home", id: "home", label: "Home" },
  { href: "#optimizer", id: "optimizer", label: "Optimizer" },
  { href: "#akun-game", id: "akun-game", label: "Akun Game" },
  { href: "#owner", id: "owner", label: "Profil" },
  { href: "#faq", id: "faq", label: "Panduan" },
];

export default function Navbar({
  activeSection,
  onReplayIntro,
  musicPlaying,
  onToggleMusic,
  onOpenMusicPlayer,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleMobileReplay = () => {
    setMobileOpen(false);
    onReplayIntro();
  };

  return (
    <header className="sticky top-0 z-50 h-[72px] border-b border-white/[0.08] bg-[#060606]/82 backdrop-blur-xl">
      <div className="mx-auto flex h-full w-full max-w-[1160px] items-center justify-between gap-4 px-5 sm:px-6">
        {/* Brand */}
        <a
          href="#home"
          className="group inline-flex items-center gap-3"
          aria-label="VELZXD Home"
        >
          <VelzxdMark className="h-9 w-9 transition-transform duration-300 group-hover:scale-105" />
          <span className="flex flex-col leading-tight">
            <strong className="font-display text-base font-bold tracking-[0.12em] text-white">
              {SITE_INFO.brand}
            </strong>
            <small className="font-mono text-[10px] tracking-[0.15em] text-neutral-500">
              {SITE_INFO.tagline}
            </small>
          </span>
        </a>

        {/* Desktop Nav */}
        <nav
          className="hidden items-center gap-1 rounded-full border border-white/[0.08] bg-white/[0.025] p-1 md:flex"
          aria-label="Navigasi Utama"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                  isActive
                    ? "bg-white text-black font-semibold shadow-sm"
                    : "text-neutral-400 hover:bg-white/[0.06] hover:text-white"
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          {/* Music ON / OFF Quick Pill */}
          <button
            type="button"
            onClick={onToggleMusic}
            title="Putar / Matikan Musik: Ed Sheeran - Perfect"
            className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.08em] transition ${
              musicPlaying
                ? "border-white bg-white text-black font-semibold shadow-[0_0_20px_rgba(255,255,255,0.2)]"
                : "border-white/15 bg-white/[0.04] text-neutral-300 hover:border-white/35 hover:text-white"
            }`}
          >
            <SpotifyIcon className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">
              {musicPlaying ? "Music: ON" : "Music: OFF"}
            </span>
            {musicPlaying && (
              <span className="eq-bars eq-bars--dark" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={onReplayIntro}
            title="Putar Ulang Animasi Loading"
            className="hidden items-center gap-1.5 rounded-full border border-white/10 px-3 py-1.5 text-xs font-medium text-neutral-300 transition hover:border-white/30 hover:bg-white/[0.05] hover:text-white lg:inline-flex"
          >
            <PlayIcon className="h-3 w-3" />
            <span>Intro</span>
          </button>

          <a
            href="#owner"
            className="hidden rounded-full border border-white bg-white px-4 py-1.5 text-xs font-semibold text-black transition hover:bg-neutral-200 md:inline-flex"
          >
            Profil Owner
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Tutup Menu" : "Buka Menu"}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 text-white transition hover:border-white/35 md:hidden"
          >
            {mobileOpen ? (
              <CloseIcon className="h-5 w-5" />
            ) : (
              <MenuIcon className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-b border-white/10 bg-[#090909]/98 shadow-2xl backdrop-blur-xl md:hidden">
          <div className="mx-auto flex max-w-[1160px] flex-col gap-1 px-5 py-4">
            {NAV_LINKS.map((link, idx) => (
              <a
                key={link.id}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl border border-transparent px-3.5 py-3 font-mono text-xs uppercase tracking-[0.08em] text-neutral-300 transition hover:border-white/10 hover:bg-white/[0.04] hover:text-white"
              >
                0{idx + 1} / {link.label}
              </a>
            ))}

            <div className="mt-3 grid gap-2.5 border-t border-white/10 pt-4">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenMusicPlayer();
                }}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2.5 text-sm font-semibold text-white transition hover:border-white/35"
              >
                <SpotifyIcon className="h-4 w-4" />
                <span>Buka Spotify Player (Perfect)</span>
              </button>
              <button
                type="button"
                onClick={handleMobileReplay}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2.5 text-sm font-semibold text-white transition hover:border-white/35"
              >
                <PlayIcon className="h-3.5 w-3.5" />
                <span>Putar Ulang Animasi Intro</span>
              </button>
              <a
                href={`https://wa.me/${SITE_INFO.waPrimaryNumber}?text=${encodeURIComponent(
                  "Halo VELZXD, saya ingin bertanya tentang produk di website."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-black transition hover:bg-neutral-200"
              >
                Chat WhatsApp Utama
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
