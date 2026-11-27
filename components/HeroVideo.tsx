"use client";

import { useEffect, useRef, useState } from "react";
import { withBase } from "@/lib/catalog";

// Poster is the LCP image; the video starts after load. It autoplays even
// with "reduce motion" on (Windows turns this on with animation effects off),
// and always has a pause button. Skipped only when the visitor saves data.
export default function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [canPlay, setCanPlay] = useState(false);

  useEffect(() => {
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (saveData) return;
    setCanPlay(true);
  }, []);

  useEffect(() => {
    if (!canPlay || !ref.current) return;
    const v = ref.current;
    const src = window.matchMedia("(min-width: 768px)").matches ? "/media/hero-weaving-1280.mp4" : "/media/hero-weaving-720.mp4";
    v.muted = true;
    v.src = withBase(src);
    v.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
  }, [canPlay]);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) v.play().then(() => setPlaying(true));
    else {
      v.pause();
      setPlaying(false);
    }
  };

  const poster = (ext: string) =>
    `${withBase("/media/hero-poster-720")}.${ext} 720w, ${withBase("/media/hero-poster-1280")}.${ext} 1280w, ${withBase("/media/hero-poster-1920")}.${ext} 1920w`;

  return (
    <>
      <picture>
        <source type="image/avif" srcSet={poster("avif")} sizes="100vw" />
        <source type="image/webp" srcSet={poster("webp")} sizes="100vw" />
        <img
          src={withBase("/media/hero-poster-1280.webp")}
          alt=""
          width={1600}
          height={900}
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover"
        />
      </picture>
      <video
        ref={ref}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden="true"
        className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${playing ? "opacity-100" : "opacity-0"}`}
      />
      {canPlay && (
        <button
          type="button"
          onClick={toggle}
          aria-label={playing ? "Pause background video" : "Play background video"}
          className="absolute bottom-4 right-4 z-10 grid h-10 w-10 place-items-center bg-black/45 text-white hover:bg-black/70 md:bottom-8 md:right-8"
        >
          {playing ? (
            <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
              <path d="M3 1h3v12H3zM8 1h3v12H8z" fill="currentColor" />
            </svg>
          ) : (
            <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
              <path d="M3 1l10 6-10 6z" fill="currentColor" />
            </svg>
          )}
        </button>
      )}
    </>
  );
}
