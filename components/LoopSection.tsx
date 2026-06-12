"use client";

import {
  motion,
  useMotionTemplate,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "framer-motion";
import { useRef, useState } from "react";
import { Logo } from "./Logo";
import { CharacterReveal } from "./CharacterReveal";

const steps = [
  { number: "01", title: "Discover", description: "Understand market, audience, and opportunity gaps." },
  { number: "02", title: "Build", description: "Create strategy, content systems, and creative frameworks." },
  { number: "03", title: "Launch", description: "Deploy campaigns, activate channels, and drive awareness." },
  { number: "04", title: "Measure", description: "Track performance data, signals, and learning metrics." },
  { number: "05", title: "Optimize", description: "Refine based on data, improve conversion and efficiency." },
  { number: "06", title: "Repeat", description: "Cycle back with new insights, scale what works." },
];

const loopPath =
  "M500 110 A210 210 0 1 1 499.9 110 Z";

function getCirclePosition(index: number, total: number) {
  const angle = (index / total) * 2 * Math.PI - Math.PI / 2;
  const radius = 41;

  return {
    x: 50 + radius * Math.cos(angle),
    y: 50 + radius * Math.sin(angle),
  };
}

function LoopStep({
  step,
  index,
  activeIndex,
}: {
  step: (typeof steps)[number];
  index: number;
  activeIndex: number;
}) {
  const pos = getCirclePosition(index, steps.length);
  const isActive = activeIndex === index;
  const isPast = index < activeIndex;

  return (
    <motion.div
      className="absolute"
      style={{
        left: `${pos.x}%`,
        top: `${pos.y}%`,
        x: "-50%",
        y: "-50%",
      }}
      initial={{ opacity: 0, scale: 0.78, y: 28 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.55, delay: index * 0.06 }}
    >
      <motion.div
        className="relative flex min-w-[9rem] flex-col items-center text-center"
        animate={{
          scale: isActive ? 1.14 : 1,
          opacity: isActive ? 1 : isPast ? 0.74 : 0.5,
          y: isActive ? -4 : 0,
        }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      >
        {isActive && (
          <>
            <motion.div
              className="absolute left-1/2 top-0 h-20 w-20 -translate-x-1/2 -translate-y-[30%] rounded-full bg-[radial-gradient(circle,rgba(238,43,58,0.22),rgba(238,43,58,0.08)_44%,transparent_72%)] blur-xl"
              animate={{ scale: [0.9, 1.18, 0.9], opacity: [0.35, 0.75, 0.35] }}
              transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
              className="absolute left-1/2 top-[18px] h-12 w-12 -translate-x-1/2 rounded-full border border-[#ee2b3a]/24"
              animate={{ scale: [0.84, 1.3, 0.84], opacity: [0.18, 0.44, 0.18] }}
              transition={{ duration: 2.1, repeat: Infinity, ease: "easeInOut" }}
            />
          </>
        )}

        <motion.div
          className={`relative z-10 text-sm font-display font-bold tracking-[0.08em] ${
            isActive ? "text-[#211713]" : "text-[#9d8e84]"
          }`}
          animate={{
            textShadow: isActive
              ? [
                  "0 0 0 rgba(238,43,58,0)",
                  "0 0 18px rgba(238,43,58,0.28)",
                  "0 0 0 rgba(238,43,58,0)",
                ]
              : "0 0 0 rgba(238,43,58,0)",
          }}
          transition={{ duration: 2, repeat: isActive ? Infinity : 0 }}
        >
          {step.number}
        </motion.div>

        <motion.p
          className={`mt-1 text-sm font-semibold ${
            isActive ? "text-[#211713]" : "text-[#8d7f75]"
          }`}
          animate={{ letterSpacing: isActive ? "0.01em" : "0em" }}
          transition={{ duration: 0.3 }}
        >
          {step.title}
        </motion.p>

        <motion.div
          initial={false}
          animate={{
            opacity: isActive ? 1 : 0,
            y: isActive ? 0 : -12,
            height: isActive ? "auto" : 0,
            marginTop: isActive ? 14 : 0,
          }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="overflow-hidden"
        >
          <p className="mx-auto max-w-[15rem] text-[0.82rem] leading-6 text-[#5f5048]">
            {step.description}
          </p>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

export function LoopSection() {
  const ref = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start center", "end center"],
  });

  const sectionScale = useTransform(scrollYProgress, [0, 0.15, 0.85, 1], [0.9, 1, 1, 0.94]);
  const sectionOpacity = useTransform(scrollYProgress, [-0.1, 0.1, 0.9, 1.1], [0.68, 1, 1, 0.7]);
  const loopRotation = useTransform(scrollYProgress, [0, 1], [0, 360]);
  const loopGlowOpacity = useTransform(scrollYProgress, [0, 0.24, 0.58, 1], [0.08, 0.18, 0.24, 0.1]);
  const ringScale = useTransform(scrollYProgress, [0, 0.4, 0.8, 1], [0.92, 1, 1.08, 0.96]);
  const floatingY = useTransform(scrollYProgress, [0, 0.5, 1], [28, 0, -22]);
  const gradientX = useTransform(scrollYProgress, [0, 1], ["32%", "68%"]);
  const stageNumber = useTransform(scrollYProgress, [0, 1], [1, 6]);
  const activeStep = useTransform(scrollYProgress, [0, 1], [0, steps.length - 0.01]);
  const orbitDistance = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const orbitDistanceSecondary = useTransform(scrollYProgress, [0, 1], ["58%", "158%"]);
  const portalAura = useTransform(scrollYProgress, [0, 0.32, 0.76, 1], [0.18, 0.38, 0.44, 0.22]);
  const portalScale = useTransform(scrollYProgress, [0, 0.3, 0.72, 1], [0.94, 1.08, 1.12, 0.98]);
  const beamOpacity = useTransform(scrollYProgress, [0, 0.2, 0.65, 1], [0.18, 0.34, 0.42, 0.16]);
  const beamRotate = useTransform(scrollYProgress, [0, 1], [-8, 11]);
  const ambientScale = useTransform(scrollYProgress, [0, 0.4, 0.82, 1], [0.84, 1, 1.12, 0.94]);
  const centerLogoY = useTransform(floatingY, (value) => value - 18);
  const centerLogoScale = useTransform(portalScale, (value) => value * 0.82);

  useMotionValueEvent(activeStep, "change", (latest) => {
    const nextIndex = Math.max(0, Math.min(steps.length - 1, Math.round(latest)));
    setActiveIndex(nextIndex);
  });

  const dynamicBackground = useMotionTemplate`radial-gradient(circle at ${gradientX} 38%, rgba(238,43,58,0.10), transparent 16%), radial-gradient(circle at 18% 78%, rgba(255,140,58,0.08), transparent 22%), linear-gradient(180deg, #fff8ef 0%, #fff5ea 100%)`;

  return (
    <section ref={ref} id="loop" className="relative h-[400vh]">
      <motion.div
        className="sticky top-0 h-screen w-full overflow-hidden"
        style={{
          scale: sectionScale,
          opacity: sectionOpacity,
          background: dynamicBackground,
        }}
      >
        <div className="absolute inset-0 bg-[linear-gradient(rgba(33,23,19,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(33,23,19,0.03)_1px,transparent_1px)] bg-[size:72px_72px]" />
        <div className="animate-drift-grid absolute inset-0 bg-[linear-gradient(rgba(33,23,19,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(33,23,19,0.012)_1px,transparent_1px)] bg-[size:36px_36px] opacity-40" />
        <motion.div
          className="pointer-events-none absolute left-1/2 top-1/2 h-[46rem] w-[46rem] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
          style={{
            scale: ambientScale,
            opacity: beamOpacity,
            background:
              "radial-gradient(circle, rgba(238,43,58,0.12), rgba(255,188,154,0.08) 42%, transparent 70%)",
          }}
        />
        <motion.div
          className="pointer-events-none absolute left-1/2 top-1/2 h-[34rem] w-[120vw] -translate-x-1/2 -translate-y-1/2 blur-3xl"
          style={{
            rotate: beamRotate,
            opacity: beamOpacity,
            background:
              "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.02) 18%, rgba(238,43,58,0.08) 50%, rgba(255,255,255,0.02) 82%, transparent 100%)",
          }}
        />

        <motion.div className="pointer-events-none absolute inset-0" style={{ opacity: loopGlowOpacity }}>
          <div className="spotlight spotlight-section" />
        </motion.div>

        <div className="relative flex h-full w-full flex-col items-center justify-center px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6 }}
            className="absolute left-0 right-0 top-12 text-center md:top-16"
          >
            <motion.p className="text-label mb-3 text-[#6f625a]">THE GROWTH LOOP</motion.p>
            <h2 className="font-display text-[clamp(3rem,7vw,6.8rem)] font-bold leading-[0.88] tracking-[-0.07em] text-[#211713]">
              <CharacterReveal delay={0.15} staggerDelay={0.018} className="block">
                Repeatable cycle.
              </CharacterReveal>
            </h2>
          </motion.div>

          <div className="relative mt-20 flex h-[30rem] w-full max-w-[92rem] items-center justify-center md:mt-24 md:h-[34rem]">
            <motion.div
              className="pointer-events-none absolute left-[14%] top-[12%] h-24 w-24 rounded-full border border-white/50"
              animate={{ y: [0, -14, 0], opacity: [0.22, 0.48, 0.22] }}
              transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
              className="pointer-events-none absolute left-[18%] top-[28%] h-2.5 w-2.5 rounded-full bg-[#ff9d93]"
              animate={{ y: [0, -18, 0], scale: [1, 1.5, 1], opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
              className="pointer-events-none absolute right-[17%] top-[24%] h-3 w-3 rounded-full bg-[#ee2b3a]"
              animate={{ y: [0, 18, 0], scale: [1, 1.35, 1], opacity: [0.34, 0.9, 0.34] }}
              transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
            />
            <motion.div
              className="pointer-events-none absolute inset-0"
              style={{ scale: ringScale, rotate: loopRotation }}
            >
              <svg className="h-full w-full" viewBox="0 0 1000 640" preserveAspectRatio="xMidYMid meet">
                <defs>
                  <linearGradient id="loop-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="rgba(238,43,58,0.18)" />
                    <stop offset="55%" stopColor="rgba(255,151,117,0.16)" />
                    <stop offset="100%" stopColor="rgba(238,43,58,0.08)" />
                  </linearGradient>
                </defs>
                <motion.path
                  d={loopPath}
                  fill="none"
                  stroke="rgba(238,43,58,0.10)"
                  strokeWidth="2.2"
                  animate={{ opacity: [0.34, 0.68, 0.34] }}
                  transition={{ duration: 4.4, repeat: Infinity, ease: "easeInOut" }}
                />
                <path d={loopPath} fill="none" stroke="rgba(33,23,19,0.05)" strokeWidth="1" strokeDasharray="6 10" />
                <motion.path
                  d={loopPath}
                  fill="none"
                  stroke="url(#loop-gradient)"
                  strokeWidth="9"
                  strokeLinecap="round"
                  strokeDasharray="120 1100"
                  animate={{ strokeDashoffset: [0, -1220] }}
                  transition={{ duration: 5.6, repeat: Infinity, ease: "linear" }}
                />
                <motion.path
                  d={loopPath}
                  fill="none"
                  stroke="rgba(255,255,255,0.22)"
                  strokeWidth="18"
                  strokeLinecap="round"
                  strokeDasharray="42 1180"
                  animate={{ strokeDashoffset: [-240, 980], opacity: [0, 0.3, 0] }}
                  transition={{ duration: 4.6, repeat: Infinity, ease: "easeInOut" }}
                />
                <motion.circle
                  cx="500"
                  cy="320"
                  r="14"
                  fill="rgba(238,43,58,0.12)"
                  animate={{ r: [12, 18, 12], opacity: [0.34, 0.68, 0.34] }}
                  transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
                />
                <motion.circle
                  cx="500"
                  cy="320"
                  r="72"
                  fill="none"
                  stroke="rgba(238,43,58,0.08)"
                  animate={{ r: [58, 96, 58], opacity: [0.18, 0.04, 0.18] }}
                  transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut" }}
                />
              </svg>
            </motion.div>

            <motion.div
              className="absolute left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-1/2"
              style={{ x: -34, y: centerLogoY, scale: centerLogoScale }}
            >
              <motion.div
                className="absolute left-1/2 top-1/2 h-36 w-36 -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
                style={{
                  opacity: portalAura,
                  background:
                    "radial-gradient(circle, rgba(238,43,58,0.28), rgba(238,43,58,0.1) 42%, transparent 74%)",
                }}
              />
              <motion.div
                animate={{ scale: [1, 1.08, 1], rotateZ: [0, 3.5, 0, -3.5, 0] }}
                transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut" }}
                className="relative"
              >
                <Logo width={168} variant="hero" className="drop-shadow-[0_20px_30px_rgba(86,24,18,0.22)]" />
              </motion.div>
              <motion.div
                className="pointer-events-none absolute left-1/2 top-1/2 h-44 w-44 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#ee2b3a]/12"
                animate={{ scale: [0.9, 1.12, 0.9], opacity: [0.12, 0.32, 0.12] }}
                transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
              />
            </motion.div>

            <svg className="pointer-events-none absolute inset-0 h-full w-full opacity-0" viewBox="0 0 1000 640" aria-hidden="true">
              <path id="loop-orbit-path" d={loopPath} fill="none" />
            </svg>

            <motion.div
              className="pointer-events-none absolute z-30 h-4 w-4 rounded-full bg-[#ee2b3a]"
              style={{
                offsetPath: `path("${loopPath}")`,
                offsetDistance: orbitDistance,
                boxShadow: "0 0 14px rgba(238,43,58,0.45), 0 0 32px rgba(238,43,58,0.26)",
              }}
              animate={{ scale: [0.9, 1.3, 0.9] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            />

            <motion.div
              className="pointer-events-none absolute z-10 h-5 w-5 rounded-full border border-[#ee2b3a]/22 bg-[#fff8ef]/55"
              style={{
                offsetPath: `path("${loopPath}")`,
                offsetDistance: orbitDistanceSecondary,
              }}
              animate={{ scale: [0.8, 1.12, 0.8], opacity: [0.24, 0.6, 0.24] }}
              transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
            />

            {steps.map((step, index) => (
              <LoopStep key={step.number} step={step} index={index} activeIndex={activeIndex} />
            ))}
          </div>

          <motion.div
            className="absolute bottom-12 text-center"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="mx-auto mb-4 h-px w-24 bg-[linear-gradient(90deg,transparent,rgba(33,23,19,0.24),transparent)]" />
            <p className="font-display text-2xl font-bold tracking-[-0.05em] text-[#211713]">
              {String(activeIndex + 1).padStart(2, "0")}
              <span className="text-[#8d7f75]"> / 06</span>
            </p>
            <motion.p
              className="mt-2 text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-[#8d7f75]"
              animate={{ opacity: [0.45, 0.9, 0.45] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
            >
              {steps[activeIndex]?.title}
            </motion.p>
            <motion.div
              className="mx-auto mt-3 h-1.5 w-28 overflow-hidden rounded-full bg-[#211713]/8"
            >
              <motion.div
                className="h-full rounded-full bg-[linear-gradient(90deg,#ee2b3a,#ffb08d)]"
                style={{ width: useTransform(stageNumber, [1, 6], ["16.666%", "100%"]) }}
              />
            </motion.div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
