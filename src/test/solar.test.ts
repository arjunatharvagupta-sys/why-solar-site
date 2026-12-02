/**
 * Solar ephemeris tests against external reference values.
 * Tolerances ~0.05° allow for the low-precision model vs almanac values.
 */
import { describe, expect, it } from "vitest";
import {
  declinationDeg,
  subsolarPoint,
  sunPosition,
  terminatorLatitudeAt,
  fluxTop,
  fluxClearSky,
  isDaylight,
  equationOfTimeMinutes,
  sunDistanceFactor,
  sunDirEarthFixed,
  ZOOM_STAGES,
} from "../lib/solar";

describe("declination", () => {
  it("is ~0° at the March equinox (2024-03-20 03:06 UTC)", () => {
    const t = Date.UTC(2024, 2, 20, 3, 6);
    expect(Math.abs(declinationDeg(t))).toBeLessThan(0.05);
  });

  it("is +23.44° at the June solstice (2024-06-20 20:51 UTC)", () => {
    const t = Date.UTC(2024, 5, 20, 20, 51);
    expect(declinationDeg(t)).toBeCloseTo(23.44, 1);
  });

  it("is −23.44° at the December solstice (2024-12-21 09:21 UTC)", () => {
    const t = Date.UTC(2024, 11, 21, 9, 21);
    expect(declinationDeg(t)).toBeCloseTo(-23.44, 1);
  });

  it("peaks within ±23.44° over a year of daily samples", () => {
    const start = Date.UTC(2025, 0, 1);
    let min = 90;
    let max = -90;
    for (let i = 0; i < 365; i++) {
      const d = declinationDeg(start + i * 86_400_000);
      min = Math.min(min, d);
      max = Math.max(max, d);
    }
    expect(max).toBeGreaterThan(23.3);
    expect(max).toBeLessThan(23.6);
    expect(min).toBeGreaterThan(-23.6);
    expect(min).toBeLessThan(-23.3);
  });
});

describe("subsolarPoint", () => {
  it("subsolar longitude ≈ 0 near Greenwich noon", () => {
    // 2024-06-20 12:00 UTC: sun should be almost overhead lon 0 (minus EoT ≈ −1.5 min).
    const t = Date.UTC(2024, 5, 20, 12, 0);
    const { latDeg, lonDeg } = subsolarPoint(t);
    expect(latDeg).toBeCloseTo(23.4, 1);
    expect(Math.abs(lonDeg)).toBeLessThan(1.5);
  });

  it("moves west ~15°/hour at a fixed instant-of-day", () => {
    const noon = Date.UTC(2024, 5, 20, 12, 0);
    const a = subsolarPoint(noon).lonDeg;
    const b = subsolarPoint(noon + 3_600_000).lonDeg;
    const delta = ((b - a + 540) % 360) - 180;
    expect(delta).toBeCloseTo(-15, 0);
  });
});

describe("sunPosition", () => {
  it("sun is near zenith at the subsolar point", () => {
    const t = Date.UTC(2024, 5, 20, 12, 0);
    const { latDeg, lonDeg } = subsolarPoint(t);
    const { altitudeDeg } = sunPosition(t, latDeg, lonDeg);
    expect(altitudeDeg).toBeGreaterThan(89.5);
  });

  it("noon at Greenwich in June: altitude = 90 − |lat − dec|", () => {
    const t = Date.UTC(2024, 5, 20, 12, 0);
    const { altitudeDeg } = sunPosition(t, 40.71, 0);
    const expected = 90 - Math.abs(40.71 - 23.44);
    expect(altitudeDeg).toBeCloseTo(expected, 0);
  });

  it("midnight sun above horizon at lat 78° in July", () => {
    const t = Date.UTC(2024, 6, 15, 0, 0);
    const { altitudeDeg } = sunPosition(t, 78.2, 15.6); // Svalbard
    expect(altitudeDeg).toBeGreaterThan(0);
  });

  it("polar night: sun below horizon at lat 78° in December", () => {
    const t = Date.UTC(2024, 11, 15, 12, 0);
    const { altitudeDeg } = sunPosition(t, 78.2, 15.6);
    expect(altitudeDeg).toBeLessThan(0);
  });

  it("azimuth ≈ 180° (south) at northern-hemisphere solar noon", () => {
    const t = Date.UTC(2024, 5, 20, 12, 0);
    const { azimuthDeg } = sunPosition(t, 40.71, 0);
    expect(Math.abs(azimuthDeg - 180)).toBeLessThan(2);
  });
});

