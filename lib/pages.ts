import {
  footerColumns,
  partnershipColumns,
  projectColumns,
  shopCards,
  tiles,
  utilityLinks,
  legalLinks,
  type MenuColumn,
} from "./site";

export { partnershipColumns, projectColumns };

/* ------------------------------------------------------------------ */
/* Title derivation: every nav label becomes a page title              */
/* ------------------------------------------------------------------ */

const MANUAL_TITLES: Record<string, string> = {
  "/collections/all": "All Products",
  "/collections/shop-all": "Shop All",
  "/collections/art-sculpture": "Art & Sculpture",
  "/collections/decorative-accessories": "Decorative Accessories",
  "/collections/pottery-planters": "Pottery & Planters",
  "/collections/table-lamps": "Table Lamps",
  "/collections/wall-lights": "Wall Lights",
  "/collections/ceiling-lights": "Ceiling Lights",
  "/collections/floor-lamps": "Floor Lamps",
  "/collections/outdoor-lighting": "Outdoor Lighting",
  "/collections/holiday-gift-guide": "Holiday Gift Guide",
  "/pages/about": "About",
  "/pages/interior-projects": "Interior Projects",
  "/pages/interior-projects-2": "Interior Projects",
  "/pages/brand-campaign": "Brand Campaigns",
  "/pages/product-collaborations": "Product Collaborations",
  "/pages/thought-leadership": "Thought Leadership",
  "/pages/partnerships": "Partnerships",
  "/pages/trade-program": "Trade Program",
  "/pages/faq": "FAQ",
  "/pages/contact": "Contact",
  "/pages/press": "Press",
  "/pages/careers": "Careers",
  "/pages/accessibility": "Accessibility",
  "/policies/privacy-policy": "Privacy Policy",
  "/products/timbra": "Timbra",
  "/products/dune-vase": "Dune Vase",
  "/products/bolete-accent-table-lamp": "Bolete Accent Table Lamp",
  "/products/tribute-stool-large": "Tribute Stool Large",
  "/products/zuma-carafe": "Zuma Carafe",
};

function collectLinks(columns: MenuColumn[]): void {
  for (const col of columns) {
    const path = col.href.split("#")[0];
    if (path.startsWith("/") && !TITLES[path]) TITLES[path] = col.title;
    for (const l of col.links) {
      const p = l.href.split("#")[0];
      if (p.startsWith("/") && !TITLES[p]) TITLES[p] = l.label;
    }
  }
}

const TITLES: Record<string, string> = {};
collectLinks(shopCards);
collectLinks(partnershipColumns);
collectLinks(projectColumns);
collectLinks(tiles.map((t) => ({ title: t.title, href: t.href, img: t.img, links: [] })));
for (const col of footerColumns) for (const l of col.links) {
  const p = l.href.split("#")[0];
  if (p.startsWith("/") && !TITLES[p]) TITLES[p] = l.label;
}
for (const l of [...utilityLinks, ...legalLinks]) {
  const p = l.href.split("#")[0];
  if (p.startsWith("/") && !TITLES[p]) TITLES[p] = l.label;
}
Object.assign(TITLES, MANUAL_TITLES);

function humanize(slug: string): string {
  return slug
    .split("-")
    .map((w) => (w.length <= 2 ? w.toUpperCase() : w.charAt(0).toUpperCase() + w.slice(1)))
    .join(" ");
}

/** Page title for any route path ("/collections/furniture" → "Furniture"). */
export function titleForPath(path: string): string {
  const clean = path.split("#")[0].replace(/\/$/, "");
  if (TITLES[clean]) return TITLES[clean];
  const seg = clean.split("/").filter(Boolean).pop() ?? "";
  return humanize(seg);
}

/** Page title for a dynamic segment (slug only). */
export function titleFromSlug(slug: string, prefix: string): string {
  return titleForPath(`/${prefix}/${slug}`);
}

/* ------------------------------------------------------------------ */
/* Collection descriptions                                             */
/* ------------------------------------------------------------------ */

const COLLECTION_DESC: Record<string, string> = {
  furniture:
    "Seating, tables and beds hand-carved from stone or built by Los Angeles artisans — furniture at the edge of sculpture.",
  lighting:
    "Sculptural lamps and luminous objects that cast a room in warm, layered light.",
  decor: "Art, sculpture and decorative objects with presence — the finishing gestures of a room.",
  tabletop: "Drinkware, serveware and flatware for tables set with intention.",
  textiles: "Textiles, wallpaper and tiles that bring pattern, texture and depth to every surface.",
  rugs: "Hand-knotted rugs and woven grounds that anchor a space in craft.",
  "shop-all": "The full collection — furniture, lighting, decor and objects for everyday living.",
};

