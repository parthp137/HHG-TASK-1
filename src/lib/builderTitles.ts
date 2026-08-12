const BUILDER_TITLES = [
  "Coastal Code Wizard",
  "Beachside Ship Captain",
  "Sunset Deploy Master",
  "Palm Tree Full-Stacker",
  "Late Night Merge Surfer",
  "Goa Growth Hacker",
  "Tide & Terminal",
  "Founder of Chaos, CEO of Vibes",
  "Sandcastle Architect",
  "Bug Hunter at Dusk",
  "Coconut Water DevOps",
  "Full-Stack Beachcomber",
  "Shoreline Shipit-er",
  "Hackathon Banyan Rider",
  "Coconut Network Ninja",
  "Baywatch Backend Dev",
  "Crab Mode Debugger",
  "Seashell Systems Lead",
  "Monsoon Cloud Surfer",
  "Beach Hut CTO",
  "Kokum Kode Runner",
  "Sunburn Stack Engineer",
  "Tidepool TypeScript Surfer",
  "Cashew Shell Solidity Dev",
  "Pirate Proxy Maintainer",
  "Dolphin Watch DevOps",
  "Rum & React Native",
  "Sunset State Manager",
  "Goan Git Gud",
  "Beachside Breakpoint",
  "Siesta CI/CD",
  "Netflix & Chill Dev",
  "TracBackend Beachcomber",
  "Falconeri Framework Finisher",
  "Scamper Schema Designer",
  "Tidebringer Tailwind Tailor",
  "Banyan Branch Builder",
  "Harbor Hash Hustler",
  "Cove Commit Captain",
  "Lagoon Launch Lead",
];

let lastPicked: string | null = null;

export function pickRandomTitle(exclude?: string): string {
  const pool = exclude
    ? BUILDER_TITLES.filter((t) => t !== exclude)
    : BUILDER_TITLES;

  if (pool.length === 0) return BUILDER_TITLES[0];

  let pick: string;
  let attempts = 0;
  do {
    pick = pool[Math.floor(Math.random() * pool.length)];
    attempts++;
  } while (pick === lastPicked && attempts < 10);

  lastPicked = pick;
  return pick;
}

export { BUILDER_TITLES };
