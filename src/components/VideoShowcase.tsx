"use client";

import { motion } from "framer-motion";
import { Download, Film, Monitor, Smartphone } from "lucide-react";

export function VideoShowcase() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
      className="mt-12 border-t border-gold/25 pt-10 text-center sm:mt-14 sm:pt-12"
      aria-label="Vidéo commémorative en hommage à Papa Michel Félicien QUENUM"
    >
      <div className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-4 py-1.5">
        <Film className="h-3.5 w-3.5 text-gold-light" />
        <span className="font-display text-[11px] font-semibold tracking-[0.24em] text-gold-light uppercase">
          Vidéo Commémorative
        </span>
      </div>

      <h2 className="mt-4 font-serif text-2xl font-semibold text-white sm:text-3xl">
        Hommage en Images &amp; Voix
      </h2>
      <p className="mx-auto mt-2 max-w-lg font-serif text-base italic text-white/75 sm:text-lg">
        Version verticale 9:16 optimisée sur téléphone et format cinéma 16:9 sur
        ordinateur.
      </p>

      {/* MOBILE VERSION (9:16) — shown automatically on phones */}
      <div className="mt-7 block md:hidden">
        <div className="mx-auto max-w-[340px] overflow-hidden rounded-[22px] border border-gold/50 bg-black p-2 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.9)]">
          <video
            src="/videos/commemoration_mobile_9x16.mp4"
            poster="/images/papa-2.jpg"
            controls
            playsInline
            preload="metadata"
            className="aspect-[9/16] w-full rounded-[15px] bg-black object-cover"
          />
        </div>
      </div>

      {/* DESKTOP / TV VERSION (16:9) — shown automatically on computers */}
      <div className="mt-8 hidden md:block">
        <div className="overflow-hidden rounded-[24px] border border-gold/50 bg-black p-2.5 shadow-[0_28px_70px_-20px_rgba(0,0,0,0.92)]">
          <video
            src="/videos/commemoration_tv_16x9.mp4"
            poster="/og-portrait-v2.jpg"
            controls
            playsInline
            preload="metadata"
            className="aspect-video w-full rounded-[16px] bg-black object-cover"
          />
        </div>
      </div>

      {/* Direct Download Buttons for both formats */}
      <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <a
          href="/videos/commemoration_mobile_9x16.mp4"
          download="commemoration_mobile_9x16.mp4"
          className="inline-flex items-center gap-2.5 rounded-full border border-gold/55 bg-gold/15 px-5 py-2.5 font-sans text-xs font-medium tracking-wide text-gold-light transition-all hover:border-gold-light hover:bg-gold/25 hover:text-white"
        >
          <Smartphone className="h-4 w-4" />
          <span>Télécharger version Mobile (9:16)</span>
          <Download className="h-3.5 w-3.5" />
        </a>

        <a
          href="/videos/commemoration_tv_16x9.mp4"
          download="commemoration_tv_16x9.mp4"
          className="inline-flex items-center gap-2.5 rounded-full border border-gold/40 bg-white/5 px-5 py-2.5 font-sans text-xs font-medium tracking-wide text-white/90 transition-all hover:border-gold-light hover:bg-white/10 hover:text-white"
        >
          <Monitor className="h-4 w-4 text-gold-light" />
          <span>Télécharger version TV / Ordi (16:9)</span>
          <Download className="h-3.5 w-3.5 text-gold-light" />
        </a>
      </div>
    </motion.section>
  );
}