export function collectionDesc(slug: string): string {
  const title = titleFromSlug(slug, "collections");
  return (
    COLLECTION_DESC[slug] ??
    `Explore ${title.toLowerCase()} from the Shiv Interiors collection — designed in Los Angeles, made to be lived with.`
  );
}

/* ------------------------------------------------------------------ */
/* Placeholder products (replace with real catalog data)               */
/* ------------------------------------------------------------------ */

export type Product = {
  slug: string;
  name: string;
  price: string;
  img: string;
};

const IMGS = [
  "/images/tile-shop.jpg",
  "/images/menu-decor.jpg",
  "/images/tile-collab.jpg",
  "/images/menu-lighting.jpg",
  "/images/tile-projects.jpg",
  "/images/menu-tabletop.jpg",
  "/images/tile-campaign.jpg",
  "/images/menu-materiality.jpg",
  "/images/diptych-piano.jpg",
  "/images/diptych-gallery.jpg",
  "/images/hero.jpg",
];

const NAMES: [string, string][] = [
  ["morro-coffee-table", "Morro Coffee Table"],
  ["tribute-side-table", "Tribute Side Table"],
  ["butt-stool", "Butt Stool"],
  ["timbra", "Timbra"],
  ["tarang-stool", "Tarang Stool"],
  ["tarang-chair", "Tarang Chair"],
  ["tarang-bench", "Tarang Bench"],
  ["stacked-side-table", "Stacked Side Table"],
  ["nudo-side-table", "Nudo Side Table"],
  ["nudo-round-coffee-table", "Nudo Round Coffee Table"],
  ["lahar-console", "Lahar Console"],
  ["lahar-coffee-table", "Lahar Coffee Table"],
];

const PRICES = [
  "$9,900 USD",
  "$2,900 USD",
  "$2,800 USD",
  "$3,375 USD",
  "$5,495 USD",
  "$2,695 USD",
  "$3,795 USD",
  "$13,695 USD",
  "$4,500 USD",
  "$14,295 USD",
  "$11,995 USD",
  "$49,795 USD",
];

export const PLACEHOLDER_PRODUCTS: Product[] = NAMES.map(([slug, name], i) => ({
  slug,
  name,
  price: PRICES[i],
  img: IMGS[i % IMGS.length],
}));

export function productBySlug(slug: string): Product {
  return (
    PLACEHOLDER_PRODUCTS.find((p) => p.slug === slug) ?? {
      slug,
      name: titleFromSlug(slug, "products"),
      price: "$2,499 USD",
      img: IMGS[slug.length % IMGS.length],
    }
  );
}

/* ------------------------------------------------------------------ */
/* Project meta (placeholder — replace with real project data)         */
/* ------------------------------------------------------------------ */

export type ProjectMeta = { location: string; type: string; year: string };

const PROJECT_TYPES: Record<string, string> = {};
for (const col of projectColumns) {
  const t =
    col.title === "Residential"
      ? "Residential"
      : col.title === "Hotels"
        ? "Hotel"
        : col.title === "Restaurant & Bar"
          ? "Restaurant"
          : "Retail";
  for (const l of col.links) PROJECT_TYPES[l.href.split("/").pop() ?? ""] = t;
}

export function projectMeta(slug: string): ProjectMeta {
  return {
    location: "California",
    type: PROJECT_TYPES[slug] ?? "Residential",
    year: "2024",
  };
}

/* ------------------------------------------------------------------ */
/* FAQ placeholder                                                     */
/* ------------------------------------------------------------------ */

export const FAQ_ITEMS: { q: string; a: string }[] = [
  {
    q: "Where are your pieces made?",
    a: "Many of our works are hand-crafted in Los Angeles by local artisans, in materials ranging from cast bronze to hand-poured plaster and carved stone.",
  },
  {
    q: "Do you offer trade pricing?",
    a: "Yes. Interior designers, architects and hospitality specifiers can apply for a trade account through the Trade Program page.",
  },
  {
    q: "How long does delivery take?",
    a: "In-stock pieces ship within 5–10 business days. Made-to-order works typically deliver in 8–12 weeks, depending on the material and finish.",
  },
  {
    q: "Can I order a custom finish or size?",
    a: "Many collections can be customized. Contact the studio with your specification and we will confirm feasibility and lead time.",
  },
  {
    q: "What is your return policy?",
    a: "Unused, in-stock items may be returned within 14 days of delivery. Made-to-order and custom works are final sale.",
  },
];

