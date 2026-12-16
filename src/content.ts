import { asset, PAWS_URL } from "./data";

export type Related = { kicker: string; title: string; to: string };

export type FeatureBlock = { kind: "feature"; img: string; w: number; h: number; kicker: string; title: string; text: string };
export type PairBlock = { kind: "pair"; h: number; items: { img: string; kicker: string; title: string; text: string }[] };
export type Block = FeatureBlock | PairBlock;

export type Study = {
  backLabel: string;
  backTo: string;
  crumb: string;
  indexLeft: string;
  indexRight: string;
  title: string;
  subtitle: string;
  overview: string;
  tag: string;
  link: { kicker: string; label: string; href: string; sub: string; underline: boolean };
  walkKicker: string;
  walkCount: string;
  blocks: Block[];
  related: Related[];
};

const WA = { backLabel: "Back to Websites & Apps", backTo: "/websites-apps", crumb: "PORTFOLIO  /  DIGITAL DESIGN" };
const GM = { backLabel: "Back to Games", backTo: "/games", crumb: "PORTFOLIO  /  GAME PROJECTS" };

const cuny: Related = { kicker: "WEBSITE REDESIGN", title: "CUNY Arts", to: "/projects/cuny-arts" };
const nyc: Related = { kicker: "VIRTUAL TOUR WEBSITE", title: "NYC Landmarks", to: "/projects/nyc-landmarks" };
const bmcc: Related = { kicker: "MOBILE APP DESIGN", title: "BMCC Connect", to: "/projects/bmcc-connect" };
const paws: Related = { kicker: "LANDING PAGE DESIGN", title: "Paws Shelter", to: "/projects/paws-shelter" };
const rrah: Related = { kicker: "CAMPAIGN WEBSITE", title: "RedRum Art Haus", to: "/projects/red-rum-art-haus" };
const neon: Related = { kicker: "GAME DEVELOPMENT WEBSITE", title: "NEON Game Lab", to: "/projects/neon-game-lab" };
const godot: Related = { kicker: "GODOT GAME", title: "Godot Game Soda", to: "/games/godot" };
const twine: Related = { kicker: "TWINE GAME", title: "Je suis en retard", to: "/games/twine" };
const bitsy: Related = { kicker: "BITSY GAME", title: "Crystal Chase", to: "/games/bitsy" };

