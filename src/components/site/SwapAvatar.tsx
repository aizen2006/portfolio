"use client";

import { useState } from "react";

// Real (non-pixel) portrait at public/Soubhik-real.jpeg. If it ever fails to
// load, the <img> onError quietly falls back to the pixel portrait so the token
// just stays pixel-art instead of showing a broken image.
const REAL_SRC = "/Soubhik-real.jpeg";

/**
 * Avatar with a yin-yang token: pixel-art portrait by default, tap the token to
 * reveal the real photo. Client component so the toggle can hold state; the
 * pixel side matches the crop the static ProfileHeader used before.
 */
export function SwapAvatar({ name }: { name: string }) {
  const [real, setReal] = useState(false);
  // Set once the real image fails to load, so we stop trying to show it.
  const [missing, setMissing] = useState(false);
  const showReal = real && !missing;

  return (
    <div className="relative h-20 w-20 shrink-0">
      <div
        role="img"
        aria-label={`${showReal ? "Photograph" : "Pixel-art portrait"} of ${name}`}
        className="border-line pixelated h-20 w-20 overflow-hidden rounded-2xl border-2"
      >
        {showReal ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={REAL_SRC}
            alt={`Photograph of ${name}`}
            className="h-full w-full object-cover"
            onError={() => setMissing(true)}
          />
        ) : (
          <div
            className="h-full w-full"
            style={{
              backgroundImage: "url(/Soubhik-pixels.png)",
              backgroundSize: "260% auto",
              backgroundPosition: "44% 30%",
              imageRendering: "pixelated",
            }}
          />
        )}
      </div>

      <button
        type="button"
        onClick={() => setReal((v) => !v)}
        aria-pressed={showReal}
        title={showReal ? "Show pixel portrait" : "Show real photo"}
        aria-label={showReal ? "Show pixel portrait" : "Show real photo"}
        className="border-line bg-bg absolute -right-1.5 -bottom-1.5 grid h-6 w-6 place-items-center rounded-full border shadow-sm transition-transform hover:scale-110 active:scale-95"
      >
        <svg
          viewBox="0 0 100 100"
          className="h-4 w-4"
          style={{ transform: showReal ? "rotate(180deg)" : "none", transition: "transform 0.3s ease" }}
          aria-hidden
        >
          <circle cx="50" cy="50" r="48" fill="var(--color-bg)" stroke="var(--color-fg)" strokeWidth="3" />
          <path
            d="M50,2 a48,48 0 0,1 0,96 a24,24 0 0,1 0,-48 a24,24 0 0,0 0,-48 z"
            fill="var(--color-fg)"
          />
          <circle cx="50" cy="26" r="7" fill="var(--color-bg)" />
          <circle cx="50" cy="74" r="7" fill="var(--color-fg)" />
          <circle cx="50" cy="26" r="2.5" fill="var(--color-fg)" />
          <circle cx="50" cy="74" r="2.5" fill="var(--color-bg)" />
        </svg>
      </button>
    </div>
  );
}
