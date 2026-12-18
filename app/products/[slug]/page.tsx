import type { Metadata } from "next";
import ProductGallery from "@/components/ProductGallery";
import ProductInfo from "@/components/ProductInfo";
import VideoBox from "@/components/VideoBox";
import { PLACEHOLDER_PRODUCTS, productBySlug, titleFromSlug } from "@/lib/pages";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return { title: `${titleFromSlug(slug, "products")} – Shiv Interiors` };
}

const GALLERY = [
  "/images/tile-shop.jpg",
  "/images/menu-decor.jpg",
  "/images/menu-materiality.jpg",
  "/images/diptych-gallery.jpg",
  "/images/tile-collab.jpg",
  "/images/menu-lighting.jpg",
];

const DESCRIPTION = [
  "Handcrafted from layered materials, the piece draws its silhouette from the fluid movement of natural forms — allowing grain and texture to animate the surface with depth and motion.",
  "Developed in dialogue with our makers, the exterior preserves the precision the studio is known for, so it performs as beautifully as it appears.",
  "Each piece is finished by hand in Los Angeles, where advanced technology meets meticulous craftsmanship. Available in a curated selection of finishes, each revealing the material in a distinct way.",
];

const SPECS = [
  "Dimensions: 132 cm × 74 cm × 86 cm.",
  "Materials & Construction: solid hardwood frame, hand-applied finish, signature brass hardware.",
  "Made to order and available in four colorways. White glove delivery and professional installation included. Estimated lead time 8 to 12 weeks.",
];

const SHIPPING = [
  "Domestic and international delivery available. For white glove delivery service, please contact Concierge. Prices are exclusive of packing and shipping fees.",
  "In-stock pieces ship within 5–10 business days. You will receive tracking information as soon as your order leaves the studio.",
];

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = productBySlug(slug);
  const title = titleFromSlug(slug, "products");

  const related = PLACEHOLDER_PRODUCTS.filter((p) => p.slug !== slug).slice(0, 4);

  return (
    <div className="bg-cream">
      {/* 1. fullscreen gallery */}
      <section className="relative mt-(--nav-h)">
        <ProductGallery images={GALLERY} />
      </section>

      {/* 2. editorial sticky: video + product info */}
      <section className="bg-cream pt-32 lg:pt-96">
        <h2 className="sr-only">{title}</h2>
        <div className="flex flex-col gap-y-20 lg:justify-between lg:gap-48 lg:flex-row">
          <div className="margin-px-1 lg:sticky lg:top-[calc(var(--nav-h)*2)] lg:mb-32 lg:span-w-5 lg:self-start max-lg:span-w-3 max-lg:mx-auto">
            <VideoBox
              src="/videos/product-sticky.mp4"
              poster="/images/poster-bc441f90244d46d1b5d6ff6d29746943.jpg"
              label={`${title} film`}
              videoClassName="aspect-606/1080 w-full object-cover"
            />
          </div>
          <div className="lg:span-w-16">
            <ProductInfo
              collection="Edelweiss"
              name={title}
              price={product.price}
              description={DESCRIPTION}
              specs={SPECS}
              shipping={SHIPPING}
            />
          </div>
        </div>
      </section>

      {/* 3. editorial block: sticky image + text */}
      <section className="bg-cream max-lg:flex max-lg:flex-col lg:grid lg:grid-cols-1 lg:grid-rows-1">
        <div className="w-full lg:sticky lg:top-[calc(var(--nav-h)*2)] lg:col-start-1 lg:row-start-1 lg:w-[calc(16*var(--column)+15*var(--gutter)+var(--margin)+1px)]">
          <figure className="relative w-full lg:h-auto lg:w-full -left-1">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/menu-materiality.jpg"
              alt=""
              loading="lazy"
              className="aspect-4/5 w-full object-cover lg:aspect-auto lg:h-full"
            />
          </figure>
        </div>
        <div className="grid-container lg:col-start-1 lg:row-start-1">
          <div className="ml-auto flex flex-col gap-y-24 py-32 lg:sticky lg:top-(--nav-h) lg:span-w-6 lg:gap-y-20 lg:py-60 lg:span-mr-1-wide">
            <h2 className="text-pretty font-serif text-18 text-black lg:text-24">
              A Carefully Crafted Collaboration.
            </h2>
            <div className="font-serif text-16 text-pretty text-grey-dark">
              <p>
                Each piece is handcrafted by our elite team, where advanced
                technology meets meticulous craftsmanship. Tuned for intimate
                environments — from private residences to refined hospitality
                spaces — it delivers a balanced, atmospheric presence that
                enhances a room without overwhelming it.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. fullscreen media */}
      <section className="relative w-full">
        <VideoBox
          src="/videos/product-full-1.mp4"
          label={`${title} in situ`}
          className="aspect-4/5 w-full lg:aspect-16/9"
        />
      </section>

      {/* 5. recommended */}
      <section className="grid-container">
        <div className="product-recommendations bg-cream py-60 lg:pt-120">
          <h2 className="mb-32 text-center font-wide tracking-tighter text-black text-16 lg:text-34 lg:leading-none lg:tracking-tight">
            Recommended
          </h2>
          <ul
            role="list"
            className="grid grid-cols-2 gutter-gap-x-1 gap-y-32 lg:flex lg:items-start lg:justify-center"
          >
            {related.map((p) => (
              <li key={p.slug} className="span-w-3 min-w-0 lg:span-w-6 lg:min-w-0">
                <a
                  href={`/products/${p.slug}`}
                  className="group relative block focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-current"
                  aria-label={`View ${p.name} — ${p.price}`}
                >
                  <div className="relative aspect-4/5 w-full overflow-clip bg-image">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={p.img}
                      alt={p.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.2,0,0.1,1)] motion-safe:group-hover:scale-105"
                    />
                  </div>
                  <div className="mt-8 flex flex-col items-center gap-y-2 text-center lg:mt-12 lg:gap-y-4">
                    <span className="font-serif text-12 text-grey-dark lg:text-14">
                      {p.name}
                    </span>
                    <span className="font-serif text-12 text-black-58 lg:text-14">
                      {p.price}
                    </span>
                  </div>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 6. closing media */}
      <section className="relative w-full">
        <VideoBox
          src="/videos/product-full-2.mp4"
          label={`${title} details`}
          className="aspect-square w-full lg:aspect-16/9"
        />
      </section>
    </div>
  );
}
