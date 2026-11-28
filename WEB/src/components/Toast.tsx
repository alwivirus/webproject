"use client";

import React from "react";
import { CheckIcon } from "./BrandIcons";

interface ToastProps {
  message: string | null;
}

export default function Toast({ message }: ToastProps) {
  if (!message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed left-1/2 top-[84px] z-[900] inline-flex -translate-x-1/2 items-center justify-center gap-2 rounded-full border border-white/20 bg-white px-4 py-2.5 text-xs font-semibold text-black shadow-[0_14px_40px_rgba(0,0,0,0.8)] sm:text-sm"
    >
      <CheckIcon className="h-4 w-4 shrink-0" />
      <span className="whitespace-nowrap">{message}</span>
    </div>
  );
}
