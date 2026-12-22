export const WORLD_RETURN_EVENT = "mind-return-to-world";
export const WORLD_RETURN_DURATION_MS = 1800;

// Keep the menu, clickable planets and return destinations in the same order.
export const worlds = [
  { world: "about", label: "About", href: "/about", description: "A little about me", depth: -1, progress: 3.4 },
  { world: "contact", label: "Contact", href: "/contact", description: "Leave me a note", depth: -56, progress: 10.6 },
  { world: "why", label: "Why", href: "/why", description: "What moves me", depth: -111, progress: 17.475 },
  { world: "threads", label: "Threads", href: "/blogs", description: "Thoughts taking shape", depth: -166, progress: 24.35 },
] as const;

export type World = typeof worlds[number]["world"];

export function worldReturn(hash: string) {
  return worlds.find(({ world }) => hash === `#${world}-world`) ?? null;
}
