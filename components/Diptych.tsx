type Panel = {
  h2: string;
  p?: string;
  cta: string;
  href: string;
  img: string;
  external?: boolean;
};

const panels: Panel[] = [
  {
    h2: "TIMBRA PIANO",
    p: "Shiv Interiors x Edelweiss",
    cta: "Discover More",
    href: "/pages/partnership/edelweiss",
    img: "/images/diptych-piano.jpg",
  },
  {
    h2: "Side Hustle Gallery",
    cta: "Again, Differently",
    href: "https://www.sidehustlegallery.com/",
    img: "/images/diptych-gallery.jpg",
    external: true,
  },
];

export default function Diptych() {
  return (
    <section className="relative">
      <div className="grid w-full grid-cols-1 overflow-clip lg:h-(--screen-h-min) lg:grid-cols-2">
        {panels.map((panel) => (
          <div
            key={panel.h2}
            className="group relative grid w-full grid-cols-1 grid-rows-1 overflow-clip bg-black text-white lg:h-(--screen-h-min)"
          >
            <div className="group/media relative isolate col-start-1 row-start-1 h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.2,0,0.1,1)] lg:group-hover:scale-[1.02] motion-reduce:transition-none">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={panel.img}
                alt=""
                width={720}
                height={900}
                loading="lazy"
                className="h-full w-full object-cover"
              />
              <div
                className="absolute inset-0 z-2 bg-black"
                style={{ opacity: 0.1 }}
                aria-hidden="true"
              />
            </div>
            <div className="z-2 col-start-1 row-start-1 flex h-full flex-col items-center justify-end pb-32 text-center lg:pb-64">
              <h2 className="font-wide text-16 uppercase lg:text-24">
                {panel.h2}
              </h2>
              {panel.p && (
                <p className="mt-4 font-serif text-24 leading-none tracking-tightest text-white">
                  {panel.p}
                </p>
              )}
              <span className="btn btn-underline-infinite pointer-events-none mt-24 text-16 italic normal-case! lg:mt-26">
                {panel.cta}
              </span>
              <a
                href={panel.href}
                className="absolute inset-0 size-full focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white"
                aria-label={`${panel.cta}: ${panel.h2}${
                  panel.external ? " Opens in a new window." : ""
                }`}
                {...(panel.external
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
