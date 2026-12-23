"use client";

import { useEffect, useRef, useState } from "react";
import type { StoryFilm } from "@/content/media";

/**
 * The home page story film: a silent loop with a visible pause control.
 * It stays on its poster when the visitor prefers reduced motion, and pauses
 * while it is scrolled out of view so it costs nothing off screen.
 */
export function HeroFilm({ film }: { film: StoryFilm }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const pausedByVisitor = useRef(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotion.matches) {
      pausedByVisitor.current = true;
      video.pause();
      return;
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry || pausedByVisitor.current) return;
      if (entry.isIntersecting) {
        // Autoplay can be refused by the browser; the button stays available either way.
        video.play().catch(() => undefined);
      } else {
        video.pause();
      }
    });
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  const toggle = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      pausedByVisitor.current = false;
      video.play().catch(() => undefined);
    } else {
      pausedByVisitor.current = true;
      video.pause();
    }
  };

  return (
    <figure>
      <div className="overflow-hidden rounded-[1.75rem] border border-line bg-soft shadow-[0_40px_80px_-40px_rgb(12_38_92/0.45)]">
        <video
          ref={videoRef}
          className="block aspect-[4/3] h-auto w-full"
          width={film.width}
          height={film.height}
          poster={film.poster}
          muted
          loop
          playsInline
          preload="metadata"
          aria-describedby="hero-film-description"
          onPlaying={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
        >
          <source src={film.webm} type="video/webm" />
          <source src={film.mp4} type="video/mp4" />
        </video>
      </div>
      <figcaption id="hero-film-description" className="sr-only">
        {film.description}
      </figcaption>
      <div className="mt-3 flex justify-end">
        <button
          type="button"
          onClick={toggle}
          className="inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-sm font-medium text-muted transition-colors hover:bg-tint hover:text-brand-strong"
        >
          <svg width="16" height="16" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true" focusable="false">
            {playing ? <path d="M5.5 3.5h3v13h-3zM11.5 3.5h3v13h-3z" /> : <path d="M6 3.8v12.4a.6.6 0 0 0 .9.5l9.6-6.2a.6.6 0 0 0 0-1L6.9 3.3a.6.6 0 0 0-.9.5z" />}
          </svg>
          {playing ? "Pause animation" : "Play animation"}
        </button>
      </div>
    </figure>
  );
}
