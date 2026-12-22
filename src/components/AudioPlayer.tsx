"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Music2, Pause, Play, Volume2, VolumeX } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

export function AudioPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [needsGesture, setNeedsGesture] = useState(false);
  const [showFloatingControl, setShowFloatingControl] = useState(false);

  const attemptAutoplay = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return;
    try {
      await audio.play();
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
      const audio = audioRef.current;
      if (!audio) return;
      audio
        .play()
        .then(() => {
          setIsPlaying(true);
          setNeedsGesture(false);
        })
        .catch(() => {
          // Keep button available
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
  }, [needsGesture]);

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
    const audio = audioRef.current;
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
    const audio = audioRef.current;
    if (!audio) return;
    audio.muted = !audio.muted;
    setIsMuted(audio.muted);
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const audio = audioRef.current;
    if (!audio) return;
    const nextTime = Number(e.target.value);
    audio.currentTime = nextTime;
    setCurrentTime(nextTime);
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
        <audio
          ref={audioRef}
          src="/audio/adieu.mp3"
          preload="auto"
          loop
          playsInline
          onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
          onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
        />

        <div className="vip-card relative overflow-hidden rounded-2xl px-4 py-4 sm:px-6 sm:py-5">
          {/* Subtle top gold shimmer hairline */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent"
          />

          <div className="flex items-center gap-3.5 sm:gap-4">
            {/* Play / Pause Button */}
            <motion.button
              type="button"
              onClick={togglePlay}
              whileTap={{ scale: 0.93 }}
              whileHover={{ scale: 1.04 }}
              aria-label={isPlaying ? "Mettre en pause l'hommage musical" : "Écouter l'hommage musical"}
              className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-obsidian via-[#232838] to-obsidian text-gold-light shadow-[0_10px_24px_-8px_rgba(22,25,34,0.5)] ring-1 ring-gold/45 transition-colors hover:text-white sm:h-13 sm:w-13"
            >
              {needsGesture && !isPlaying && (
                <span
                  aria-hidden="true"
                  className="absolute inset-0 animate-ping rounded-full bg-gold/30"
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
                  <Music2 className="h-3.5 w-3.5 shrink-0 text-gold" />
                  <p className="truncate font-serif text-base font-semibold tracking-wide text-obsidian sm:text-lg">
                    Meiitod — Adieu
                  </p>
                </div>

                {/* Animated Gold Equalizer Bars */}
                <div className="flex h-4 items-end gap-[3px]" aria-hidden="true">
                  {[0.55, 1, 0.72, 0.9].map((heightRatio, idx) => (
                    <motion.span
                      key={idx}
                      className="w-[2.5px] rounded-full bg-gold"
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
                <span className="w-8 font-sans text-[11px] tabular-nums text-slate-ink/75">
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
                      background: `linear-gradient(to right, #b89347 0%, #b89347 ${progressPercent}%, rgba(184, 147, 71, 0.22) ${progressPercent}%, rgba(184, 147, 71, 0.22) 100%)`,
                      height: "4px",
                      borderRadius: "9999px",
                    }}
                  />
                </div>
                <span className="w-8 text-right font-sans text-[11px] tabular-nums text-slate-ink/75">
                  {formatTime(duration)}
                </span>
              </div>
            </div>

            {/* Volume / Mute Button */}
            <button
              type="button"
              onClick={toggleMute}
              aria-label={isMuted ? "Réactiver le son" : "Couper le son"}
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gold/25 bg-ivory/70 text-slate-ink transition-colors hover:border-gold/55 hover:text-obsidian"
            >
              {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
            </button>
          </div>

          {needsGesture && !isPlaying && (
            <p className="mt-2.5 text-center font-sans text-[11px] tracking-wide text-gold-dark">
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
            aria-label={isPlaying ? "Mettre en pause la musique" : "Reprendre la musique"}
            className="fixed right-4 bottom-5 z-40 flex items-center gap-2.5 rounded-full border border-gold/40 bg-obsidian/90 px-3.5 py-2 text-xs font-medium text-ivory shadow-[0_12px_30px_-8px_rgba(22,25,34,0.45)] backdrop-blur-md transition-transform hover:scale-105 sm:right-6 sm:bottom-6"
          >
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gold/20 text-gold-light">
              {isPlaying ? (
                <Pause className="h-3.5 w-3.5 fill-current" />
              ) : (
                <Play className="ml-0.5 h-3.5 w-3.5 fill-current" />
              )}
            </span>
            <span className="hidden font-serif text-sm tracking-wide sm:inline">
              {isPlaying ? "Adieu • En lecture" : "Hommage musical"}
            </span>
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
