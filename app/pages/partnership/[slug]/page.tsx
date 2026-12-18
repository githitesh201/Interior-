import type { Metadata } from "next";
import VideoBox from "@/components/VideoBox";
import { partnershipMeta, titleFromSlug } from "@/lib/pages";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return { title: `${titleFromSlug(slug, "partnership")} – Shiv Interiors` };
}

const IMGS = [
  "/images/tile-collab.jpg",
  "/images/diptych-piano.jpg",
  "/images/diptych-gallery.jpg",
  "/images/menu-decor.jpg",
  "/images/tile-campaign.jpg",
];

export default async function PartnershipPage({ params }: Props) {
  const { slug } = await params;
  const title = titleFromSlug(slug, "partnership");
  const meta = partnershipMeta(slug);

  return (
    <div className="bg-cream">
      {/* title */}
      <section className="relative flex flex-col items-center gap-24 py-80 text-center lg:py-120">
        <h1 className="font-wide w-full text-24 leading-base tracking-tighter lg:mx-auto lg:span-w-12">
          {title}
        </h1>
        <p className="text-22 text-grey-dark lg:mx-auto lg:span-w-8 lg:text-24">
          {meta.intro}
        </p>
      </section>

      {/* partnership info */}
      <section className="grid-container bg-cream py-32 font-serif text-16 lg:mt-60 lg:flex lg:items-start lg:gutter-gap-x-1 lg:border-t lg:border-outline-stroke lg:pt-24 lg:pb-56">
        <h2 className="mb-24 font-wide text-16 tracking-tighter whitespace-normal text-black lg:mb-0 lg:span-w-8">
          Overview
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
            {meta.overview.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </div>
      </section>

      {/* fullscreen video */}
      <section className="relative w-full">
        <VideoBox
          src="/videos/partnership-1.mp4"
          label={`${title} film`}
          className="aspect-4/5 w-full lg:aspect-16/9"
        />
      </section>

      {/* diptych */}
      <section className="flex flex-col gap-8 margin-px-1 lg:flex-row lg:gutter-gap-1">
        {[IMGS[0], IMGS[1]].map((src, i) => (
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

      {/* title + paragraph */}
      <section className="grid-container flex flex-col gap-24 py-48 lg:flex-row lg:items-start lg:gutter-gap-x-1 lg:py-96">
        <h2 className="font-wide text-16 tracking-tighter text-black lg:span-w-8 lg:shrink-0">
          Creative Process
        </h2>
        <div className="rich-text font-serif text-18 text-grey-dark lg:span-w-13 lg:text-24">
          <p>
            The collaboration began in the material library — samples, swatches
            and sketches pinned up until a shared vocabulary emerged. From there
            the work moved at full scale: forms mocked up in foam, finishes
            trialled on real pieces, every decision tested against the light the
            collection would live in.
          </p>
        </div>
      </section>

      {/* second video, no padding */}
      <section className="relative w-full">
        <VideoBox
          src="/videos/partnership-2.mp4"
          label={`${title} details`}
          className="aspect-square w-full lg:aspect-16/9"
        />
      </section>

      {/* quote */}
      <section className="grid-container flex flex-col items-center gap-24 py-80 text-center lg:py-140">
        <blockquote className="font-serif text-22 text-black lg:span-w-16 lg:text-36 lg:leading-relaxed">
          &ldquo;The best collaborations feel less like a deal and more like a
          conversation that was always going to happen.&rdquo;
        </blockquote>
        <cite className="font-wide text-10 not-italic uppercase tracking-wider text-grey-dark lg:text-11">
          {title} — Studio Notes
        </cite>
      </section>

      {/* closing diptych */}
      <section className="flex flex-col gap-8 margin-px-1 lg:flex-row lg:gutter-gap-1">
        {[IMGS[2], IMGS[3]].map((src, i) => (
          <div
            key={i}
            className="relative aspect-4/5 w-full overflow-clip lg:flex-1"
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

      {/* final video */}
      <section className="relative mt-8 w-full lg:mt-0">
        <VideoBox
          src="/videos/partnership-3.mp4"
          label={`${title} campaign`}
          className="aspect-4/5 w-full lg:aspect-16/9"
        />
      </section>
    </div>
  );
}
