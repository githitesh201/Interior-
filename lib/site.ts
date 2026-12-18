export type NavLink = { label: string; href: string };
export type MenuColumn = {
  title: string;
  href: string;
  img: string;
  links: NavLink[];
};

export type NavKey = "shop" | "partnerships" | "projects";

export const navTriggers: { key: NavKey; label: string }[] = [
  { key: "shop", label: "Shop" },
  { key: "partnerships", label: "Partnerships" },
  { key: "projects", label: "Projects" },
];

export const shopCards: MenuColumn[] = [
  {
    title: "Furniture",
    href: "/collections/furniture",
    img: "/images/tile-shop.jpg",
    links: [
      { label: "Seating", href: "/collections/seating" },
      { label: "Tables", href: "/collections/tables" },
      { label: "Beds", href: "/collections/beds" },
      { label: "Piano", href: "/collections/piano" },
    ],
  },
  {
    title: "Lighting",
    href: "/collections/lighting",
    img: "/images/menu-lighting.jpg",
    links: [
      { label: "Table", href: "/collections/table-lamps" },
      { label: "Wall", href: "/collections/wall-lights" },
      { label: "Ceiling", href: "/collections/ceiling-lights" },
      { label: "Floor", href: "/collections/floor-lamps" },
      { label: "Outdoor", href: "/collections/outdoor-lighting" },
      { label: "Portables", href: "/collections/portables" },
    ],
  },
  {
    title: "Decor",
    href: "/collections/decor",
    img: "/images/menu-decor.jpg",
    links: [
      { label: "Art & Sculpture", href: "/collections/art-sculpture" },
      { label: "Decorative Accessories", href: "/collections/decorative-accessories" },
      { label: "Pottery & Planters", href: "/collections/pottery-planters" },
      { label: "Vases", href: "/collections/vases" },
      { label: "Books", href: "/collections/books" },
      { label: "Rugs", href: "/collections/rugs" },
      { label: "Throws", href: "/collections/throws" },
    ],
  },
  {
    title: "Tabletop",
    href: "/collections/tabletop",
    img: "/images/menu-tabletop.jpg",
    links: [
      { label: "Drinkware", href: "/collections/drinkware" },
      { label: "Serveware", href: "/collections/serveware" },
      { label: "Flatware", href: "/collections/flatware" },
    ],
  },
  {
    title: "Materiality",
    href: "/collections/textiles",
    img: "/images/menu-materiality.jpg",
    links: [
      { label: "Textiles", href: "/collections/textiles" },
      { label: "Wallpaper", href: "/collections/wallpaper" },
      { label: "Tiles", href: "/collections/tiles" },
    ],
  },
  {
    title: "Featured",
    href: "/collections/shop-all",
    img: "/images/tile-campaign.jpg",
    links: [
      { label: "Echelon", href: "/collections/echelon" },
      { label: "Gift Guide", href: "/collections/holiday-gift-guide" },
      { label: "Perch", href: "/collections/perch" },
      { label: "Aequo", href: "/collections/aequo" },
      { label: "Nudo", href: "/collections/nudo" },
      { label: "Edelweiss", href: "/products/timbra" },
    ],
  },
];

export const partnershipColumns: MenuColumn[] = [
  {
    title: "Brand campaigns",
    href: "/pages/brand-campaign",
    img: "/images/tile-campaign.jpg",
    links: [
      { label: "Wispr Flow", href: "/pages/partnership/wispr-flow" },
      { label: "H&M Salone", href: "/pages/partnership/h-m-home" },
      { label: "Chase Sapphire", href: "/pages/partnership/chase" },
      { label: "Breville", href: "/pages/partnership/breville" },
      { label: "Airbnb", href: "/pages/partnership/airbnb" },
      { label: "Hummer", href: "/pages/partnership/hummer" },
      { label: "Dior", href: "/pages/partnership/dior-maison" },
      { label: "David Yurman", href: "/pages/partnership/david-yurman" },
      { label: "Lancome", href: "/pages/partnership/lancome" },
      { label: "Bulgari", href: "/pages/partnership/bulgari" },
    ],
  },
  {
    title: "Product Collaborations",
    href: "/pages/product-collaborations",
    img: "/images/tile-collab.jpg",
    links: [
      { label: "H&M Home", href: "/pages/partnership/h-m-home-1" },
      { label: "Edelweiss", href: "/pages/partnership/edelweiss" },
      { label: "Lee Jofa", href: "/pages/partnership/lee-jofa" },
      { label: "Visual Comfort", href: "/pages/partnership/visual-comfort" },
      { label: "Serax", href: "/pages/partnership/serax" },
      { label: "The Rug Company", href: "/pages/partnership/the-rug-company" },
      { label: "Aequo", href: "/pages/partnership/aequo" },
      { label: "Ann Sacks", href: "/pages/partnership/ann-sacks" },
      { label: "Giobagnara", href: "/pages/partnership/giobagnara" },
      { label: "Farrow & Ball", href: "/pages/partnership/farrow-ball" },
      { label: "Arca", href: "/pages/partnership/arca" },
    ],
  },
  {
    title: "Thought Leadership",
    href: "/pages/thought-leadership",
    img: "/images/tile-projects.jpg",
    links: [
      { label: "Masterclass", href: "/pages/partnership/masterclass" },
      { label: "Rick Rubin's Tetragrammaton", href: "/pages/partnership/tetragrammaton" },
      { label: "Emma Grede", href: "/pages/partnership/emma-grede" },
      { label: "Business of Fashion", href: "/pages/partnership/bo-f-voices" },
      { label: "Jay Shetty", href: "/pages/partnership/jay-shetty" },
      { label: "How to Spend it", href: "/pages/partnership/how-to-spend-it" },
      { label: "The Grand Tourist", href: "/pages/partnership/grand-tourist" },
    ],
  },
];

