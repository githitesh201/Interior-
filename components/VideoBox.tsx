"use client";

import { useEffect, useRef, useState } from "react";

type Props = {
  src: string;
  poster?: string;
  className?: string;
  /** inner wrapper classes for the video element itself */
  videoClassName?: string;
  label?: string;
};

/**
 * Autoplaying muted background video with the site's pause affordance
 * (white square, bottom-left, revealed on hover on desktop).
 */
export default function VideoBox({
  src,
  poster,
  className = "",
  videoClassName = "h-full w-full object-cover",
  label = "video",
}: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (ref.current) ref.current.muted = true;
  }, []);

  const toggle = () => {
    const v = ref.current;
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
    <div className={`group/media relative isolate overflow-clip ${className}`}>
      <video
        ref={ref}
        src={src}
        poster={poster}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-label={label}
        className={videoClassName}
      />
      <button
        type="button"
        onClick={toggle}
        aria-label={paused ? `Play ${label}` : `Pause ${label}`}
        className="absolute bottom-1 left-1 z-10 flex size-16 items-center justify-center bg-white text-black transition-opacity duration-200 focus:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white lg:size-26 lg:opacity-0 lg:group-hover/media:opacity-100"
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
    </div>
  );
}
