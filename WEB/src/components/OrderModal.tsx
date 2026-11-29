"use client";

import React, { useEffect, useState } from "react";
import { SITE_INFO, SOCIABUZZ_CONFIG } from "@/data/catalog";
import { ArrowUpRightIcon, CloseIcon, SociaBuzzIcon } from "./BrandIcons";

interface OrderModalProps {
  open: boolean;
  initialProduct: string;
  initialTier: string;
  onClose: () => void;
  onSubmitted: (message: string) => void;
}

const TIER_OPTIONS = [
  "Paket Lengkap (App PC/Laptop + Lisensi)",
  "Lisensi Mingguan (7 Hari)",
  "Lisensi Bulanan (30 Hari)",
  "Lisensi Permanent (Lifetime)",
];

export default function OrderModal({
  open,
  initialProduct,
  initialTier,
  onClose,
  onSubmitted,
}: OrderModalProps) {
  const [product, setProduct] = useState(initialProduct);
  const [tier, setTier] = useState(initialTier);
  const [device, setDevice] = useState("");
  const [payMethod, setPayMethod] = useState<"whatsapp" | "sociabuzz">("whatsapp");
  const [waTarget, setWaTarget] = useState<string>(SITE_INFO.waPrimaryNumber);

  useEffect(() => {
    setProduct(initialProduct);
    setTier(initialTier);
  }, [initialProduct, initialTier]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (payMethod === "sociabuzz") {
      window.open(SOCIABUZZ_CONFIG.shopUrl, "_blank", "noopener,noreferrer");
      onClose();
      onSubmitted("Membuka SociaBuzz VELZXD (+ Fee Rp 1.000)...");
      return;
    }

    const lines = [
      `Halo Owner ${SITE_INFO.brand}, saya ingin order:`,
      `• Produk: ${product}`,
      `• Paket: ${tier}`,
    ];
    if (device.trim()) {
      lines.push(`• Perangkat: ${device.trim()}`);
    }
    lines.push("Mohon info harga & cara pembayarannya. Terima kasih.");

    const url = `https://wa.me/${waTarget}?text=${encodeURIComponent(
      lines.join("\n")
    )}`;
    window.open(url, "_blank", "noopener,noreferrer");
    onClose();
    onSubmitted("Membuka WhatsApp untuk melanjutkan order...");
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="orderModalTitle"
      className="fixed inset-0 z-[500] flex items-center justify-center p-5"
    >
      <div
        onClick={onClose}
        className="absolute inset-0 bg-black/80 backdrop-blur-md"
      />

      <div className="relative z-10 w-full max-w-[460px] overflow-hidden rounded-2xl border border-white/15 bg-[#0f0f0f] shadow-[0_32px_90px_rgba(0,0,0,0.92)]">
        <div className="flex items-center justify-between border-b border-white/[0.08] px-6 py-5">
          <div>
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-neutral-500">
              FORMAT ORDER OTOMATIS
            </span>
            <h3
              id="orderModalTitle"
              className="mt-0.5 font-display text-xl font-bold text-white"
            >
              Order Optimizer
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup Modal"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-neutral-400 transition hover:border-white/30 hover:text-white"
          >
            <CloseIcon className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4 p-6">
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="orderProduct"
              className="text-xs font-semibold text-neutral-400"
            >
              Produk
            </label>
            <input
              id="orderProduct"
              type="text"
              readOnly
              value={product}
              className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 text-sm text-neutral-300 outline-none"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="orderTier"
              className="text-xs font-semibold text-neutral-400"
            >
              Pilihan Paket
            </label>
            <select
              id="orderTier"
              value={tier}
              onChange={(e) => setTier(e.target.value)}
              className="w-full rounded-xl border border-white/15 bg-[#080808] px-3.5 py-2.5 text-sm text-white outline-none transition focus:border-white"
            >
              {TIER_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="orderDevice"
              className="text-xs font-semibold text-neutral-400"
            >
              Spesifikasi PC / Laptop (Opsional)
            </label>
            <input
              id="orderDevice"
              type="text"
              value={device}
              onChange={(e) => setDevice(e.target.value)}
              placeholder="Contoh: Windows 11 / Laptop Gaming / PC Ryzen 5"
              className="w-full rounded-xl border border-white/15 bg-[#080808] px-3.5 py-2.5 text-sm text-white placeholder:text-neutral-600 outline-none transition focus:border-white"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <span className="text-xs font-semibold text-neutral-400">
              Pilih Metode Order
            </span>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setPayMethod("whatsapp")}
                className={`flex flex-col rounded-xl border p-3 text-left transition ${
                  payMethod === "whatsapp"
                    ? "border-white bg-white/[0.09]"
                    : "border-white/10 bg-[#080808] hover:border-white/25"
                }`}
              >
                <strong className="text-sm font-semibold text-white">
                  WhatsApp
                </strong>
                <small className="font-mono text-[10px] uppercase tracking-[0.06em] text-neutral-400">
                  Tanpa Fee Admin
                </small>
              </button>

              <button
                type="button"
                onClick={() => setPayMethod("sociabuzz")}
                className={`flex flex-col rounded-xl border p-3 text-left transition ${
                  payMethod === "sociabuzz"
                    ? "border-white bg-white/[0.09]"
                    : "border-white/10 bg-[#080808] hover:border-white/25"
                }`}
              >
                <strong className="flex items-center gap-1.5 text-sm font-semibold text-white">
                  <SociaBuzzIcon className="h-3.5 w-3.5" />
                  <span>SociaBuzz</span>
                </strong>
                <small className="font-mono text-[10px] uppercase tracking-[0.06em] text-neutral-300">
                  {SOCIABUZZ_CONFIG.feeLabel}
                </small>
              </button>
            </div>
          </div>

          {payMethod === "whatsapp" ? (
            <div className="flex flex-col gap-1.5">
              <span className="text-xs font-semibold text-neutral-400">
                Pilih Jalur WhatsApp Resmi
              </span>
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => setWaTarget(SITE_INFO.waPrimaryNumber)}
                  className={`flex flex-col rounded-xl border p-3 text-left transition ${
                    waTarget === SITE_INFO.waPrimaryNumber
                      ? "border-white bg-white/[0.09]"
                      : "border-white/10 bg-[#080808] hover:border-white/25"
                  }`}
                >
                  <strong className="text-sm font-semibold text-white">
                    WA Utama
                  </strong>
                  <small className="font-mono text-[10px] uppercase tracking-[0.06em] text-neutral-400">
                    Prioritas Cepat
                  </small>
                </button>

                <button
                  type="button"
                  onClick={() => setWaTarget(SITE_INFO.waBackupNumber)}
                  className={`flex flex-col rounded-xl border p-3 text-left transition ${
                    waTarget === SITE_INFO.waBackupNumber
                      ? "border-white bg-white/[0.09]"
                      : "border-white/10 bg-[#080808] hover:border-white/25"
                  }`}
                >
                  <strong className="text-sm font-semibold text-white">
                    WA Cadangan
                  </strong>
                  <small className="font-mono text-[10px] uppercase tracking-[0.06em] text-neutral-400">
                    Jalur Alternatif
                  </small>
                </button>
              </div>
            </div>
          ) : (
            <div className="rounded-xl border border-white/15 bg-white/[0.04] p-3.5 text-xs leading-relaxed text-neutral-300">
              <div className="mb-1 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.1em] text-white">
                <span>BIAYA ADMIN SOCIABUZZ</span>
                <span>+ RP 1.000</span>
              </div>
              <p className="text-neutral-400">
                Pembayaran mendukung QRIS, GoPay, OVO, DANA, &amp; Transfer Bank. Setelah bayar, simpan bukti transaksi dan konfirmasi ke WA Utama untuk aktivasi Lisensi Login.
              </p>
            </div>
          )}

          <button
            type="submit"
            className="mt-1 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white px-5 py-3.5 text-sm font-semibold text-black shadow-[0_8px_28px_rgba(255,255,255,0.16)] transition hover:bg-neutral-200"
          >
            <span>
              {payMethod === "sociabuzz"
                ? "Lanjutkan ke SociaBuzz (+Rp 1.000)"
                : "Lanjutkan ke WhatsApp"}
            </span>
            <ArrowUpRightIcon className="h-4 w-4" />
          </button>
        </form>
      </div>
    </div>
  );
}
