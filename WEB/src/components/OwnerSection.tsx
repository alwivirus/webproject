"use client";

import React, { useState } from "react";
import {
  OWNER_CONTACTS,
  SITE_INFO,
  SOCIABUZZ_CONFIG,
  type OwnerContact,
} from "@/data/catalog";
import {
  ArrowUpRightIcon,
  CheckIcon,
  CopyIcon,
  InstagramIcon,
  PhoneIcon,
  SociaBuzzIcon,
  TikTokIcon,
  VelzxdProfileEmblem,
  WhatsAppIcon,
} from "./BrandIcons";

interface OwnerSectionProps {
  onCopy: (value: string, label: string) => void;
}

type ContactFilter = "all" | "social" | "whatsapp" | "payment";
type AvatarFilterId = "original" | "noir" | "silver" | "contrast";

const AVATAR_FILTERS: { id: AvatarFilterId; label: string; className: string }[] = [
  { id: "original", label: "Original", className: "" },
  { id: "noir", label: "Noir B&W", className: "grayscale contrast-125" },
  { id: "silver", label: "Silver", className: "grayscale brightness-110 contrast-110" },
  { id: "contrast", label: "Sharp", className: "contrast-125 saturate-50" },
];

const CONTACT_FILTERS: { id: ContactFilter; label: string }[] = [
  { id: "all", label: "Semua" },
  { id: "social", label: "Sosial Media" },
  { id: "whatsapp", label: "WhatsApp" },
  { id: "payment", label: "SociaBuzz" },
];

function renderPlatformIcon(id: OwnerContact["id"]) {
  switch (id) {
    case "tiktok":
      return <TikTokIcon className="h-5 w-5" />;
    case "instagram":
      return <InstagramIcon className="h-5 w-5" />;
    case "wa-main":
    case "wa-backup":
      return <WhatsAppIcon className="h-5 w-5" />;
    case "sociabuzz":
      return <SociaBuzzIcon className="h-5 w-5" />;
  }
}

