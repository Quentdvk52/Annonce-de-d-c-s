"use client";

import { motion } from "framer-motion";
import { Check, Clock, MapPin, Share2 } from "lucide-react";
import dynamic from "next/dynamic";
import { useState } from "react";
import { AudioPlayer } from "./AudioPlayer";
import {
  FloralCorner,
  MemorialPortraitFrame,
  WhiteLilyCrest,
} from "./FloralOrnaments";
import { VideoShowcase } from "./VideoShowcase";

const MemorialScene3D = dynamic(
  () => import("./MemorialScene3D").then((m) => m.MemorialScene3D),
  { ssr: false }
);

const WHATSAPP_NUMBER = "22995421354";
const WHATSAPP_MESSAGE = encodeURIComponent(
  "Bonjour, je m'associe à vos prières en mémoire de Papa Michel Félicien QUENUM à l'occasion du 5ᵉ anniversaire de son rappel à Dieu. Que son âme repose en paix."
);
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`;

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] as const },
  },
};

function WhatsAppIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.49 0 .14 5.35.14 11.92c0 2.1.55 4.15 1.59 5.96L0 24l6.3-1.65a11.88 11.88 0 0 0 5.76 1.47h.01c6.57 0 11.92-5.35 11.92-11.92 0-3.18-1.24-6.18-3.47-8.42ZM12.07 21.8h-.01a9.86 9.86 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.87 9.87 0 0 1-1.52-5.25c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 0 1 2.9 6.99c0 5.45-4.44 9.88-9.89 9.88Zm5.42-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35Z" />
    </svg>
  );
}

export function MemorialLanding() {
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    const shareUrl = `${window.location.origin}/?v=3`;
    const shareData = {
      title:
        "2021-2026 : Cinq ans d’anniversaire de décès de Papa Michel Félicien QUENUM",
      text: "In Memoriam — 5ᵉ anniversaire du rappel à Dieu de Papa Michel Félicien QUENUM (26 décembre 2021 – 26 décembre 2026).",
      url: shareUrl,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        await navigator.clipboard.writeText(shareUrl);
        setCopied(true);
        setTimeout(() => setCopied(false), 2600);
      }
    } catch {
      // User cancelled share sheet
    }
  };

  return (
    <div className="memorial-grain relative min-h-screen w-full overflow-x-clip">
      {/* 3D Three.js floating white petals & champagne gold light motes */}
      <MemorialScene3D />

      {/* Main ceremonial container */}
      <main className="relative z-10 mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-14 md:py-16">
        <div className="vip-card relative overflow-hidden rounded-[28px] px-5 py-10 sm:rounded-[34px] sm:px-12 sm:py-14 md:px-16 md:py-16">
          {/* Delicate botanical floral corners */}
          <FloralCorner className="pointer-events-none absolute top-3 left-3 h-16 w-16 opacity-80 sm:top-4 sm:left-4 sm:h-22 sm:w-22" />
          <FloralCorner
            flipX
            className="pointer-events-none absolute top-3 right-3 h-16 w-16 opacity-80 sm:top-4 sm:right-4 sm:h-22 sm:w-22"
          />
          <FloralCorner
            flipY
            className="pointer-events-none absolute bottom-3 left-3 h-16 w-16 opacity-80 sm:bottom-4 sm:left-4 sm:h-22 sm:w-22"
          />
          <FloralCorner
            flipX
            flipY
            className="pointer-events-none absolute right-3 bottom-3 h-16 w-16 opacity-80 sm:right-4 sm:bottom-4 sm:h-22 sm:w-22"
          />

          {/* Top Ceremonial Eyebrow */}
          <motion.header
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center text-center"
          >
            <p className="font-display text-[11px] font-medium tracking-[0.34em] text-gold-light uppercase sm:text-xs">
              In Memoriam &nbsp;•&nbsp; 5ᵉ Anniversaire
            </p>
            <WhiteLilyCrest className="mt-2.5 h-10 w-44 sm:h-11 sm:w-52" />
          </motion.header>

          {/* HERO PORTRAIT — Photo 2 en haut */}
          <motion.section
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1.05, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 sm:mt-8"
            aria-label="Portrait de Monsieur Michel Félicien QUENUM"
          >
            <MemorialPortraitFrame
              src="/images/papa-2.jpg"
              alt="Monsieur Michel Félicien QUENUM"
              priority
            />
          </motion.section>

          {/* SECTION 1 — Dates & Éloge principal (Texte corrigé validé) */}
          <motion.section
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            transition={{ delay: 0.3 }}
            className="mt-8 text-center sm:mt-10"
          >
            <div className="inline-flex items-center gap-3 rounded-full border border-gold/45 bg-gold/10 px-5 py-1.5 shadow-xs">
              <span className="h-1.5 w-1.5 rounded-full bg-gold-light" />
              <p className="font-display text-xs font-semibold tracking-[0.18em] text-gold-light sm:text-sm">
                26 décembre 2021 – 26 décembre 2026
              </p>
              <span className="h-1.5 w-1.5 rounded-full bg-gold-light" />
            </div>

            <div className="mx-auto mt-6 max-w-xl space-y-3 font-serif text-xl leading-relaxed text-white sm:text-2xl sm:leading-relaxed">
              <p className="text-white/90">
                Il y a cinq ans que nous quittait, dans une profonde douleur,
              </p>

              <h1 className="text-gold-gradient pt-1 font-display text-2xl font-bold tracking-[0.06em] sm:text-3xl md:text-[34px]">
                Monsieur Michel Félicien QUENUM
              </h1>

              <p className="font-serif text-lg font-medium italic text-gold-light/95 sm:text-xl">
                Vigan de la famille AVIMAGBO GBENOU QUENUM de Kinkounsa Ouidah.
              </p>
            </div>
          </motion.section>

          {/* MODERN AUTOPLAY AUDIO PLAYER (Musique -> 2 min -> Annonce -> Musique) */}
          <section className="mt-9 sm:mt-11" aria-label="Hommage musical et annonce vocale">
            <AudioPlayer />
          </section>

          {/* Floral Divider */}
          <div className="my-10 flex justify-center sm:my-12">
            <WhiteLilyCrest className="h-10 w-48 opacity-90 sm:w-56" />
          </div>

          {/* SECTION 2 — La famille & les collectivités */}
          <motion.section
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
            className="mx-auto max-w-xl text-center"
          >
            <p className="font-serif text-lg italic leading-relaxed text-gold-light sm:text-xl">
              En ce jour anniversaire de son départ pour le Royaume céleste,
            </p>

            <div className="mt-6 space-y-4 font-serif text-[19px] leading-relaxed text-white/92 sm:text-[21px] sm:leading-[1.75]">
              <p>
                la collectivité{" "}
                <span className="font-semibold text-gold-light">
                  Azamandohouenou Quenum
                </span>{" "}
                de Ouidah et de Bohicon,
              </p>

              <p>
                son épouse, la veuve{" "}
                <span className="font-semibold text-gold-light">
                  Marie-Claire QUENUM
                </span>{" "}
                née HOUNKPATIN,
              </p>

              <p>
                ses frères et sœurs :{" "}
                <span className="font-semibold text-gold-light">
                  Jeanne, Béatrice, Louis, Claude et Vincent QUENUM
                </span>
                ,
              </p>

              <p>
                ses enfants :{" "}
                <span className="font-semibold text-gold-light">
                  Thierry, Abraham, Franck, Mireille et David QUENUM
                </span>
                ,
              </p>

              <p>ses petits-enfants et arrière-petits-enfants,</p>

              <p className="italic text-white/80">
                ainsi que les familles parentes, amies et alliées,
              </p>
            </div>
          </motion.section>

          {/* SECOND PORTRAIT — Photo 1 (Tenue traditionnelle blanche) */}
          <motion.section
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
            className="my-10 sm:my-12"
            aria-label="Portrait traditionnel de Papa Michel Félicien QUENUM"
          >
            <MemorialPortraitFrame
              src="/images/papa-1.jpg"
              alt="Papa Michel Félicien QUENUM en tenue traditionnelle blanche"
              caption="« Que la lumière perpétuelle brille sur lui »"
            />
          </motion.section>

          {/* SECTION 3 — Messe d'actions de grâce, gratitude & prière (Texte corrigé validé) */}
          <motion.section
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
            className="mx-auto max-w-xl space-y-6 text-center font-serif text-[19px] leading-relaxed text-white/92 sm:text-[21px] sm:leading-[1.75]"
          >
            <div className="rounded-2xl border border-gold/30 bg-gold/[0.06] px-5 py-6 sm:px-7">
              <p>
                Vous invitent à vous souvenir de lui dans vos prières et vous
                convient à la{" "}
                <span className="font-semibold text-gold-light">
                  Messe d’actions de grâce
                </span>{" "}
                à{" "}
                <span className="inline-flex items-baseline gap-1 font-semibold text-white">
                  <MapPin className="inline h-4 w-4 shrink-0 translate-y-0.5 text-gold-light" />
                  Calavi chez les Franciscains
                </span>
                , rue en face de l’Université d’Abomey-Calavi{" "}
                <span className="inline-flex items-baseline gap-1 font-semibold text-gold-light">
                  <Clock className="inline h-4 w-4 shrink-0 translate-y-0.5 text-gold-light" />
                  à partir de 7 heures
                </span>
                .
              </p>
            </div>

            <p className="text-white/85">
              Ils saisissent cette occasion pour vous exprimer leur profonde
              gratitude à vous tous qui les avez soutenus par vos prières, votre
              présence et vos marques de compassion de toute sorte, lors de sa
              disparition brutale, il y a aujourd’hui cinq ans.
            </p>

            <div className="py-2">
              <div className="mx-auto mb-5 h-px w-24 bg-gradient-to-r from-transparent via-gold/75 to-transparent" />
              <p className="italic text-white">
                Puisse le Tout-Puissant ne jamais cesser de vous protéger et de
                vous bénir.
              </p>
              <p className="mt-4 font-display text-sm font-semibold tracking-[0.12em] text-gold-light uppercase sm:text-base">
                Vous qui l’avez connu et aimé, priez pour le repos de son âme.
              </p>
              <div className="mx-auto mt-5 h-px w-24 bg-gradient-to-r from-transparent via-gold/75 to-transparent" />
            </div>
          </motion.section>

          {/* SECTION 4 — Lien WhatsApp Prières & Soutien */}
          <motion.section
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            variants={fadeUp}
            className="mt-10 flex flex-col items-center text-center sm:mt-12"
          >
            <p className="font-serif text-lg font-medium text-gold-light sm:text-xl">
              Vos messages de prières et soutien ici
            </p>

            <motion.a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -2, scale: 1.015 }}
              whileTap={{ scale: 0.98 }}
              className="group relative mt-4 inline-flex items-center gap-3 overflow-hidden rounded-full border border-gold/70 bg-gradient-to-r from-gold-dark/30 via-gold/25 to-gold-dark/30 px-7 py-3.5 text-white shadow-[0_18px_38px_-14px_rgba(212,175,106,0.35)] transition-all hover:border-gold-light hover:bg-gold/30 hover:shadow-[0_22px_44px_-12px_rgba(212,175,106,0.5)] sm:px-8 sm:py-4"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#25D366]/20 text-[#46e37f] transition-transform duration-300 group-hover:scale-110">
                <WhatsAppIcon className="h-4.5 w-4.5" />
              </span>
              <span className="flex flex-col items-start text-left">
                <span className="font-sans text-xs font-medium tracking-[0.14em] text-gold-light uppercase">
                  Envoyer via WhatsApp
                </span>
                <span className="font-sans text-sm font-semibold tracking-wide text-white sm:text-base">
                  +229 95 42 13 54
                </span>
              </span>
            </motion.a>

            {/* Discreet Share Button for Social Networks */}
            <button
              type="button"
              onClick={handleShare}
              className="mt-5 inline-flex items-center gap-2 rounded-full border border-gold/35 bg-white/5 px-4 py-2 font-sans text-xs font-medium tracking-wide text-white/85 transition-colors hover:border-gold-light hover:bg-white/10 hover:text-white"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-gold-light" />
                  <span>Lien copié pour le partage</span>
                </>
              ) : (
                <>
                  <Share2 className="h-3.5 w-3.5 text-gold-light" />
                  <span>Partager ce faire-part</span>
                </>
              )}
            </button>
          </motion.section>

          {/* SECTION 5 — Vidéos Commémoratives (9:16 mobile / 16:9 ordinateur + téléchargement) */}
          <VideoShowcase />

          {/* Ceremonial Footer */}
          <footer className="mt-12 border-t border-gold/25 pt-6 text-center">
            <p className="font-display text-[11px] tracking-[0.22em] text-gold-light/85 uppercase">
              En mémoire de Papa Michel Félicien QUENUM &nbsp;•&nbsp; 2021 – 2026
            </p>
            <p className="mt-1 font-serif text-sm italic text-white/70">
              Ouidah, Bohicon &amp; Abomey-Calavi — Bénin
            </p>
          </footer>
        </div>
      </main>
    </div>
  );
}
