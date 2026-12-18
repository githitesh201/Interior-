import type { Metadata } from "next";
import { projectDetail, projectColumns, titleFromSlug } from "@/lib/pages";
import type { NavLink } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return { title: `${titleFromSlug(slug, "project")} – Shiv Interiors` };
}

const HERO_IMGS = [
  "/images/tile-projects.jpg",
  "/images/diptych-gallery.jpg",
  "/images/hero.jpg",
  "/images/diptych-piano.jpg",
  "/images/tile-shop.jpg",
  "/images/menu-decor.jpg",
  "/images/tile-campaign.jpg",
  "/images/menu-lighting.jpg",
];

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const title = titleFromSlug(slug, "project");
  const meta = projectDetail(slug);

  /* image layout: hero, then pairs, matching the original's section rhythm */
  const gallery = HERO_IMGS;

  return (
    <div className="bg-cream">
      {/* full-bleed hero */}
      <section className="relative h-(--screen-h-min) w-full overflow-clip">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={gallery[0]}
          alt={title}
          className="h-full w-full object-cover"
        />
        <div
          className="absolute inset-0 bg-black"
          style={{ opacity: 0.05 }}
          aria-hidden="true"
        />
        <div className="sr-only">
          <h1>{title}</h1>
        </div>
      </section>

      {/* project info */}
      <section className="grid-container bg-cream py-32 font-serif text-16 lg:mt-60 lg:flex lg:items-start lg:gutter-gap-x-1 lg:border-t lg:border-outline-stroke lg:pt-24 lg:pb-56">
        <h2 className="mb-24 font-wide text-16 tracking-tighter whitespace-normal text-black lg:mb-0 lg:span-w-8">
          {title}
        </h2>
        <div className="flex flex-col gap-24 lg:span-w-16 lg:gap-60">
          <dl className="flex flex-wrap gutter-gap-1 gap-y-16 text-16">
            {[
              ["Location", meta.location],
              ["Type", meta.type],
              ["Year", meta.year],
            ].map(([dt, dd]) => (
              <div
                key={dt}
                className="flex span-w-3 flex-col gap-4 lg:span-w-4"
              >
                <dt className="font-wide text-10 tracking-tight text-grey-dark lg:text-11 lg:tracking-tight">
                  {dt}
                </dt>
                <dd className="text-grey-dark capitalize">{dd}</dd>
              </div>
            ))}
          </dl>
          <div className="rich-text flex flex-col gap-16 text-18 text-grey-dark lg:span-w-15 lg:text-24 lg:text-pretty">
            <p>{meta.intro}</p>
            {meta.body.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </div>
      </section>

      {/* image sections: full-bleed, pair, full-bleed, triple */}
      <section className="relative w-full overflow-clip">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={gallery[1]}
          alt=""
          loading="lazy"
          className="aspect-4/5 w-full object-cover lg:aspect-16/9"
        />
      </section>

      <section className="flex flex-col gap-8 margin-px-1 lg:flex-row lg:gutter-gap-1">
        {[gallery[2], gallery[3]].map((src, i) => (
          <div
            key={i}
            className="relative aspect-3/4 w-full overflow-clip lg:aspect-4/5 lg:flex-1"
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
      </section>

      <section className="relative mt-8 w-full overflow-clip lg:mt-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={gallery[4]}
          alt=""
          loading="lazy"
          className="aspect-4/5 w-full object-cover lg:aspect-16/9"
        />
      </section>

      <section className="grid-container flex flex-col gap-24 py-48 lg:flex-row lg:items-start lg:gutter-gap-x-1 lg:py-96">
        <h3 className="font-wide text-16 tracking-tighter text-black lg:span-w-8 lg:shrink-0">
          The Details
        </h3>
        <div className="rich-text font-serif text-18 text-grey-dark lg:span-w-13 lg:text-24">
          <p>
            Plaster, stone, bronze and walnut — every surface chosen for how it
            ages. The furniture mixes pieces built for the house with vintage
            finds that refuse to match it.
          </p>
        </div>
      </section>

      <section className="flex flex-col gap-8 margin-px-1 lg:flex-row lg:gutter-gap-1">
        {[gallery[5], gallery[6], gallery[7]].map((src, i) => (
          <div
            key={i}
            className="relative aspect-square w-full overflow-clip lg:flex-1"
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
      </section>

      {/* next project */}
      <nav
        aria-label="More projects"
        className="grid-container flex flex-col items-center gap-12 border-t border-outline-stroke py-60 text-center lg:py-96"
      >
        <span className="font-wide text-10 uppercase tracking-wider text-grey-dark lg:text-11">
          Next Project
        </span>
        <a
          href={
            projectColumns
              .flatMap((c: { links: NavLink[] }) => c.links)
              .find((l: NavLink) => l.href !== `/pages/project/${slug}`)?.href ??
            "/pages/interior-projects"
          }
          className="font-wide text-24 tracking-tighter text-black underline-offset-8 hover:underline lg:text-34"
        >
          View Project
        </a>
      </nav>
    </div>
  );
}
