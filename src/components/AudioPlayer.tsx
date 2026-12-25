"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Mic, Music2, Pause, Play, Volume2, VolumeX } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

const ANNOUNCEMENT_DELAY_SECONDS = 120; // 2 minutes after playback starts

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

type ActiveTrack = "music" | "announcement";

export function AudioPlayer() {
  const musicRef = useRef<HTMLAudioElement>(null);
  const announcementRef = useRef<HTMLAudioElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const [activeTrack, setActiveTrack] = useState<ActiveTrack>("music");
  const [hasAnnouncementFile, setHasAnnouncementFile] = useState(false);
  const [announcementPlayed, setAnnouncementPlayed] = useState(false);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [needsGesture, setNeedsGesture] = useState(false);
  const [showFloatingControl, setShowFloatingControl] = useState(false);

  // Detect if studio voice announcement audio is deployed
  useEffect(() => {
    let active = true;
    fetch("/audio/annonce.mp3", { method: "HEAD" })
      .then((res) => {
        if (active && res.ok) setHasAnnouncementFile(true);
      })
      .catch(() => {
        // Announcement audio not yet generated
      });
    return () => {
      active = false;
    };
  }, []);

  const getActiveAudio = useCallback(() => {
    return activeTrack === "announcement"
      ? announcementRef.current
      : musicRef.current;
  }, [activeTrack]);

  const startAnnouncement = useCallback(async () => {
    const music = musicRef.current;
    const annonce = announcementRef.current;
    if (!annonce || !hasAnnouncementFile) return;

    if (music && !music.paused) {
      music.pause();
    }
    annonce.currentTime = 0;
    annonce.muted = isMuted;
    setActiveTrack("announcement");
    setAnnouncementPlayed(true);
    setCurrentTime(0);
    if (Number.isFinite(annonce.duration) && annonce.duration > 0) {
      setDuration(annonce.duration);
    }

    try {
      await annonce.play();
      setIsPlaying(true);
      setNeedsGesture(false);
    } catch {
      setIsPlaying(false);
      setNeedsGesture(true);
    }
  }, [hasAnnouncementFile, isMuted]);

  const resumeMusicAfterAnnouncement = useCallback(async () => {
    const music = musicRef.current;
    setActiveTrack("music");
    if (!music) return;

    music.muted = isMuted;
    setCurrentTime(music.currentTime);
    if (Number.isFinite(music.duration) && music.duration > 0) {
      setDuration(music.duration);
    }

    try {
      await music.play();
      setIsPlaying(true);
    } catch {
      setIsPlaying(false);
    }
  }, [isMuted]);

  const attemptAutoplay = useCallback(async () => {
    const music = musicRef.current;
    if (!music) return;
    try {
      await music.play();
      setIsPlaying(true);
      setNeedsGesture(false);
    } catch {
      setIsPlaying(false);
      setNeedsGesture(true);
    }
  }, []);

  useEffect(() => {
    attemptAutoplay();
  }, [attemptAutoplay]);

  // If browser blocked initial autoplay, seamlessly start on first user interaction
  useEffect(() => {
    if (!needsGesture) return;

    const unlockAudio = () => {
      const audio = getActiveAudio();
      if (!audio) return;
      audio
        .play()
        .then(() => {
          setIsPlaying(true);
          setNeedsGesture(false);
        })
        .catch(() => {
          // Keep play button available
        });
    };

    window.addEventListener("pointerdown", unlockAudio, { once: true });
    window.addEventListener("touchstart", unlockAudio, { once: true });
    window.addEventListener("keydown", unlockAudio, { once: true });

    return () => {
      window.removeEventListener("pointerdown", unlockAudio);
      window.removeEventListener("touchstart", unlockAudio);
      window.removeEventListener("keydown", unlockAudio);
    };
  }, [needsGesture, getActiveAudio]);

  // Show discreet floating mini-control when the main player scrolls out of view
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setShowFloatingControl(!entry.isIntersecting);
      },
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const togglePlay = async () => {
    const audio = getActiveAudio();
    if (!audio) return;

    if (audio.paused) {
      try {
        await audio.play();
        setIsPlaying(true);
        setNeedsGesture(false);
      } catch {
        setIsPlaying(false);
      }
    } else {
      audio.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const nextMuted = !isMuted;
    if (musicRef.current) musicRef.current.muted = nextMuted;
    if (announcementRef.current) announcementRef.current.muted = nextMuted;
    setIsMuted(nextMuted);
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const audio = getActiveAudio();
    if (!audio) return;
    const nextTime = Number(e.target.value);
    audio.currentTime = nextTime;
    setCurrentTime(nextTime);
  };

  const handleMusicTimeUpdate = (e: React.SyntheticEvent<HTMLAudioElement>) => {
    const time = e.currentTarget.currentTime;
    if (activeTrack === "music") {
      setCurrentTime(time);
      // After 2 minutes (120s), automatically trigger the voice-over announcement once
      if (
        hasAnnouncementFile &&
        !announcementPlayed &&
        time >= ANNOUNCEMENT_DELAY_SECONDS
      ) {
        void startAnnouncement();
      }
    }
  };

  const handleSwitchToMusic = async () => {
    if (announcementRef.current && !announcementRef.current.paused) {
      announcementRef.current.pause();
    }
    await resumeMusicAfterAnnouncement();
  };

  const progressPercent = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <>
      <motion.div
        ref={containerRef}
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto w-full max-w-xl"
      >
        {/* Background Music Track */}
        <audio
          ref={musicRef}
          src="/audio/adieu.mp3"
          preload="auto"
          loop
          playsInline
          onLoadedMetadata={(e) => {
            if (activeTrack === "music") setDuration(e.currentTarget.duration);
          }}
          onTimeUpdate={handleMusicTimeUpdate}
          onPlay={() => {
            if (activeTrack === "music") setIsPlaying(true);
          }}
          onPause={() => {
            if (activeTrack === "music") setIsPlaying(false);
          }}
        />

        {/* Studio Voice Announcement Track (starts automatically at 2:00, then resumes music) */}
        {hasAnnouncementFile && (
          <audio
            ref={announcementRef}
            src="/audio/annonce.mp3"
            preload="auto"
            playsInline
            onLoadedMetadata={(e) => {
              if (activeTrack === "announcement") {
                setDuration(e.currentTarget.duration);
              }
            }}
            onTimeUpdate={(e) => {
              if (activeTrack === "announcement") {
                setCurrentTime(e.currentTarget.currentTime);
              }
            }}
            onEnded={() => {
              void resumeMusicAfterAnnouncement();
            }}
            onPlay={() => {
              if (activeTrack === "announcement") setIsPlaying(true);
            }}
            onPause={() => {
              if (activeTrack === "announcement") setIsPlaying(false);
            }}
          />
        )}

        <div className="vip-card relative overflow-hidden rounded-2xl px-4 py-4 sm:px-6 sm:py-5">
          {/* Subtle top gold shimmer hairline */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/75 to-transparent"
          />

          <div className="flex items-center gap-3.5 sm:gap-4">
            {/* Play / Pause Button */}
            <motion.button
              type="button"
              onClick={togglePlay}
              whileTap={{ scale: 0.93 }}
              whileHover={{ scale: 1.04 }}
              aria-label={
                isPlaying
                  ? "Mettre en pause l'hommage audio"
                  : "Écouter l'hommage audio"
              }
              className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-gold-light via-gold to-gold-dark text-obsidian shadow-[0_10px_28px_-8px_rgba(212,175,106,0.55)] ring-1 ring-gold-light/60 transition-transform sm:h-13 sm:w-13"
            >
              {needsGesture && !isPlaying && (
                <span
                  aria-hidden="true"
                  className="absolute inset-0 animate-ping rounded-full bg-gold/40"
                />
              )}
              {isPlaying ? (
                <Pause className="h-5 w-5 fill-current" />
              ) : (
                <Play className="ml-0.5 h-5 w-5 fill-current" />
              )}
            </motion.button>

            {/* Track Info & Progress */}
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <div className="flex min-w-0 items-center gap-2">
                  {activeTrack === "announcement" ? (
                    <Mic className="h-3.5 w-3.5 shrink-0 text-gold-light" />
                  ) : (
                    <Music2 className="h-3.5 w-3.5 shrink-0 text-gold-light" />
                  )}
                  <p className="truncate font-serif text-base font-semibold tracking-wide text-white sm:text-lg">
                    {activeTrack === "announcement"
                      ? "Annonce Vocale — Hommage Officiel"
                      : "Meiitod — Adieu"}
                  </p>
                </div>

                {/* Animated Gold Equalizer Bars */}
                <div className="flex h-4 items-end gap-[3px]" aria-hidden="true">
                  {[0.55, 1, 0.72, 0.9].map((heightRatio, idx) => (
                    <motion.span
                      key={idx}
                      className="w-[2.5px] rounded-full bg-gold-light"
                      animate={
                        isPlaying
                          ? {
                              height: [
                                `${Math.round(heightRatio * 6)}px`,
                                `${Math.round(heightRatio * 15)}px`,
                                `${Math.round(heightRatio * 5)}px`,
                              ],
                            }
                          : { height: "4px" }
                      }
                      transition={
                        isPlaying
                          ? {
                              duration: 0.75 + idx * 0.14,
                              repeat: Infinity,
                              ease: "easeInOut",
                            }
                          : { duration: 0.25 }
                      }
                    />
                  ))}
                </div>
              </div>

              {/* Seek slider */}
              <div className="mt-2.5 flex items-center gap-2.5">
                <span className="w-8 font-sans text-[11px] tabular-nums text-white/75">
                  {formatTime(currentTime)}
                </span>
                <div className="relative flex flex-1 items-center">
                  <input
                    type="range"
                    min={0}
                    max={duration || 100}
                    step={0.1}
                    value={currentTime}
                    onChange={handleSeek}
                    aria-label="Progression de la lecture audio"
                    className="audio-range w-full"
                    style={{
                      background: `linear-gradient(to right, #e5c67e 0%, #e5c67e ${progressPercent}%, rgba(212, 175, 106, 0.22) ${progressPercent}%, rgba(212, 175, 106, 0.22) 100%)`,
                      height: "4px",
                      borderRadius: "9999px",
                    }}
                  />
                </div>
                <span className="w-8 text-right font-sans text-[11px] tabular-nums text-white/75">
                  {formatTime(duration)}
                </span>
              </div>
            </div>

            {/* Volume / Mute Button */}
            <button
              type="button"
              onClick={toggleMute}
              aria-label={isMuted ? "Réactiver le son" : "Couper le son"}
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gold/35 bg-white/5 text-gold-light transition-colors hover:border-gold hover:bg-white/10 hover:text-white"
            >
              {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
            </button>
          </div>

          {/* Quick Track Switcher once voice-over audio is present */}
          {hasAnnouncementFile && (
            <div className="mt-3 flex flex-wrap items-center justify-center gap-2 border-t border-gold/15 pt-3">
              <button
                type="button"
                onClick={handleSwitchToMusic}
                className={`rounded-full px-3 py-1 font-sans text-[11px] font-medium tracking-wide transition-colors ${
                  activeTrack === "music"
                    ? "border border-gold/60 bg-gold/20 text-gold-light"
                    : "border border-white/15 bg-white/5 text-white/70 hover:text-white"
                }`}
              >
                Musique (Adieu)
              </button>
              <button
                type="button"
                onClick={() => void startAnnouncement()}
                className={`rounded-full px-3 py-1 font-sans text-[11px] font-medium tracking-wide transition-colors ${
                  activeTrack === "announcement"
                    ? "border border-gold/60 bg-gold/20 text-gold-light"
                    : "border border-white/15 bg-white/5 text-white/70 hover:text-white"
                }`}
              >
                Écouter l’annonce vocale
              </button>
            </div>
          )}

          {needsGesture && !isPlaying && (
            <p className="mt-2.5 text-center font-sans text-[11px] tracking-wide text-gold-light/90">
              Touchez l’écran ou appuyez sur Lecture pour lancer l’hommage musical
            </p>
          )}
        </div>
      </motion.div>

      {/* Discreet floating mini audio pill when scrolled past */}
      <AnimatePresence>
        {showFloatingControl && (
          <motion.button
            type="button"
            onClick={togglePlay}
            initial={{ opacity: 0, y: 16, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.92 }}
            transition={{ duration: 0.3 }}
            aria-label={isPlaying ? "Mettre en pause l'audio" : "Reprendre l'audio"}
            className="fixed right-4 bottom-5 z-40 flex items-center gap-2.5 rounded-full border border-gold/55 bg-obsidian/95 px-3.5 py-2 text-xs font-medium text-white shadow-[0_12px_30px_-8px_rgba(0,0,0,0.85)] backdrop-blur-md transition-transform hover:scale-105 sm:right-6 sm:bottom-6"
          >
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gold/25 text-gold-light">
              {isPlaying ? (
                <Pause className="h-3.5 w-3.5 fill-current" />
              ) : (
                <Play className="ml-0.5 h-3.5 w-3.5 fill-current" />
              )}
            </span>
            <span className="hidden font-serif text-sm tracking-wide sm:inline">
              {activeTrack === "announcement"
                ? isPlaying
                  ? "Annonce • En lecture"
                  : "Annonce vocale"
                : isPlaying
                  ? "Adieu • En lecture"
                  : "Hommage musical"}
            </span>
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
