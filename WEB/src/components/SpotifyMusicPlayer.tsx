"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { MUSIC_TRACK, PERFECT_LYRIC_CUES } from "@/data/catalog";
import {
  ArrowUpRightIcon,
  ChevronDownIcon,
  PauseIcon,
  PlayIcon,
  SkipBackIcon,
  SkipForwardIcon,
  SpotifyIcon,
  VolumeOffIcon,
  VolumeOnIcon,
} from "./BrandIcons";

interface YTPlayerInstance {
  playVideo: () => void;
  pauseVideo: () => void;
  seekTo: (seconds: number, allowSeekAhead: boolean) => void;
  setVolume: (vol: number) => void;
  mute: () => void;
  unMute: () => void;
  getCurrentTime: () => number;
  getDuration: () => number;
  loadVideoById: (videoId: string) => void;
  destroy: () => void;
}

interface YTPlayerEvent {
  target: YTPlayerInstance;
  data: number;
}

interface YTGlobal {
  Player: new (
    elementId: string | HTMLElement,
    options: {
      height?: string | number;
      width?: string | number;
      videoId: string;
      playerVars?: Record<string, number | string>;
      events?: {
        onReady?: (event: YTPlayerEvent) => void;
        onStateChange?: (event: YTPlayerEvent) => void;
        onError?: (event: YTPlayerEvent) => void;
      };
    }
  ) => YTPlayerInstance;
  PlayerState?: {
    ENDED: number;
    PLAYING: number;
    PAUSED: number;
    BUFFERING: number;
  };
}

declare global {
  interface Window {
    YT?: YTGlobal;
    onYouTubeIframeAPIReady?: () => void;
  }
}

interface SpotifyMusicPlayerProps {
  isPlaying: boolean;
  onPlayingChange: (playing: boolean) => void;
  expanded: boolean;
  onExpandedChange: (expanded: boolean) => void;
}

function formatTime(sec: number): string {
  const safe = Math.max(0, Math.floor(sec || 0));
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
}

function getActiveLyric(currentTime: number): string {
  let active = PERFECT_LYRIC_CUES[0].line;
  for (const cue of PERFECT_LYRIC_CUES) {
    if (currentTime >= cue.time) {
      active = cue.line;
    } else {
      break;
    }
  }
  return active;
}