/* ------------------------------------------------------------------ */
/* Generic inner-page content (placeholders — replace with real copy)  */
/* ------------------------------------------------------------------ */

export type PageSection = { h?: string; p: string[] };

export type GenericPage = {
  desc?: string;
  sections: PageSection[];
};

export const GENERIC_PAGES: Record<string, GenericPage> = {
  press: {
    desc: "Kelly Wearstler in the press — features, interviews and reviews from around the world.",
    sections: [
      {
        h: "In the News",
        p: [
          "From architectural digests to design journals, the studio's work continues to shape the conversation around maximalist, material-driven interiors.",
        ],
      },
    ],
  },
  careers: {
    desc: "Join the studio — we're always looking for curious, craft-obsessed people.",
    sections: [
      {
        h: "Open Positions",
        p: [
          "We don't have any open roles at the moment, but we'd still love to meet you. Send your portfolio and a note about what you're looking for to careers@example.com.",
        ],
      },
      {
        h: "Life at the Studio",
        p: [
          "A small, cross-disciplinary team working across interiors, product and brand — with material libraries, model shops and a lot of samples.",
        ],
      },
    ],
  },
  contact: {
    desc: "Concierge, trade and press — reach the right desk.",
    sections: [
      {
        h: "Concierge",
        p: [
          "For product questions, order support and white-glove delivery, contact concierge@example.com or call +1 (310) 555-0148, Monday–Friday, 9am–5pm PT.",
        ],
      },
      {
        h: "Trade & Contract",
        p: [
          "Designers and architects can reach the trade team at trade@example.com for pricing, samples and specifications.",
        ],
      },
      {
        h: "Press",
        p: [
          "Press requests, imagery and interviews: press@example.com.",
        ],
      },
    ],
  },
  accessibility: {
    desc: "We are committed to making our site usable by everyone.",
    sections: [
      {
        h: "Our Commitment",
        p: [
          "We aim to conform to WCAG 2.1 Level AA. If you encounter a barrier on this site, tell us about it at access@example.com and we will work to fix it.",
        ],
      },
      {
        h: "Ongoing Work",
        p: [
          "We audit regularly, test with assistive technologies, and train the team — accessibility is a practice, not a project.",
        ],
      },
    ],
  },
  "trade-program": {
    desc: "Preferred pricing, dedicated support and samples for design professionals.",
    sections: [
      {
        h: "Who It's For",
        p: [
          "Interior designers, architects, hospitality specifiers and set designers with a valid business registration.",
        ],
      },
      {
        h: "Benefits",
        p: [
          "Trade pricing across the collection, a dedicated account manager, finish samples, and early access to new launches.",
        ],
      },
      {
        h: "How to Apply",
        p: [
          "Submit your business details and resale certificate through the application form. Most applications are reviewed within three business days.",
        ],
      },
    ],
  },
  partnerships: {
    desc: "Collaborations that extend the studio's language into new materials, categories and cultures.",
    sections: [
      {
        h: "How We Partner",
        p: [
          "Every partnership begins with a shared point of view. We work closely with each partner's team — from first sketch through production — so the result reads as one voice, not a licence.",
        ],
      },
      {
        h: "Partnership Enquiries",
        p: [
          "To explore a collaboration, write to partnerships@example.com with a short note on the brand, category and timeline.",
        ],
      },
    ],
  },
};

/* ------------------------------------------------------------------ */
/* Partnership + project detail metadata (placeholders)                */
/* ------------------------------------------------------------------ */

export type PartnershipMeta = {
  location: string;
  type: string;
  year: string;
  intro: string;
  overview: string[];
};

