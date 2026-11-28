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
      className="fixed bottom-6 left-4 right-4 z-[900] inline-flex items-center justify-center gap-2 rounded-lg bg-white px-4 py-3 text-xs font-semibold text-black shadow-[0_14px_40px_rgba(0,0,0,0.75)] sm:left-auto sm:right-6 sm:justify-start sm:text-sm"
    >
      <CheckIcon className="h-4 w-4 shrink-0" />
      <span>{message}</span>
    </div>
  );
}
