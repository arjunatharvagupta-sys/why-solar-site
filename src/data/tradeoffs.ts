/**
 * The honest ledger. Every claim sourced; nothing hand-waved.
 */
export interface Tradeoff {
  icon: string;
  title: string;
  problem: string;
  magnitude: string;
  status: "solved-ish" | "improving" | "open";
  /** One short human status word shown on the simplified page. */
  honestLabel: string;
}

export const TRADEOFFS: Tradeoff[] = [
  {
    icon: "🏭",
    title: "Manufacturing",
    honestLabel: "paid back",
    problem: "Panels are energy- and carbon-intensive to make.",
    magnitude: "The panels pay back the energy to make them within 1–2½ years of their ~30-year life.",
    status: "solved-ish",
  },
  {
    icon: "🛰️",
    title: "Intermittency",
    honestLabel: "closing",
    problem: "Night happens. Clouds happen. Winter happens.",
    magnitude: "A coal or nuclear plant runs around the clock; a panel works sun-up to sundown. Batteries close the gap.",
    status: "improving",
  },
  {
    icon: "🔋",
    title: "Storage costs",
    honestLabel: "closing",
    problem: "Batteries to shift solar into the evening aren't free.",
    magnitude: "Battery prices have fallen ~90% since 2010 — the gap is closing fast.",
    status: "improving",
  },
  {
    icon: "🗺️",
    title: "Land use",
    honestLabel: "softening",
    problem: "Utility solar needs far more land per unit of energy than gas or nuclear.",
    magnitude: "Rooftops, parking lots and dual-use farmland soften this a lot.",
    status: "improving",
  },
  {
    icon: "🗼",
    title: "Transmission",
    honestLabel: "the slow one",
    problem: "Best sun is often far from cities; lines take a decade to approve.",
    magnitude: "Real projects today wait years just to connect to the grid.",
    status: "open",
  },
  {
    icon: "♻️",
    title: "Recycling",
    honestLabel: "the slow one",
    problem: "Panels last ~30 years; recycling infrastructure is immature.",
    magnitude: "Most of a panel is glass and aluminum — easy to recycle. Making it economical is the open part.",
    status: "open",
  },
  {
    icon: "🏠",
    title: "Not every roof",
    honestLabel: "the exception",
    problem: "Shade, orientation, age, or renting can rule solar out.",
    magnitude: "Roughly a third of American roofs can't host panels today — community solar is the work-around.",
    status: "open",
  },
];

export const CLOSING_LINE = "Solar has problems. They're engineering problems — not magic.";