export default function OwnerSection({ onCopy }: OwnerSectionProps) {
  const [contactFilter, setContactFilter] = useState<ContactFilter>("all");
  const [avatarFilter, setAvatarFilter] = useState<AvatarFilterId>("original");

  const activeAvatarFilterClass =
    AVATAR_FILTERS.find((f) => f.id === avatarFilter)?.className ?? "";

  const filteredContacts = OWNER_CONTACTS.filter((contact) =>
    contactFilter === "all" ? true : contact.category === contactFilter
  );

  return (
    <section
      id="owner"
      className="relative overflow-hidden border-t border-white/[0.08] py-20 sm:py-24"
    >
      {/* Subtle monochrome depth orb */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-10 h-[360px] w-[360px] rounded-full bg-white/[0.03] blur-[120px]"
      />

      <div className="relative mx-auto w-full max-w-[1160px] px-5 sm:px-6">
        {/* Section Header */}
        <div className="reveal mb-12 flex flex-col justify-between gap-4 lg:flex-row lg:items-end lg:gap-8">
          <div className="max-w-[520px]">
            <span className="mb-2.5 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-neutral-500">
              <span className="h-px w-5 bg-neutral-600" />
              PROFILE &amp; CONTACT // OFFICIAL
            </span>
            <h2 className="font-display text-3xl font-bold tracking-[-0.03em] text-white sm:text-4xl">
              Profil Owner / Dev
            </h2>
          </div>
          <p className="max-w-[490px] text-sm leading-relaxed text-neutral-400 sm:text-[0.95rem]">
            Profil resmi <strong className="text-white">{SITE_INFO.brand}</strong> lengkap dengan filter profil, ikon media sosial resmi, dan tombol akses langsung WhatsApp tanpa mengekspos nomor pribadi.
          </p>
        </div>

        <div className="grid items-start gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          {/* Left: Dedicated Premium Owner Profile Card with Avatar Filter */}
          <aside className="reveal overflow-hidden rounded-2xl border border-white/[0.11] bg-gradient-to-b from-[#161616] to-[#0c0c0c] shadow-[0_24px_70px_rgba(0,0,0,0.65)]">
            {/* Monochrome Cover Banner */}
            <div className="relative h-28 overflow-hidden border-b border-white/[0.08] bg-gradient-to-br from-neutral-800/80 via-[#121212] to-black">
              <div
                aria-hidden="true"
                className="hero-bg-grid absolute inset-0 opacity-70"
              />
              <div className="absolute right-4 top-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/65 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-neutral-200 backdrop-blur-md">
                <span className="h-1.5 w-1.5 rounded-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.9)]" />
                <span>ONLINE</span>
              </div>
            </div>

            <div className="px-6 pb-6 sm:px-7 sm:pb-7">
              {/* Overlapping Avatar + Identity */}
              <div className="-mt-12 mb-5 flex items-end justify-between gap-4">
                <VelzxdProfileEmblem
                  className="h-24 w-24 shrink-0"
                  imageFilterClass={activeAvatarFilterClass}
                />
                <span className="mb-1 rounded-full border border-white/15 bg-white/[0.05] px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-neutral-300">
                  VERIFIED DEV
                </span>
              </div>

              <div className="mb-5">
                <div className="flex items-center gap-2">
                  <h3 className="font-display text-2xl font-bold tracking-[0.03em] text-white">
                    {SITE_INFO.brand}
                  </h3>
                  <span
                    title="Verified Owner & Developer"
                    className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-white text-black"
                  >
                    <CheckIcon className="h-3 w-3" />
                  </span>
                </div>
                <p className="mt-0.5 text-xs text-neutral-400">
                  {SITE_INFO.ownerRole} &bull; {SITE_INFO.subtitle}
                </p>
              </div>

              {/* Interactive Avatar Filter Profil Selector */}
              <div className="mb-5 rounded-xl border border-white/[0.08] bg-black/45 p-3">
                <div className="mb-2 flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-neutral-500">
                    FILTER PROFIL
                  </span>
                  <span className="font-mono text-[10px] uppercase text-neutral-300">
                    {AVATAR_FILTERS.find((f) => f.id === avatarFilter)?.label}
                  </span>
                </div>
                <div className="grid grid-cols-4 gap-1.5">
                  {AVATAR_FILTERS.map((f) => {
                    const active = avatarFilter === f.id;
                    return (
                      <button
                        key={f.id}
                        type="button"
                        onClick={() => setAvatarFilter(f.id)}
                        className={`rounded-lg px-2 py-1.5 font-mono text-[10px] font-medium transition ${
                          active
                            ? "bg-white text-black font-semibold"
                            : "border border-white/[0.08] bg-white/[0.02] text-neutral-400 hover:border-white/25 hover:text-white"
                        }`}
                      >
                        {f.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <p className="mb-5 border-y border-white/[0.08] py-4 text-sm leading-relaxed text-neutral-400">
                Pengelola resmi <strong className="text-white">Optimizer PC / Laptop &amp; Lisensi Login</strong> serta{" "}
                <strong className="text-white">Hub Akun Game</strong>. Seluruh transaksi resmi hanya melalui kontak terverifikasi di website ini.
              </p>

              {/* Profile Stats Row */}
              <div className="mb-5 grid grid-cols-3 gap-2 text-center">
                <div className="rounded-xl border border-white/[0.08] bg-white/[0.02] py-2.5">
                  <strong className="block font-display text-base font-bold text-white">
                    02
                  </strong>
                  <span className="font-mono text-[9px] uppercase tracking-[0.1em] text-neutral-500">
                    PRODUK
                  </span>
                </div>
                <div className="rounded-xl border border-white/[0.08] bg-white/[0.02] py-2.5">
                  <strong className="block font-display text-base font-bold text-white">
                    FAST
                  </strong>
                  <span className="font-mono text-[9px] uppercase tracking-[0.1em] text-neutral-500">
                    RESPON
                  </span>
                </div>
                <div className="rounded-xl border border-white/[0.08] bg-white/[0.02] py-2.5">
                  <strong className="block font-display text-base font-bold text-white">
                    100%
                  </strong>
                  <span className="font-mono text-[9px] uppercase tracking-[0.1em] text-neutral-500">
                    OFFICIAL
                  </span>
                </div>
              </div>

              {/* Complete Official Brand Icons Quick Dock (No Phone Numbers in Tooltips) */}
              <div>
                <span className="mb-2.5 block font-mono text-[10px] uppercase tracking-[0.12em] text-neutral-500">
                  OFFICIAL SOCIAL &amp; CHAT DOCK
                </span>
                <div className="grid grid-cols-5 gap-2">
                  <a
                    href="https://www.tiktok.com/@emu_velz"
                    target="_blank"
                    rel="noopener noreferrer"
                    title="TikTok @emu_velz"
                    aria-label="TikTok @emu_velz"
                    className="flex h-11 items-center justify-center rounded-xl border border-white/[0.09] bg-white/[0.03] text-neutral-300 transition hover:-translate-y-0.5 hover:border-white hover:bg-white hover:text-black"
                  >
                    <TikTokIcon className="h-5 w-5" />
                  </a>
                  <a
                    href="https://www.instagram.com/fidz_alq"
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Instagram @fidz_alq"
                    aria-label="Instagram @fidz_alq"
                    className="flex h-11 items-center justify-center rounded-xl border border-white/[0.09] bg-white/[0.03] text-neutral-300 transition hover:-translate-y-0.5 hover:border-white hover:bg-white hover:text-black"
                  >
                    <InstagramIcon className="h-5 w-5" />
                  </a>
                  <a
                    href={`https://wa.me/${SITE_INFO.waPrimaryNumber}?text=${encodeURIComponent(
                      "Halo VELZXD, saya ingin bertanya tentang produk."
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="WhatsApp Utama VELZXD"
                    aria-label="WhatsApp Utama VELZXD"
                    className="flex h-11 items-center justify-center rounded-xl border border-white/[0.09] bg-white/[0.03] text-neutral-300 transition hover:-translate-y-0.5 hover:border-white hover:bg-white hover:text-black"
                  >
                    <WhatsAppIcon className="h-5 w-5" />
                  </a>
                  <a
                    href={`https://wa.me/${SITE_INFO.waBackupNumber}?text=${encodeURIComponent(
                      "Halo Admin Cadangan VELZXD, saya ingin bertanya tentang produk."
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="WhatsApp Cadangan VELZXD"
                    aria-label="WhatsApp Cadangan VELZXD"
                    className="flex h-11 items-center justify-center rounded-xl border border-white/[0.09] bg-white/[0.03] text-neutral-300 transition hover:-translate-y-0.5 hover:border-white hover:bg-white hover:text-black"
                  >
                    <PhoneIcon className="h-5 w-5" />
                  </a>
                  <a
                    href={SOCIABUZZ_CONFIG.tribeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="SociaBuzz VELZXD"
                    aria-label="SociaBuzz VELZXD"
                    className="flex h-11 items-center justify-center rounded-xl border border-white/[0.09] bg-white/[0.03] text-neutral-300 transition hover:-translate-y-0.5 hover:border-white hover:bg-white hover:text-black"
                  >
                    <SociaBuzzIcon className="h-5 w-5" />
                  </a>
                </div>
              </div>
            </div>
          </aside>

          {/* Right: Interactive Contact Category Filter + Structured Contact Cards */}
          <div className="flex flex-col gap-4">
            {/* Filter Tabs */}
            <div className="reveal flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.02] p-2.5">
              <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Filter Kontak Owner">
                {CONTACT_FILTERS.map((tab) => {
                  const isActive = contactFilter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setContactFilter(tab.id)}
                      className={`rounded-xl px-4 py-2 text-xs font-semibold transition ${
                        isActive
                          ? "bg-white text-black shadow-sm"
                          : "text-neutral-400 hover:bg-white/[0.05] hover:text-white"
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
              <span className="hidden px-2 font-mono text-[10px] uppercase tracking-[0.12em] text-neutral-500 sm:inline">
                {filteredContacts.length} KANAL AKTIF
              </span>
            </div>

            {/* Contact Cards Grid */}
            <div className="grid gap-4 sm:grid-cols-2">
              {filteredContacts.map((contact) => (
                <article
                  key={contact.id}
                  className={`group relative flex flex-col overflow-hidden rounded-2xl border p-5 transition duration-300 hover:-translate-y-0.5 ${
                    contact.featured
                      ? "border-white/25 bg-gradient-to-b from-white/[0.07] to-white/[0.015] hover:border-white/45"
                      : "border-white/[0.09] bg-gradient-to-b from-white/[0.04] to-white/[0.01] hover:border-white/25"
                  }`}
                >
                  <div className="mb-4 flex items-center justify-between gap-3">
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-xl ${
                        contact.featured
                          ? "bg-white text-black shadow-[0_0_18px_rgba(255,255,255,0.2)]"
                          : "border border-white/15 bg-white/[0.06] text-white"
                      }`}
                    >
                      {renderPlatformIcon(contact.id)}
                    </div>

                    {contact.featured ? (
                      <span className="rounded-full bg-white px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.08em] text-black">
                        {contact.badge}
                      </span>
                    ) : (
                      <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-neutral-500">
                        {contact.platform}
                      </span>
                    )}
                  </div>

                  <div className="mb-5">
                    <h4 className="font-display text-lg font-bold text-white">
                      {contact.title}
                    </h4>
                    <span className="mb-2 block font-mono text-[10px] uppercase tracking-[0.08em] text-neutral-500">
                      {contact.subtitle}
                    </span>
                    <p className="text-xs leading-relaxed text-neutral-400">
                      {contact.description}
                    </p>
                  </div>

                  <div className="mt-auto flex items-center gap-2">
                    <a
                      href={contact.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl px-3.5 py-2.5 text-xs font-semibold transition ${
                        contact.featured
                          ? "bg-white text-black hover:bg-neutral-200"
                          : "border border-white/15 bg-white/[0.06] text-white hover:border-white/30 hover:bg-white/[0.11]"
                      }`}
                    >
                      <span>{contact.ctaLabel}</span>
                      <ArrowUpRightIcon className="h-3.5 w-3.5" />
                    </a>

                    {contact.copyValue && contact.copyLabel && (
                      <button
                        type="button"
                        onClick={() =>
                          onCopy(contact.copyValue!, contact.copyLabel!)
                        }
                        title={`Salin ${contact.copyLabel}`}
                        aria-label={`Salin ${contact.copyLabel}`}
                        className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 text-neutral-400 transition hover:border-white/30 hover:bg-white/[0.06] hover:text-white"
                      >
                        <CopyIcon className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
