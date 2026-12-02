import { motion, useReducedMotion } from "motion/react";
import { Reveal } from "./shared";
import { MODULE_PRICES } from "../data/prices";
import { ROOF } from "../data/houseProfile";

/**
 * The keynote core. Every screen gets its own composition, and every screen
 * is scannable: short lines, white lead sentences, details in small gray.
 */

const pct = Math.round((ROOF.annualKWh / ROOF.usHomeKWh) * 100);

/** The short version — four lines a skimmer can read in fifteen seconds. */
function ShortVersion() {
  const lines = [
    <>Sunlight arrives on your roof, free, every morning.</>,
    <>
      Panels cost <b className="text-ink font-semibold">964× less</b> than in 1976.
    </>,
    <>
      A normal roof can cover <b className="text-ink font-semibold">100% of a home's
      electricity</b> for the whole year.
    </>,
    <>
      Night and clouds don't break it — the meter evens out, clouds just dim it.
    </>,
  ];
  return (
    <section className="section section--tight section--rule" id="short">
      <div className="section-inner">
        <Reveal>
          <span className="overline" />
          <p className="kicker">The short version</p>
        </Reveal>
        <div className="mt-10 max-w-3xl">
          {lines.map((l, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <div className="flex items-baseline gap-6 py-5 border-t border-line-soft">
                <span className="stat-num text-2xl w-9 shrink-0">{i + 1}</span>
                <p className="text-lg sm:text-xl leading-relaxed">{l}</p>
              </div>
            </Reveal>
          ))}
          <div className="border-t border-line-soft" />
        </div>
        <Reveal delay={0.35}>
          <p className="dim text-base mt-7">
            The rest of this page is the proof — about two minutes.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/** 01 — Size is the argument: a whisper answered by a shout. */
function FreeFuel() {
  return (
    <section className="section section--air section--rule" id="s1">
      <div className="section-inner">
        <span className="ghost" aria-hidden>01</span>
        <Reveal>
          <span className="overline" />
          <p className="kicker">01 — The fuel</p>
          <p className="text-xl sm:text-2xl max-w-2xl mt-5 leading-relaxed">
            Every other energy source has to be{" "}
            <b className="text-ink font-semibold">found, dug up, shipped, and burned</b>.
          </p>
        </Reveal>
        <Reveal delay={0.15}>
          <p className="giant text-[clamp(3.2rem,10vw,8rem)] leading-[0.98] mt-12 sm:mt-16 text-ink">
            Sunlight <span className="text-sun-hi">already arrives.</span>
          </p>
        </Reveal>
        <Reveal delay={0.25}>
          <p className="text-lg sm:text-xl max-w-2xl mt-9 leading-relaxed">
            On every roof on Earth. Every morning.{" "}
            <b className="text-ink font-semibold">No one ships it. No one bills you for it.</b>
          </p>
        </Reveal>
        <Reveal delay={0.35}>
          <p className="muted text-base max-w-2xl mt-5 leading-relaxed">
            The only thing that was ever missing was a cheap way to catch it.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/** 02 — The argument falls off a cliff, one line at a time. Sticky editorial rail. */
function PriceCrash() {
  const reduced = useReducedMotion();
  const steps = MODULE_PRICES.map((p, i) => ({
    year: p.year,
    price: `$${p.usdPerW}`,
    color: i === MODULE_PRICES.length - 1 ? "text-sun-hi" : "text-ink",
    size:
      i === MODULE_PRICES.length - 1
        ? "text-[clamp(2.6rem,8vw,6rem)]"
        : i >= MODULE_PRICES.length - 3
          ? "text-[clamp(1.9rem,5.5vw,3.6rem)]"
          : "text-[clamp(1.4rem,3.8vw,2.6rem)]",
  }));

  return (
    <section className="section section--rule" id="s2">
      <div className="section-inner">
        <span className="ghost" aria-hidden>02</span>
        <div className="grid lg:grid-cols-[17rem_1fr] gap-x-16 gap-y-12">
          <div className="lg:sticky lg:top-28 self-start">
            <Reveal>
              <span className="overline" />
              <p className="kicker">02 — The same panel, one lifetime apart</p>
              <p className="text-xl sm:text-2xl mt-6 leading-relaxed">
                The panel never changed.{" "}
                <b className="text-ink font-semibold">The price did.</b>
              </p>
            </Reveal>
          </div>
          <div>
            <div className="space-y-1">
              {steps.map((s, i) => (
                <Reveal key={s.year} delay={reduced ? 0 : 0.12 * i}>
                  <div
                    className={`giant tabular-nums ${s.size} ${s.color} leading-tight`}
                  >
                    {s.year} — {s.price}
                    {i === steps.length - 1 && " a watt"}
                  </div>
                </Reveal>
              ))}
            </div>
            <Reveal delay={0.3}>
              <p className="text-lg sm:text-xl max-w-2xl mt-14 leading-relaxed">
                Every time the world built <b className="text-ink font-semibold">twice as many</b>,
                the price fell <b className="text-ink font-semibold">about a fifth</b>. For fifty
                straight years.
              </p>
            </Reveal>
            <Reveal delay={0.4}>
              <p className="muted text-base max-w-2xl mt-4 leading-relaxed">
                Nothing else in energy has ever done this — and the curve hasn't stopped.
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

/** 03 — The roof, in three steps anyone can retell. */
function TheRoof() {
  const steps = [
    <>Twenty ordinary panels go on the roof.</>,
    <>
      At noon they make more than the house needs —{" "}
      <b className="text-ink font-semibold">the meter runs backwards.</b>
    </>,
    <>
      At night the grid carries you home,{" "}
      <b className="text-ink font-semibold">paid for by the noon surplus.</b>
    </>,
  ];
  return (
    <section className="section" id="s3">
      <div className="section-inner">
        <span className="ghost" aria-hidden>03</span>
        <Reveal>
          <span className="overline" />
          <p className="kicker">03 — Your roof</p>
          <p className="giant text-[clamp(2.6rem,7.5vw,6rem)] leading-[1.02] mt-5 max-w-[16ch] text-ink">
            Your roof pays for it. <span className="text-sun-hi">Forever.</span>
          </p>
        </Reveal>
        <div className="mt-12 max-w-2xl">
          {steps.map((s, i) => (
            <Reveal key={i} delay={0.12 * i}>
              <div className="flex items-baseline gap-6 py-5 border-t border-line-soft">
                <span className="stat-num text-xl w-9 shrink-0">{i + 1}</span>
                <p className="text-lg sm:text-xl leading-relaxed">{s}</p>
              </div>
            </Reveal>
          ))}
          <div className="border-t border-line-soft" />
        </div>
        <Reveal delay={0.4}>
          <p className="text-lg sm:text-xl max-w-2xl mt-10 leading-relaxed">
            Year after year, the arithmetic lands the same:{" "}
            <b className="text-ink font-semibold">sunshine covered {pct}% of this home's
            electricity. Fuel bill: $0.</b>
          </p>
        </Reveal>
        <Reveal delay={0.5}>
          <p className="muted text-base max-w-2xl mt-4 leading-relaxed">
            New York-area sunshine, ordinary panels, ordinary losses, US-average home (EIA).
            Your roof will differ. The shape of the answer won't.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/** 04 — Objection. One-line answer. Detail in small print. */
function NightAndClouds() {
  const rows = [
    {
      q: "What about night?",
      lead: "The noon surplus comes back to you after dark.",
      detail:
        "Extra power flows to the grid by day; the grid carries you after dark; the meter evens out. A battery makes the evening yours outright — and battery prices have fallen ~90% since 2010.",
    },
    {
      q: "What about clouds?",
      lead: "A cloud dims the sun. It doesn't switch it off.",
      detail:
        "A typical place still collects 85% of a perfect-sky year. Germany gets less sun than New York — and runs one of the world's biggest solar fleets anyway.",
    },
  ];

  return (
    <section className="section section--tight section--rule" id="s4">
      <div className="section-inner">
        <span className="ghost" aria-hidden>04</span>
        <Reveal>
          <span className="overline" />
          <p className="kicker">04 — The two objections</p>
        </Reveal>
        <div className="mt-10 space-y-16 sm:space-y-20">
          {rows.map((r, i) => (
            <div key={i}>
              <Reveal delay={0.1}>
                <p className="giant text-[clamp(2rem,5.5vw,4rem)] leading-tight text-ink">
                  “{r.q}”
                </p>
              </Reveal>
              <Reveal delay={0.2}>
                <p className="text-xl sm:text-2xl mt-6 max-w-2xl leading-relaxed border-l-2 border-sun/40 pl-7 text-ink">
                  {r.lead}
                </p>
              </Reveal>
              <Reveal delay={0.3}>
                <p className="muted text-base mt-4 max-w-2xl leading-relaxed pl-7 sm:pl-[calc(1.75rem+2px)]">
                  {r.detail}
                </p>
              </Reveal>
            </div>
          ))}
        </div>
        <Reveal delay={0.4}>
          <p className="dim text-base mt-14">
            Clouds lower the amount. <span className="voice">Never the principle.</span>
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/** 05 — One sentence, built word by word, carrying the whole argument. */
function OneSentence() {
  const reduced = useReducedMotion();
  const parts: string[] = [
    "The fuel is free.",
    " The catcher got 964× cheaper in one lifetime.",
    " A roof covers itself.",
    " Night and clouds are handled — imperfectly, and improving every year.",
  ];
  return (
    <section className="section section--air section--rule" id="s5">
      <div className="section-inner">
        <span className="ghost" aria-hidden>05</span>
        <Reveal>
          <span className="overline" />
          <p className="kicker">05 — The whole case</p>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="giant text-[clamp(2rem,5.8vw,4.4rem)] leading-[1.16] mt-10 max-w-[24ch] text-ink">
            {parts.map((p, i) => (
              <motion.span
                key={i}
                initial={reduced ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10% 0px" }}
                transition={{ duration: 0.6, delay: 0.25 + i * 0.3 }}
                className={i === 0 || i === parts.length - 1 ? "text-sun-hi" : ""}
              >
                {p}
              </motion.span>
            ))}
          </p>
        </Reveal>
        <Reveal delay={0.45}>
          <p className="dim text-base mt-12">
            That's the entire argument. Everything else on this page is proof.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/** 06 — The close: tiny question, poster-scale answer, alone. */
function TheClose() {
  return (
    <section className="section section--air" id="s6">
      <div className="section-inner flex flex-col items-center text-center">
        <Reveal>
          <span className="overline !mx-auto" />
          <p className="kicker">06</p>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="text-xl sm:text-2xl max-w-xl mt-8 leading-relaxed space-y-5">
            <p>Solar isn't perfect. Panels take energy to make. Farms take land.</p>
            <p>
              All <b className="text-ink font-semibold">engineering problems</b> — and
              engineering problems yield to cost curves.
            </p>
            <p className="muted">
              So the question was never <em className="voice">whether</em> —
            </p>
          </div>
        </Reveal>
        <Reveal delay={0.25}>
          <p className="giant text-[clamp(3.4rem,18vw,15rem)] leading-[0.85] mt-12 sm:mt-16 text-sun-hi">
            it's&nbsp;when.
          </p>
        </Reveal>
        <Reveal delay={0.4}>
          <p className="dim text-lg mt-12">
            <span className="voice">
              The only question is whether you want to make your own electricity.
            </span>
          </p>
        </Reveal>
      </div>
    </section>
  );
}

export default function Statements() {
  return (
    <>
      <ShortVersion />
      <FreeFuel />
      <PriceCrash />
      <TheRoof />
      <NightAndClouds />
      <OneSentence />
      <TheClose />
    </>
  );
}
