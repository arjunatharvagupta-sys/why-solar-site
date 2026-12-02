/**
 * Real solar-position physics, self-contained.
 *
 * Low-precision solar ephemeris (valid to ~0.01°, more than enough for
 * visualization): mean longitude & anomaly, ecliptic longitude, declination,
 * right ascension, Greenwich mean sidereal time. Standard formulas, see e.g.
 * USNO Astronomical Almanac / Wikipedia "Position of the Sun".
 *
 * Conventions:
 *  - Unix milliseconds in, degrees out unless a name says Rad.
 *  - Latitude north-positive, longitude east-positive, wrapped to (-180,180].
 *  - Azimuth measured from north, increasing clockwise (compass convention).
 */

/** Solar constant: mean irradiance at top of atmosphere, W/m² (NASA). */
export const SOLAR_CONSTANT_W_M2 = 1361;

/** Fraction of direct beam reaching the ground under a clear sky (simple model). */
export const CLEAR_SKY_TRANSMISSION = 0.75;

/** Earth's axial tilt (deg). */
export const OBLIQUITY_DEG = 23.439;

/** Earth's orbital eccentricity. */
export const EARTH_ECCENTRICITY = 0.01671;

const RAD = Math.PI / 180;
const DEG = 180 / Math.PI;
const dayMs = 86_400_000;
/** J2000 epoch: 2000-01-01T12:00:00Z, in unix ms. */
const J2000_UNIX = Date.UTC(2000, 0, 1, 12);

const sinD = (d: number) => Math.sin(d * RAD);
const cosD = (d: number) => Math.cos(d * RAD);

export function wrap360(d: number): number {
  return ((d % 360) + 360) % 360;
}

export function wrap180(d: number): number {
  return wrap360(d + 180) - 180;
}

/** Days (with fraction) since the J2000 epoch. */
export function daysSinceJ2000(tMs: number): number {
  return (tMs - J2000_UNIX) / dayMs;
}

/** Mean longitude of the sun (deg). */
export function meanLongitudeDeg(n: number): number {
  return wrap360(280.460 + 0.9856474 * n);
}

/** Mean anomaly of the sun's apparent orbit (deg). */
export function meanAnomalyDeg(n: number): number {
  return wrap360(357.528 + 0.9856003 * n);
}

/** Apparent ecliptic longitude of the sun (deg). */
export function eclipticLongitudeDeg(n: number): number {
  const l = meanLongitudeDeg(n);
  const g = meanAnomalyDeg(n);
  return l + 1.915 * sinD(g) + 0.02 * sinD(2 * g);
}

/** Obliquity of the ecliptic (deg), slowly decreasing. */
export function obliquityDeg(n: number): number {
  return OBLIQUITY_DEG - 0.0000004 * n;
}

/** Sun's declination (deg): angle above the celestial equator. */
export function declinationDeg(tMs: number): number {
  const n = daysSinceJ2000(tMs);
  const eps = obliquityDeg(n);
  const lambda = eclipticLongitudeDeg(n);
  return Math.asin(sinD(eps) * sinD(lambda)) * DEG;
}

/** Sun's right ascension (deg, wrapped 0–360). */
export function rightAscensionDeg(tMs: number): number {
  const n = daysSinceJ2000(tMs);
  const eps = obliquityDeg(n);
  const lambda = eclipticLongitudeDeg(n);
  const ra = Math.atan2(cosD(eps) * sinD(lambda), cosD(lambda)) * DEG;
  return wrap360(ra);
}

/** Greenwich mean sidereal time (deg, wrapped 0–360). */
export function gmstDeg(tMs: number): number {
  const n = daysSinceJ2000(tMs);
  return wrap360(280.46061837 + 360.98564736629 * n);
}

/** Equation of time in minutes: apparent solar time − mean solar time. */
export function equationOfTimeMinutes(tMs: number): number {
  const n = daysSinceJ2000(tMs);
  const l = meanLongitudeDeg(n);
  const a = rightAscensionDeg(tMs);
  // 4 minutes per degree; wrap the difference first.
  return 4 * wrap180(l - 0.0057183 - a);
}

/** (a/r)² where r is Earth–Sun distance: flux multiplier vs the annual mean. */
export function sunDistanceFactor(tMs: number): number {
  const g = meanAnomalyDeg(daysSinceJ2000(tMs)) * RAD;
  const e = EARTH_ECCENTRICITY;
  const rOverA = (1 - e * e) / (1 + e * Math.cos(g));
  return 1 / (rOverA * rOverA);
}

/** The point on Earth where the sun is directly overhead right now. */
export function subsolarPoint(tMs: number): { latDeg: number; lonDeg: number } {
  const latDeg = declinationDeg(tMs);
  const lonDeg = wrap180(rightAscensionDeg(tMs) - gmstDeg(tMs));
  return { latDeg, lonDeg };
}

