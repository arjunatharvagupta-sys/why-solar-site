/**
 * Power/energy math and unit formatting.
 * Everything here is honest arithmetic over real constants.
 */
import { SOLAR_CONSTANT_W_M2 } from "./solar";

export const EARTH_RADIUS_M = 6.371e6;
/** Cross-section Earth presents to the sun: π R². */
export const EARTH_CROSS_SECTION_M2 = Math.PI * EARTH_RADIUS_M * EARTH_RADIUS_M;

/** Total sunlight intercepted by Earth at any instant (W). ≈ 1.73 × 10^17 W. */
export const EARTH_INTERCEPT_W = SOLAR_CONSTANT_W_M2 * EARTH_CROSS_SECTION_M2;

/** Primary energy humanity used in 2024, converted to average watts (EIA ≈ 620 EJ/yr). */
export const HUMANITY_AVG_W = 620e18 / (365.25 * 24 * 3600);

/** Ratio: sunlight intercepted in 1 h ÷ humanity's yearly average use. */
export const HERO_HOURS_RATIO = (EARTH_INTERCEPT_W * 3600) / (HUMANITY_AVG_W * 365.25 * 24 * 3600);

/** Ratio of intercepted sunlight POWER to humanity's average POWER draw (~8,850×). */
export const POWER_RATIO = EARTH_INTERCEPT_W / HUMANITY_AVG_W;

const PWR: Array<[number, string]> = [
  [1e15, "PW"],
  [1e12, "TW"],
  [1e9, "GW"],
  [1e6, "MW"],
  [1e3, "kW"],
  [1, "W"],
];

const EN: Array<[number, string]> = [
  [1e12, "TWh"],
  [1e9, "GWh"],
  [1e6, "MWh"],
  [1e3, "kWh"],
  [1, "Wh"],
];

/** Format watts into readable units (W → kW → MW → GW → TW → PW). */
export function fmtPower(w: number): string {
  for (const [f, u] of PWR) {
    if (w >= f) {
      const v = w / f;
      return `${v >= 100 ? Math.round(v).toLocaleString("en-US") : v.toFixed(1)} ${u}`;
    }
  }
  return `${w.toFixed(2)} W`;
}

/** Format watt-hours into readable units (Wh → kWh → MWh → GWh → TWh). */
export function fmtEnergy(wh: number): string {
  for (const [f, u] of EN) {
    if (wh >= f) {
      const v = wh / f;
      return `${v >= 100 ? Math.round(v).toLocaleString("en-US") : v.toFixed(1)} ${u}`;
    }
  }
  return `${wh.toFixed(1)} Wh`;
}

/** "1.7×10¹⁷ W"-style scientific label for the big counters. */
export function fmtScientific(w: number): string {
  const exp = Math.floor(Math.log10(w));
  const mant = w / 10 ** exp;
  const sup = String(exp)
    .split("")
    .map((c) => "⁰¹²³⁴⁵⁶⁷⁸⁹"[Number(c)] ?? c)
    .join("");
  return `${mant.toFixed(1)}×10${sup} W`;
}
