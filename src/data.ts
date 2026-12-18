export const asset = (filename: string) => `${import.meta.env.BASE_URL}assets/${filename}`;

export const PAWS_URL =
  "https://www.figma.com/proto/aE14tBnW7z152ogD07SxdY/Htet-Kyaw-MMP200-Ex3--Landing-Page-Starter--Copy-?node-id=1-29&t=8o9Y7kyq62VywL53-1&scaling=fit-width&content-scaling=fixed";
export const BMCC_URL =
  "https://www.figma.com/proto/CaCcHaTDn6Ws95GPsC4ZVl/Htet-KYAW-Final-Project-Template--Copy-?node-id=6151-42&p=f&t=5cmQ3ibqNW6wdXLG-1&scaling=min-zoom&content-scaling=fixed&page-id=1%3A3&starting-point-node-id=6151%3A42";

export const navItems = [
  { label: "Home", kind: "scroll", target: "top" },
  { label: "About", kind: "scroll", target: "about" },
  { label: "Games", kind: "route", to: "/games" },
  { label: "Projects", kind: "scroll", target: "projects" },
  { label: "Websites & Apps", kind: "route", to: "/websites-apps", wide: true },
  { label: "Graphic Design", kind: "route", to: "/graphic-design", wide: true },
  { label: "Contact", kind: "scroll", target: "contact" },
] as const;

export const projectIndex = [
  { n: "01", title: "NEON Game Lab", sub: "Playable game experiments", to: "/projects/neon-game-lab" },
  { n: "02", title: "CUNY Arts redesign", sub: "Website redesign", to: "/projects/cuny-arts" },
  { n: "03", title: "Paws shelter", sub: "Website", to: "/projects/paws-shelter" },
  { n: "04", title: "NYC Landmarks", sub: "Website", to: "/projects/nyc-landmarks" },
  { n: "05", title: "RRAH", sub: "Portfolio project", to: "/projects/red-rum-art-haus" },
  { n: "06", title: "Graphic design portfolio", sub: "Graphic design", to: "/graphic-design/portfolio" },
  { n: "07", title: "BMCC Connect", sub: "App design", to: "/projects/bmcc-connect" },
  { n: "08", title: "Twine, Bitsy & Godot", sub: "Game projects", to: "/games" },
];

export const games = [
  { name: "Twine", kind: "INTERACTIVE FICTION", desc: "Choose a path through a branching story.", motif: asset("twine-motif.svg"), cover: "blue", to: "/games/twine" },
  { name: "Bitsy", kind: "PIXEL-ART GAME", desc: "Explore a small world built one tile at a time.", motif: asset("bitsy-motif.svg"), cover: "white", to: "/games/bitsy" },
  { name: "Godot", kind: "ENGINE-BASED GAME", desc: "An experiment in play built in Godot.", motif: asset("godot-motif.svg"), cover: "blue", to: "/games/godot" },
];

export type Digital = {
  tag: string; count: string; lines: [string, string]; caption: string;
  filled: boolean; to?: string; href?: string;
};

export const digital: Digital[][] = [
  [
    { tag: "WEBSITE REDESIGN", count: "01 / 06", lines: ["CUNY", "Arts"], caption: "CUNY Arts redesign", filled: true, to: "/projects/cuny-arts" },
    { tag: "WEBSITE", count: "02 / 06", lines: ["Paws", "shelter"], caption: "Paws shelter", filled: false, to: "/projects/paws-shelter" },
  ],
  [
    { tag: "WEBSITE", count: "03 / 06", lines: ["NYC", "Landmarks"], caption: "NYC Landmarks", filled: false, to: "/projects/nyc-landmarks" },
    { tag: "APP DESIGN", count: "04 / 06", lines: ["BMCC", "Connect"], caption: "BMCC Connect", filled: true, href: BMCC_URL },
  ],
  [
    { tag: "CAMPAIGN WEBSITE", count: "05 / 06", lines: ["Red Rum", "Art Haus"], caption: "Under the Skin campaign", filled: true, to: "/projects/red-rum-art-haus" },
    { tag: "GAME DESIGN WEBSITE", count: "06 / 06", lines: ["NEON", "Game Lab"], caption: "NEON Game Lab", filled: false, to: "/projects/neon-game-lab" },
  ],
];

// Websites & Apps page: identical to the home-page grid except the fifth card reads "Red Rum Art House".
export const digitalPage: Digital[][] = digital.map((row) =>
  row.map((p) => (p.count === "05 / 06" ? { ...p, lines: ["Red Rum", "Art House"] as [string, string] } : p))
);
