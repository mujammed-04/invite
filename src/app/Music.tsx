"use client";

import { useEffect, useRef, useState } from "react";

export default function Music({ src = "/music.mp3" }: { src?: string }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = 0.5;

    // Try autoplay (will likely require muted or user gesture).
    const tryPlay = async () => {
      try {
        await audio.play();
        setPlaying(true);
      } catch {
        // Autoplay blocked — wait for first user interaction.
        const resume = async () => {
          try {
            await audio.play();
            setPlaying(true);
          } catch {
            /* ignore */
          }
          window.removeEventListener("pointerdown", resume);
          window.removeEventListener("keydown", resume);
          window.removeEventListener("touchstart", resume);
        };
        window.addEventListener("pointerdown", resume, { once: true });
        window.addEventListener("keydown", resume, { once: true });
        window.addEventListener("touchstart", resume, { once: true });
      }
    };
    tryPlay();

    return () => {
      audio.pause();
    };
  }, []);

  const toggle = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      try {
        await audio.play();
        setPlaying(true);
      } catch {
        /* ignore */
      }
    } else {
      audio.pause();
      setPlaying(false);
    }
  };

  return (
    <>
      <audio ref={audioRef} src={src} loop autoPlay preload="auto" />
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? "Приостановить музыку" : "Включить музыку"}
        className="fixed bottom-6 right-6 z-50 flex h-12 w-12 items-center justify-center rounded-full border border-[color:var(--gold)]/50 bg-[color:var(--ink)]/70 text-[color:var(--gold-bright)] backdrop-blur transition hover:border-[color:var(--gold)] hover:text-[color:var(--ivory)]"
      >
        {playing ? (
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden>
            <path d="M3 2 Q3 9 3 16" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
            <path d="M7 3 Q8 9 7 15" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" opacity="0.75" />
            <path d="M11 4 Q12 9 11 14" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" opacity="0.5" />
            <path d="M15 5 Q16 9 15 13" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" opacity="0.3" />
          </svg>
        ) : (
          <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden>
            <path d="M4 2.5 L13 8 L4 13.5 Z" />
          </svg>
        )}
      </button>
    </>
  );
}
