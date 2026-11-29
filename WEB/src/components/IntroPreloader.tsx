"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { SITE_INFO } from "@/data/catalog";
import {
  ArrowRightIcon,
  VelzxdMark,
  VolumeOffIcon,
  VolumeOnIcon,
} from "./BrandIcons";

interface IntroPreloaderProps {
  runId: number;
  onComplete: () => void;
}

const SAFE_VIDEO_CUTOFF_SEC = 10.2;
const PRELOADER_DURATION_MS = 5200;

const STATUS_STAGES = [
  { upTo: 24, text: "MEMUAT ANTARMUKA SISTEM..." },
  { upTo: 54, text: "MENYIAPKAN MODUL OPTIMIZER PC / LAPTOP..." },
  { upTo: 82, text: "MENYINKRONKAN SALURAN AKUN GAME..." },
  { upTo: 99, text: "MEMVERIFIKASI KONTAK OFFICIAL..." },
  { upTo: 100, text: "AKSES DITERIMA // MASUK KE HOME" },
];

function getStatus(pct: number): string {
  for (const stage of STATUS_STAGES) {
    if (pct <= stage.upTo) return stage.text;
  }
  return STATUS_STAGES[STATUS_STAGES.length - 1].text;
}

function formatTimecode(sec: number): string {
  const safe = Math.max(0, Math.min(SAFE_VIDEO_CUTOFF_SEC, sec || 0));
  return `00:${String(Math.floor(safe)).padStart(2, "0")} / 00:10`;
}

