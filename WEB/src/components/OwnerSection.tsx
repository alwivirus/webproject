"use client";

import React from "react";
import { OWNER_CONTACTS, SITE_INFO, type OwnerContact } from "@/data/catalog";
import {
  ArrowUpRightIcon,
  CheckIcon,
  CopyIcon,
  InstagramIcon,
  PhoneIcon,
  TikTokIcon,
  VelzxdProfileEmblem,
  WhatsAppIcon,
} from "./BrandIcons";

interface OwnerSectionProps {
  onCopy: (value: string, label: string) => void;
}

function renderPlatformIcon(id: OwnerContact["id"]) {
  switch (id) {
    case "tiktok":
      return <TikTokIcon className="h-5 w-5" />;
    case "instagram":
      return <InstagramIcon className="h-5 w-5" />;
    case "wa-main":
    case "wa-backup":
      return <WhatsAppIcon className="h-5 w-5" />;
  }
}

export default function OwnerSection({ onCopy }: OwnerSectionProps) {
  return (
    <section
      id="owner"
      className="border-t border-neutral-800/80 py-20 sm:py-24"
    >
      <div className="mx-auto w-full max-w-[1160px] px-5 sm:px-6">
        {/* Section Header */}
        <div className="reveal mb-11 flex flex-col justify-between gap-4 lg:flex-row lg:items-end lg:gap-8">
          <div className="max-w-[520px]">
            <span className="mb-2.5 inline-block font-mono text-[11px] uppercase tracking-[0.14em] text-neutral-500">
              CONTACT &amp; IDENTITY // OFFICIAL
            </span>
            <h2 className="font-display text-3xl font-bold tracking-[-0.03em] text-white sm:text-4xl">
              Hubungi Owner / Dev
            </h2>
          </div>
          <p className="max-w-[490px] text-sm leading-relaxed text-neutral-400 sm:text-[0.95rem]">
            Profil resmi Owner &amp; Developer <strong className="text-white">{SITE_INFO.brand}</strong> beserta seluruh akun media sosial dan nomor WhatsApp aktif untuk order, kerja sama, maupun bantuan teknis.
          </p>
        </div>

        <div className="grid items-stretch gap-6 lg:grid-cols-[0.86fr_1.14fr]">
          {/* Left: Owner Profile Logo Card */}
          <aside className="reveal flex flex-col justify-between rounded-2xl border border-neutral-800 bg-gradient-to-b from-[#161616] to-[#0e0e0e] p-6 sm:p-7">
            <div>
              <div className="mb-6 flex items-center gap-4">
                <VelzxdProfileEmblem className="h-20 w-20 shrink-0 text-white" />
                <div>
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
                    {SITE_INFO.ownerRole} &bull; {SITE_INFO.brand}
                  </p>
                  <div className="mt-2.5 inline-flex items-center gap-2 rounded-full border border-neutral-800 bg-white/[0.03] px-2.5 py-1 font-mono text-[10px] text-neutral-200">
                    <span className="h-1.5 w-1.5 rounded-full bg-white shadow-[0_0_0_3px_rgba(255,255,255,0.16)]" />
                    <span>Active &amp; Fast Response</span>
                  </div>
                </div>
              </div>

              <div className="mb-6 border-y border-neutral-800 py-5 text-sm leading-relaxed text-neutral-400">
                Pengelola resmi <strong className="text-white">Optimizer APK &amp; Lisensi Login</strong> serta{" "}
                <strong className="text-white">Hub Akun Game</strong>. Pastikan hanya bertransaksi dan menghubungi akun yang tertera di daftar kontak resmi di samping.
              </div>
            </div>

            {/* Complete Official Brand Icons Quick Bar */}
            <div>
              <span className="mb-3 block font-mono text-[10px] uppercase tracking-[0.12em] text-neutral-500">
                OFFICIAL PROFILES // COMPLETE ICONS
              </span>
              <div className="grid grid-cols-4 gap-2.5">
                <a
                  href="https://www.tiktok.com/@emu_velz"
                  target="_blank"
                  rel="noopener noreferrer"
                  title="TikTok @emu_velz"
                  aria-label="TikTok @emu_velz"
                  className="flex h-11 items-center justify-center rounded-lg border border-neutral-800 bg-[#121212] text-neutral-300 transition hover:-translate-y-0.5 hover:border-white hover:bg-white hover:text-black"
                >
                  <TikTokIcon className="h-5 w-5" />
                </a>
                <a
                  href="https://www.instagram.com/fidz_alq"
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Instagram @fidz_alq"
                  aria-label="Instagram @fidz_alq"
                  className="flex h-11 items-center justify-center rounded-lg border border-neutral-800 bg-[#121212] text-neutral-300 transition hover:-translate-y-0.5 hover:border-white hover:bg-white hover:text-black"
                >
                  <InstagramIcon className="h-5 w-5" />
                </a>
                <a
                  href={`https://wa.me/${SITE_INFO.waPrimaryNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={`WhatsApp Utama ${SITE_INFO.waPrimaryDisplay}`}
                  aria-label="WhatsApp Utama"
                  className="flex h-11 items-center justify-center rounded-lg border border-neutral-800 bg-[#121212] text-neutral-300 transition hover:-translate-y-0.5 hover:border-white hover:bg-white hover:text-black"
                >
                  <WhatsAppIcon className="h-5 w-5" />
                </a>
                <a
                  href={`https://wa.me/${SITE_INFO.waBackupNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={`WhatsApp Cadangan ${SITE_INFO.waBackupDisplay}`}
                  aria-label="WhatsApp Cadangan"
                  className="flex h-11 items-center justify-center rounded-lg border border-neutral-800 bg-[#121212] text-neutral-300 transition hover:-translate-y-0.5 hover:border-white hover:bg-white hover:text-black"
                >
                  <PhoneIcon className="h-5 w-5" />
                </a>
              </div>
            </div>
          </aside>

          {/* Right: 4 Structured Contact Cards */}
          <div className="grid gap-4 sm:grid-cols-2">
            {OWNER_CONTACTS.map((contact) => (
              <article
                key={contact.id}
                className={`reveal flex flex-col rounded-2xl border p-5 transition hover:-translate-y-0.5 ${
                  contact.featured
                    ? "border-white/30 bg-gradient-to-b from-[#171717] to-[#111111] hover:border-white/50"
                    : "border-neutral-800 bg-[#121212] hover:border-neutral-600"
                }`}
              >
                <div className="mb-4 flex items-center justify-between gap-3">
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-lg ${
                      contact.featured
                        ? "bg-white text-black"
                        : "border border-neutral-700 bg-[#1a1a1a] text-white"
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
                  <h4 className="mb-1 font-display text-lg font-bold text-white">
                    {contact.handle}
                  </h4>
                  <p className="text-xs leading-relaxed text-neutral-400">
                    {contact.description}
                  </p>
                </div>

                <div className="mt-auto flex items-center gap-2">
                  <a
                    href={contact.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition ${
                      contact.featured
                        ? "bg-white text-black hover:bg-neutral-200"
                        : "border border-neutral-700 bg-[#1a1a1a] text-white hover:border-neutral-500 hover:bg-[#232323]"
                    }`}
                  >
                    <span>{contact.ctaLabel}</span>
                    <ArrowUpRightIcon className="h-3.5 w-3.5" />
                  </a>

                  <button
                    type="button"
                    onClick={() => onCopy(contact.copyValue, contact.copyLabel)}
                    title={`Salin ${contact.copyValue}`}
                    aria-label={`Salin ${contact.copyLabel}`}
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-neutral-800 text-neutral-400 transition hover:border-neutral-600 hover:bg-neutral-900 hover:text-white"
                  >
                    <CopyIcon className="h-4 w-4" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
