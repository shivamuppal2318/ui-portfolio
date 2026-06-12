"use client";

import { motion, MotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import { useRef } from "react";
import { Logo } from "./Logo";
import { SOFT_SPRING } from "./motionTokens";

const steps = [
  {
    number: "01",
    title: "Find the clearest growth problem",
    description: "Audience, friction, opportunity, and the result that matters now.",
    accent: "#ee2b3a",
    text: "#fff8ef",
  },
  {
    number: "02",
    title: "Build the sharpest creative response",
    description: "Strategy, identity, content, and experience become one system.",
    accent: "#1f48b7",
    text: "#fff8ef",
  },
  {
    number: "03",
    title: "Launch, learn, and feed the next loop",
    description: "Behavior and performance make the next release smarter.",
    accent: "#dfff3c",
    text: "#211713",
  },
];

function LoopCard({
  step,
  index,
  progress,
}: {
  step: (typeof steps)[number];
  index: number;
  progress: MotionValue<number>;
}) {
  const start = 0.24 + index * 0.11;
  const settle = start + 0.12;
  const opacity = useTransform(progress, [start, settle, 0.88, 1], [0, 1, 1, 0.3]);
  const x = useTransform(progress, [start, settle], ["8vw", "0vw"]);
  const y = useTransform(progress, [start, settle], [`${28 - index * 10}px`, "0px"]);
  const scale = useTransform(progress, [start, settle, 0.82, 1], [0.92, 1, 1.02, 0.98]);

  return (
    <motion.article
      className="grid gap-5 rounded-[1.8rem] border border-[#211713]/8 bg-[linear-gradient(180deg,rgba(255,252,247,0.96),rgba(255,245,237,0.96))] px-5 py-5 shadow-[0_24px_70px_rgba(94,64,48,0.1)] backdrop-blur-sm md:grid-cols-[4.8rem_1.2fr_0.9fr] md:items-center md:px-6"
      style={{ opacity, x, y, scale }}
    >
      <span
        className="grid h-12 w-12 place-items-center rounded-2xl text-lg font-black md:h-14 md:w-14"
        style={{ backgroundColor: step.accent, color: step.text }}
      >
        {step.number}
      </span>
      <h3 className="max-w-[18ch] font-display text-[clamp(1.5rem,2vw,2.2rem)] font-bold leading-[1.02] tracking-[-0.04em] text-[#211713]">
        {step.title}
      </h3>
      <p className="text-sm leading-7 text-[#5f5048] md:border-l md:border-[#211713]/10 md:pl-6">
        {step.description}
      </p>
    </motion.article>
  );
}

export function AIHandShowcase() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress: rawScrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });
  const scrollYProgress = useSpring(rawScrollYProgress, {
    ...SOFT_SPRING,
    stiffness: 48,
    damping: 18,
    mass: 0.72,
  });

  const sectionOpacity = useTransform(scrollYProgress, [0, 0.08, 0.92, 1], [0.2, 1, 1, 0.5]);
  const leftCopyY = useTransform(scrollYProgress, [0.08, 0.34, 0.8, 1], ["8vh", "0vh", "0vh", "-5vh"]);
  const cardsY = useTransform(scrollYProgress, [0.08, 0.34, 0.84, 1], ["10vh", "0vh", "0vh", "-4vh"]);
  const logoY = useTransform(scrollYProgress, [0.12, 0.4, 0.88, 1], ["8vh", "0vh", "0vh", "-2vh"]);
  const logoScale = useTransform(scrollYProgress, [0.08, 0.36, 0.9, 1], [0.82, 1, 1.08, 0.96]);
  const logoGlow = useTransform(scrollYProgress, [0.12, 0.5, 0.9], [0.08, 0.18, 0.1]);
  const outerRingScale = useTransform(logoScale, (value) => value * 1.16);
  const innerRingScale = useTransform(logoScale, (value) => value * 1.08);

  return (
    <section ref={ref} id="ai" className="relative h-[280vh]" aria-label="Growth loop process">
      <motion.div
        className="sticky top-0 h-screen overflow-hidden bg-[#fff8ef]"
        style={{ opacity: sectionOpacity }}
      >
        <div className="absolute inset-0 bg-[linear-gradient(rgba(33,23,19,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(33,23,19,0.03)_1px,transparent_1px)] bg-[size:72px_72px]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_78%,rgba(255,140,58,0.08),transparent_20%),radial-gradient(circle_at_74%_18%,rgba(238,43,58,0.08),transparent_18%),radial-gradient(circle_at_84%_70%,rgba(209,158,114,0.08),transparent_22%)]" />

        <motion.div
          className="pointer-events-none absolute bottom-[-24vh] left-[22%] h-[62vh] w-[62vh] rounded-full border border-[#211713]/8"
          style={{ y: logoY, scale: outerRingScale, opacity: 0.18 }}
        />
        <motion.div
          className="pointer-events-none absolute bottom-[-18vh] left-[26%] h-[46vh] w-[46vh] rounded-full border border-[#211713]/6"
          style={{ y: logoY, scale: innerRingScale, opacity: 0.12 }}
        />
        <motion.div
          className="pointer-events-none absolute bottom-[16vh] left-[10vw] h-28 w-28 rounded-full blur-3xl"
          style={{
            opacity: logoGlow,
            background: "radial-gradient(circle, rgba(238,43,58,0.36), rgba(238,43,58,0.08) 52%, transparent 74%)",
          }}
        />

        <div className="relative z-10 grid h-full gap-10 px-6 py-20 md:px-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:px-[5vw]">
          <motion.div className="relative self-center lg:pr-8" style={{ y: leftCopyY }}>
            <p className="text-[11px] font-black uppercase tracking-[0.3em] text-[#ee2b3a]">
              The growth loop
            </p>
            <h2 className="mt-5 max-w-[8ch] font-display text-[clamp(3.2rem,7vw,7.2rem)] font-bold leading-[0.9] tracking-[-0.08em] text-[#211713]">
              How we make brands grow better than ever.
            </h2>

            <motion.div
              className="relative mt-10 h-28 w-28 md:h-36 md:w-36"
              style={{ y: logoY, scale: logoScale }}
            >
              <motion.div
                className="absolute inset-[-34%] rounded-full border border-[#211713]/12"
                animate={{ rotate: 360 }}
                transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
              />
              <div className="absolute inset-[-8%] rounded-full bg-[#ee2b3a]/12 blur-2xl" />
              <Logo width={144} variant="hero" className="absolute inset-0 h-full w-full opacity-95" />
            </motion.div>
          </motion.div>

          <motion.div className="relative space-y-4 self-center lg:space-y-5" style={{ y: cardsY }}>
            {steps.map((step, index) => (
              <LoopCard key={step.number} step={step} index={index} progress={scrollYProgress} />
            ))}
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