describe("terminator", () => {
  it("terminator latitude at the subsolar meridian equals ±90/dec edge", () => {
    const t = Date.UTC(2024, 5, 20, 12, 0);
    const { lonDeg } = subsolarPoint(t);
    // At the subsolar meridian, the terminator is at lat where |lat|+? → arctan(−1/tan dec) far pole.
    const lat = terminatorLatitudeAt(t, lonDeg);
    expect(Math.abs(lat)).toBeGreaterThan(66.5);
  });

  it("terminator crosses the equator 90° in hour angle from the subsolar meridian", () => {
    const t = Date.UTC(2024, 5, 20, 12, 0);
    const { lonDeg } = subsolarPoint(t);
    const lat = terminatorLatitudeAt(t, lonDeg + 90);
    expect(Math.abs(lat)).toBeLessThan(0.5);
  });

  it("isDaylight matches sun altitude sign at sample cities", () => {
    const cases: Array<[number, number]> = [
      [40.71, -74.0], // NYC
      [51.5, -0.12], // London
      [-33.87, 151.2], // Sydney
      [64.15, -21.94], // Reykjavík
    ];
    // Sample every 4 h across 8 days.
    for (let d = 0; d < 8; d++) {
      for (let h = 0; h < 24; h += 4) {
        const t = Date.UTC(2024, 8, 10 + d, h);
        for (const [lat, lon] of cases) {
          const { altitudeDeg } = sunPosition(t, lat, lon);
          expect(isDaylight(t, lat, lon)).toBe(altitudeDeg > 0);
        }
      }
    }
  });
});

describe("irradiance", () => {
  it("is 0 at night", () => {
    const t = Date.UTC(2024, 5, 20, 0, 30);
    expect(fluxTop(t, 40.71, -74)).toBe(0);
    expect(fluxClearSky(t, 40.71, -74)).toBe(0);
  });

  it("never exceeds the solar constant", () => {
    const start = Date.UTC(2024, 5, 20);
    for (let h = 0; h < 24; h += 0.5) {
      const f = fluxTop(start + h * 3_600_000, 23.4, -30);
      expect(f).toBeLessThanOrEqual(1361 * 1.04);
    }
  });

  it("noon June NYC clear-sky is ~800–1000 W/m²", () => {
    const t = Date.UTC(2024, 5, 20, 17, 0); // solar noon NYC (UTC−4 + EoT)
    const f = fluxClearSky(t, 40.71, -74);
    expect(f).toBeGreaterThan(750);
    expect(f).toBeLessThan(1050);
  });

  it("distance factor peaks in early January ~+3.4%", () => {
    const t = Date.UTC(2024, 0, 3);
    expect(sunDistanceFactor(t)).toBeCloseTo(1.033, 2);
    const july = Date.UTC(2024, 6, 5);
    expect(sunDistanceFactor(july)).toBeLessThan(0.97);
  });
});

describe("equation of time", () => {
  it("is ~0 near April 15, June 13, Sept 1, Dec 25", () => {
    for (const [m, d] of [
      [3, 15],
      [5, 13],
      [8, 1],
      [11, 25],
    ] as const) {
      const t = Date.UTC(2024, m, d, 12);
      expect(Math.abs(equationOfTimeMinutes(t))).toBeLessThan(1);
    }
  });

  it("reaches ~+16 min around Nov 3 and ~−14 min around Feb 11", () => {
    expect(equationOfTimeMinutes(Date.UTC(2024, 10, 3, 12))).toBeCloseTo(16.4, 0);
    expect(equationOfTimeMinutes(Date.UTC(2024, 1, 11, 12))).toBeCloseTo(-14.2, 0);
  });
});

describe("vector geometry", () => {
  it("sun direction is a unit vector", () => {
    for (let h = 0; h < 24; h += 6) {
      const s = sunDirEarthFixed(Date.UTC(2024, 8, 15, h));
      const len = Math.hypot(s.x, s.y, s.z);
      expect(len).toBeCloseTo(1, 9);
    }
  });

  it("subsolar point lies along the sun direction", () => {
    const t = Date.UTC(2024, 11, 21, 9, 21);
    const s = sunDirEarthFixed(t);
    const p = subsolarPoint(t);
    const v = {
      x: Math.cos((p.latDeg * Math.PI) / 180) * Math.cos((p.lonDeg * Math.PI) / 180),
      y: Math.cos((p.latDeg * Math.PI) / 180) * Math.sin((p.lonDeg * Math.PI) / 180),
      z: Math.sin((p.latDeg * Math.PI) / 180),
    };
    expect(v.x * s.x + v.y * s.y + v.z * s.z).toBeCloseTo(1, 6);
  });
});

describe("zoom stages", () => {
  it("areas are ordered largest → smallest", () => {
    const areas = ZOOM_STAGES.map((s) => s.areaM2);
    for (let i = 0; i < areas.length - 1; i++) {
      expect(areas[i]).toBeGreaterThan(areas[i + 1]);
    }
  });

  it("Earth cross-section is ~1.276×10¹⁴ m²", () => {
    expect(ZOOM_STAGES[0].areaM2 / 1e14).toBeCloseTo(1.2752, 3);
  });
});
