"use client";

import { useEffect, useRef, useState } from "react";

const WORDS = ["THE", "HOLIDAY", "EDIT"];

export default function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [paused, setPaused] = useState(false);
  const [src, setSrc] = useState<string | null>(null);

  /* pick desktop/mobile source like the original media() component */
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const apply = () =>
      setSrc(
        mq.matches ? "/videos/hero-desktop.mp4" : "/videos/hero-mobile.mp4",
      );
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  useEffect(() => {
    if (videoRef.current) videoRef.current.muted = true;
  }, [src]);

  const toggle = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      void v.play();
      setPaused(false);
    } else {
      v.pause();
      setPaused(true);
    }
  };

  return (
    <section className="group relative h-(--screen-h-min) w-full overflow-clip bg-black text-white">
      <div className="group/media relative h-full w-full">
        <video
          ref={videoRef}
          src={src ?? undefined}
          poster="/images/poster-21dff4694fb1439b9c9b2e8a2a8b9b5c.jpg"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
          className="absolute inset-0 z-1 h-full w-full object-cover"
        />
        <div
          className="absolute inset-0 z-2 bg-black"
          style={{ opacity: 0.1 }}
          aria-hidden="true"
        />
      </div>

      <a
        href="/collections/holiday-gift-guide"
        className="absolute inset-0 z-1 focus-visible:outline-2 focus-visible:-outline-offset-6 focus-visible:outline-current"
        aria-label="Shop Now: THE HOLIDAY EDIT"
      />

      <div className="pointer-events-none absolute inset-x-24 bottom-48 z-2 flex flex-col items-center gap-8 text-center lg:bottom-60 lg:gap-6">
        <h1
          className="font-wide w-full origin-center scale-x-110 text-24 leading-base lg:mx-auto lg:span-w-12"
          aria-label="THE HOLIDAY EDIT"
        >
          {WORDS.map((w, i) => (
            <span key={w}>
              <span
                className="inline-block overflow-clip align-top"
                aria-hidden="true"
              >
                <span
                  className="word-inner inline-block"
                  style={{ "--i": i } as React.CSSProperties}
                >
                  {w}
                </span>
              </span>
              {i < WORDS.length - 1 && " "}
            </span>
          ))}
        </h1>
        <span
          className="reveal-in mt-24 inline-block lg:mt-26"
          style={{ "--i": 4 } as React.CSSProperties}
        >
          <a
            href="/collections/holiday-gift-guide"
            className="btn btn-underline-infinite pointer-events-auto text-16 italic normal-case!"
            tabIndex={-1}
          >
            Shop Now
          </a>
        </span>
      </div>

      <button
        type="button"
        onClick={toggle}
        aria-label={paused ? "Play video" : "Pause video"}
        className="absolute bottom-1 left-1 z-10 flex size-16 items-center justify-center bg-white text-black transition-opacity duration-200 focus:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white lg:size-26 lg:opacity-0 lg:group-hover:opacity-100"
      >
        {paused ? (
          <svg viewBox="0 0 20 20" className="size-12 lg:size-16" fill="currentColor">
            <path d="M6 4l10 6-10 6z" />
          </svg>
        ) : (
          <svg viewBox="0 0 20 20" className="size-12 lg:size-16" fill="none">
            <line x1="7" y1="4" x2="7" y2="16" stroke="currentColor" strokeWidth="2" />
            <line x1="13" y1="4" x2="13" y2="16" stroke="currentColor" strokeWidth="2" />
          </svg>
        )}
      </button>
    </section>
  );
}
