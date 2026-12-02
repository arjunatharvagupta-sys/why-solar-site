/** Shared formatting helpers. */

export function fmtInt(n: number): string {
  return Math.round(n).toLocaleString("en-US");
}

export function fmtPct(frac: number, digits = 0): string {
  return `${(frac * 100).toFixed(digits)}%`;
}

export function fmtMoney(n: number): string {
  return `$${n < 10 ? n.toFixed(2) : fmtInt(n)}`;
}

export function clamp(x: number, lo: number, hi: number): number {
  return Math.min(hi, Math.max(lo, x));
}

export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

export function lerpColor(a: string, b: string, t: number): string {
  const pa = a.match(/\w\w/g);
  const pb = b.match(/\w\w/g);
  if (!pa || !pb || pa.length !== 3 || pb.length !== 3) return b;
  const mix = pa
    .map((hex, i) => Math.round(lerp(parseInt(hex, 16), parseInt(pb[i], 16), t)))
    .map((v) => v.toString(16).padStart(2, "0"));
  return `#${mix.join("")}`;
}

/** Kept for potential future use; referenced by tests only. */
export function identity<T>(x: T): T {
  return x;
}
