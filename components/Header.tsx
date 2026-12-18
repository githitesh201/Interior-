"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import {
  navTriggers,
  partnershipColumns,
  projectColumns,
  shopCards,
  utilityLinks,
  type MenuColumn,
  type NavKey,
} from "@/lib/site";
import Wordmark from "./Wordmark";

const PANELS: Record<NavKey, MenuColumn[]> = {
  shop: shopCards,
  partnerships: partnershipColumns,
  projects: projectColumns,
};

function Chevron({ open }: { open?: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`relative flex size-16 shrink-0 items-center justify-center transition-transform duration-500 ease-quart-out ${
        open ? "rotate-90" : ""
      }`}
    >
      <svg viewBox="0 0 16 16" className="size-16" fill="none">
        <path
          d="M6 4l4 4-4 4"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

function PlusMinus({ open }: { open: boolean }) {
  return (
    <span
      aria-hidden="true"
      className="relative flex size-16 items-center justify-center transition-transform duration-500 ease-quart-out lg:hidden"
    >
      <span className="absolute h-px w-12 bg-current" />
      <span
        className={`absolute h-12 w-px bg-current transition-transform duration-500 ease-quart-out ${
          open ? "scale-y-0" : "scale-y-100"
        }`}
      />
    </span>
  );
}

function RollLabel({ children }: { children: React.ReactNode }) {
  return (
    <span className="roll-clip">
      <span className="roll-track">
        <span className="roll-label">{children}</span>
        <span className="roll-label-dupe" aria-hidden="true">
          {children}
        </span>
      </span>
    </span>
  );
}

function SearchIcon() {
  return (
    <svg viewBox="0 0 16 16" className="size-16" fill="none" aria-hidden="true">
      <circle cx="7" cy="7" r="5" stroke="currentColor" strokeWidth="1.2" />
      <path d="M10.7 10.7L14.5 14.5" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

function AccountIcon() {
  return (
    <svg viewBox="0 0 16 16" className="size-16" fill="none" aria-hidden="true">
      <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="8" cy="6.2" r="2" stroke="currentColor" strokeWidth="1.2" />
      <path
        d="M4.2 13c.7-1.8 2.1-2.8 3.8-2.8s3.1 1 3.8 2.8"
        stroke="currentColor"
        strokeWidth="1.2"
      />
    </svg>
  );
}

function CartIcon() {
  return (
    <svg viewBox="0 0 18 18" className="size-18" fill="none" aria-hidden="true">
      <path d="M3.5 6.5h11v9.5h-11z" stroke="currentColor" strokeWidth="1.2" />
      <path
        d="M6.5 7V5.8a2.5 2.5 0 0 1 5 0V7"
        stroke="currentColor"
        strokeWidth="1.2"
      />
    </svg>
  );
}

/* ---------------- mega menu columns ---------------- */

function MenuColumnCard({ col }: { col: MenuColumn }) {
  return (
    <li className="bg-cream lg:max-w-310 lg:span-min-w-4 lg:flex-1 max-lg:border-b max-lg:border-grey-stroke">
      <div className="hidden flex-col items-center gap-12 lg:flex">
        <a
          href={col.href}
          className="block w-full focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-current"
        >
          <span className="sr-only">{col.title}</span>
          <figure className="h-282 w-full overflow-clip">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={col.img}
              alt=""
              width={312}
              height={390}
              loading="lazy"
              className="size-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.2,0,0.1,1)] group-hover:scale-105"
            />
          </figure>
        </a>
        <a href={col.href} className="group group/roll relative btn btn-header">
          <RollLabel>
            <h3 className="font-wide text-10 tracking-tight text-grey-dark">
              {col.title}
            </h3>
          </RollLabel>
        </a>
        <ul className="menu-card-links group flex flex-col items-center text-center text-14 text-grey-dark">
          {col.links.map((l) => (
            <li key={l.label} className="w-full">
              <a href={l.href} className="menu-link">
                <span className="menu-link-label">{l.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
}

/* ---------------- desktop panels ---------------- */

function DesktopPanel({
  navKey,
  open,
  onEnter,
  onLeave,
}: {
  navKey: NavKey;
  open: boolean;
  onEnter: () => void;
  onLeave: () => void;
}) {
  const [viewMore, setViewMore] = useState(false);
  const cols = PANELS[navKey];
  const isShop = navKey === "shop";

  return (
    <div
      role="dialog"
      aria-label={navTriggers.find((t) => t.key === navKey)?.label}
      data-menu-panel
      className={`fixed inset-x-0 top-0 z-10 hidden bg-cream pt-(--nav-h) lg:block ${
        open ? "is-open" : ""
      }`}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      aria-hidden={!open}
      inert={!open}
    >
      <div className="overflow-clip border-t border-grey-stroke lg:max-h-(--viewport-h) lg:overflow-y-auto lg:scrollbar-hide">
        <ul className="flex items-start justify-center gutter-gap-x-1 pt-12 margin-px-1 pb-40">
          {cols.map((c) =>
            isShop ? (
              <MenuColumnCard key={c.title} col={c} />
            ) : (
              <li
                key={c.title}
                className="bg-cream lg:max-w-310 lg:span-min-w-4 lg:flex-1"
              >
                <div className="hidden flex-col items-center gap-12 lg:flex">
                  <a href={c.href} className="block w-full">
                    <span className="sr-only">{c.title}</span>
                    <figure className="h-192 w-full overflow-clip">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={c.img}
                        alt=""
                        width={312}
                        height={192}
                        loading="lazy"
                        className="size-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.2,0,0.1,1)] group-hover:scale-105"
                      />
                    </figure>
                  </a>
                  <a
                    href={c.href}
                    className="group group/roll relative btn btn-header"
                  >
                    <RollLabel>
                      <h3 className="font-wide text-10 tracking-tight text-grey-dark">
                        {c.title}
                      </h3>
                    </RollLabel>
                  </a>
                  <ul className="menu-card-links group flex flex-col items-center text-center text-14 text-grey-dark">
                    {(viewMore ? c.links : c.links.slice(0, 6)).map((l) => (
                      <li key={l.label} className="w-full">
                        <a href={l.href} className="menu-link">
                          <span className="menu-link-label">{l.label}</span>
                        </a>
                      </li>
                    ))}
                    {!viewMore && c.links.length > 6 && (
                      <li className="w-full">
                        <button
                          type="button"
                          onClick={() => setViewMore(true)}
                          className="menu-link"
                        >
                          <span className="menu-link-label italic">
                            View more
                          </span>
                        </button>
                      </li>
                    )}
                  </ul>
                </div>
              </li>
            )
          )}
        </ul>
      </div>
    </div>
  );
}

/* ---------------- search ---------------- */

function SearchPanel({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [term, setTerm] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 80);
    else setTerm("");
  }, [open]);

  return (
    <>
      <div
        role="dialog"
        aria-label="Search"
        className={`search-panel fixed inset-x-0 top-0 z-40 w-full bg-cream pt-(--nav-h) lg:z-20 ${
          open ? "is-open" : ""
        }`}
        aria-hidden={!open}
        inert={!open}
      >
        <div className="pb-12">
          <div className="flex h-50 items-stretch border-b border-outline-stroke bg-cream lg:h-48">
            <form
              className="flex flex-1 items-center pr-1"
              action="/search"
              method="get"
              role="search"
              onSubmit={(e) => e.preventDefault()}
            >
              <div className="relative margin-px-1 flex-1 self-stretch pl-16 pr-24">
                <input
                  ref={inputRef}
                  type="search"
                  name="q"
                  value={term}
                  onChange={(e) => setTerm(e.target.value)}
                  aria-label="Search"
                  placeholder="Search anything"
                  autoComplete="off"
                  className="block h-50 w-full appearance-none bg-transparent pl-0 font-serif text-16 text-grey-dark outline-hidden placeholder:text-black-58 lg:h-48"
                />
              </div>
              {term.length > 0 && (
                <button
                  type="button"
                  onClick={() => setTerm("")}
                  className="mr-16 shrink-0 text-14 italic text-black-58 hover:text-black"
                >
                  Clear
                </button>
              )}
            </form>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close search bar"
              className="flex w-48 shrink-0 items-center justify-center border-l border-outline-stroke text-black-58 hover:text-black"
            >
              <svg viewBox="0 0 16 16" className="w-16" fill="none">
                <path
                  d="M4 4l8 8M12 4l-8 8"
                  stroke="currentColor"
                  strokeWidth="1.2"
                />
              </svg>
            </button>
          </div>
          {term.length > 0 && (
            <section className="margin-px-1 flex flex-col items-center justify-center gap-24 py-60">
              <p className="px-54 text-center font-serif text-24 text-black">
                Sorry, there are no results for &quot;{term}&quot;
              </p>
              <a
                href="/collections/shop-all"
                onClick={onClose}
                className="btn btn-cta btn-solid-dark"
              >
                <RollLabel>View all products</RollLabel>
              </a>
            </section>
          )}
        </div>
      </div>
      {open && (
        <div
          aria-hidden="true"
          onClick={onClose}
          className="fixed inset-0 z-[11] bg-black-30 backdrop-blur-[2px]"
        />
      )}
    </>
  );
}

/* ---------------- minicart ---------------- */

function Minicart({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  return (
    <>
      {open && (
        <div
          aria-hidden="true"
          onClick={onClose}
          className="fixed inset-0 z-[49] bg-black-30"
        />
      )}
      <aside
        aria-label="Cart"
        className={`fixed right-0 top-0 z-50 flex h-full w-full max-w-420 translate-x-full flex-col bg-cream transition-transform duration-500 ease-quart-inout ${
          open ? "translate-x-0" : ""
        }`}
        aria-hidden={!open}
        inert={!open}
      >
        <div className="flex h-50 items-center justify-between border-b border-black-12 margin-px-1">
          <h2 className="font-wide text-10 tracking-[0.1em] text-black">Cart</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close cart"
            className="flex size-44 items-center justify-center text-black"
          >
            <svg viewBox="0 0 16 16" className="w-16" fill="none">
              <path
                d="M4 4l8 8M12 4l-8 8"
                stroke="currentColor"
                strokeWidth="1.2"
              />
            </svg>
          </button>
        </div>
        <div className="flex flex-1 flex-col items-center justify-center gap-24 px-12">
          <p className="text-center font-serif text-24 text-black">
            Your cart is empty
          </p>
          <button
            type="button"
            onClick={onClose}
            className="btn btn-cta btn-solid-dark"
          >
            <RollLabel>Continue shopping</RollLabel>
          </button>
        </div>
      </aside>
    </>
  );
}

/* ---------------- mobile menu ---------------- */

function MobileMenu({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [panel, setPanel] = useState<NavKey | null>(null);
  const [expanded, setExpanded] = useState<string | null>(null);

  useEffect(() => {
    if (!open) {
      setPanel(null);
      setExpanded(null);
    }
  }, [open]);

  const cols = panel ? PANELS[panel] : [];
  const title = navTriggers.find((t) => t.key === panel)?.label;

  return (
    <div
      id="mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Main menu"
      className={`fixed inset-0 z-[15] flex h-full w-full translate-x-full flex-col overflow-y-auto overscroll-none bg-cream pt-(--nav-h) transition-transform duration-500 ease-expo-out lg:hidden ${
        open ? "translate-x-0" : ""
      }`}
      aria-hidden={!open}
      inert={!open}
    >
      <nav aria-label="Mobile main menu" className="flex h-full flex-col pb-12">
        {!panel ? (
          <div className="flex h-full flex-col">
            <ul className="flex flex-col">
              {navTriggers.map((t) => (
                <li key={t.key} className="border-b border-grey-stroke">
                  <button
                    type="button"
                    onClick={() => setPanel(t.key)}
                    className="flex min-h-53 w-full items-center justify-between gap-x-12 px-12 py-16 text-left text-16 text-black"
                    aria-haspopup="dialog"
                  >
                    <span>{t.label}</span>
                    <Chevron />
                  </button>
                </li>
              ))}
              <li className="border-b border-grey-stroke">
                <a
                  href="/pages/about"
                  onClick={onClose}
                  className="flex min-h-53 items-center px-12 py-16 text-16 text-black"
                >
                  About
                </a>
              </li>
            </ul>
            <ul className="mt-auto flex flex-row flex-wrap items-center justify-between gap-x-20 gap-y-8 px-12 pt-20">
              {utilityLinks.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    onClick={onClose}
                    className="block py-8 text-14 text-black"
                    {...(l.href.startsWith("http")
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <div className="panel-slide-in flex h-full flex-col">
            <div className="flex h-53 items-center gap-x-8 border-b border-grey-stroke px-12">
              <button
                type="button"
                onClick={() => setPanel(null)}
                className="flex items-center text-16 text-black"
              >
                <Chevron />
                <span className="mr-4">Menu</span>
              </button>
              <span className="font-wide text-10 tracking-wider text-grey-dark">
                {title}
              </span>
            </div>
            <ul className="flex flex-col">
              {cols.map((c) => {
                const isOpen = expanded === c.title;
                return (
                  <li key={c.title} className="border-b border-grey-stroke">
                    <button
                      type="button"
                      onClick={() => setExpanded(isOpen ? null : c.title)}
                      aria-expanded={isOpen}
                      className="flex min-h-53 w-full items-center justify-between px-12 py-16 text-left text-16 text-black"
                    >
                      <span>{c.title}</span>
                      <PlusMinus open={isOpen} />
                    </button>
                    <div
                      className={`grid transition-[grid-template-rows] duration-500 ease-expo-out ${
                        isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                      }`}
                    >
                      <div className="min-h-0 overflow-hidden">
                        <ul className="flex flex-col px-12 pb-16">
                          {c.links.map((l) => (
                            <li key={l.label}>
                              <a
                                href={l.href}
                                onClick={onClose}
                                className="block py-8 text-14 text-grey-dark"
                              >
                                {l.label}
                              </a>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </nav>
    </div>
  );
}

/* ---------------- header ---------------- */

export default function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [solid, setSolid] = useState(!isHome);
  const [hidden, setHidden] = useState(false);
  const [ready, setReady] = useState(false);
  const [menu, setMenu] = useState<NavKey | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setSolid(!isHome || window.scrollY > 24);
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setSolid(!isHome || y > 24);
      if (y > 160 && y > last + 6) setHidden(true);
      else if (y < last - 6 || y <= 24) setHidden(false);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    const t = setTimeout(() => setReady(true), 100);
    return () => {
      window.removeEventListener("scroll", onScroll);
      clearTimeout(t);
    };
  }, [isHome]);

  const overlayOpen = menu !== null || searchOpen || cartOpen || mobileOpen;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenu(null);
        setSearchOpen(false);
        setCartOpen(false);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const cancelClose = useCallback(() => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
  }, []);

  const scheduleClose = useCallback(() => {
    cancelClose();
    closeTimer.current = setTimeout(() => setMenu(null), 160);
  }, [cancelClose]);

  const hoverOpen = useCallback(
    (k: NavKey) => {
      cancelClose();
      setMenu(k);
    },
    [cancelClose]
  );

  const cls = [
    "header",
    "fixed inset-x-0 top-0 z-[999]",
    solid || overlayOpen ? "is-solid" : "",
    hidden && !overlayOpen ? "is-hidden" : "",
    menu !== null ? "is-menu" : "",
    searchOpen ? "is-search" : "",
    ready ? "transitions-ready" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <header className={cls}>
      {/* gradient scrim over hero media */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-0 z-0 h-90 bg-linear-to-b from-black/40 to-black/0 transition-opacity duration-500 lg:h-110 ${
          solid || overlayOpen ? "opacity-0" : "opacity-100"
        }`}
      />

      {/* dim backdrop for desktop mega menu */}
      {menu !== null && (
        <div
          aria-hidden="true"
          onClick={() => setMenu(null)}
          className="fixed inset-0 z-1 hidden bg-black-30 backdrop-blur-sm lg:block"
        />
      )}

      {/* intro wordmark (homepage load animation only) */}
      {isHome && (
        <div
          aria-hidden="true"
          className={`intro-logo pointer-events-none fixed left-0 top-0 z-30 w-full margin-px-1 pt-20 ${
            solid ? "text-black" : "text-white"
          }`}
        >
          <Wordmark className="h-auto w-full" />
        </div>
      )}

      {/* bar */}
      <div
        className={`${isHome ? "intro-bar " : ""}absolute inset-x-0 top-0 z-20 h-(--nav-h)`}
      >
        <div className="header__bar group/bar flex h-full items-center border-b margin-px-1">
          {/* desktop nav */}
          <nav
            aria-label="Main menu"
            className="relative z-20 hidden h-full flex-1 items-center lg:flex"
          >
            <ul className="relative flex h-full w-full items-center">
              {navTriggers.map((t) => (
                <li key={t.key} className="h-full">
                  <button
                    type="button"
                    data-menu-trigger
                    aria-haspopup="dialog"
                    aria-expanded={menu === t.key}
                    onMouseEnter={() => hoverOpen(t.key)}
                    onMouseLeave={scheduleClose}
                    onFocus={() => hoverOpen(t.key)}
                    onClick={() => setMenu(menu === t.key ? null : t.key)}
                    className="group group/roll relative btn btn-header h-full outline-offset-4"
                  >
                    <RollLabel>{t.label}</RollLabel>
                  </button>
                </li>
              ))}
              <li className="h-full">
                <a
                  href="/pages/about"
                  className="group group/roll relative btn btn-header flex h-full outline-offset-4"
                >
                  <RollLabel>About</RollLabel>
                </a>
              </li>
              <li className="ml-auto h-full">
                <a
                  href="https://wearstlerworld.substack.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group group/roll relative btn btn-header flex h-full outline-offset-4"
                >
                  <RollLabel>
                    <span className="sr-only">Shivworld</span>
                    <span
                      aria-hidden="true"
                      className="inline-flex items-baseline leading-none"
                    >
                      <span
                        className="font-wide text-13"
                        style={{ fontWeight: 900 }}
                      >
                        SHIV
                      </span>
                      <span
                        className="text-13"
                        style={{
                          fontFamily: '"ArchivoWide", system-ui, sans-serif',
                          fontWeight: 400,
                          fontStretch: "125%",
                          letterSpacing: "-0.01em",
                        }}
                      >
                        world
                      </span>
                    </span>
                  </RollLabel>
                </a>
              </li>
            </ul>
          </nav>

          {/* mobile burger */}
          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label="Toggle Navigation Menu"
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            className={`header-burger z-20 flex h-18 w-18 flex-col justify-center lg:hidden ${
              mobileOpen ? "is-open" : ""
            }`}
          >
            <span />
            <span />
          </button>

          {/* center wordmark — stacked on mobile, single line on desktop */}
          <a
            href="/"
            aria-label="Go to homepage"
            className="absolute left-1/2 z-20 grid -translate-x-1/2 place-content-center"
          >
            <Wordmark variant="stacked" className="h-22 w-auto lg:hidden" />
            <Wordmark className="hidden h-16 w-auto lg:block" />
          </a>

          {/* right actions */}
          <div className="relative z-20 ml-auto flex h-full items-center">
            <a
              href="https://account.kellywearstler.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Account"
              className="group group/roll relative btn btn-header hidden h-full outline-offset-4 lg:flex"
            >
              <RollLabel>
                <AccountIcon />
              </RollLabel>
            </a>
            <button
              type="button"
              onClick={() => {
                setSearchOpen(!searchOpen);
                setCartOpen(false);
              }}
              aria-label="Open search bar"
              aria-expanded={searchOpen}
              aria-controls="search-panel"
              className="group group/roll relative btn btn-header h-full outline-offset-4"
            >
              <RollLabel>
                <SearchIcon />
              </RollLabel>
            </button>
            <button
              type="button"
              onClick={() => {
                setCartOpen(!cartOpen);
                setSearchOpen(false);
              }}
              aria-label="Open cart"
              aria-expanded={cartOpen}
              aria-controls="minicart"
              className="group group/roll relative btn btn-header h-full outline-offset-4"
            >
              <RollLabel>
                <CartIcon />
              </RollLabel>
            </button>
          </div>
        </div>
      </div>

      {/* desktop mega panels */}
      <div
        onMouseLeave={scheduleClose}
        className="hidden lg:block"
        aria-hidden={menu === null}
      >
        {navTriggers.map((t) => (
          <DesktopPanel
            key={t.key}
            navKey={t.key}
            open={menu === t.key}
            onEnter={cancelClose}
            onLeave={scheduleClose}
          />
        ))}
      </div>

      <SearchPanel open={searchOpen} onClose={() => setSearchOpen(false)} />
      <Minicart open={cartOpen} onClose={() => setCartOpen(false)} />
      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </header>
  );
}
