"use client";

import { useState } from "react";

const COLORS = ["Dune", "Tobacco", "Linen", "Carbon"];

type Tab = "description" | "technical_specs" | "shipping";

const TAB_LABELS: Record<Tab, string> = {
  description: "Description",
  technical_specs: "Technical specifications",
  shipping: "Shipping",
};

export default function ProductInfo({
  collection,
  name,
  price,
  description,
  specs,
  shipping,
}: {
  collection: string;
  name: string;
  price: string;
  description: string[];
  specs: string[];
  shipping: string[];
}) {
  const [color, setColor] = useState(COLORS[0]);
  const [tab, setTab] = useState<Tab>("description");
  const [added, setAdded] = useState(false);

  const panels: Record<Tab, string[]> = {
    description,
    technical_specs: specs,
    shipping,
  };

  return (
    <div className="flex w-full flex-col gap-24 margin-px-1 max-lg:py-16 lg:gap-33 lg:py-20">
      <div className="flex flex-col gap-24 lg:min-h-92 lg:flex-row lg:items-start lg:justify-between">
        {/* name + configurator */}
        <div className="flex flex-col gap-24 lg:span-w-16 lg:flex-row lg:gap-x-12">
          <div className="flex h-fit flex-col gap-8 lg:span-w-7 lg:gutter-pr-2">
            <h1 className="flex flex-col gap-7 lg:gap-4">
              <span className="font-serif text-16 text-grey-dark">
                {collection}
              </span>
              <span className="font-wide text-24 leading-base text-black uppercase lg:leading-base">
                {name}
              </span>
            </h1>
          </div>

          <div className="flex flex-col gap-8 lg:span-w-9">
            <fieldset
              role="radiogroup"
              className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between"
            >
              <legend className="mb-8 shrink-0 text-16 whitespace-nowrap">
                <span className="sr-only">Select Color</span>
                <span aria-hidden="true">Color: </span>
                <span
                  aria-hidden="true"
                  className="italic text-black-58"
                >
                  {color}
                </span>
              </legend>
              <div className="flex flex-wrap gap-x-16 gap-y-8">
                {COLORS.map((c) => (
                  <label
                    key={c}
                    className="group relative cursor-pointer"
                  >
                    <input
                      type="radio"
                      name="color"
                      value={c}
                      checked={color === c}
                      onChange={() => setColor(c)}
                      className="peer sr-only"
                    />
                    <span className="block border-b border-transparent pb-2 font-serif text-16 text-black-58 transition-colors duration-300 ease-expo-out peer-checked:border-black peer-checked:text-black peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-black">
                      {c}
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>
          </div>
        </div>

        {/* price + ATC */}
        <div className="flex flex-col gap-8 lg:span-w-7">
          <p
            id="product-price"
            role="status"
            className="flex flex-col font-serif text-16 text-grey-dark capitalize"
          >
            <span>{price}</span>
          </p>
          <div id="product-form" className="flex w-full flex-col">
            <button
              type="button"
              onClick={() => setAdded(true)}
              className="group btn btn-cta btn-solid btn-solid-dark relative w-full max-lg:h-38"
            >
              <span className="roll-clip roll-clip-full">
                <span className="roll-track">
                  <span className="roll-label">
                    <span className="flex w-full items-center justify-between">
                      <span>{added ? "Added to Cart" : "Add to cart"}</span>
                      <span className="w-12 shrink-0" aria-hidden="true">
                        <svg
                          width="9"
                          height="9"
                          viewBox="0 0 9 9"
                          fill="none"
                          className="transition-transform duration-300 ease-expo-out group-hover:translate-x-4"
                        >
                          <path
                            d="M1 8L8 1M8 1H2.5M8 1V6.5"
                            stroke="currentColor"
                          />
                        </svg>
                      </span>
                    </span>
                  </span>
                </span>
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* breadcrumb */}
      <nav aria-label="Breadcrumb">
        <ol className="flex flex-wrap items-center gap-x-8 gap-y-4 font-serif text-14 text-black-58">
          <li>
            <a href="/" className="hover:text-black">
              Home
            </a>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <a href="/collections/furniture" className="hover:text-black">
              {collection}
            </a>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="text-grey-dark">
            {name}
          </li>
        </ol>
      </nav>

      {/* desktop tabs */}
      <div className="flex flex-col max-lg:hidden lg:gap-24 lg:span-w-16">
        <div
          role="tablist"
          aria-label="Product information"
          className="flex overflow-y-clip overscroll-none whitespace-nowrap lg:gap-32"
        >
          {(Object.keys(TAB_LABELS) as Tab[]).map((t) => (
            <button
              key={t}
              type="button"
              role="tab"
              id={`pdp-tab-${t}`}
              aria-selected={tab === t}
              aria-controls={`pdp-panel-${t}`}
              tabIndex={tab === t ? 0 : -1}
              onClick={() => setTab(t)}
              className={`cursor-pointer font-serif text-16 transition-colors duration-300 ease-expo-out focus-visible:outline focus-visible:outline-black focus-visible:-outline-offset-1 ${
                tab === t ? "italic text-grey-dark" : "text-black/58"
              }`}
            >
              {TAB_LABELS[t]}
            </button>
          ))}
        </div>
        <div
          role="tabpanel"
          id={`pdp-panel-${tab}`}
          aria-labelledby={`pdp-tab-${tab}`}
          className="rich-text flex flex-col gap-12 font-serif text-16 text-grey-dark lg:pt-8"
        >
          {panels[tab].map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </div>

      {/* mobile accordion */}
      <div className="flex flex-col lg:hidden">
        {(Object.keys(TAB_LABELS) as Tab[]).map((t) => (
          <details key={t} className="group border-b border-black/12">
            <summary className="flex w-full cursor-pointer list-none items-center justify-between py-16 font-serif text-16 text-grey-dark [&::-webkit-details-marker]:hidden">
              <span className="group-open:italic">{TAB_LABELS[t]}</span>
              <span
                aria-hidden="true"
                className="relative flex size-16 shrink-0 items-center justify-center"
              >
                <span className="absolute h-px w-10 bg-black transition-transform duration-300 group-open:rotate-90" />
                <span className="absolute h-10 w-px bg-black" />
              </span>
            </summary>
            <div className="rich-text flex flex-col gap-12 pb-16 font-serif text-16 text-grey-dark">
              {panels[t].map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </details>
        ))}
      </div>
    </div>
  );
}
