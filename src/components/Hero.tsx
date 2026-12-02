import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { useRef, useState } from "react";

/** 2px gold hairline at the very top — how far through the case you are. */
function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 });
  return (
    <motion.div
      aria-hidden
      className="fixed top-0 left-0 right-0 h-[2px] origin-left bg-sun z-50"
      style={{ scaleX }}
    />
  );
}

function TopBar() {
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 24));

  return (
    <motion.header
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-500 ${
        scrolled
          ? "backdrop-blur-md bg-bg/70 border-b border-line-soft"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between" aria-label="Primary navigation">
        <a href="#top" className="flex items-center gap-2.5 font-display font-medium tracking-wide text-ink" aria-label="Why Solar? home">
          <span className="inline-block size-2.5 rounded-full bg-sun shadow-[0_0_18px_rgba(242,176,44,0.8)]" />
          Why&nbsp;Solar?
        </a>
        <nav className="hidden sm:flex items-center gap-7 text-[0.8rem] muted">
          {[
            ["#s1", "Free fuel"],
            ["#s2", "964× cheaper"],
            ["#s3", "Your roof"],
            ["#s7", "The honest bit"],
          ].map(([href, label]) => (
            <a key={href} className="relative hover:text-ink transition-colors nav-link" href={href}>
              {label}
            </a>
          ))}
        </nav>
      </div>
    </motion.header>
  );
}

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, 80]);

  return (
    <div id="top" ref={ref} className="relative wash min-h-[100svh] flex flex-col">
      <ScrollProgress />
      <TopBar />
      <div className="hero-content flex-1 flex flex-col justify-center pt-28 pb-20">
        <motion.div style={{ y: textY, opacity: fade }} className="section-inner">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="mb-7"
          >
            <span className="overline" />
            <p className="kicker">An argument for the roof</p>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.9, ease: [0.21, 0.6, 0.35, 1] }}
            className="giant text-[clamp(2.5rem,5.8vw,5.2rem)] leading-[1.04] max-w-[18ch] text-ink"
          >
            The sun sends Earth more energy in{" "}
            <span className="text-sun-hi">an&nbsp;hour</span> than humanity uses in{" "}
            <span className="text-sun-hi">a&nbsp;year</span>.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.9 }}
            className="muted mt-7 text-lg sm:text-xl max-w-[36ch]"
          >
            The energy is already here. The question is how we use it.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.9 }}
            className="mt-12"
          >
            <p className="plate text-xl sm:text-2xl max-w-xl leading-relaxed text-ink">
              Put panels on your roof, and your home's electricity is{" "}
              <span className="text-sun-hi font-semibold">free — forever.</span>{" "}
              <span className="voice text-sun">Even at night.</span>
            </p>
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 1 }}
        className="pb-10 flex justify-center"
      >
        <motion.div
          animate={useReducedMotion() ? {} : { y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center gap-2 dim text-[0.65rem] tracking-[0.3em] uppercase"
        >
          Scroll
          <span className="block w-px h-10 bg-gradient-to-b from-sun to-transparent" />
        </motion.div>
      </motion.div>
    </div>
  );
}