export default function SpotifyMusicPlayer({
  isPlaying,
  onPlayingChange,
  expanded,
  onExpandedChange,
}: SpotifyMusicPlayerProps) {
  const playerContainerRef = useRef<HTMLDivElement | null>(null);
  const playerRef = useRef<YTPlayerInstance | null>(null);
  const fallbackIndexRef = useRef<number>(0);
  const wantPlayRef = useRef<boolean>(isPlaying);

  const [ready, setReady] = useState<boolean>(false);
  const [buffering, setBuffering] = useState<boolean>(false);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [duration, setDuration] = useState<number>(MUSIC_TRACK.durationSec);
  const [volume, setVolume] = useState<number>(70);
  const [muted, setMuted] = useState<boolean>(false);

  wantPlayRef.current = isPlaying;

  const initPlayer = useCallback(() => {
    if (!window.YT || !window.YT.Player || !playerContainerRef.current) return;
    if (playerRef.current) return;

    playerRef.current = new window.YT.Player(playerContainerRef.current, {
      height: "1",
      width: "1",
      videoId: MUSIC_TRACK.youtubeIds[0],
      playerVars: {
        autoplay: 0,
        controls: 0,
        disablekb: 1,
        fs: 0,
        modestbranding: 1,
        rel: 0,
        playsinline: 1,
      },
      events: {
        onReady: (event) => {
          setReady(true);
          event.target.setVolume(70);
          const dur = event.target.getDuration();
          if (dur && dur > 0) setDuration(dur);
          if (wantPlayRef.current) {
            event.target.playVideo();
          }
        },
        onStateChange: (event) => {
          // 1 = PLAYING, 2 = PAUSED, 3 = BUFFERING, 0 = ENDED
          if (event.data === 1) {
            setBuffering(false);
            onPlayingChange(true);
            const dur = event.target.getDuration();
            if (dur && dur > 0) setDuration(dur);
          } else if (event.data === 2) {
            setBuffering(false);
            onPlayingChange(false);
          } else if (event.data === 3) {
            setBuffering(true);
          } else if (event.data === 0) {
            // Loop cleanly
            event.target.seekTo(0, true);
            event.target.playVideo();
          }
        },
        onError: () => {
          const nextIdx = fallbackIndexRef.current + 1;
          if (nextIdx < MUSIC_TRACK.youtubeIds.length && playerRef.current) {
            fallbackIndexRef.current = nextIdx;
            playerRef.current.loadVideoById(MUSIC_TRACK.youtubeIds[nextIdx]);
          } else {
            setBuffering(false);
            onPlayingChange(false);
          }
        },
      },
    });
  }, [onPlayingChange]);

  // Load YouTube IFrame API script once
  useEffect(() => {
    if (typeof window === "undefined") return;

    if (window.YT && window.YT.Player) {
      initPlayer();
      return;
    }

    const existing = document.querySelector(
      'script[src="https://www.youtube.com/iframe_api"]'
    );
    if (!existing) {
      const tag = document.createElement("script");
      tag.src = "https://www.youtube.com/iframe_api";
      tag.async = true;
      document.body.appendChild(tag);
    }

    const prevCallback = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      if (typeof prevCallback === "function") prevCallback();
      initPlayer();
    };

    return () => {
      if (playerRef.current) {
        try {
          playerRef.current.destroy();
        } catch {
          // ignore
        }
        playerRef.current = null;
      }
    };
  }, [initPlayer]);

  // Sync external play/pause state with YouTube Player
  useEffect(() => {
    const p = playerRef.current;
    if (!p || !ready) return;
    try {
      if (isPlaying) {
        p.playVideo();
      } else {
        p.pauseVideo();
      }
    } catch {
      // ignore
    }
  }, [isPlaying, ready]);

  // Poll playback timestamp cleanly while playing
  useEffect(() => {
    if (!isPlaying || !ready) return;
    const timer = window.setInterval(() => {
      const p = playerRef.current;
      if (!p) return;
      try {
        const t = p.getCurrentTime();
        if (typeof t === "number" && !Number.isNaN(t)) {
          setCurrentTime(t);
        }
      } catch {
        // ignore
      }
    }, 500);
    return () => window.clearInterval(timer);
  }, [isPlaying, ready]);

  const handleTogglePlay = () => {
    const next = !isPlaying;
    onPlayingChange(next);
    const p = playerRef.current;
    if (p && ready) {
      if (next) {
        setBuffering(true);
        p.playVideo();
      } else {
        p.pauseVideo();
      }
    }
  };

  const handleSeek = (nextSec: number) => {
    const clamped = Math.max(0, Math.min(duration, nextSec));
    setCurrentTime(clamped);
    if (playerRef.current && ready) {
      playerRef.current.seekTo(clamped, true);
    }
  };

  const handleVolumeChange = (nextVol: number) => {
    setVolume(nextVol);
    if (nextVol === 0) {
      setMuted(true);
    } else if (muted) {
      setMuted(false);
    }
    if (playerRef.current && ready) {
      playerRef.current.setVolume(nextVol);
      if (nextVol > 0) playerRef.current.unMute();
    }
  };

  const handleToggleMute = () => {
    const nextMuted = !muted;
    setMuted(nextMuted);
    if (playerRef.current && ready) {
      if (nextMuted) {
        playerRef.current.mute();
      } else {
        playerRef.current.unMute();
        playerRef.current.setVolume(volume || 70);
      }
    }
  };

  const progressPct =
    duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;
  const activeLyric = getActiveLyric(currentTime);

  return (
    <>
      {/* Hidden YouTube Audio Engine */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed -left-[9999px] -top-[9999px] h-px w-px overflow-hidden opacity-0"
      >
        <div ref={playerContainerRef} />
      </div>

      {/* Floating Spotify-Style Monochrome Widget */}
      <div className="fixed bottom-4 right-4 z-[400] flex flex-col items-end sm:bottom-6 sm:right-6">
        {expanded ? (
          <div className="w-[330px] max-w-[calc(100vw-2rem)] overflow-hidden rounded-2xl border border-white/15 bg-[#0e0e0e]/95 shadow-[0_24px_80px_rgba(0,0,0,0.9)] backdrop-blur-xl">
            {/* Top Bar */}
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
              <div className="flex items-center gap-2">
                <SpotifyIcon className="h-4 w-4 text-white" />
                <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-neutral-300">
                  SPOTIFY MODE
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleTogglePlay}
                  className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.1em] transition ${
                    isPlaying
                      ? "bg-white text-black"
                      : "border border-neutral-700 bg-neutral-900 text-neutral-400 hover:text-white"
                  }`}
                >
                  {isPlaying ? "ON" : "OFF"}
                </button>
                <button
                  type="button"
                  onClick={() => onExpandedChange(false)}
                  aria-label="Perkecil Pemutar Musik"
                  className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-white/10 text-neutral-400 transition hover:border-white/25 hover:text-white"
                >
                  <ChevronDownIcon className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Cover & Track Header */}
            <div className="p-4">
              <div className="flex items-center gap-3.5">
                {/* Monochrome Album Cover */}
                <div className="relative flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-white/15 bg-gradient-to-br from-neutral-700 via-neutral-900 to-black shadow-inner">
                  <span className="font-display text-3xl font-bold tracking-tight text-white/90 select-none">
                    &divide;
                  </span>
                  <span
                    className={`absolute bottom-1.5 right-1.5 h-2 w-2 rounded-full ${
                      isPlaying
                        ? "animate-pulse bg-white shadow-[0_0_8px_rgba(255,255,255,0.9)]"
                        : "bg-neutral-600"
                    }`}
                  />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <h4 className="truncate font-display text-base font-bold text-white">
                      {MUSIC_TRACK.title}
                    </h4>
                  </div>
                  <p className="truncate text-xs text-neutral-400">
                    {MUSIC_TRACK.artist} &bull; {MUSIC_TRACK.album}
                  </p>
                  <div className="mt-2 flex items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.12em] text-neutral-300">
                      {isPlaying ? (
                        <>
                          <span className="eq-bars" aria-hidden="true">
                            <i />
                            <i />
                            <i />
                          </span>
                          <span>{buffering ? "LOADING..." : "NOW PLAYING"}</span>
                        </>
                      ) : (
                        <span>PAUSED</span>
                      )}
                    </span>
                    <a
                      href={MUSIC_TRACK.spotifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      title="Buka di Spotify"
                      className="inline-flex items-center gap-0.5 font-mono text-[9px] uppercase tracking-[0.1em] text-neutral-500 transition hover:text-white"
                    >
                      <span>Spotify</span>
                      <ArrowUpRightIcon className="h-3 w-3" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Synced Lyrics Preview Box */}
              <div className="mt-4 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5">
                <div className="mb-1 flex items-center justify-between">
                  <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-neutral-500">
                    LYRICS PREVIEW
                  </span>
                  <span className="font-mono text-[9px] text-neutral-500">
                    SYNCED
                  </span>
                </div>
                <p className="line-clamp-2 text-xs font-medium leading-snug text-neutral-200">
                  &ldquo;{activeLyric}&rdquo;
                </p>
              </div>

              {/* Progress Scrubber */}
              <div className="mt-4">
                <input
                  type="range"
                  min={0}
                  max={Math.floor(duration)}
                  value={Math.floor(currentTime)}
                  onChange={(e) => handleSeek(Number(e.target.value))}
                  aria-label="Durasi Lagu"
                  className="spotify-range w-full cursor-pointer"
                  style={{
                    background: `linear-gradient(to right, #ffffff ${progressPct}%, #2b2b2b ${progressPct}%)`,
                  }}
                />
                <div className="mt-1.5 flex items-center justify-between font-mono text-[10px] tabular-nums text-neutral-500">
                  <span>{formatTime(currentTime)}</span>
                  <span>{formatTime(duration)}</span>
                </div>
              </div>

              {/* Transport Controls */}
              <div className="mt-3 flex items-center justify-between">
                {/* Volume Control */}
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleToggleMute}
                    aria-label={muted ? "Unmute Musik" : "Mute Musik"}
                    className="text-neutral-400 transition hover:text-white"
                  >
                    {muted || volume === 0 ? (
                      <VolumeOffIcon className="h-4 w-4" />
                    ) : (
                      <VolumeOnIcon className="h-4 w-4" />
                    )}
                  </button>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={muted ? 0 : volume}
                    onChange={(e) => handleVolumeChange(Number(e.target.value))}
                    aria-label="Volume Musik"
                    className="spotify-range w-16 cursor-pointer"
                    style={{
                      background: `linear-gradient(to right, #d4d4d4 ${
                        muted ? 0 : volume
                      }%, #2b2b2b ${muted ? 0 : volume}%)`,
                    }}
                  />
                </div>

                {/* Main Play / Skip Buttons */}
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => handleSeek(currentTime - 10)}
                    title="Mundur 10 detik"
                    aria-label="Mundur 10 detik"
                    className="text-neutral-400 transition hover:text-white"
                  >
                    <SkipBackIcon className="h-4 w-4" />
                  </button>

                  <button
                    type="button"
                    onClick={handleTogglePlay}
                    aria-label={isPlaying ? "Matikan Musik" : "Putar Musik"}
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-black shadow-[0_0_20px_rgba(255,255,255,0.28)] transition hover:scale-105 hover:bg-neutral-200"
                  >
                    {isPlaying ? (
                      <PauseIcon className="h-4 w-4" />
                    ) : (
                      <PlayIcon className="ml-0.5 h-4 w-4" />
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => handleSeek(currentTime + 10)}
                    title="Maju 10 detik"
                    aria-label="Maju 10 detik"
                    className="text-neutral-400 transition hover:text-white"
                  >
                    <SkipForwardIcon className="h-4 w-4" />
                  </button>
                </div>

                <span className="w-[72px] text-right font-mono text-[10px] text-neutral-500">
                  LOOP
                </span>
              </div>
            </div>
          </div>
        ) : (
          /* Collapsed Floating Monochrome Spotify Pill */
          <div className="flex items-center gap-2.5 rounded-full border border-white/15 bg-[#0e0e0e]/92 py-2 pl-2.5 pr-2.5 shadow-[0_14px_45px_rgba(0,0,0,0.85)] backdrop-blur-xl transition hover:border-white/30">
            <button
              type="button"
              onClick={() => onExpandedChange(true)}
              className="flex items-center gap-2.5 text-left"
              title="Buka Spotify Music Player"
            >
              <div
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/20 bg-gradient-to-br from-neutral-800 to-black text-white ${
                  isPlaying ? "animate-[spin_8s_linear_infinite]" : ""
                }`}
              >
                <SpotifyIcon className="h-4 w-4" />
              </div>

              <div className="max-w-[140px] leading-tight">
                <div className="flex items-center gap-1.5">
                  <strong className="truncate font-display text-xs font-bold text-white">
                    Perfect
                  </strong>
                  {isPlaying && (
                    <span className="eq-bars" aria-hidden="true">
                      <i />
                      <i />
                      <i />
                    </span>
                  )}
                </div>
                <span className="block truncate font-mono text-[10px] text-neutral-400">
                  Ed Sheeran &bull; {isPlaying ? "ON" : "OFF"}
                </span>
              </div>
            </button>

            <button
              type="button"
              onClick={handleTogglePlay}
              aria-label={isPlaying ? "Matikan Musik" : "Putar Musik"}
              title={isPlaying ? "Music OFF" : "Music ON"}
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-black transition hover:scale-105 hover:bg-neutral-200"
            >
              {isPlaying ? (
                <PauseIcon className="h-3.5 w-3.5" />
              ) : (
                <PlayIcon className="ml-0.5 h-3.5 w-3.5" />
              )}
            </button>
          </div>
        )}
      </div>
    </>
  );
}