export const studies: Record<string, Study> = {
  "paws-shelter": {
    ...WA,
    indexLeft: "PROJECT 02", indexRight: "02 / 06", title: "Paws Shelter", subtitle: "Pet adoption landing page",
    overview: "Paws Shelter is a landing page concept for pet adoption. It introduces the shelter through photography, showcases new arrivals and available pets, and explains what to expect from the first browse to the final adoption.",
    tag: "WEBSITE DESIGN  /  DESKTOP LANDING PAGE",
    link: { kicker: "02 / ORIGINAL DESIGN", label: "Open the Paws Shelter design  ↗", href: PAWS_URL, sub: "Desktop landing page in Figma", underline: true },
    walkKicker: "03 / DESIGN WALKTHROUGH", walkCount: "04 SCREENSHOTS  /  DESKTOP",
    blocks: [
      { kind: "feature", img: asset("paws-homepage.png"), w: 752, h: 649.644, kicker: "01 / HOMEPAGE", title: "Put the pets first", text: "A photo of three dogs gives the opening its focus. The navigation keeps the shelter, available pets, and archive within easy reach." },
      { kind: "pair", h: 403.986, items: [
        { img: asset("paws-new-arrivals.png"), kicker: "02 / PET DISCOVERY", title: "Meet the new arrivals", text: "Each card pairs a pet’s photo with their name, age, and a contact prompt, so visitors can quickly decide who they’d like to learn more about." },
        { img: asset("paws-adoption-process.png"), kicker: "03 / ADOPTION PROCESS", title: "Know what comes next", text: "A five-step guide walks prospective adopters from browsing and meeting a pet to submitting an inquiry and finalizing the adoption." },
      ] },
      { kind: "feature", img: asset("paws-archive.png"), w: 752, h: 480.967, kicker: "04 / ARCHIVE", title: "A separate place for the archive", text: "A blue section sets archived pet profiles apart from the current listings. Familiar photo cards keep the browsing pattern consistent." },
    ],
    related: [cuny, nyc],
  },
  "nyc-landmarks": {
    ...WA,
    indexLeft: "PROJECT 03", indexRight: "03 / 06", title: "NYC Landmarks", subtitle: "Virtual tour website",
    overview: "NYC Landmarks is a virtual tour of six New York City destinations, from the Wonder Wheel at Coney Island to the Roosevelt Island Tramway. The site pairs photography and short introductions with dedicated pages for each landmark.",
    tag: "SITE BY HTET KYAW",
    link: { kicker: "02 / LIVE WEBSITE", label: "Visit NYC Landmarks  ↗", href: "https://htetkyaw.netlify.app/", sub: "htetkyaw.netlify.app", underline: true },
    walkKicker: "03 / WEBSITE WALKTHROUGH", walkCount: "04 SCREENSHOTS  /  DESKTOP",
    blocks: [
      { kind: "feature", img: asset("nyc-wonder-wheel.png"), w: 752, h: 526.987, kicker: "01 / FEATURED LANDMARK", title: "A closer look at Coney Island", text: "The homepage gives the Wonder Wheel a full-width feature. The photo puts the entrance sign and the structure side by side, giving the virtual tour a specific place to start." },
      { kind: "pair", h: 294.531, items: [
        { img: asset("nyc-tour-intro.png"), kicker: "02 / TOUR INTRODUCTION", title: "A clear starting point", text: "The homepage uses a blue title panel on a bright yellow background. A short introduction sets up the tour, and the header menu links to all six landmark pages." },
        { img: asset("nyc-landmark-grid.png"), kicker: "03 / LANDMARK GRID", title: "Browse at a glance", text: "The homepage grid pairs landmark photos with credits and short descriptions, making it easy to compare stops like the Staten Island Ferry and Yankee Stadium." },
      ] },
      { kind: "feature", img: asset("nyc-statue-of-liberty.png"), w: 752, h: 658.588, kicker: "04 / LANDMARK DETAIL", title: "From history to visit planning", text: "The Statue of Liberty page goes beyond the overview with historical context, a photo gallery, and links to tickets, directions, and the National Park Service." },
    ],
    related: [cuny, rrah],
  },
  "red-rum-art-haus": {
    ...WA,
    indexLeft: "PROJECT 05", indexRight: "05 / 06", title: "RedRum Art Haus", subtitle: "Under the Skin campaign",
    overview: "Under the Skin is a tattoo campaign that challenges stigma and celebrates the personal stories, memories, and choices behind the ink. The website introduces the campaign, helps visitors explore tattoo styles, and showcases the team’s artwork.",
    tag: "HTET KYAW  /  WEB DESIGN & DEVELOPMENT",
    link: { kicker: "02 / LIVE CAMPAIGN WEBSITE", label: "Visit RedRum Art Haus  ↗", href: "https://redrumarthaus.netlify.app/", sub: "redrumarthaus.netlify.app", underline: true },
    walkKicker: "03 / WEBSITE WALKTHROUGH", walkCount: "04 SCREENSHOTS  /  DESKTOP",
    blocks: [
      { kind: "feature", img: asset("rrah-opening.png"), w: 752, h: 514.389, kicker: "01 / CAMPAIGN", title: "A story before a style", text: "The opening pairs condensed display type with an upside-down portrait. The headline introduces tattoos as something people carry with them, while two clear links lead to the style guide and campaign artwork." },
      { kind: "pair", h: 252.139, items: [
        { img: asset("rrah-styles.png"), kicker: "02 / STYLE GUIDE", title: "Three ways to explore", text: "American Traditional, Cybersigilism, and Blackwork sit side by side, so visitors can compare their visual styles before opening a closer view." },
        { img: asset("rrah-artwork.png"), kicker: "03 / CAMPAIGN PROJECT", title: "Posters with a point of view", text: "The gallery puts the team’s posters and artwork in one place. Each piece opens in a detail view that credits its creator." },
      ] },
      { kind: "feature", img: asset("rrah-contact.png"), w: 752, h: 258.5, kicker: "04 / CONTACT", title: "A place to get in touch", text: "The closing section separates campaign inquiries from newsletter sign-ups. Both forms are marked as previews on the live site and don’t send submissions." },
    ],
    related: [{ kicker: "POSTERS, COLLAGE AND STUDIES", title: "Graphic design", to: "/graphic-design/portfolio" }, cuny],
  },
  "neon-game-lab": {
    ...WA,
    indexLeft: "PROJECT 06", indexRight: "06 / 06", title: "NEON Game Lab", subtitle: "Indie game development website",
    overview: "NEON Game Lab is a beginner-friendly site for making indie games. It brings together a starter guide, tutorials, and resources for Godot, Twine, and Bitsy, alongside a collection of my playable experiments.",
    tag: "SITE BY HTET ARKAR KYAW",
    link: { kicker: "02 / LIVE WEBSITE", label: "Visit NEON Game Lab  ↗", href: "https://htet-kyaw-portfolio.netlify.app/", sub: "htet-kyaw-portfolio.netlify.app", underline: false },
    walkKicker: "03 / WEBSITE WALKTHROUGH", walkCount: "04 SCREENSHOTS  /  DESKTOP",
    blocks: [
      { kind: "feature", img: asset("neon-homepage.png"), w: 752, h: 766.622, kicker: "01 / HOMEPAGE", title: "An indie arcade feel", text: "Neon green, black, and pixel-style headings set the tone. The opening gives new creators a quick sense of what they can find: tools, step-by-step guidance, and design tips." },
      { kind: "pair", h: 517.972, items: [
        { img: asset("neon-beginner-guide.png"), kicker: "02 / BEGINNER GUIDE", title: "Start with a tiny game", text: "The guide breaks the first project into three steps: choose a tool, learn the basics, and build a small game to practice." },
        { img: asset("neon-tutorials.png"), kicker: "03 / FEATURED TUTORIALS", title: "Find the right tutorial", text: "The homepage highlights separate paths for Godot, Twine, and Bitsy. Each card gives visitors a direct link to a tutorial for that tool." },
      ] },
      { kind: "feature", img: asset("neon-games.png"), w: 752, h: 623.79, kicker: "04 / PLAY MY GAMES", title: "See what the tools can make", text: "Three playable projects show different outcomes: a 3D action game in Godot, an interactive story in Twine, and the Bitsy adventure Crystal Chase. The cards link out to itch.io." },
    ],
    related: [godot, twine, bitsy],
  },
  twine: {
    ...GM,
    indexLeft: "GAME 01", indexRight: "01 / 03", title: "Je suis en retard", subtitle: "Twine · Choice-based interactive fiction",
    overview: "You wake up late for a 9:30 class. Do you hurry to school or call it a day? This branching Twine story turns a familiar morning scramble into a series of small decisions about getting to class and catching up.",
    tag: "TWINE  /  BROWSER GAME",
    link: { kicker: "02 / PLAY IN BROWSER", label: "Play on itch.io  ↗", href: "https://htetkyaw84.itch.io/je-suis-en-retard", sub: "htetkyaw84.itch.io/je-suis-en-retard", underline: false },
    walkKicker: "03 / GAMEPLAY WALKTHROUGH", walkCount: "02 SCREENSHOTS  /  BROWSER",
    blocks: [
      { kind: "feature", img: asset("twine-opening.png"), w: 752, h: 349.143, kicker: "01 / OPENING CHOICE", title: "A late start, two paths", text: "The opening passage sets up the dilemma and gives players two links: rush to school or call it a day. The selected link moves the story into a different passage." },
      { kind: "feature", img: asset("twine-commute.png"), w: 560, h: 490, kicker: "02 / COMMUTE BRANCH", title: "The commute becomes part of the story", text: "On the route to school, a transit directions screen makes the time pressure concrete. It brings a familiar New York commute into the branching narrative." },
    ],
    related: [bitsy, godot, neon],
  },
  bitsy: {
    ...GM,
    indexLeft: "GAME 02", indexRight: "02 / 03", title: "Crystal Chase", subtitle: "Bitsy · Pixel-art exploration",
    overview: "Explore a pixel-art space maze and collect the right crystals to unlock the next room. Extra crystals complicate the puzzle, and talking to robots costs some of what you’ve collected. The goal is to reach Room 6.",
    tag: "BITSY  /  BROWSER GAME",
    link: { kicker: "02 / PLAY IN BROWSER", label: "Play on itch.io  ↗", href: "https://htetkyaw84.itch.io/crystal-chase", sub: "htetkyaw84.itch.io/crystal-chase", underline: false },
    walkKicker: "03 / GAMEPLAY WALKTHROUGH", walkCount: "02 SCREENSHOTS  /  BROWSER",
    blocks: [
      { kind: "feature", img: asset("bitsy-maze.png"), w: 584, h: 584, kicker: "01 / CRYSTAL MAZE", title: "Collect with a plan", text: "Crystals line the narrow paths between walls. Not every crystal helps unlock the current door, so the player has to decide what to pick up and what to spend on robot conversations." },
      { kind: "feature", img: asset("bitsy-title.png"), w: 490, h: 490, kicker: "02 / TITLE SCREEN", title: "A minimal opening", text: "The title screen introduces the game with white pixel lettering on black. The same limited palette carries into the maze, where crystals and characters stand out against the walls." },
    ],
    related: [twine, godot, neon],
  },
  godot: {
    ...GM,
    indexLeft: "GAME 03", indexRight: "03 / 03", title: "Godot Game Soda", subtitle: "Godot · First-person 3D action",
    overview: "My first 3D game in Godot is a first-person action experiment about collecting soda cans. Players explore a bright low-poly landscape, using the keyboard to move and the mouse to look around.",
    tag: "GODOT  /  BROWSER GAME",
    link: { kicker: "02 / PLAY IN BROWSER", label: "Play on itch.io  ↗", href: "https://htetkyaw84.itch.io/godot-game-hk", sub: "htetkyaw84.itch.io/godot-game-hk", underline: false },
    walkKicker: "03 / GAMEPLAY WALKTHROUGH", walkCount: "02 SCREENSHOTS  /  BROWSER",
    blocks: [
      { kind: "feature", img: asset("godot-gameplay.png"), w: 752, h: 470, kicker: "01 / FIRST-PERSON GAMEPLAY", title: "Follow the path, find the cans", text: "A dark path cuts through the bright blocky landscape. The soda-can counter in the upper-left corner tracks how many cans the player has found." },
      { kind: "feature", img: asset("godot-menu.png"), w: 560, h: 411.25, kicker: "02 / START MENU AND CONTROLS", title: "Controls up front", text: "The start menu gives players the goal and controls before they enter the world: collect soda cans, move with WASD, look with the mouse, and use Escape to exit." },
    ],
    related: [neon, bitsy],
  },
};

