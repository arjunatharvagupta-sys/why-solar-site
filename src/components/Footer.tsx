const SOURCES = [
  { label: "NASA — solar constant & Earth radiation budget", href: "https://science.nasa.gov/earth/earths-energy-budget/" },
  { label: "NREL — solar irradiance & NSRDB", href: "https://www.nrel.gov/research/photovoltaics.html" },
  { label: "EIA — residential energy use & prices", href: "https://www.eia.gov/electricity/" },
  { label: "IRENA — renewable cost data", href: "https://www.irena.org/Data" },
];

export default function Footer() {
  return (
    <footer className="border-t border-line-soft mt-10">
      <div className="section-inner py-16 grid md:grid-cols-[1.2fr,1fr] gap-12">
        <div>
          <div className="flex items-center gap-2.5 font-display font-medium text-ink">
            <span className="inline-block size-2.5 rounded-full bg-sun shadow-[0_0_18px_rgba(242,176,44,0.8)]" />
            Why&nbsp;Solar?
          </div>
          <p className="muted text-sm mt-5 max-w-md leading-relaxed">            Not a sales page — a demonstration. Every claim on this page is grounded in public data and
            <span className="text-ink"> tested against known astronomy</span>. The examples are US-centric;
            the physics works the same everywhere.

          </p>
          <p className="dim text-xs mt-5">
            Demonstrative models with cited sources — not investment advice.{" "}
            <span className="voice">Your roof will differ.</span>
          </p>
        </div>
        <div>
          <div className="kicker mb-5">Primary sources</div>
          <ul className="space-y-3">
            {SOURCES.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm text-muted hover:text-sun-hi transition-colors"
                >
                  {s.label} ↗
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-line-soft">
        <div className="section-inner py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs dim">
          <span>Built with real solar math — see src/lib/solar.ts</span>
          <span className="voice text-sm text-muted">
            The sun sends Earth more energy in an hour than humanity uses in a year.
          </span>
        </div>
      </div>
    </footer>
  );
}
