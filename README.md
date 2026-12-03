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

## Run it

Node 18+ is required.

```bash
npm install
npm run dev        # local dev server
npm test           # 34 physics/math unit tests
npm run build      # → a single self-contained dist/index.html
npm run typecheck  # tsc -b
```

The build is a single static file: no server, no environment variables, no API keys. Drop `dist/index.html` on any host and it works.

## Physics you can trust

All solar math lives in `src/lib/solar.ts` — self-contained, no astronomy dependency —
and is pinned by unit tests against known references (equinoxes, solstices, midnight
sun, equation-of-time extrema, terminator geometry):

```bash
npm test        # 34 physics/math tests
```

Stack: **Vite + React 19 + TypeScript + Tailwind 4 + Motion**, canvas for the globe,
d3-geo + us-atlas for the map. Numbers are US-centric because the data is public;
the physics works the same everywhere. Sources cited in the footer
(NASA · NREL · EIA · IRENA · CAISO). Demonstrative models — not investment advice.

## Project structure

```
src/
  App.tsx                    the page: section order and scroll orchestration
  components/
    Hero.tsx                 opening statement and live numbers
    Statements.tsx           the numbered argument blocks
    sections/Tradeoffs.tsx   the honest ledger (section 8)
    Footer.tsx               sources and caveats
    shared.tsx               small primitives shared across sections
  data/
    houseProfile.ts          the reference house the numbers are computed for
    prices.ts                module and system price series (NREL/IRENA)
    tradeoffs.ts             the cost/benefit entries in the final section
  lib/
    solar.ts                 irradiance, sun position, terminator, energy yield
    power.ts                 panel count → kW → kWh/yr, battery state of charge
    format.ts                number and unit formatting
  test/
    solar.test.ts            physics pinned against reference dates
    power.test.ts            energy and battery arithmetic
```

The rule the project follows: **every number on screen comes from `src/data` or `src/lib`**. Nothing is typed into JSX, so a price update or a physics fix propagates everywhere at once — and the tests tell you if a change moved a figure it shouldn't have.

## Design notes

- **Evidence first.** Every claim is either a cited public dataset or an interactive you can drive yourself.
- **One asset, total.** The build inlines everything into a single HTML file, including fonts, so the page loads as one request and works from a USB stick.
- **The honesty section is not a disclaimer.** Section 8 exists because a case that omits manufacturing, storage and land use isn't a case — it's an advert.

## Credits

Data: NASA, NREL, EIA, IRENA, CAISO. Map geometry: `us-atlas` / TopoJSON. Fonts: Inter, Newsreader, Space Grotesk (SIL OFL). Demonstrative models — not investment advice.
