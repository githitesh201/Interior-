"use client";

import { useEffect, useRef, useState } from "react";
import { tiles } from "@/lib/site";

export default function ShopBlock() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [idx, setIdx] = useState(0);

  const onScroll = () => {
    const t = trackRef.current;
    if (!t || !t.children.length) return;
    const first = t.children[0] as HTMLElement;
    const step = first.offsetWidth + 16;
    setIdx(Math.max(0, Math.min(tiles.length - 1, Math.round(t.scrollLeft / step))));
  };

  const goTo = (i: number) => {
    const t = trackRef.current;
    if (!t || !t.children.length) return;
    const first = t.children[0] as HTMLElement;
    const step = first.offsetWidth + 16;
    t.scrollTo({ left: i * step, behavior: "smooth" });
  };

  useEffect(() => {
    const t = trackRef.current;
    if (!t) return;
    t.addEventListener("scroll", onScroll, { passive: true });
    return () => t.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section className="overflow-x-clip bg-cream pt-60 pb-48 lg:py-120">
      <div
        className="relative"
        role="group"
        aria-roledescription="carousel"
        aria-label="Shop categories"
      >
        <div
          ref={trackRef}
          className="flex snap-x snap-mandatory items-start gutter-gap-x-1 overflow-x-auto scroll-px-(--margin) scrollbar-hide margin-px-1 lg:justify-center"
        >
          {tiles.map((tile) => (
            <div
              key={tile.title}
              className="group/media relative flex shrink-0 snap-start flex-col gap-12 span-w-4 last:snap-end lg:gap-16 lg:span-w-5"
            >
              <div className="relative aspect-4/5 h-full w-full overflow-clip">
                {tile.video ? (
                  <video
                    src={tile.video}
                    poster={tile.img}
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    aria-hidden="true"
                    className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.2,0,0.1,1)] motion-safe:group-hover/media:scale-105"
                  />
                ) : (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img
                    src={tile.img}
                    alt=""
                    width={286}
                    height={358}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.2,0,0.1,1)] motion-safe:group-hover/media:scale-105"
                  />
                )}
              </div>
              <div className="flex flex-col gap-4 text-center">
                <span className="font-wide text-10 leading-tight tracking-wider text-grey-dark">
                  {tile.title}
                </span>
                <span className="text-14 italic text-black-58">{tile.sub}</span>
              </div>
              <a
                href={tile.href}
                aria-label={tile.title}
                className="absolute inset-0 z-1 focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-current"
              />
            </div>
          ))}
        </div>

        <div
          className="mt-40 flex justify-center gap-x-8 lg:hidden"
          role="group"
        >
          {tiles.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Go to slide ${i + 1} of ${tiles.length}: Shop categories`}
              aria-current={i === idx ? "true" : undefined}
              className={`slideshow-dot ${i === idx ? "is-active" : ""}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
