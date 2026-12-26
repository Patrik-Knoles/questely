export const PORTFOLIO_TAGS = ["Software Development", "Business Operations", "Branding"] as const;
export type PortfolioTag = (typeof PORTFOLIO_TAGS)[number];

export const WORKS: {
  slug: string;
  name: string;
  desc: string;
  color: string;
  ghostLogo?: string;
  /** Full-colour mark, for logos that don't read as a flat white silhouette. */
  mark?: string;
  /** Portfolio cover background, when the brand colour would hide the mark. */
  coverBg?: string;
  /** Live site, when there is one. */
  url?: string;
  /** Client-only tool: the View button shows a padlock and no link. */
  private?: boolean;
  /** Branding work shown in the View modal. */
  gallery?: { src: string; label: string }[];
  bgImage?: string;
  /** Work page portfolio card: service tags, the client, what was delivered,
   * a cover image (screenshot or design) . */
  tags: PortfolioTag[];
  client: string;
  outcomes: string[];
  cover?: string;
}[] = [
  {
    slug: "tabtocool",
    url: "https://tabtocool.com/",
    tags: ["Software Development", "Branding"],
    client: "Tabtocool",
    outcomes: ["Logo concept", "Brand site shipped end to end", "Supplements & devices catalogue"],
    name: "Tabtocool",
    desc: "Logo concept and wellness brand site: health supplements and devices, built and shipped end to end.",
    color: "#2f7bbf",
    ghostLogo: "/clients/tabtocool-white.png",
  },
  {
    slug: "tabapulo",
    mark: "/clients/tabapulo-mark.png",
    coverBg: "#f4ecdc",
    private: true,
    tags: ["Software Development", "Business Operations"],
    client: "Tabapulo Palm Oil",
    outcomes: ["Invoice tracking dashboard", "Customer & revenue views in one place"],
    cover: "/clients/tabapulo-shot.png",
    name: "Tabapulo",
    desc: "Invoicing dashboard built for a palm oil business: track invoices, customers, and revenue in one place.",
    color: "#16463b",
    ghostLogo: "/clients/tabapulo-white.png",
  },
  {
    slug: "sveen-games",
    url: "https://games.sveen.xyz/",
    tags: ["Software Development"],
    client: "Sveen Games",
    outcomes: ["Chess plus six browser games", "No account needed", "Scores saved locally"],
    cover: "/clients/sveen-shot.png",
    name: "Sveen Games",
    desc: "A small games hub: chess plus six browser games, no account needed, scores saved locally.",
    color: "#5b4fd1",
    bgImage: "/clients/sveen-chess-board.png",
  },
  {
    slug: "dt-love-affair",
    url: "https://dtloveaffair26.vercel.app/",
    tags: ["Software Development"],
    client: "Deborah & Temiloluwa",
    outcomes: ["Live wedding countdown", "RSVP flow", "Photo gallery"],
    cover: "/clients/dtloveaffair-shot.png",
    name: "DT Love Affair",
    desc: "A wedding site for Deborah & Temiloluwa: live countdown, RSVP flow, and photo gallery.",
    color: "#c96a3e",
    bgImage: "/clients/dtloveaffair-shot.png",
  },
  {
    slug: "felly-foods",
    gallery: [
      { src: "/branding/designs/felly-foods-logo.webp", label: "Logo concept" },
      { src: "/branding/designs/felly-foods-tigernut.webp", label: "Tigernut Delight label" },
      { src: "/branding/designs/felly-foods-pack-sticker.webp", label: "Takeaway pack sticker" },
      { src: "/branding/designs/felly-foods-bottle.webp", label: "Bottle mock-up" },
    ],
    tags: ["Branding"],
    client: "Felly Foods",
    outcomes: ["Logo concept", "Tigernut Delight packaging", "Label and bottle mock-ups", "Takeaway pack sticker"],
    cover: "/branding/designs/felly-foods-tigernut.webp",
    name: "Felly Foods",
    desc: "Logo concept, brand and product packaging for Felly Foods' Tigernut Delight drink line.",
    color: "#e2402c",
    ghostLogo: "/clients/felly-foods-white.png",
  },
  {
    slug: "pta",
    url: "https://patricktheassistant.com/",
    tags: ["Software Development"],
    client: "Portfolio site",
    outcomes: ["Logo concept", "Portfolio site designed and built", "Shipped end to end"],
    name: "Patrick the Assistant",
    desc: "Logo concept and portfolio site for Patrick the Assistant, designed and built end to end.",
    color: "#101216",
    ghostLogo: "/clients/pta-white.png",
  },
  {
    slug: "kemmany",
    gallery: [
      { src: "/branding/designs/kemmany-logo.webp", label: "Logo concept" },
      { src: "/branding/designs/kemmany-tigernut-50cl.webp", label: "Tigernut 50cl label" },
      { src: "/branding/designs/kemmany-tigernut-45cl.webp", label: "Tigernut 45cl label" },
      { src: "/branding/designs/kemmany-tigernut-35cl-long.webp", label: "Tigernut 35cl label" },
      { src: "/branding/designs/kemmany-tigernut-35cl-short.webp", label: "Tigernut 35cl short label" },
    ],
    name: "Kemmany",
    desc: "Logo concept and brand materials for Kemmany's Tigernut drink: product labels, flyers, merchandise and stickers.",
    tags: ["Branding"],
    client: "Kemmany",
    outcomes: ["Logo concept", "35cl, 45cl & 50cl product labels", "Promotional flyers", "Branded merchandise", "Product stickers"],
    color: "#0b8a3e",
    mark: "/clients/kemmany-mark.png",
  },
  {
    slug: "arbitos",
    gallery: [
      { src: "/branding/designs/arbitos-diesel.webp", label: "Diesel delivery flyer" },
      { src: "/branding/designs/arbitos-engine-oil.webp", label: "Engine oil packaging" },
    ],
    name: "Arbitos Oil & Gas",
    desc: "Brand collateral for Arbitos Oil & Gas: campaign flyers, branded merchandise and product stickers.",
    tags: ["Branding"],
    client: "Arbitos Oil & Gas",
    outcomes: ["Diesel delivery campaign flyers", "Engine oil packaging", "Branded merchandise", "Product stickers"],
    color: "#f26b0a",
    mark: "/clients/arbitos-mark.png",
  },
  {
    slug: "betti",
    name: "Betti",
    desc: "Web app for Betti, built to its existing brand guidelines and protocols.",
    tags: ["Software Development"],
    client: "Betti",
    outcomes: ["Web app built and shipped", "Follows existing brand guidelines"],
    color: "#1f2160",
    mark: "/clients/betti-mark.png",
    url: "https://betti.providencewavegroup.com/",
  },
  {
    slug: "providence-wave-group",
    name: "Providence Wave Group",
    desc: "Web app for Providence Wave Group, built to the group's existing brand guidelines and protocols.",
    tags: ["Software Development"],
    client: "Providence Wave Group",
    outcomes: ["Web app built and shipped", "Follows existing brand guidelines"],
    color: "#3f6f5c",
    ghostLogo: "/clients/providence-wave-group-white.png",
    url: "https://providencewavegroup.com",
  },
];
