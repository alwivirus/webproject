"use client";

import React, { useState } from "react";
import { SITE_INFO } from "@/data/catalog";
import { CloseIcon, MenuIcon, PlayIcon, VelzxdMark } from "./BrandIcons";

interface NavbarProps {
  activeSection: string;
  onReplayIntro: () => void;
}

const NAV_LINKS = [
  { href: "#home", id: "home", label: "Home" },
  { href: "#optimizer", id: "optimizer", label: "Optimizer" },
  { href: "#akun-game", id: "akun-game", label: "Akun Game" },
  { href: "#owner", id: "owner", label: "Owner & Dev" },
  { href: "#faq", id: "faq", label: "Panduan" },
];

export default function Navbar({ activeSection, onReplayIntro }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleMobileReplay = () => {
    setMobileOpen(false);
    onReplayIntro();
  };

  return (
    <header className="sticky top-0 z-50 h-[72px] border-b border-neutral-800/80 bg-[#080808]/85 backdrop-blur-md">
      <div className="mx-auto flex h-full w-full max-w-[1160px] items-center justify-between gap-4 px-5 sm:px-6">
        {/* Brand */}
        <a
          href="#home"
          className="inline-flex items-center gap-3 group"
          aria-label="VELZXD Home"
        >
          <VelzxdMark className="h-9 w-9 text-white transition-transform duration-300 group-hover:scale-105" />
          <span className="flex flex-col leading-tight">
            <strong className="font-display text-base font-bold tracking-[0.1em] text-white">
              {SITE_INFO.brand}
            </strong>
            <small className="font-mono text-[10px] tracking-[0.15em] text-neutral-500">
              {SITE_INFO.tagline}
            </small>
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="Navigasi Utama">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                className={`rounded-lg px-3.5 py-2 text-sm font-medium transition ${
                  isActive
                    ? "bg-white/10 text-white"
                    : "text-neutral-400 hover:bg-white/5 hover:text-white"
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onReplayIntro}
            title="Putar Ulang Animasi Loading"
            className="hidden items-center gap-1.5 rounded-lg border border-neutral-800 px-3 py-2 text-xs font-medium text-neutral-300 transition hover:border-neutral-500 hover:bg-white/5 hover:text-white md:inline-flex"
          >
            <PlayIcon className="h-3.5 w-3.5" />
            <span>Intro</span>
          </button>

          <a
            href="#owner"
            className="hidden rounded-lg border border-white bg-white px-4 py-2 text-xs font-semibold text-black transition hover:bg-neutral-200 md:inline-flex"
          >
            Hubungi Owner
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Tutup Menu" : "Buka Menu"}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-neutral-800 text-white transition hover:border-neutral-600 md:hidden"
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
        <div className="border-b border-neutral-800 bg-[#0a0a0a] shadow-2xl md:hidden">
          <div className="mx-auto flex max-w-[1160px] flex-col gap-1 px-5 py-4">
            {NAV_LINKS.map((link, idx) => (
              <a
                key={link.id}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg border border-transparent px-3.5 py-3 font-mono text-xs uppercase tracking-[0.08em] text-neutral-300 transition hover:border-neutral-800 hover:bg-neutral-900 hover:text-white"
              >
                0{idx + 1} / {link.label}
              </a>
            ))}

            <div className="mt-3 grid gap-2.5 border-t border-neutral-800 pt-4">
              <button
                type="button"
                onClick={handleMobileReplay}
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-neutral-700 bg-neutral-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:border-neutral-500"
              >
                <PlayIcon className="h-4 w-4" />
                <span>Putar Ulang Animasi Intro</span>
              </button>
              <a
                href={`https://wa.me/${SITE_INFO.waPrimaryNumber}?text=${encodeURIComponent(
                  "Halo VELZXD, saya ingin bertanya tentang produk di website."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center rounded-lg bg-white px-4 py-2.5 text-sm font-semibold text-black transition hover:bg-neutral-200"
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