const PARTNERSHIP_META: Record<string, PartnershipMeta> = {
  edelweiss: {
    location: "Cambridge, UK",
    type: "Product Collaboration",
    year: "2026",
    intro:
      "A piano reimagined as sculpture — layered birchwood, soundwaves made solid, and fifty years of British craft.",
    overview: [
      "Edelweiss began in 1975 with a Cambridge University physicist named J.R. Norman, who started tuning pianos on the side and kept seeing ways to build them better. He brought an engineer's eye to the instrument, and so did his sons and his grandsons. Fifty years and more than two thousand instruments later, the workshop is still family-run — and still unwilling to build an ordinary piano.",
      "For this collaboration we took their compact round piano as a starting point and let material lead: sweeping contours drawn from the movement of soundwaves, layered birchwood veneer animated by its own grain, and the brass hardware the atelier is known for. The result performs as beautifully as it looks.",
    ],
  },
};

export function partnershipMeta(slug: string): PartnershipMeta {
  const title = titleFromSlug(slug, "partnership");
  return (
    PARTNERSHIP_META[slug] ?? {
      location: "Los Angeles, CA",
      type: "Brand Partnership",
      year: "2025",
      intro: `${title} — a collaboration built on a shared point of view.`,
      overview: [
        `Every partnership begins with a shared point of view. With ${title}, the work started in the material library and grew outward — colour, texture and form tested at full scale before a single production piece was made.`,
        "The result is a collection that carries the studio's language into a new category without losing the hand of either maker.",
      ],
    }
  );
}

export type ProjectDetail = {
  location: string;
  type: string;
  year: string;
  intro: string;
  body: string[];
};

const PROJECT_META: Record<string, ProjectDetail> = {
  lupine: {
    location: "Los Angeles, CA",
    type: "Residential",
    year: "2024",
    intro:
      "A hillside house where vintage sits beside custom pieces, rough plaster against polished stone — the friction is the point.",
    body: [
      "Lupine began with the light. The house steps down a canyon slope, and every room was planned around where the sun lands at four in the afternoon — which meant the plan writes itself as a sequence of thresholds rather than a stack of boxes.",
      "Materials were chosen for how they age: hand-troweled plaster, honed travertine, walnut with the grain left loud. Furniture is a mix of custom pieces built for the house and vintage finds that refuse to match it.",
      "The result is a home that reads as collected over decades rather than completed in one — warm, deliberate, and a little bit stubborn.",
    ],
  },
};

export function projectDetail(slug: string): ProjectDetail {
  const title = titleFromSlug(slug, "project");
  return (
    PROJECT_META[slug] ?? {
      location: "California",
      type: PROJECT_TYPES[slug] ?? "Residential",
      year: "2024",
      intro: `${title} — a space shaped by material, light and use.`,
      body: [
        `The brief for ${title} was simple: make it feel like it had always been there. Every decision — from the plan to the last sample of stone — was tested against that idea.`,
        "Vintage and custom pieces were placed in dialogue, so no single era dominates. What results is a room that rewards a second look.",
      ],
    }
  );
}

/* ------------------------------------------------------------------ */
/* Listing rows for interior-projects / campaign index pages           */
/* ------------------------------------------------------------------ */


export function listingGroups(kind: "projects" | "partnerships", pages: string[]) {
  if (kind === "projects") {
    return projectColumns
      .filter((c) => pages.some((p) => c.href.startsWith(`/pages/${p}`)))
      .map((c) => ({
        id: c.href.split("#")[1] ?? c.title.toLowerCase().replace(/\s+/g, "-"),
        title: c.title,
        desc: PROJECT_GROUP_DESC[c.title] ?? "",
        rows: c.links.map((l) => ({
          title: l.label,
          href: l.href,
          cta: "Explore the Project",
          img: c.img,
        })),
      }));
  }
  return partnershipColumns
    .filter((c) => pages.some((p) => c.href.startsWith(`/pages/${p}`)))
    .map((c) => ({
      id: c.href.split("#")[1] ?? c.title.toLowerCase().replace(/\s+/g, "-"),
      title: c.title,
      desc: "",
      rows: c.links.map((l) => ({
        title: l.label,
        href: l.href,
        cta: "Explore the Partnership",
        img: c.img,
      })),
    }));
}

const PROJECT_GROUP_DESC: Record<string, string> = {
  Residential:
    "Vintage sits beside custom pieces, rough plaster against polished stone. The friction between the pieces is the point, and it's what keeps a house from reading as a showroom.",
  Hotels:
    "Lobby, suite, restaurant — hotels are interiors that have to work at scale and still feel intimate at arm's length.",
  "Restaurant & Bar":
    "Rooms built for appetite: low light, loud tables, materials that can take a night out and look better for it.",
  "Retail & Commercial":
    "Stores, studios and clinics where the space itself does the talking before a single product is picked up.",
};
