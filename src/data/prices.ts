/**
 * Average solar PV module price, USD per watt (2024 $ where noted).
 * Sources: NREL "Solar Photovoltaic System Cost Trends" (2024 update),
 * IRENA "Renewable Power Generation Costs" series. 2026 is a market estimate.
 */
export interface PricePoint {
  year: number;
  usdPerW: number;
  note: string;
}

export const MODULE_PRICES: PricePoint[] = [
  { year: 1976, usdPerW: 106.0, note: "hand-made, terrestrial cells — lab-tech era" },
  { year: 1985, usdPerW: 11.8, note: "first utility-scale pilots; oil-crisis R&D boom" },
  { year: 1995, usdPerW: 5.4, note: "off-grid & space niche; thin-film experiments" },
  { year: 2005, usdPerW: 3.4, note: "Germany's EEG feed-in tariff kicks in" },
  { year: 2015, usdPerW: 0.60, note: "Chinese manufacturing scale; FITs spread worldwide" },
  { year: 2020, usdPerW: 0.27, note: "cheapest electricity in history, per IEA" },
  { year: 2026, usdPerW: 0.11, note: "today — cheaper than framing lumber per watt" },
];

/** For context labels: what $1 of solar electricity did over time. */
export const CHEAPNESS_MULTIPLIER = MODULE_PRICES[0].usdPerW / MODULE_PRICES[MODULE_PRICES.length - 1].usdPerW;

/** Fractions of countries where utility solar is the cheapest new power (per IRENA 2024). */
export const CHEAPEST_SOURCE_SHARE = "most";