export const projectColumns: MenuColumn[] = [
  {
    title: "Residential",
    href: "/pages/interior-projects#residential",
    img: "/images/tile-projects.jpg",
    links: [
      { label: "Lupine", href: "/pages/project/lupine" },
      { label: "Second Act", href: "/pages/project/second-act" },
      { label: "Magnum Opus", href: "/pages/project/magnum-opus" },
      { label: "Russell Hill", href: "/pages/project/russell-hill" },
      { label: "Marlboro", href: "/pages/project/marlboro" },
      { label: "Beverly Hills", href: "/pages/project/hillcrest" },
      { label: "Broad Beach", href: "/pages/project/surf-shack" },
      { label: "Upper East Side", href: "/pages/project/upper-east-side" },
      { label: "Malibu Beach", href: "/pages/project/malibu-beach" },
      { label: "Seal Beach", href: "/pages/project/seal-beach" },
    ],
  },
  {
    title: "Hotels",
    href: "/pages/interior-projects#hotels",
    img: "/images/hero.jpg",
    links: [
      { label: "Santa Monica Proper", href: "/pages/project/santa-monica-proper-2" },
      { label: "Austin Proper", href: "/pages/project/austin-proper" },
      { label: "Downtown LA Proper", href: "/pages/project/downtown-la-proper" },
      { label: "San Francisco Proper", href: "/pages/project/san-francisco-proper" },
      { label: "Four Seasons Anguilla", href: "/pages/project/four-seasons-anguilla" },
    ],
  },
  {
    title: "Restaurant & Bar",
    href: "/pages/interior-projects-2#restaurant",
    img: "/images/menu-tabletop.jpg",
    links: [
      { label: "Kappo Kappo", href: "/pages/project/kappo-kappo" },
      { label: "Cabrillo", href: "/pages/project/caldo-verde" },
      { label: "L'Apogée", href: "/pages/project/l-apogee" },
      { label: "Canela Lounge", href: "/pages/project/canela-lounge" },
      { label: "Dahlia", href: "/pages/project/dahlia" },
      { label: "Quill Room", href: "/pages/project/quill-room" },
      { label: "Goldie's", href: "/pages/project/goldies" },
      { label: "Palma", href: "/pages/project/palma" },
      { label: "Calabra", href: "/pages/project/calabra" },
      { label: "Grotto", href: "/pages/project/grotto" },
      { label: "Peacock", href: "/pages/project/peacock" },
      { label: "Peacock Bar", href: "/pages/project/peacock-bar" },
    ],
  },
  {
    title: "Retail & Commercial",
    href: "/pages/interior-projects-2#retail",
    img: "/images/tile-shop.jpg",
    links: [
      { label: "Santa Monica Proper Wellness", href: "/pages/project/santa-monica-proper-wellness" },
      { label: "Animal Hospital", href: "/pages/project/animal-hospital" },
      { label: "Ulla Johnson", href: "/pages/project/ulla-johnson" },
      { label: "Compartes", href: "/pages/project/compartes" },
      { label: "Westfield", href: "/pages/project/westfield" },
    ],
  },
];

export const tiles: {
  title: string;
  sub: string;
  href: string;
  img: string;
  video?: string;
}[] = [
  {
    title: "Shop",
    sub: "Pieces for everyday living",
    href: "/collections/shop-all",
    img: "/images/tile-shop.jpg",
  },
  {
    title: "Product Collaborations",
    sub: "Where craft meets collaboration",
    href: "/pages/product-collaborations",
    img: "/images/tile-collab.jpg",
    video: "/videos/collab-tile.mp4",
  },
  {
    title: "Brand Campaigns",
    sub: "Stories brought to life",
    href: "/pages/brand-campaign",
    img: "/images/tile-campaign.jpg",
  },
  {
    title: "Interior Projects",
    sub: "Spaces shaped by design",
    href: "/pages/interior-projects",
    img: "/images/tile-projects.jpg",
  },
];

export const footerColumns: { title: string; links: NavLink[] }[] = [
  {
    title: "Shop",
    links: [
      { label: "Furniture", href: "/collections/furniture" },
      { label: "Lighting", href: "/collections/lighting" },
      { label: "Rugs", href: "/collections/rugs" },
      { label: "Accessories", href: "/collections/decor" },
      { label: "Outdoor", href: "/collections/pottery-planters" },
      { label: "All Products", href: "/collections/shop-all" },
    ],
  },
  {
    title: "Studio",
    links: [
      { label: "About the Studio", href: "/pages/about" },
      { label: "Projects", href: "/pages/interior-projects" },
      { label: "Partnerships", href: "/pages/product-collaborations" },
      { label: "Press", href: "/pages/press" },
      { label: "Shivworld", href: "https://wearstlerworld.substack.com/" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Contact Us", href: "/pages/contact" },
      { label: "Trade", href: "/pages/trade-program" },
      { label: "Careers", href: "/pages/careers" },
      { label: "FAQ", href: "/pages/faq" },
      { label: "Accessibility", href: "/pages/accessibility" },
      { label: "Privacy Policy", href: "/policies/privacy-policy" },
    ],
  },
];

export const utilityLinks: NavLink[] = [
  { label: "Account", href: "https://account.kellywearstler.com/" },
  { label: "Press", href: "/pages/press" },
  { label: "Trade", href: "/pages/trade-program" },
  { label: "Careers", href: "/pages/careers" },
];

export const legalLinks: NavLink[] = [
  { label: "Terms & Conditions", href: "/policies/privacy-policy" },
  { label: "Privacy Policy", href: "/policies/privacy-policy" },
  { label: "Credits", href: "/policies/privacy-policy" },
];
