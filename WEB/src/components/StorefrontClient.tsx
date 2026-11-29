"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import IntroPreloader from "./IntroPreloader";
import Navbar from "./Navbar";
import HeroSection from "./HeroSection";
import OptimizerSection from "./OptimizerSection";
import AkunGameSection from "./AkunGameSection";
import OwnerSection from "./OwnerSection";
import FaqSection from "./FaqSection";
import Footer from "./Footer";
import OrderModal from "./OrderModal";
import SpotifyMusicPlayer from "./SpotifyMusicPlayer";
import Toast from "./Toast";

export default function StorefrontClient() {
  const [preloaderRunId, setPreloaderRunId] = useState<number>(1);
  const [siteReady, setSiteReady] = useState<boolean>(false);
  const [activeSection, setActiveSection] = useState<string>("home");

  const [musicPlaying, setMusicPlaying] = useState<boolean>(false);
  const [musicExpanded, setMusicExpanded] = useState<boolean>(false);

  const [orderOpen, setOrderOpen] = useState<boolean>(false);
  const [orderProduct, setOrderProduct] = useState<string>(
    "Optimizer PC / Laptop + Lisensi Login"
  );
  const [orderTier, setOrderTier] = useState<string>(
    "Paket Lengkap (App PC/Laptop + Lisensi)"
  );

  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 2600);
  }, []);

  const handleCopy = useCallback(
    async (value: string, label: string) => {
      let ok = false;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        try {
          await navigator.clipboard.writeText(value);
          ok = true;
        } catch {
          ok = false;
        }
      }

      if (!ok) {
        const ta = document.createElement("textarea");
        ta.value = value;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        try {
          ok = document.execCommand("copy");
        } catch {
          ok = false;
        }
        document.body.removeChild(ta);
      }

      showToast(ok ? `${label} disalin` : "Gagal menyalin teks");
    },
    [showToast]
  );

  const handleOpenOrder = useCallback((product: string, tier: string) => {
    setOrderProduct(product);
    setOrderTier(tier);
    setOrderOpen(true);
  }, []);

  const handleReplayIntro = useCallback(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
    setMusicPlaying(false);
    setSiteReady(false);
    setPreloaderRunId((prev) => prev + 1);
  }, []);

  const handlePreloaderComplete = useCallback(() => {
    setSiteReady(true);
  }, []);

  const handleToggleMusic = useCallback(() => {
    setMusicPlaying((prev) => {
      const next = !prev;
      showToast(
        next
          ? "Memutar: Ed Sheeran - Perfect (Lyrics)"
          : "Musik dimatikan"
      );
      return next;
    });
  }, [showToast]);

  const handleOpenMusicPlayer = useCallback(() => {
    setMusicExpanded(true);
  }, []);

  // Lock body scroll during preloader or open modal
  useEffect(() => {
    if (!siteReady || orderOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [siteReady, orderOpen]);

  // Scroll-spy for navbar active link
  useEffect(() => {
    const ids = ["home", "optimizer", "akun-game", "owner", "faq"];
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (!elements.length || !("IntersectionObserver" in window)) return;

    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );

    elements.forEach((el) => spy.observe(el));
    return () => spy.disconnect();
  }, []);

  // Scroll reveal animations
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>(".reveal"));
    if (!els.length) return;

    const revealInView = () => {
      const vh = window.innerHeight || 800;
      els.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < vh * 0.96) {
          el.classList.add("is-visible");
        }
      });
    };

    if (siteReady) {
      revealInView();
    }

    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -24px 0px" }
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [siteReady]);

  return (
    <>
      <IntroPreloader
        runId={preloaderRunId}
        onComplete={handlePreloaderComplete}
      />

      <div
        className={`min-h-screen bg-[#070707] text-[#f2f2f2] transition-all duration-700 ${
          siteReady
            ? "translate-y-0 opacity-100"
            : "translate-y-3 opacity-0"
        }`}
      >
        <Navbar
          activeSection={activeSection}
          onReplayIntro={handleReplayIntro}
          musicPlaying={musicPlaying}
          onToggleMusic={handleToggleMusic}
          onOpenMusicPlayer={handleOpenMusicPlayer}
        />

        <main>
          <HeroSection
            musicPlaying={musicPlaying}
            onToggleMusic={handleToggleMusic}
            onOpenMusicPlayer={handleOpenMusicPlayer}
          />
          <OptimizerSection onOpenOrder={handleOpenOrder} />
          <AkunGameSection />
          <OwnerSection onCopy={handleCopy} />
          <FaqSection />
        </main>

        <Footer onReplayIntro={handleReplayIntro} />
      </div>

      {/* Spotify-Style Monochrome Music Player */}
      {siteReady && (
        <SpotifyMusicPlayer
          isPlaying={musicPlaying}
          onPlayingChange={setMusicPlaying}
          expanded={musicExpanded}
          onExpandedChange={setMusicExpanded}
        />
      )}

      <OrderModal
        open={orderOpen}
        initialProduct={orderProduct}
        initialTier={orderTier}
        onClose={() => setOrderOpen(false)}
        onSubmitted={showToast}
      />

      <Toast message={toastMessage} />
    </>
  );
}
