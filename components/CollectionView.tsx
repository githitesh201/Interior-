"use client";

import { useState } from "react";
import type { Product } from "@/lib/pages";

type View = "01" | "02" | "03";

/** grid-cols per view: [mobile, desktop] — matches the original toolbar messages */
const VIEW_COLS: Record<View, [string, string]> = {
  "01": ["grid-cols-1", "lg:grid-cols-2"],
  "02": ["grid-cols-2", "lg:grid-cols-3"],
  "03": ["grid-cols-3", "lg:grid-cols-5"],
};

const VIEW_LABELS: Record<View, [string, string]> = {
  "01": ["1", "2"],
  "02": ["2", "3"],
  "03": ["3", "5"],
};

export default function CollectionView({
  products,
  collectionTitle,
}: {
  products: Product[];
  collectionTitle: string;
}) {
  const [view, setView] = useState<View>("01");
  const [filtersOpen, setFiltersOpen] = useState(false);

  const [mCols, dCols] = VIEW_COLS[view];

  return (
    <>
      {/* toolbar */}
      <aside className="sticky top-(--nav-h) z-10 flex w-full items-center justify-between border-b border-black-12 bg-cream/95 py-12 margin-px-1 backdrop-blur-sm">
        <div className="flex items-center gap-4" role="group" aria-label="View">
          <span className="text-14" aria-hidden="true">
            View
          </span>
          <div className="flex items-center gap-0">
            {(["01", "02", "03"] as View[]).map((v, i) => (
              <span key={v} className="flex items-center">
                {i > 0 && (
                  <span
                    className="inline-block h-14 w-1 bg-black-58"
                    aria-hidden="true"
                  />
                )}
                <button
                  type="button"
                  onClick={() => setView(v)}
                  aria-pressed={view === v}
                  className={`px-12 py-8 text-12 transition-colors duration-300 ease-expo-out lg:py-6 lg:text-14 ${
                    view === v ? "text-black" : "text-black-58"
                  }`}
                >
                  <span className="lg:hidden">{VIEW_LABELS[v][0]}</span>
                  <span className="max-lg:hidden">{VIEW_LABELS[v][1]}</span>
                  <span className="sr-only">products per row</span>
                </button>
              </span>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={() => setFiltersOpen((o) => !o)}
          aria-expanded={filtersOpen}
          aria-controls="collection-filters-panel"
          className="group btn btn-underline-reverse relative z-2 cursor-pointer border-0 bg-transparent p-0 text-14 normal-case!"
        >
          Filters
        </button>
      </aside>

      {/* filters panel */}
      <div
        id="collection-filters-panel"
        hidden={!filtersOpen}
        className="margin-px-1 grid grid-cols-2 gap-x-16 gap-y-24 border-b border-black-12 py-24 lg:grid-cols-4"
      >
        {["Category", "Material", "Color", "Availability"].map((group) => (
          <div key={group} className="flex flex-col gap-12">
            <h3 className="font-wide text-12 uppercase tracking-tight text-black">
              {group}
            </h3>
            <ul className="flex flex-col gap-8">
              {["New", "Best Sellers", "In Stock", "Made to Order"].map((f) => (
                <li key={f}>
                  <label className="group flex cursor-pointer items-baseline gap-8 font-serif text-14 text-grey-dark select-none">
                    <input
                      type="checkbox"
                      className="peer sr-only"
                      aria-label={`${f} in ${group}`}
                    />
                    <span
                      aria-hidden="true"
                      className="relative flex size-14 shrink-0 items-center justify-center border border-black-45 transition-colors duration-300 ease-expo-out peer-checked:border-black peer-checked:bg-black peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-black"
                    >
                      <svg
                        viewBox="0 0 9 7"
                        className="w-8 text-white"
                        fill="none"
                      >
                        <path
                          d="M1 3.5L3.5 6L8 1"
                          stroke="currentColor"
                          strokeWidth="1.5"
                        />
                      </svg>
                    </span>
                    <span>{f}</span>
                  </label>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* product grid */}
      <div className="margin-px-1 pb-80 pt-32 lg:pb-120">
        <ul
          role="list"
          className={`grid ${mCols} ${dCols} gutter-gap-x-1 gap-y-40 lg:gap-y-60`}
        >
          {products.map((p) => (
            <li key={p.slug} className="min-w-0">
              <div className="group relative flex flex-col">
                <div className="relative aspect-4/5 w-full overflow-clip bg-image">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={p.img}
                    alt={p.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.2,0,0.1,1)] motion-safe:group-hover:scale-105"
                  />
                </div>
                <div className="pointer-events-none relative mt-8 flex flex-col items-center gap-y-2 px-4 text-center lg:mt-12 lg:gap-y-4">
                  <a
                    href={`/products/${p.slug}`}
                    tabIndex={-1}
                    aria-hidden="true"
                    className="pointer-events-auto absolute inset-0"
                  />
                  <h2 className="font-serif text-12 text-pretty text-grey-dark lg:text-14">
                    {p.name}
                  </h2>
                  <span className="flex w-full flex-col items-center text-center font-serif text-12 text-black-58 capitalize lg:flex-row lg:flex-wrap lg:justify-center lg:gap-x-6 lg:text-14">
                    <span>Trade {p.price}</span>
                  </span>
                </div>
              </div>
            </li>
          ))}
        </ul>
        <p className="sr-only" aria-live="polite">
          Showing {products.length} products in {collectionTitle}
        </p>
      </div>
    </>
  );
}
