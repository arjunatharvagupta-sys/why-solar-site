import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useInView, useMotionValue, animate, useReducedMotion } from "motion/react";
import { useSyncExternalStore } from "react";

/** Repeatedly-updating wall clock (ticks every second) shared across components. */
export function useNow(intervalMs = 1000): number {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), intervalMs);
    return () => window.clearInterval(id);
  }, [intervalMs]);
  return now;
}

export function useReducedMotionFlag(): boolean {
  const reduced = useReducedMotion();
  return Boolean(reduced);
}

/** Fade-and-rise reveal when scrolled into view. */
export function Reveal({
  children,
  delay = 0,
  y = 28,
  className,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  const reduced = useReducedMotionFlag();
  return (
    <motion.div
      className={className}
      initial={reduced ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-12% 0px" }}
      transition={{ duration: 0.7, delay, ease: [0.21, 0.6, 0.35, 1] }}
    >
      {children}
    </motion.div>
  );
}

/** Count-up number, triggered when in view; keeps ticking source via deps. */
export function AnimatedNumber({
  value,
  format,
  duration = 1.6,
  className,
}: {
  value: number;
  format?: (v: number) => string;
  duration?: number;
  className?: string;
}) {
  const fmt = format ?? ((v: number) => Math.round(v).toLocaleString("en-US"));
  const mv = useMotionValue(0);
  const [display, setDisplay] = useState(() => fmt(0));
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });

  useEffect(() => {
    if (!inView) return;
    const controls = animate(mv, value, {
      duration: useReducedMotionFlagSafe() ? 0 : duration,
      ease: "easeOut",
      onUpdate: (v) => setDisplay(fmt(v)),
    });
    return () => controls.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, value]);

  return (
    <span ref={ref} className={className}>
      {display}
    </span>
  );
}

function useReducedMotionFlagSafe(): boolean {
  try {
    return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  } catch {
    return false;
  }
}

/** Live "now" timestamp, re-read at a fixed cadence. Snapshot is cached so
 * React's store-consistency checks (which re-read getSnapshot) stay stable. */
let nowCache = { t: Date.now() };
export function useNowSync(intervalMs = 1000): number {
  return useSyncExternalStore(
    (cb) => {
      const id = window.setInterval(() => {
        nowCache = { t: Date.now() };
        cb();
      }, intervalMs);
      return () => window.clearInterval(id);
    },
    () => nowCache.t,
    () => 0,
  );
}

/** Standard section wrapper: kicker + title + lede. */
export function SectionShell({
  index,
  kicker,
  title,
  lede,
  children,
  id,
}: {
  index?: string;
  kicker: string;
  title: ReactNode;
  lede?: ReactNode;
  children: ReactNode;
  id?: string;
}) {
  return (
    <section className="section" id={id}>
      <div className="section-inner">
        <Reveal>
          <div className="flex items-baseline gap-4 mb-6">
            {index && <span className="stat-num text-lg">{index}</span>}
            <span className="kicker">{kicker}</span>
          </div>
          <h2 className="h2 max-w-3xl">{title}</h2>
          {lede && <p className="muted mt-5 max-w-2xl text-base sm:text-lg leading-relaxed">{lede}</p>}
        </Reveal>
        <Reveal delay={0.15} className="mt-10 sm:mt-14">
          {children}
        </Reveal>
      </div>
    </section>
  );
}
