/**
 * A demonstration rooftop array — deliberately typical, not cherry-picked.
 * Panel math: 400 W modules × 20 = 8 kW DC; ~40 m² of panel area.
 * Annual output uses NYC GHI (4.3 kWh/m²/day) with derate 0.78 (inverter,
 * temperature, soiling, orientation mix) — lands at ~11 MWh/yr.
 */
export const ROOF = {
  panels: 20,
  panelWatts: 400,
  get kW() {
    return (this.panels * this.panelWatts) / 1000;
  },
  areaM2: 40,
  /** Capacity factor of a well-sited NYC-area array ≈ 15.5%. */
  annualKWh: 11_000,
  /** US household average consumption (EIA RECS 2020: ~10,600 kWh). */
  usHomeKWh: 10_600,
  /** Annual CO₂ avoided vs grid average (EIA eGRID ≈ 0.37 kg/kWh). */
  co2Tonnes: 4.1,
};

/** Human pipeline for the animated counters: what the roof does for the home. */
export const PIPELINE = [
  { label: "panels, on one normal roof", value: ROOF.panels, format: (v: number) => `${Math.round(v)}` },
  {
    label: "of the home's electricity — every year, from its own roof",
    value: (ROOF.annualKWh / ROOF.usHomeKWh) * 100,
    format: (v: number) => `${Math.round(v)}%`,
  },
  { label: "a year of fuel bills for sunshine", value: 0, format: () => "$0" },
];
