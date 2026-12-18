import type { Metadata } from "next";
import Link from "next/link";
import VideoBox from "@/components/VideoBox";
import faqContent from "@/lib/faq-content.json";
import {
  GENERIC_PAGES,
  listingGroups,
  titleFromSlug,
} from "@/lib/pages";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return { title: `${titleFromSlug(slug, "pages")} – Shiv Interiors` };
}

/* ------------------------------------------------------------------ */
/* Shared pieces                                                       */
/* ------------------------------------------------------------------ */

function CenteredTitle({
  title,
  desc,
  lower = false,
}: {
  title: string;
  desc?: string;
  lower?: boolean;
}) {
  return (
    <div className="relative grid-container py-80 lg:py-120">
      <div className="flex flex-col items-center justify-center gap-y-12">
        <h1
          className={`font-wide text-16 uppercase lg:text-24 ${
            lower ? "capitalize normal-case" : ""
          }`}
        >
          {title}
        </h1>
        {desc && (
          <div className="text-center font-serif text-16 text-grey-dark lg:span-w-10 lg:text-18">
            <p>{desc}</p>
          </div>
        )}
      </div>
    </div>
  );
}

function ListingRow({
  title,
  href,
  cta,
  img,
  images,
}: {
  title: string;
  href: string;
  cta: string;
  img: string;
  images?: string[];
}) {
  const imgs = images ?? [img, img];
  return (
    <div className="border-t border-outline-stroke bg-cream">
      <div className="relative flex flex-col gap-24 py-32 lg:flex-row lg:items-start lg:justify-between lg:span-gap-1-wider lg:py-24 lg:margin-pr-1">
        <div className="relative flex w-full shrink-0 flex-col items-start gap-12 margin-px-1 lg:h-full lg:span-w-5">
          <Link
            href={href}
            aria-label={`${cta}: ${title}`}
            className="absolute inset-0 focus-visible:outline-2 focus-visible:-outline-offset-6 focus-visible:outline-current lg:z-1"
          />
          <h2 className="font-wide text-16 leading-none tracking-tighter text-grey-dark">
            {title}
          </h2>
          <Link
            href={href}
            className="group btn btn-underlined btn-underlined-dark relative z-2"
          >
            {cta}
          </Link>
        </div>
        <div className="relative z-1 flex w-full shrink-0 gap-8 overflow-x-auto scrollbar-hide margin-px-1 lg:span-w-18 lg:overflow-visible lg:margin-0">
          {imgs.map((src, i) => (
            <div
              key={i}
              className={`relative shrink-0 overflow-clip bg-image ${
                i % 2 === 0 ? "aspect-345/480" : "aspect-702/480"
              } w-[70%] lg:w-auto lg:flex-1`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={src}
                alt=""
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ListingPage({
  groups,
}: {
  groups: { id: string; title: string; desc: string; rows: ReturnType<typeof listingGroups>[number]["rows"] }[];
}) {
  return (
    <div className="bg-cream">
      {groups.map((g, gi) => (
        <section
          key={g.id}
          id={g.id}
          tabIndex={-1}
          className={`flex scroll-mt-(--nav-h) flex-col items-center gap-12 border-t border-outline-stroke bg-cream px-24 py-60 text-center lg:px-0 lg:py-96 ${
            gi === 0 ? "mt-(--nav-h)" : ""
          }`}
        >
          <h1
            className={`font-wide text-16 leading-none tracking-tighter text-black lg:text-24 lg:leading-base ${
              gi > 0 ? "sr-only" : ""
            }`}
          >
            {g.title}
          </h1>
          {g.desc && (
            <p className="font-serif text-18 text-grey-dark lg:span-w-10 lg:text-24 lg:leading-relaxed">
              {g.desc}
            </p>
          )}
        </section>
      ))}
      {groups.flatMap((g) =>
        g.rows.map((r) => (
          <ListingRow key={g.id + r.href} {...r} />
        )),
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* About                                                               */
/* ------------------------------------------------------------------ */

function AboutPage() {
  return (
    <div className="bg-cream">
      {/* side content image */}
      <section className="flex flex-col gap-20 bg-cream py-16 margin-px-1 lg:flex-row lg:items-start lg:gutter-gap-1 lg:py-48">
        <div className="flex flex-col gap-20 lg:sticky lg:top-(--nav-h) lg:flex-row lg:span-w-16 lg:items-start lg:gutter-gap-1 lg:self-start">
          <h1 className="font-wide text-10 leading-tight tracking-wider text-black lg:span-w-3 lg:shrink-0 lg:text-14 lg:leading-relaxed lg:tracking-tighter">
            About
          </h1>
          <div className="aspect-3/4 w-full max-lg:order-first lg:span-w-13 lg:shrink-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/menu-materiality.jpg"
              alt="Inside the studio"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
        <div className="rich-text font-serif text-grey-dark lg:span-w-7 lg:shrink-0 lg:text-18">
          <p>
            Shiv Interiors is a Los Angeles design house working across
            interiors, product and brand. We build rooms the way collectors
            build collections — one considered piece at a time, until the whole
            thing sings.
          </p>
          <p>
            Founded on the belief that material is emotion, the studio is known
            for spaces that pair raw texture with polished restraint: hand-troweled
            plaster beside honed stone, bronze gone warm with age, walnut with the
            grain left loud.
          </p>
          <p>
            Today the practice spans residential, hospitality and retail projects
            worldwide, alongside furniture, lighting and collaborations with
            makers we admire.
          </p>
        </div>
      </section>

      {/* fullscreen video */}
      <section className="relative w-full">
        <VideoBox
          src="/videos/about-1.mp4"
          label="Studio film"
          className="aspect-4/5 w-full lg:aspect-16/9"
        />
      </section>

      {/* title + paragraph */}
      <section className="grid-container flex flex-col gap-24 bg-cream py-48 lg:flex-row lg:items-start lg:gutter-gap-x-1 lg:py-96">
        <h2 className="font-wide text-16 lg:text-20 text-pretty text-grey-dark lg:span-w-8 lg:shrink-0">
          how we work
        </h2>
        <div className="rich-text font-serif text-pretty text-grey-dark lg:span-w-13 lg:shrink-0 lg:text-24">
          <p>
            Every project begins with the particular: the place, the light, the
            way someone actually lives. We start in the material library and
            work outward — samples on the wall, forms at full scale — until the
            room has a point of view of its own.
          </p>
          <p>
            Nothing is specified from a catalogue. If the piece doesn&apos;t
            exist yet, we make it.
          </p>
        </div>
      </section>

      {/* two videos */}
      <section className="flex flex-col gap-8 margin-px-1 lg:flex-row lg:gutter-gap-1">
        <VideoBox
          src="/videos/about-2.mp4"
          label="Materials"
          className="aspect-4/5 w-full lg:aspect-auto lg:flex-1"
        />
        <VideoBox
          src="/videos/about-3.mp4"
          label="Making"
          className="aspect-4/5 w-full lg:aspect-auto lg:flex-1"
        />
      </section>

      {/* our practice list */}
      <section className="relative my-48 grid-container lg:my-140 lg:grid lg:grid-cols-2 lg:gutter-gap-1 lg:span-px-1-wide">
        <h2 className="mb-32 h-fit font-wide text-16 uppercase lg:sticky lg:top-1/2 lg:mb-0 lg:text-24">
          Our Practice
        </h2>
        <ul className="flex flex-col gap-8">
          {[
            "Interior Architecture",
            "Furniture & Product",
            "Lighting Design",
            "Art Curation",
            "Styling & Set",
            "Brand Partnerships",
            "Hospitality Concepts",
            "Material Research",
          ].map((item) => (
            <li
              key={item}
              className="border-b border-black-12 pb-8 text-24 text-black lg:text-36"
            >
              {item}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* FAQ                                                                 */
/* ------------------------------------------------------------------ */

function FaqPage() {
  return (
    <div className="bg-cream">
      <CenteredTitle title="FAQ" />
      <div className="max-lg:margin-px-1 lg:mx-auto lg:span-w-12 lg:pb-96">
        {faqContent.map((cat) => (
          <div key={cat.category} className="flex flex-col">
            <h2 className="border-b border-black/12 pb-24 font-wide text-16 text-black uppercase lg:text-20">
              {cat.category}
            </h2>
            {cat.items.map(([q, a]) => (
              <details
                key={q}
                className="group border-b border-black/12 open:bg-black/[0.03]"
              >
                <summary className="flex w-full cursor-pointer list-none items-center justify-between gap-16 py-24 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black [&::-webkit-details-marker]:hidden">
                  <span className="font-serif text-16">{q}</span>
                  <span
                    aria-hidden="true"
                    className="relative flex size-16 shrink-0 items-center justify-center transition-transform duration-500 ease-expo-out group-open:rotate-45"
                  >
                    <span className="absolute h-px w-12 bg-black" />
                    <span className="absolute h-12 w-px bg-black" />
                  </span>
                </summary>
                <div className="rich-text max-w-[62ch] font-serif text-16 text-grey-dark pb-24">
                  <p>{a}</p>
                </div>
              </details>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Press                                                               */
/* ------------------------------------------------------------------ */

const PRESS_LOGOS = [
  "/images/press-bazaar-icon.png",
  "/images/press-the-new-york-times-icon.png",
  "/images/press-vogue-icon.png",
  "/images/press-neptune-icon.png",
  "/images/press-milk-icon.png",
];

const PRESS_CARDS = [
  { img: "/images/tile-campaign.jpg", pub: "Flaunt", title: "Inside the Studio" },
  { img: "/images/tile-projects.jpg", pub: "Architectural Digest", title: "A House on the Hill" },
  { img: "/images/tile-shop.jpg", pub: "Vogue", title: "The New Collectors" },
  { img: "/images/tile-collab.jpg", pub: "Wallpaper*", title: "Material World" },
  { img: "/images/diptych-piano.jpg", pub: "Frame", title: "Sound as Sculpture" },
  { img: "/images/diptych-gallery.jpg", pub: "Domino", title: "Rooms with Opinions" },
];

function PressPage() {
  return (
    <div className="bg-cream">
      <CenteredTitle title="Press" />

      {/* logo marquee */}
      <div
        className="press-marquee flex w-full overflow-hidden py-32 lg:py-48"
        aria-hidden="true"
      >
        <div className="press-marquee__group flex shrink-0 items-center gap-24 pr-24 motion-reduce:animate-none lg:gap-50 lg:pr-50">
          {[...PRESS_LOGOS, ...PRESS_LOGOS, ...PRESS_LOGOS].map((src, i) => (
            <div key={i} className="flex shrink-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={src}
                alt=""
                className="h-15 w-auto shrink-0 lg:h-18"
                loading="lazy"
              />
            </div>
          ))}
        </div>
        <div
          className="press-marquee__group flex shrink-0 items-center gap-24 pr-24 motion-reduce:animate-none lg:gap-50 lg:pr-50"
          aria-hidden="true"
        >
          {[...PRESS_LOGOS, ...PRESS_LOGOS, ...PRESS_LOGOS].map((src, i) => (
            <div key={i} className="flex shrink-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={src}
                alt=""
                className="h-15 w-auto shrink-0 lg:h-18"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>

      {/* press cards */}
      <div className="flex gap-8 overflow-x-auto px-1 pb-48 scrollbar-hide lg:gap-1 lg:px-0 lg:pb-96">
        {PRESS_CARDS.map((c) => (
          <article
            key={c.title}
            className="group/card relative h-211 shrink-0 overflow-hidden lg:h-482"
          >
            <div className="relative isolate h-full w-auto">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={c.img}
                alt={`${c.pub}: ${c.title}`}
                loading="lazy"
                className="h-full w-auto object-cover transition-transform duration-700 ease-expo-out group-hover/card:scale-[1.03]"
              />
              <div className="absolute inset-0 z-1 flex flex-col justify-end bg-gradient-to-t from-black/60 to-transparent p-16 opacity-0 transition-opacity duration-700 ease-expo-out group-hover/card:opacity-100">
                <span className="font-wide text-12 uppercase text-white">
                  {c.pub}
                </span>
                <span className="font-serif text-16 text-white">{c.title}</span>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* fullscreen push */}
      <section className="relative w-full">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/hero.jpg"
          alt=""
          className="aspect-4/5 w-full object-cover lg:aspect-16/9"
        />
      </section>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Route                                                               */
/* ------------------------------------------------------------------ */

export default async function StaticPage({ params }: Props) {
  const { slug } = await params;

  if (slug === "about") return <AboutPage />;
  if (slug === "faq") return <FaqPage />;
  if (slug === "press") return <PressPage />;

  if (slug === "interior-projects" || slug === "interior-projects-2") {
    return (
      <ListingPage
        groups={listingGroups("projects", [slug])}
      />
    );
  }

  if (
    slug === "brand-campaign" ||
    slug === "product-collaborations" ||
    slug === "thought-leadership"
  ) {
    return <ListingPage groups={listingGroups("partnerships", [slug])} />;
  }

  /* generic text page */
  const title = titleFromSlug(slug, "pages");
  const page = GENERIC_PAGES[slug] ?? {
    desc: `${title} — placeholder copy. Replace this section with your own content.`,
    sections: [
      {
        h: title,
        p: [
          "This page is a placeholder. Replace this text with your own content — the layout, type styles and navigation are already wired up.",
        ],
      },
    ],
  };

  return (
    <div className="bg-cream">
      <CenteredTitle title={title} desc={page.desc} />
      <div className="flex flex-col gap-48 pb-80 lg:gap-96 lg:pb-120">
        {page.sections.map((s, i) => (
          <section
            key={i}
            className="grid-container flex flex-col gap-24 border-t border-outline-stroke py-32 lg:flex-row lg:items-start lg:gutter-gap-x-1 lg:py-48"
          >
            {s.h && (
              <h2 className="font-wide text-16 tracking-tighter text-black lg:span-w-8 lg:shrink-0">
                {s.h}
              </h2>
            )}
            <div
              className={`rich-text font-serif text-18 text-grey-dark lg:span-w-13 lg:text-20 ${
                s.h ? "" : "lg:span-w-16 lg:mx-auto"
              }`}
            >
              {s.p.map((p, j) => (
                <p key={j} className="mb-6 last:mb-0">
                  {p}
                </p>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
