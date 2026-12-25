"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import Image from "next/image";
import React from "react";

export function WhiteLilyCrest({ className = "w-44 h-12" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 260 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Left delicate olive stem & leaves */}
      <path
        d="M16 34 C46 34, 72 34, 104 34"
        stroke="url(#crestGold)"
        strokeWidth="0.9"
        strokeLinecap="round"
        opacity="0.7"
      />
      <path
        d="M52 34 C45 26, 36 25, 31 28 C37 31, 45 34, 52 34 Z"
        fill="#FFFFFF"
        stroke="#C9A75C"
        strokeWidth="0.8"
      />
      <path
        d="M72 34 C66 42, 57 43, 52 40 C58 37, 66 34, 72 34 Z"
        fill="#FFFFFF"
        stroke="#C9A75C"
        strokeWidth="0.8"
      />
      <path
        d="M90 34 C84 25, 76 23, 71 26 C77 30, 84 34, 90 34 Z"
        fill="#FBF7EE"
        stroke="#C9A75C"
        strokeWidth="0.8"
      />

      {/* Right delicate olive stem & leaves */}
      <path
        d="M244 34 C214 34, 188 34, 156 34"
        stroke="url(#crestGold)"
        strokeWidth="0.9"
        strokeLinecap="round"
        opacity="0.7"
      />
      <path
        d="M208 34 C215 26, 224 25, 229 28 C223 31, 215 34, 208 34 Z"
        fill="#FFFFFF"
        stroke="#C9A75C"
        strokeWidth="0.8"
      />
      <path
        d="M188 34 C194 42, 203 43, 208 40 C202 37, 194 34, 188 34 Z"
        fill="#FFFFFF"
        stroke="#C9A75C"
        strokeWidth="0.8"
      />
      <path
        d="M170 34 C176 25, 184 23, 189 26 C183 30, 176 34, 170 34 Z"
        fill="#FBF7EE"
        stroke="#C9A75C"
        strokeWidth="0.8"
      />

      {/* Central White Lily Blossom */}
      <g transform="translate(130, 34)">
        {/* Back petals */}
        <path
          d="M0 4 C-16 -2, -24 -12, -20 -21 C-11 -16, -4 -8, 0 4 Z"
          fill="#FFFFFF"
          stroke="#C9A75C"
          strokeWidth="0.9"
        />
        <path
          d="M0 4 C16 -2, 24 -12, 20 -21 C11 -16, 4 -8, 0 4 Z"
          fill="#FFFFFF"
          stroke="#C9A75C"
          strokeWidth="0.9"
        />
        {/* Side petals */}
        <path
          d="M0 5 C-14 7, -25 2, -28 -6 C-17 -5, -8 -1, 0 5 Z"
          fill="#FBF8F1"
          stroke="#C9A75C"
          strokeWidth="0.85"
        />
        <path
          d="M0 5 C14 7, 25 2, 28 -6 C17 -5, 8 -1, 0 5 Z"
          fill="#FBF8F1"
          stroke="#C9A75C"
          strokeWidth="0.85"
        />
        {/* Center upright petal */}
        <path
          d="M0 6 C-8 -5, -7 -19, 0 -27 C7 -19, 8 -5, 0 6 Z"
          fill="#FFFFFF"
          stroke="#B89347"
          strokeWidth="1.05"
        />
        {/* Golden stamens */}
        <path d="M0 2 L0 -12" stroke="#C9A75C" strokeWidth="0.9" />
        <path d="M0 2 L-5 -9" stroke="#C9A75C" strokeWidth="0.8" />
        <path d="M0 2 L5 -9" stroke="#C9A75C" strokeWidth="0.8" />
        <circle cx="0" cy="-13" r="1.4" fill="#B89347" />
        <circle cx="-5.5" cy="-10" r="1.1" fill="#C9A75C" />
        <circle cx="5.5" cy="-10" r="1.1" fill="#C9A75C" />
        {/* Lower bud accent */}
        <circle cx="0" cy="9" r="2" fill="#C9A75C" opacity="0.8" />
      </g>

      <defs>
        <linearGradient id="crestGold" x1="16" y1="34" x2="244" y2="34" gradientUnits="userSpaceOnUse">
          <stop stopColor="#C9A75C" stopOpacity="0.15" />
          <stop offset="0.5" stopColor="#B89347" stopOpacity="0.95" />
          <stop offset="1" stopColor="#C9A75C" stopOpacity="0.15" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function FloralCorner({
  className = "",
  flipX = false,
  flipY = false,
}: {
  className?: string;
  flipX?: boolean;
  flipY?: boolean;
}) {
  const scaleX = flipX ? -1 : 1;
  const scaleY = flipY ? -1 : 1;

  return (
    <svg
      viewBox="0 0 96 96"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={{ transform: `scale(${scaleX}, ${scaleY})` }}
      aria-hidden="true"
    >
      <path
        d="M8 88 C8 46, 18 22, 42 12 C56 7, 72 8, 88 8"
        stroke="#C9A75C"
        strokeWidth="0.9"
        strokeOpacity="0.55"
      />
      <path
        d="M15 74 C15 44, 24 26, 44 18 C55 14, 67 14, 78 14"
        stroke="#C9A75C"
        strokeWidth="0.6"
        strokeOpacity="0.35"
      />
      {/* Corner botanical lily bud */}
      <path
        d="M22 22 C16 14, 15 7, 20 5 C24 9, 25 15, 22 22 Z"
        fill="#FFFFFF"
        stroke="#C9A75C"
        strokeWidth="0.8"
      />
      <path
        d="M22 22 C13 20, 7 22, 6 27 C11 28, 17 26, 22 22 Z"
        fill="#FFFFFF"
        stroke="#C9A75C"
        strokeWidth="0.8"
      />
      <path
        d="M22 22 C28 15, 36 13, 41 16 C35 20, 28 22, 22 22 Z"
        fill="#FBF7EE"
        stroke="#C9A75C"
        strokeWidth="0.8"
      />
      <circle cx="21" cy="21" r="1.8" fill="#B89347" />
    </svg>
  );
}

export function MemorialPortraitFrame({
  src,
  alt,
  priority = false,
  caption,
}: {
  src: string;
  alt: string;
  priority?: boolean;
  caption?: string;
}) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [4, -4]), {
    stiffness: 180,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-4, 4]), {
    stiffness: 180,
    damping: 22,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 1000,
      }}
      className="relative mx-auto w-full max-w-[330px] sm:max-w-[375px]"
    >
      {/* Soft celestial ambient halo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-4 rounded-[28px] bg-gradient-to-b from-celestial/20 via-gold/15 to-transparent blur-2xl"
      />

      {/* Outer ceremonial double-filigree frame */}
      <div className="relative rounded-[22px] border border-gold/45 bg-obsidian/90 p-2.5 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.85)] backdrop-blur-md sm:p-3">
        <div className="relative overflow-hidden rounded-[15px] border border-gold/55 bg-ivory-deep">
          <div className="relative aspect-[3/4] w-full">
            <Image
              src={src}
              alt={alt}
              fill
              priority={priority}
              sizes="(max-width: 640px) 330px, 375px"
              className="object-cover object-top transition-transform duration-700 ease-out hover:scale-[1.02]"
            />
          </div>

          {/* Subtle golden inner vignette */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-[15px] ring-1 ring-inset ring-gold-light/25"
          />
        </div>

        {/* Delicate corner accents */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-1.5 left-1.5 h-3.5 w-3.5 rounded-tl-[16px] border-t-2 border-l-2 border-gold-light/85"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-1.5 right-1.5 h-3.5 w-3.5 rounded-tr-[16px] border-t-2 border-r-2 border-gold-light/85"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-1.5 left-1.5 h-3.5 w-3.5 rounded-bl-[16px] border-b-2 border-l-2 border-gold-light/85"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-1.5 bottom-1.5 h-3.5 w-3.5 rounded-br-[16px] border-r-2 border-b-2 border-gold-light/85"
        />
      </div>

      {caption && (
        <p className="mt-3 text-center font-serif text-sm italic tracking-wide text-gold-light/90">
          {caption}
        </p>
      )}
    </motion.div>
  );
}
