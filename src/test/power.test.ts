import { describe, expect, it } from "vitest";
import {
  EARTH_INTERCEPT_W,
  HERO_HOURS_RATIO,
  HUMANITY_AVG_W,
  POWER_RATIO,
  fmtPower,
  fmtEnergy,
  fmtScientific,
} from "../lib/power";
import { SOLAR_CONSTANT_W_M2 } from "../lib/solar";
import { clamp, lerp, lerpColor, fmtInt, fmtPct, fmtMoney } from "../lib/format";

describe("hero claim arithmetic", () => {
  it("Earth intercepts ≈ 1.73×10¹⁷ W", () => {
    // 1361 W/m² × π R² with R = 6.371e6 m
    expect(EARTH_INTERCEPT_W / 1e17).toBeCloseTo(1.734, 2);
  });

  it("humanity's average draw is ~19.6 TW (620 EJ/yr)", () => {
    expect(HUMANITY_AVG_W / 1e12).toBeCloseTo(19.6, 1);
  });

  it("ONE HOUR of sunlight ≥ humanity's YEARLY use (claim holds today)", () => {
    // At 2026 consumption (~630 EJ/yr) this ratio has shrunk to ≈1.0× — the
    // claim is still literally true, but the margin is now thin.
    expect(HERO_HOURS_RATIO).toBeGreaterThanOrEqual(1);
  });

  it("intercepted sunlight POWER exceeds humanity's draw ~8,850×", () => {
    expect(POWER_RATIO).toBeGreaterThan(8000);
    expect(POWER_RATIO).toBeLessThan(9500);
  });

  it("solar constant is the NASA value", () => {
    expect(SOLAR_CONSTANT_W_M2).toBe(1361);
  });
});

describe("formatters", () => {
  it("fmtPower scales units", () => {
    expect(fmtPower(1.734e17)).toMatch(/173 PW/);
    expect(fmtPower(2.5e12)).toMatch(/2\.5 TW/);
    expect(fmtPower(8e3)).toMatch(/8\.0 kW/);
    expect(fmtPower(1361)).toMatch(/1\.4 kW/);
    expect(fmtPower(500)).toMatch(/500 W/);
  });

  it("fmtPower rounds values ≥ 100 to integers", () => {
    expect(fmtPower(1.734e17)).toMatch(/173 PW/);
    expect(fmtPower(173.5e15)).toMatch(/174 PW/);
  });

  it("fmtEnergy scales units", () => {
    expect(fmtEnergy(11_000)).toMatch(/11\.0 kWh/);
    expect(fmtEnergy(11_000_000)).toMatch(/11\.0 MWh/);
    expect(fmtEnergy(500)).toMatch(/500 Wh/);
  });

  it("fmtScientific produces superscript exponents", () => {
    const s = fmtScientific(1.734e17);
    expect(s).toMatch(/^1\.7×10¹⁷ W$/);
  });

  it("format lib helpers", () => {
    expect(fmtInt(11000)).toBe("11,000");
    expect(fmtPct(0.75)).toBe("75%");
    expect(fmtMoney(0.11)).toBe("$0.11");
    expect(clamp(5, 0, 1)).toBe(1);
    expect(lerp(0, 10, 0.5)).toBe(5);
    expect(lerpColor("#000000", "#ffffff", 0.5)).toBe("#808080");
  });
});
