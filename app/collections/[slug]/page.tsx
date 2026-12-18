import type { Metadata } from "next";
import CollectionView from "@/components/CollectionView";
import {
  PLACEHOLDER_PRODUCTS,
  collectionDesc,
  titleFromSlug,
} from "@/lib/pages";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const title = titleFromSlug(slug, "collections");
  return { title: `${title} – Shiv Interiors` };
}

export default async function CollectionPage({ params }: Props) {
  const { slug } = await params;
  const title = titleFromSlug(slug, "collections");
  const desc = collectionDesc(slug);

  /* rotate the placeholder catalog per collection so pages differ */
  const offset =
    [...slug].reduce((a, c) => a + c.charCodeAt(0), 0) %
    PLACEHOLDER_PRODUCTS.length;
  const products = [
    ...PLACEHOLDER_PRODUCTS.slice(offset),
    ...PLACEHOLDER_PRODUCTS.slice(0, offset),
  ];

  return (
    <div className="flex min-h-screen flex-col bg-cream">
      <div className="relative mt-(--nav-h) flex flex-col">
        {/* title block */}
        <div className="relative grid-container py-80 lg:py-120">
          <div className="flex flex-col items-center justify-center gap-y-12">
            <h1 className="font-wide text-16 uppercase lg:text-24">{title}</h1>
            <div className="text-center font-serif text-16 text-grey-dark lg:span-w-10 lg:text-24">
              <p>{desc}</p>
            </div>
            <p className="text-14 whitespace-nowrap text-grey-dark lowercase italic lg:text-16">
              {products.length} articles
            </p>
          </div>
        </div>

        <CollectionView products={products} collectionTitle={title} />
      </div>
    </div>
  );
}
