"use client";

import { useState } from "react";
import { footerColumns, legalLinks } from "@/lib/site";
import Wordmark from "./Wordmark";

function CheckIcon() {
  return (
    <svg viewBox="0 0 14 10" className="h-9 w-12" fill="none" aria-hidden="true">
      <path
        d="M1 5l4 4 8-8"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 20 12" className="w-14" fill="none" aria-hidden="true">
      <path
        d="M0 6h18M13 1l5 5-5 5"
        stroke="currentColor"
        strokeWidth="1.4"
      />
    </svg>
  );
}

function Newsletter() {
  const [email, setEmail] = useState("");
  const [checked, setChecked] = useState(false);
  const [status, setStatus] = useState<"idle" | "error" | "success">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      setStatus("error");
      setErrorMsg("Please enter a valid email address.");
      return;
    }
    if (!checked) {
      setStatus("error");
      setErrorMsg("Please accept our Terms and Conditions.");
      return;
    }
    setStatus("success");
  };

  return (
    <div className="relative w-full">
      {status === "success" ? (
        <p className="text-13 tracking-tighter" role="status">
          Thank you for subscribing !
        </p>
      ) : (
        <form onSubmit={submit} noValidate>
          <div className="relative flex flex-col gap-y-16">
            <div className="group relative inline-flex w-full after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-white-36 after:transition-colors after:duration-400 has-[input:focus-visible]:after:bg-white has-[input:focus-visible]:after:opacity-0">
              <input
                type="email"
                id="footer-newsletter-form-email"
                name="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (status === "error") setStatus("idle");
                }}
                placeholder=" "
                required
                aria-required="true"
                aria-invalid={status === "error"}
                className="h-45 span-pr-1 w-full border-2 border-transparent bg-transparent pl-4 font-serif text-16 text-white outline-2 outline-offset-2 outline-transparent transition-colors duration-400 placeholder:text-transparent focus-visible:border-white"
              />
              <label
                htmlFor="footer-newsletter-form-email"
                className="pointer-events-none absolute left-8 z-1 select-none bg-black px-8 font-serif leading-none text-white-60 transition-[top,transform,font-size,color] duration-300 ease-quart-out top-1/2 -translate-y-1/2 text-14 group-focus-within:top-0 group-focus-within:text-12 group-focus-within:text-white group-has-[:is(input):not(:placeholder-shown)]:top-0 group-has-[:is(input):not(:placeholder-shown)]:text-12 group-has-[:is(input):not(:placeholder-shown)]:text-white"
              >
                Email address*
              </label>
            </div>

            <label className="group relative inline-flex cursor-pointer select-none items-baseline gap-8 text-left font-serif text-14 text-grey">
              <input
                type="checkbox"
                name="privacy_policy"
                value="1"
                required
                aria-required="true"
                checked={checked}
                onChange={(e) => {
                  setChecked(e.target.checked);
                  if (status === "error") setStatus("idle");
                }}
                className="peer sr-only"
              />
              <span
                aria-hidden="true"
                className="relative flex size-16 shrink-0 items-center justify-center border border-white-36 text-white-36 transition-colors duration-300 ease-expo-out peer-focus-visible:outline peer-focus-visible:outline-offset-2 peer-focus-visible:outline-white group-hover:border-white data-checked:border-white data-checked:bg-white data-checked:text-black checked:border-white checked:bg-white checked:text-black"
              >
                <span className="flex items-center justify-center">
                  <span
                    className={`origin-center transition-[transform,opacity] duration-300 ease-expo-out ${
                      checked ? "scale-100 opacity-100" : "scale-0 opacity-0"
                    }`}
                  >
                    <CheckIcon />
                  </span>
                </span>
              </span>
              <span className="mt-2 transition-colors duration-300 ease-quart-out">
                Please accept our Terms and Conditions*
              </span>
            </label>

            <button
              type="submit"
              aria-label="Submit email to subscribe"
              className="absolute right-0 top-0 flex h-44 w-44 items-center justify-end transition-colors duration-500 hover:text-grey focus-visible:outline focus-visible:outline-offset-2 focus-visible:outline-current"
            >
              <span className="flex size-full items-center justify-center">
                <ArrowIcon />
              </span>
            </button>

            {status === "error" && (
              <p
                className="absolute -bottom-28 left-0 text-13 tracking-tighter text-error"
                role="alert"
              >
                {errorMsg}
              </p>
            )}
          </div>
        </form>
      )}
    </div>
  );
}

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string }[];
}) {
  const [open, setOpen] = useState(false);
  const id = `footer-col-${title.toLowerCase()}`;

  return (
    <div className="grid h-fit grid-rows-[1fr] border-b border-white-12 lg:border-0">
      <div className="relative lg:flex lg:flex-col lg:items-center lg:text-center">
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls={id}
          className="group flex w-full cursor-pointer items-center justify-between py-16 text-left focus-visible:ring-2 focus-visible:ring-current focus-visible:ring-offset-2 lg:pointer-events-none lg:justify-center lg:py-0"
        >
          <h2 className="font-wide text-10 leading-tight tracking-[0.1em] text-white">
            {title}
          </h2>
          <span aria-hidden="true" className="relative flex size-16 items-center justify-center lg:hidden">
            <span className="absolute h-px w-full bg-current" />
            <span
              className={`absolute h-full w-px bg-current transition-transform duration-500 ease-quart-out ${
                open ? "scale-y-0" : ""
              }`}
            />
          </span>
        </button>
        <article
          id={id}
          className={`invisible overflow-hidden transition-[grid-template-rows,visibility] duration-500 ease-expo-out motion-reduce:transition-none lg:visible lg:grid-rows-[1fr]! ${
            open ? "visible grid-rows-[1fr]" : "grid-rows-[0fr]"
          }`}
        >
          <div className="min-h-0">
            <div className="min-h-0 pb-16 lg:pb-0">
              <ul className="footer-col-links group flex flex-col text-grey lg:span-w-3 lg:items-center">
                {links.map((l) => (
                  <li key={l.label} className="w-full overflow-clip">
                    <a
                      href={l.href}
                      className="footer-link inline-flex w-full justify-center py-4 text-14 tracking-tightest text-grey transition-colors duration-300 ease-out hover:text-white focus-visible:text-white"
                      {...(l.href.startsWith("http")
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                    >
                      <span>{l.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="isolate z-0 block overflow-clip bg-black text-white">
      <div className="relative grid-container py-60 lg:pt-96 lg:pb-16">
        <div className="z-0 flex flex-col gap-y-60 lg:flex-row lg:items-start lg:justify-between lg:gap-y-0 lg:span-gap-2 lg:span-px-1-wide">
          {/* newsletter */}
          <div className="flex shrink-0 flex-col gap-y-24 lg:span-w-8">
            <h2 className="span-w-6 whitespace-pre-line font-serif text-24">
              {"Sign up for weekly updates\nand special alerts"}
            </h2>
            <Newsletter />
          </div>

          {/* link columns */}
          <nav
            aria-label="Footer menu"
            className="flex w-full flex-col lg:flex-row lg:justify-between lg:gutter-gap-x-1"
          >
            {footerColumns.map((col) => (
              <FooterColumn key={col.title} title={col.title} links={col.links} />
            ))}
          </nav>
        </div>

        {/* big wordmark */}
        <div className="mt-60 text-white lg:mt-240">
          <div className="hidden w-full lg:block" aria-hidden="true">
            <Wordmark className="h-auto w-full" />
          </div>
          <div className="w-full lg:hidden" aria-hidden="true">
            <Wordmark variant="stacked" className="h-auto w-full" />
          </div>
        </div>

        {/* legal */}
        <div className="relative mt-20 flex flex-col items-center gap-y-12 lg:mt-0 lg:block">
          <nav
            aria-label="Legal and policy links"
            className="flex w-full flex-row flex-wrap items-end justify-between gap-x-24 gap-y-4"
          >
            <ul className="flex w-full flex-row flex-wrap items-center gap-x-12">
              <li>
                <a
                  href={legalLinks[0].href}
                  className="footer-link text-14 tracking-tightest text-grey transition-colors duration-300 ease-out hover:text-white focus-visible:text-white lg:text-12"
                >
                  {legalLinks[0].label}
                </a>
              </li>
              <li className="ml-auto">
                <a
                  href={legalLinks[1].href}
                  className="footer-link text-14 tracking-tightest text-grey transition-colors duration-300 ease-out hover:text-white focus-visible:text-white lg:text-12"
                >
                  {legalLinks[1].label}
                </a>
              </li>
              <li>
                <a
                  href={legalLinks[2].href}
                  className="footer-link text-14 tracking-tightest text-grey transition-colors duration-300 ease-out hover:text-white focus-visible:text-white lg:text-12"
                >
                  {legalLinks[2].label}
                </a>
              </li>
            </ul>
          </nav>
          <p className="mt-6 text-center font-serif text-14 capitalize text-grey lg:absolute lg:left-1/2 lg:top-1/2 lg:-translate-x-1/2 lg:-translate-y-1/2 lg:text-12 lg:italic">
            Shiv Interiors 2026 © All rights reserved
          </p>
        </div>
      </div>
    </footer>
  );
}
