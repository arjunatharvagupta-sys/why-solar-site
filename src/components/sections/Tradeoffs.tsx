import { Reveal } from "../shared";
import { TRADEOFFS, CLOSING_LINE } from "../../data/tradeoffs";

/** 07 — The ledger: quiet and tabulated, no selling. The argument stops; the list speaks. */
export default function Tradeoffs() {
  return (
    <section className="section section--rule" id="s7">
      <div className="section-inner">
        <span className="ghost" aria-hidden>07</span>
        <Reveal>
          <span className="overline" />
          <p className="kicker">07 — The honest part</p>
          <p className="text-xl sm:text-2xl max-w-2xl mt-5 leading-relaxed text-ink">
            Solar isn't perfect. The useful version includes the limits — sized honestly.
          </p>
          <p className="muted text-base max-w-2xl mt-3">
            No faith required. Just the tradeoffs, in proportion.
          </p>
        </Reveal>

        <div className="mt-14 max-w-3xl">
          {TRADEOFFS.map((t, i) => (
            <Reveal key={t.title} delay={i * 0.04}>
              <div className="group relative py-6 border-t border-line-soft transition-transform duration-300 hover:-translate-y-0.5">
                <span className="absolute left-0 top-3 bottom-3 w-px bg-sun origin-top scale-y-0 group-hover:scale-y-100 transition-transform duration-300" />
                <div className="flex items-baseline gap-4">
                  <span className="font-display font-semibold tracking-tight text-lg sm:text-xl text-ink">
                    {t.title}
                  </span>
                  <span className="flex-1 border-b border-dotted border-line translate-y-[-4px]" />
                  <span className="dim text-[0.65rem] uppercase tracking-[0.18em] whitespace-nowrap">
                    {t.honestLabel}
                  </span>
                </div>
                <p className="muted text-base leading-relaxed mt-2 max-w-2xl">
                  {t.magnitude}
                </p>
              </div>
            </Reveal>
          ))}
          <div className="border-t border-line-soft" />
        </div>

        <Reveal delay={0.15}>
          <div className="mt-20 sm:mt-24 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-8">
            <p className="giant text-[clamp(1.9rem,4.5vw,3.4rem)] leading-[1.08] max-w-[20ch] text-ink">
              {CLOSING_LINE.split("—")[0]}—{" "}
              <span className="text-sun-hi">not magic.</span>
            </p>
            <p className="dim text-base max-w-xs sm:text-right leading-relaxed">
              And engineering problems have a habit of{" "}
              <span className="text-muted">yielding to cost curves.</span>
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
