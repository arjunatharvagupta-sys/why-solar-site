# Why Solar?

A premium, evidence-first single-page site that answers *"Is solar actually worth it?"*
with real data, visual explanations, and interactive physics — no forms, no accounts,
no hand-waving.

## The argument (8 sections + a live finale)

1. **It's everywhere** — US irradiance map (Albers projection, real NREL averages), hover cities, live sun altitude
2. **Solar got ridiculously cheap** — 1976→2026 module price collapse (NREL/IRENA data)
3. **Your roof is an energy generator** — scroll-driven panel installation, 20 panels → 8 kW → ~11 MWh/yr
4. **What happens to the electricity?** — animated day/night energy flow (sun → panels → inverter → house ↔ grid)
5. **Solar + batteries** — scrubbable 24-hour house simulation with battery state of charge
6. **The grid needs solar** — the duck curve, with a solar on/off toggle
7. **What about cloudy days?** — irradiance by sky condition; clouds are a dimmer switch, not an off switch
8. **Solar isn't perfect** — the honest ledger: manufacturing, intermittency, storage, land, transmission, recycling, roof fit

**Finale — "How much solar is hitting Earth right now?"** A live canvas globe with the
*real* day/night terminator computed from solar declination and hour angle at this exact
moment. Zoom Earth → United States → NYC → one roof, with live power figures at every
scale, plus a scrubber to move the sun through the day.

## Physics you can trust

All solar math lives in `src/lib/solar.ts` — self-contained, no astronomy dependency —
and is pinned by unit tests against known references (equinoxes, solstices, midnight
sun, equation-of-time extrema, terminator geometry):

```bash
npm test        # 34 physics/math tests
npm run dev     # local dev server
npm run build   # → a single self-contained dist/index.html
```

Stack: **Vite + React 19 + TypeScript + Tailwind 4 + Motion**, canvas for the globe,
d3-geo + us-atlas for the map. Numbers are US-centric because the data is public;
the physics works the same everywhere. Sources cited in the footer
(NASA · NREL · EIA · IRENA · CAISO). Demonstrative models — not investment advice.
