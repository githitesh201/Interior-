"use client";

import { useRef, useState } from "react";

const SLIDE_CLASSES = [
  "aspect-4/5 w-full shrink-0 snap-start bg-image",
];

export default function ProductGallery({
  images,
}: {
  images: string[];
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);

  const onScroll = () => {
    const el = ref.current;
    if (!el) return;
    const i = Math.round(el.scrollLeft / el.clientWidth);
    if (i !== index) setIndex(i);
  };

  const goTo = (i: number) => {
    const el = ref.current;
    if (!el) return;
    el.scrollTo({ left: i * el.clientWidth, behavior: "smooth" });
  };

  return (
    <div className="relative w-full">
      <div
        ref={ref}
        onScroll={onScroll}
        role="group"
        aria-roledescription="carousel"
        aria-label="Product images"
        className="flex w-full snap-x snap-mandatory overflow-x-auto scrollbar-hide aspect-9/16 lg:aspect-6/5"
      >
        {images.map((src, i) => (
          <div key={i} className={SLIDE_CLASSES[0]}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={src}
              alt={`View ${i + 1} of ${images.length}`}
              loading={i === 0 ? "eager" : "lazy"}
              className="h-full w-full object-cover"
            />
          </div>
        ))}
      </div>

      {/* dots (mobile, like the original) */}
      <div
        role="group"
        aria-label="Product slideshow navigation"
        className="absolute right-0 bottom-14 left-0 z-10 flex justify-center gap-8 lg:hidden"
      >
        {images.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => goTo(i)}
            aria-label={`Go to slide ${i + 1} of ${images.length}`}
            aria-current={index === i}
            className={`relative block size-4 ${
              index === i ? "bg-black" : "bg-black-12"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