export interface SunPosition {
  /** Degrees above the horizon (can be negative). */
  altitudeDeg: number;
  /** Degrees clockwise from north. */
  azimuthDeg: number;
  declinationDeg: number;
  /** Local hour angle (deg, −180..180). */
  hourAngleDeg: number;
}

/** Sun position as seen from a location (degrees). */
export function sunPosition(tMs: number, latDeg: number, lonDeg: number): SunPosition {
  const dec = declinationDeg(tMs);
  const h = wrap180(gmstDeg(tMs) + lonDeg - rightAscensionDeg(tMs));
  const sinAlt = sinD(latDeg) * sinD(dec) + cosD(latDeg) * cosD(dec) * cosD(h);
  const altitudeDeg = Math.asin(Math.max(-1, Math.min(1, sinAlt))) * DEG;
  // From south, westward-positive (standard), then rotate to from-north.
  const azS = Math.atan2(sinD(h), cosD(h) * sinD(latDeg) - Math.tan(dec * RAD) * cosD(latDeg)) * DEG;
  const azimuthDeg = wrap360(azS + 180);
  return { altitudeDeg, azimuthDeg, declinationDeg: dec, hourAngleDeg: h };
}

/**
 * Direct-beam irradiance at the top of atmosphere on a horizontal surface, W/m².
 * Zero below the horizon (allowing −0.833° for refraction & solar disc radius).
 */
export function fluxTop(tMs: number, latDeg: number, lonDeg: number): number {
  const { altitudeDeg } = sunPosition(tMs, latDeg, lonDeg);
  if (altitudeDeg <= -0.833) return 0;
  return Math.max(0, SOLAR_CONSTANT_W_M2 * sunDistanceFactor(tMs) * sinD(altitudeDeg));
}

/** Estimated clear-sky ground-level direct irradiance (W/m²). */
export function fluxClearSky(tMs: number, latDeg: number, lonDeg: number): number {
  return fluxTop(tMs, latDeg, lonDeg) * CLEAR_SKY_TRANSMISSION;
}

/** Unit vector from Earth's center toward the sun, in Earth-fixed frame. */
export function sunDirEarthFixed(tMs: number): { x: number; y: number; z: number } {
  const { latDeg, lonDeg } = subsolarPoint(tMs);
  return { x: cosD(latDeg) * cosD(lonDeg), y: cosD(latDeg) * sinD(lonDeg), z: sinD(latDeg) };
}

/** Is a location on the dayside right now? (dot product test, no refraction) */
export function isDaylight(tMs: number, latDeg: number, lonDeg: number): boolean {
  const s = sunDirEarthFixed(tMs);
  const p = { x: cosD(latDeg) * cosD(lonDeg), y: cosD(latDeg) * sinD(lonDeg), z: sinD(latDeg) };
  return p.x * s.x + p.y * s.y + p.z * s.z > 0;
}

/** Latitude where the terminator crosses a given longitude (deg), or null near equinox. */
export function terminatorLatitudeAt(tMs: number, lonDeg: number): number {
  const dec = declinationDeg(tMs);
  const { lonDeg: sunLon } = subsolarPoint(tMs);
  // Hour angle relative to the subsolar meridian:
  const h = wrap180(lonDeg - sunLon);
  // cos H = −tan(lat)·tan(dec)  →  lat = atan(−cos H / tan dec)
  return Math.atan(-Math.cos(h * RAD) / Math.tan(dec * RAD)) * DEG;
}

/** One zoom-stage scene: what we compute power for at each zoom level. */
export interface ZoomStage {
  id: "earth" | "us" | "nyc" | "roof";
  label: string;
  detail: string;
  /** Collecting area in m² (Earth: cross-section; US/NYC: area; roof: panels). */
  areaM2: number;
  /** Displayable area string for the overlay card. */
  areaLabel: string;
  /** Coordinates used for the sun-angle look (US/NYC/roof). */
  latDeg?: number;
  lonDeg?: number;
}

export const ZOOM_STAGES: ZoomStage[] = [
  {
    id: "earth",
    label: "Earth",
    detail: "the whole planet's catch of sunshine — every second",
    areaM2: Math.PI * 6.371e6 * 6.371e6,
    areaLabel: "the sun-facing side of Earth",
  },
  {
    id: "us",
    label: "United States",
    detail: "the lower 48 — under 2% of the planet",
    areaM2: 8.08e12,
    areaLabel: "the lower 48 states",
    latDeg: 39.5,
    lonDeg: -98.35,
  },
  {
    id: "nyc",
    label: "New York City",
    detail: "every rooftop, street, and park in the five boroughs",
    areaM2: 7.78e8,
    areaLabel: "the five boroughs",
    latDeg: 40.7128,
    lonDeg: -74.006,
  },
  {
    id: "roof",
    label: "One house",
    detail: "one house — twenty panels",
    areaM2: 40,
    areaLabel: "one roof",
    latDeg: 40.7128,
    lonDeg: -74.006,
  },
];