export default function IntroPreloader({
  runId,
  onComplete,
}: IntroPreloaderProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const exitedRef = useRef<boolean>(false);
  const finishTimerRef = useRef<number | null>(null);
  const doneTimerRef = useRef<number | null>(null);

  const [progress, setProgress] = useState<number>(0);
  const [timecode, setTimecode] = useState<string>("00:00 / 00:10");
  const [muted, setMuted] = useState<boolean>(true);
  const [phase, setPhase] = useState<"active" | "exiting" | "done">("active");

  const triggerExit = useCallback(() => {
    if (exitedRef.current) return;
    exitedRef.current = true;

    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (finishTimerRef.current !== null) {
      window.clearTimeout(finishTimerRef.current);
      finishTimerRef.current = null;
    }

    setProgress(100);
    setPhase("exiting");
    onComplete();

    doneTimerRef.current = window.setTimeout(() => {
      setPhase("done");
      if (videoRef.current) {
        videoRef.current.pause();
      }
    }, 900);
  }, [onComplete]);

  useEffect(() => {
    exitedRef.current = false;
    setProgress(0);
    setTimecode("00:00 / 00:10");
    setPhase("active");

    if (doneTimerRef.current !== null) {
      window.clearTimeout(doneTimerRef.current);
      doneTimerRef.current = null;
    }

    const video = videoRef.current;
    if (video) {
      try {
        video.currentTime = 0;
        const p = video.play();
        if (p && typeof p.catch === "function") {
          p.catch(() => {
            // Autoplay blocked fallback: progress bar still advances cleanly
          });
        }
      } catch {
        // Ignore playback issues cleanly
      }
    }

    let startTime = 0;

    const tick = (now: number) => {
      if (exitedRef.current) return;
      if (!startTime) startTime = now;

      const elapsed = now - startTime;
      const raw = Math.min(1, elapsed / PRELOADER_DURATION_MS);
      const eased = 1 - Math.pow(1 - raw, 2.15);
      const pct = Math.round(eased * 100);
      setProgress(pct);

      const v = videoRef.current;
      if (v) {
        if (v.currentTime >= SAFE_VIDEO_CUTOFF_SEC) {
          v.currentTime = 0;
        }
        setTimecode(formatTimecode(v.currentTime));
      }

      if (raw >= 1) {
        finishTimerRef.current = window.setTimeout(triggerExit, 350);
        return;
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);

    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      if (finishTimerRef.current !== null)
        window.clearTimeout(finishTimerRef.current);
      if (doneTimerRef.current !== null)
        window.clearTimeout(doneTimerRef.current);
    };
  }, [runId, triggerExit]);

  useEffect(() => {
    if (phase !== "active") return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" || e.key === "Enter") {
        triggerExit();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [phase, triggerExit]);

  const toggleSound = () => {
    const v = videoRef.current;
    if (!v) return;
    const nextMuted = !muted;
    v.muted = nextMuted;
    if (!nextMuted) {
      v.volume = 0.7;
      v.play().catch(() => {});
    }
    setMuted(nextMuted);
  };

  const handleTimeUpdate = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.currentTime >= SAFE_VIDEO_CUTOFF_SEC) {
      v.currentTime = 0;
    }
    if (!exitedRef.current) {
      setTimecode(formatTimecode(v.currentTime));
    }
  };

  if (phase === "done") return null;

  const isExiting = phase === "exiting";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="VELZXD Loading Screen"
      className={`fixed inset-0 z-[9999] flex items-center justify-center overflow-hidden ${
        isExiting ? "pointer-events-none" : ""
      }`}
    >
      {/* Dual Split-Curtain Layers */}
      <div
        aria-hidden="true"
        className={`preloader-curtain preloader-curtain-top ${
          isExiting ? "is-open" : ""
        }`}
      />
      <div
        aria-hidden="true"
        className={`preloader-curtain preloader-curtain-bottom ${
          isExiting ? "is-open" : ""
        }`}
      />

      {/* Ambient Architectural Grid & Scanlines */}
      <div
        aria-hidden="true"
        className={`preloader-grid pointer-events-none fixed inset-0 z-[2] transition-opacity duration-500 ${
          isExiting ? "opacity-0" : "opacity-100"
        }`}
      />
      <div
        aria-hidden="true"
        className={`preloader-scanlines pointer-events-none fixed inset-0 z-[2] transition-opacity duration-500 ${
          isExiting ? "opacity-0" : "opacity-100"
        }`}
      />

      {/* Main Preloader HUD */}
      <div
        className={`relative z-[3] flex h-full w-full max-w-[740px] flex-col justify-between gap-5 px-5 py-6 sm:px-6 sm:py-8 transition-all duration-500 ${
          isExiting ? "scale-[0.97] opacity-0" : "scale-100 opacity-100"
        }`}
      >
        {/* Top HUD Bar */}
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <VelzxdMark className="h-8 w-8 text-white" />
            <div className="flex flex-col leading-tight">
              <span className="font-display text-sm font-bold tracking-[0.14em] text-white">
                {SITE_INFO.brand}
              </span>
              <span className="font-mono text-[11px] tracking-[0.12em] text-neutral-500">
                SYSTEM BOOT // NEXT.JS
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleSound}
              aria-pressed={!muted}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.08em] transition ${
                muted
                  ? "border-neutral-800 bg-neutral-950/90 text-neutral-400 hover:border-neutral-600 hover:text-white"
                  : "border-white bg-neutral-900 text-white"
              }`}
            >
              {muted ? (
                <VolumeOffIcon className="h-3.5 w-3.5" />
              ) : (
                <VolumeOnIcon className="h-3.5 w-3.5" />
              )}
              <span>{muted ? "Audio: Off" : "Audio: On"}</span>
            </button>

            <button
              type="button"
              onClick={triggerExit}
              className="inline-flex items-center gap-1.5 rounded-full border border-white bg-white px-3.5 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-black transition hover:bg-neutral-200"
            >
              <span>Masuk</span>
              <ArrowRightIcon className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Center Video Frame */}
        <div className="flex min-h-0 flex-1 items-center justify-center">
          <div className="relative w-full max-w-[590px] border border-white/15 bg-gradient-to-b from-neutral-900/55 to-black/95 p-3.5 shadow-[0_30px_90px_rgba(0,0,0,0.92)]">
            {/* Precision Corner Brackets */}
            <span className="pointer-events-none absolute -left-px -top-px h-3.5 w-3.5 border-l-2 border-t-2 border-white/80" />
            <span className="pointer-events-none absolute -right-px -top-px h-3.5 w-3.5 border-r-2 border-t-2 border-white/80" />
            <span className="pointer-events-none absolute -bottom-px -left-px h-3.5 w-3.5 border-b-2 border-l-2 border-white/80" />
            <span className="pointer-events-none absolute -bottom-px -right-px h-3.5 w-3.5 border-b-2 border-r-2 border-white/80" />

            <div className="mb-2.5 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.12em] text-neutral-500">
              <span>SEQ // VELZXD_INTRO.MP4</span>
              <span className="inline-flex items-center gap-1.5 text-neutral-300">
                <i className="h-1.5 w-1.5 animate-pulse rounded-full bg-white" />
                RENDERING
              </span>
            </div>

            <div className="relative h-[clamp(230px,46vh,430px)] w-full overflow-hidden border border-white/10 bg-black">
              <video
                ref={videoRef}
                src={SITE_INFO.introVideoPath}
                autoPlay
                muted={muted}
                playsInline
                preload="auto"
                onTimeUpdate={handleTimeUpdate}
                className="intro-video-element h-full w-full object-cover object-[center_49%]"
              />
              {/* Seamless obsidian edge blend */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(to bottom, #000000 0%, transparent 18%, transparent 82%, #000000 100%), linear-gradient(to right, rgba(0,0,0,0.68) 0%, transparent 12%, transparent 88%, rgba(0,0,0,0.68) 100%)",
                }}
              />
            </div>

            <div className="mt-2.5 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.12em] text-neutral-500">
              <span>{SITE_INFO.subtitle}</span>
              <span className="tabular-nums text-neutral-400">{timecode}</span>
            </div>
          </div>
        </div>

        {/* Bottom Progress HUD */}
        <div className="flex flex-col gap-2.5">
          <div className="flex items-baseline justify-between gap-4">
            <div className="flex min-w-0 items-center gap-2.5">
              <span className="h-2 w-2 shrink-0 animate-pulse bg-white" />
              <span className="truncate font-mono text-xs tracking-[0.08em] text-neutral-300">
                {getStatus(progress)}
              </span>
            </div>
            <div className="font-display text-2xl font-bold leading-none tabular-nums tracking-tight text-white sm:text-3xl">
              {String(progress).padStart(2, "0")}%
            </div>
          </div>

          <div
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={progress}
            className="relative h-[3px] w-full overflow-hidden bg-neutral-900"
          >
            <div
              className="h-full bg-gradient-to-r from-neutral-500 via-neutral-200 to-white shadow-[0_0_14px_rgba(255,255,255,0.7)] transition-[width] duration-150 ease-linear"
              style={{ width: `${progress}%` }}
            />
          </div>

          <div className="flex flex-col justify-between gap-1 font-mono text-[10px] uppercase tracking-[0.12em] text-neutral-500 sm:flex-row sm:items-center">
            <span>VELZXD // MONOCHROME INTERFACE</span>
            <span>@EMU_VELZ &bull; @FIDZ_ALQ</span>
          </div>
        </div>
      </div>
    </div>
  );
}