export const gallery = [
  { h: 524, items: [
    { img: asset("gd-new-voices.png"), w: 324.49, ih: 500, title: "New Voices Exhibit", idx: "01", sub: "Seattle Art Museum poster study" },
    { img: asset("gd-new-voices-alt.png"), w: 311.469, ih: 500, title: "New Voices Exhibit — alternate", idx: "02", sub: "Seattle Art Museum poster study" },
  ] },
  { h: 414, items: [
    { img: asset("gd-space-collage.png"), w: 504.561, ih: 390, title: "Space collage", idx: "03", sub: "Front and back design" },
    { img: asset("gd-welcome-team.png"), w: 544, ih: 272, title: "Welcome to the Team", idx: "04", sub: "Postcard design" },
  ] },
  { h: 476, items: [
    { img: asset("gd-elements.png"), w: 349.273, ih: 452, title: "The Elements of Design", idx: "05", sub: "Color, line, mass, movement, space, texture, type, and value" },
    { img: asset("gd-principles.png"), w: 452, ih: 452, title: "The Principles of Design", idx: "06", sub: "Unity, rhythm, proportion, emphasis, economy, direction, contrast, and balance" },
  ] },
];

export const cunyImgs = { home: asset("cuny-homepage.png"), access: asset("cuny-special-access.png"), brooklyn: asset("cuny-brooklyn.png") };
export const cunyRelated: Related[] = [nyc, bmcc];
export const graphicRelated: Related[] = [rrah, cuny];
export const bmccRelated: Related[] = [cuny, { kicker: "LANDING PAGE DESIGN", title: "Paws Shelter", to: "/projects/paws-shelter" }];
export { paws };

export const bmccJourneys = [
  { title: "01 / Discover an event and RSVP", sub: "Find a transfer workshop, check the details, and save a spot.", screens: [
    { img: asset("bmcc-events.png"), label: "01  Events" },
    { img: asset("bmcc-event-details.png"), label: "02  Event details" },
    { img: asset("bmcc-rsvp.png"), label: "03  RSVP confirmation" },
  ] },
  { title: "02 / Find a student ID offer", sub: "Browse student benefits, see where they are, and check what to bring.", screens: [
    { img: asset("bmcc-benefits.png"), label: "01  Student ID benefits" },
    { img: asset("bmcc-map.png"), label: "02  Benefits map" },
    { img: asset("bmcc-offer.png"), label: "03  Offer details" },
  ] },
  { title: "03 / Ask a campus question", sub: "Open Campus Q&A, review a transfer question, and find it in the feed.", screens: [
    { img: asset("bmcc-qa.png"), label: "01  Campus Q&A" },
    { img: asset("bmcc-review-question.png"), label: "02  Review question" },
    { img: asset("bmcc-question-posted.png"), label: "03  Question posted" },
  ] },
];

