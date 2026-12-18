"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Email-capture popup. The original uses newsletterModal({ scrollDepth: 800 }) —
 * it opens once after scrolling 800px, cream dialog, centered, backdrop bg-black-30.
 */
export default function NewsletterModal() {
  const [open, setOpen] = useState(false);
  const [shown, setShown] = useState(false); // enter transition state
  const [email, setEmail] = useState("");
  const [checked, setChecked] = useState(false);
  const [success, setSuccess] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);

  /* trigger at scroll depth 800, once per session */
  useEffect(() => {
    if (sessionStorage.getItem("nl-shown")) return;
    const onScroll = () => {
      if (window.scrollY > 800) {
        sessionStorage.setItem("nl-shown", "1");
        setOpen(true);
        window.removeEventListener("scroll", onScroll);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* enter transition + escape/outside close */
  useEffect(() => {
    if (!open) return;
    const t = requestAnimationFrame(() => setShown(true));
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      cancelAnimationFrame(t);
      window.removeEventListener("keydown", onKey);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  const close = () => {
    setShown(false);
    setTimeout(() => setOpen(false), 400);
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[90] isolate flex items-end justify-center lg:items-center"
      role="dialog"
      aria-modal="true"
      aria-labelledby="newsletter-modal-title"
    >
      {/* backdrop */}
      <div
        aria-hidden="true"
        onClick={close}
        className={`absolute inset-0 bg-black-30 transition-opacity duration-500 ease-expo-out ${
          shown ? "opacity-100" : "opacity-0"
        }`}
      />

      <div
        ref={dialogRef}
        className={`relative z-1 max-h-[92svh] w-full overflow-y-auto overscroll-y-none bg-cream transition-[transform,opacity] duration-500 ease-expo-out lg:w-344 ${
          shown
            ? "translate-y-0 scale-100 opacity-100"
            : "translate-y-20 scale-95 opacity-0"
        }`}
      >
        <div className="flex flex-col gap-12 p-16 lg:p-12">
          {/* close */}
          <button
            type="button"
            onClick={close}
            aria-label="Close newsletter"
            className="group relative ml-auto flex size-16 items-center justify-center text-grey-dark transition-colors duration-300 hover:text-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
          >
            <svg viewBox="0 0 16 16" className="size-16" fill="none">
              <path d="M12 4L4 12" stroke="currentColor" strokeLinejoin="round" />
              <path d="M12 12L4 4" stroke="currentColor" strokeLinejoin="round" />
            </svg>
          </button>

          {/* form */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!email || !checked) return;
              setSuccess(true);
            }}
            className="flex flex-col gap-12 pt-12 pb-8"
          >
            <div className="flex items-end gap-20">
              <div className="group relative flex-1">
                <input
                  type="email"
                  id="modal-newsletter-form-email"
                  required
                  placeholder=" "
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="h-42 w-full border-b border-black-45 bg-transparent pb-4 pl-4 text-16 font-serif text-grey-dark outline-none transition-colors duration-400 ease-quart-out focus:border-grey-dark"
                />
                <label
                  htmlFor="modal-newsletter-form-email"
                  className="pointer-events-none absolute top-1/2 left-0 z-1 -translate-y-1/2 bg-cream px-8 text-14 font-serif leading-none text-black-58 transition-[top,transform,font-size,color] duration-300 ease-quart-out group-focus-within:top-0 group-focus-within:translate-y-0 group-focus-within:text-12 group-focus-within:text-grey-dark group-has-[:input:not(:placeholder-shown)]:top-0 group-has-[:input:not(:placeholder-shown)]:translate-y-0 group-has-[:input:not(:placeholder-shown)]:text-12 group-has-[:input:not(:placeholder-shown)]:text-grey-dark"
                >
                  Your Email*
                </label>
              </div>
              <button
                type="submit"
                className="group relative shrink-0 pb-4 font-serif text-14 text-black after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:border-b after:border-current after:content-['']"
              >
                {success ? "Thank you!" : "Subscribe"}
              </button>
            </div>

            <label
              htmlFor="modal-newsletter-form-privacy-policy"
              className="group relative inline-flex cursor-pointer items-baseline gap-8 text-left font-serif text-14 text-black select-none"
            >
              <input
                type="checkbox"
                id="modal-newsletter-form-privacy-policy"
                required
                checked={checked}
                onChange={(e) => setChecked(e.target.checked)}
                className="peer sr-only"
              />
              <span
                aria-hidden="true"
                className="relative flex size-16 shrink-0 items-center justify-center border border-black-45 transition-[background-color,border-color] duration-300 ease-expo-out peer-checked:border-black peer-checked:bg-black peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-black"
              >
                <svg
                  viewBox="0 0 9 7"
                  className={`w-9 text-white transition-transform duration-300 ease-expo-out ${
                    checked ? "scale-100" : "scale-0"
                  }`}
                  fill="none"
                >
                  <path
                    d="M1 3.5L3.5 6L8 1"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  />
                </svg>
              </span>
              <span className="transition-colors duration-300 ease-quart-out">
                I agree to the privacy policy*
              </span>
            </label>
          </form>

          {/* image with heading */}
          <div className="relative isolate aspect-square w-full">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/newsletter.jpg"
              alt="Kelly Wearstler x Visual Comfort"
              className="h-full w-full object-cover"
            />
            <div
              className="absolute inset-0 z-2 bg-black"
              style={{ opacity: 0.1 }}
              aria-hidden="true"
            />
            <div className="absolute inset-x-0 bottom-[38%] z-2 flex flex-col items-center gap-12 px-16 text-center text-white">
              <h2
                id="newsletter-modal-title"
                className="font-wide text-24 [&_em]:font-serif [&_em]:normal-case [&_em]:italic"
              >
                <em>Stay</em> Updated
              </h2>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
