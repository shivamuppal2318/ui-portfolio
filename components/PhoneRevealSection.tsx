"use client";

import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { useRef } from "react";
import { CharacterReveal } from "./CharacterReveal";
import { Logo } from "./Logo";
import { SOFT_SPRING } from "./motionTokens";

export function PhoneRevealSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress: rawScrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });
  const scrollYProgress = useSpring(rawScrollYProgress, {
    ...SOFT_SPRING,
    stiffness: 44,
    damping: 18,
    mass: 0.72,
  });

  const background = useTransform(
    scrollYProgress,
    [0, 0.45, 1],
    [
      "linear-gradient(180deg, #fff8ef 0%, #fff7ee 100%)",
      "linear-gradient(180deg, #fff8ef 0%, #fff5eb 100%)",
      "linear-gradient(180deg, #fff7ee 0%, #fff8ef 100%)",
    ]
  );
  const portalScale = useTransform(scrollYProgress, [0, 0.16, 0.34], [0.58, 1, 5.2]);
  const portalOpacity = useTransform(scrollYProgress, [0, 0.16, 0.28], [1, 1, 0.06]);
  const phoneY = useTransform(scrollYProgress, [0.04, 0.22, 0.54, 0.78, 1], ["38vh", "18vh", "4vh", "1vh", "3vh"]);
  const phoneX = useTransform(scrollYProgress, [0.04, 0.3, 0.58, 0.78, 1], ["0vw", "0vw", "4vw", "-4vw", "0vw"]);
  const phoneScale = useTransform(scrollYProgress, [0.04, 0.22, 0.5, 0.78, 1], [0.56, 0.74, 0.98, 1.04, 0.94]);
  const phoneRotateX = useTransform(scrollYProgress, [0.04, 0.24, 0.52, 0.78, 1], [48, 28, 10, 2, 10]);
  const phoneRotateY = useTransform(scrollYProgress, [0.04, 0.24, 0.52, 0.78, 1], [0, -12, 6, 10, -4]);
  const phoneRotateZ = useTransform(scrollYProgress, [0.04, 0.24, 0.52, 0.78, 1], [0, 5, -1, 2, 0]);
  const phoneOpacity = useTransform(scrollYProgress, [0.02, 0.08, 0.94, 1], [0.18, 1, 1, 0.16]);
  const copyOpacity = useTransform(scrollYProgress, [0.32, 0.42, 0.56, 0.68], [0, 1, 1, 0.08]);
  const copyY = useTransform(scrollYProgress, [0.32, 0.42], [42, 0]);
  const logoPulse = useTransform(scrollYProgress, [0.22, 0.52, 0.86], [0.35, 1, 0.58]);
  const focusLineOpacity = useTransform(scrollYProgress, [0.12, 0.22, 0.78, 0.9], [0, 1, 1, 0]);
  const focusLineScale = useTransform(scrollYProgress, [0.12, 0.62, 0.9], [0.35, 1, 0.72]);
  const screenGlow = useTransform(scrollYProgress, [0.2, 0.44, 0.72, 1], [0.2, 0.55, 0.38, 0.18]);
  const backgroundMarkOpacity = useTransform(scrollYProgress, [0.24, 0.42, 0.76, 1], [0.04, 0.12, 0.08, 0.02]);
  const taglineOpacity = useTransform(scrollYProgress, [0.46, 0.58, 0.92], [0, 1, 0.2]);
  const ambientBlobScale = useTransform(scrollYProgress, [0, 0.42, 0.8, 1], [0.86, 1.08, 1.18, 0.94]);
  const ambientBlobOpacity = useTransform(scrollYProgress, [0, 0.28, 0.7, 1], [0.18, 0.3, 0.22, 0.12]);
  const portalRotate = useTransform(scrollYProgress, [0, 0.48, 1], [-10, 8, -6]);
  const phoneAuraScale = useTransform(scrollYProgress, [0.12, 0.52, 1], [0.7, 1.1, 0.84]);
  const phoneAuraOpacity = useTransform(scrollYProgress, [0.1, 0.44, 0.88, 1], [0.12, 0.32, 0.18, 0.08]);

  return (
    <section ref={ref} className="relative h-[320vh]" aria-label="Phone product reveal">
      <motion.div
        className="sticky top-0 h-screen overflow-hidden"
        style={{ background }}
      >
        <div className="absolute inset-0 bg-[linear-gradient(rgba(33,23,19,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(33,23,19,0.03)_1px,transparent_1px)] bg-[size:72px_72px]" />
        <div className="animate-drift-grid absolute inset-0 bg-[linear-gradient(rgba(33,23,19,0.018)_1px,transparent_1px),linear-gradient(90deg,rgba(33,23,19,0.015)_1px,transparent_1px)] bg-[size:36px_36px] opacity-40" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_58%_42%,rgba(238,43,58,0.07),transparent_18%),radial-gradient(circle_at_18%_18%,rgba(255,140,58,0.06),transparent_22%),radial-gradient(circle_at_82%_84%,rgba(209,158,114,0.08),transparent_24%)]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#fff8ef] to-transparent" />
        <motion.div
          className="pointer-events-none absolute left-[34%] top-[18%] h-[28rem] w-[28rem] rounded-full blur-3xl"
          style={{ opacity: ambientBlobOpacity, scale: ambientBlobScale, background: "radial-gradient(circle, rgba(238,43,58,0.1), rgba(255,198,166,0.05) 42%, transparent 72%)" }}
        />
        <motion.div
          className="pointer-events-none absolute right-[16%] top-[26%] h-[22rem] w-[22rem] rounded-full blur-3xl"
          animate={{ y: [0, 24, 0], scale: [1, 1.08, 1] }}
          transition={{ duration: 8.2, repeat: Infinity, ease: "easeInOut" }}
          style={{ background: "radial-gradient(circle, rgba(255,255,255,0.24), rgba(255,221,204,0.05) 46%, transparent 70%)" }}
        />
        <motion.div
          className="pointer-events-none absolute inset-y-[14%] left-1/2 z-0 hidden w-[58vw] -translate-x-1/2 items-center justify-center lg:flex"
          style={{ opacity: backgroundMarkOpacity }}
        >
          <Logo width={980} variant="hero" />
        </motion.div>

        <motion.div
          className="pointer-events-none absolute left-1/2 top-1/2 z-10 h-[34vh] w-[34vh] -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{ opacity: portalOpacity, scale: portalScale, rotate: portalRotate }}
        >
          <div className="absolute inset-[10%] rounded-full bg-[radial-gradient(circle,rgba(255,232,209,0.72),rgba(247,194,146,0.28)_42%,rgba(238,43,58,0.08)_68%,transparent_76%)] blur-[8px]" />
          <motion.div
            className="absolute inset-[8%] rounded-full border border-[#d8a779]/42"
            animate={{ scale: [0.96, 1.04, 0.96], opacity: [0.18, 0.3, 0.18] }}
            transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute inset-[-4%] rounded-full border border-[#efb37b]/16"
            animate={{ scale: [0.9, 1.08, 0.9], opacity: [0.08, 0.16, 0.08] }}
            transition={{ duration: 5.8, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
          />
          <motion.div
            className="absolute inset-[24%] rounded-full border border-white/28"
            animate={{ scale: [0.98, 1.05, 0.98], opacity: [0.12, 0.22, 0.12] }}
            transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut", delay: 0.2 }}
          />
        </motion.div>

        <motion.div
          className="absolute left-[3.5vw] top-[15vh] z-20 max-w-[18rem] px-6 md:left-[4vw] md:max-w-[19rem] md:px-0 xl:max-w-[21rem]"
          style={{ opacity: copyOpacity, y: copyY }}
        >
          <p className="text-label mb-4 text-[#ee2b3a]">PHONE REVEAL</p>
          <h2 className="font-display text-[clamp(2.6rem,5.2vw,4.9rem)] max-w-[6.5ch] font-bold leading-[0.88] tracking-[-0.05em] text-[#211713]">
            <CharacterReveal delay={0} staggerDelay={0.015} className="block">
              The loop leaves the screen.
            </CharacterReveal>
          </h2>
          <p className="mt-5 max-w-[17rem] text-[0.98rem] leading-7 text-[#5f5048] md:max-w-[18rem]">
            The identity moves into a device, picks up interface behavior, and turns the logo into a product moment.
          </p>
        </motion.div>

        <div className="absolute inset-0 z-30 grid place-items-center px-6">
          <motion.div
            className="pointer-events-none absolute left-1/2 top-1/2 z-0 h-[42vh] w-[42vh] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
            style={{ scale: phoneAuraScale, opacity: phoneAuraOpacity, background: "radial-gradient(circle, rgba(238,43,58,0.28), rgba(255,191,143,0.12) 42%, transparent 72%)" }}
          />
          <motion.div
            className="relative h-[min(62vh,640px)] w-[min(31vh,320px)]"
            style={{
              opacity: phoneOpacity,
              x: phoneX,
              y: phoneY,
              scale: phoneScale,
              rotateX: phoneRotateX,
              rotateY: phoneRotateY,
              rotateZ: phoneRotateZ,
              transformStyle: "preserve-3d",
            }}
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 6.8, repeat: Infinity, ease: "easeInOut" }}
          >
            <motion.div
              className="pointer-events-none absolute left-1/2 top-1/2 h-[118%] w-[118%] -translate-x-1/2 -translate-y-1/2 rounded-[3.4rem] border border-[#ee2b3a]/12"
              animate={{ scale: [0.96, 1.02, 0.96], opacity: [0.18, 0.34, 0.18] }}
              transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
              className="absolute -bottom-12 left-1/2 h-12 w-[82%] -translate-x-1/2 rounded-[50%] blur-2xl"
              animate={{ scale: [0.88, 1.06, 0.88], opacity: [0.18, 0.34, 0.18] }}
              transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
              style={{ backgroundColor: "rgba(238,43,58,0.22)" }}
            />

            <div className="absolute inset-0 rounded-[2.6rem] border border-white/15 bg-[linear-gradient(180deg,#101010,#050505)] shadow-[0_60px_150px_rgba(0,0,0,0.34),0_0_50px_rgba(238,43,58,0.12)]" />
            <div className="absolute inset-[1.6%] rounded-[2.45rem] border border-white/10" />
            <div className="absolute inset-[3.8%] overflow-hidden rounded-[2rem] border border-white/10 bg-[radial-gradient(circle_at_50%_42%,rgba(238,43,58,0.24),transparent_30%),linear-gradient(180deg,#0d0d0d,#191512)]">
              <motion.div
                className="absolute inset-0"
                animate={{ opacity: [0.24, 0.42, 0.24] }}
                transition={{ duration: 4.6, repeat: Infinity, ease: "easeInOut" }}
                style={{ background: "radial-gradient(circle at 50% 38%, rgba(238,43,58,0.22), transparent 26%), radial-gradient(circle at 50% 58%, rgba(255,255,255,0.06), transparent 36%)" }}
              />
              <motion.div
                className="absolute inset-[18%] rounded-[2.2rem] blur-3xl"
                style={{ opacity: screenGlow, background: "radial-gradient(circle, rgba(238,43,58,0.42), rgba(238,43,58,0.06) 54%, transparent 74%)" }}
              />
              <motion.div
                className="absolute inset-0 bg-[linear-gradient(rgba(255,248,239,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,248,239,0.04)_1px,transparent_1px)] bg-[size:28px_28px]"
                animate={{ y: [0, -28], opacity: [0.72, 1, 0.72] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: "linear" }}
              />
              <motion.div
                className="absolute inset-x-0 top-0 h-[18%] bg-[linear-gradient(180deg,rgba(255,255,255,0.12),transparent)]"
                animate={{ opacity: [0.15, 0.4, 0.15], y: ["-8%", "24%", "-8%"] }}
                transition={{ duration: 4.6, repeat: Infinity, ease: "easeInOut" }}
              />
              <motion.div
                className="absolute left-1/2 top-1/2 h-44 w-44 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#ff766e]/14"
                animate={{ scale: [0.84, 1.14, 0.84], opacity: [0.1, 0.24, 0.1] }}
                transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut" }}
              />
              <motion.div
                className="absolute left-1/2 top-1/2 h-56 w-56 -translate-x-1/2 -translate-y-1/2"
                animate={{ rotate: 360 }}
                transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
              >
                <span className="animate-signal-pulse absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 rounded-full bg-[#ff7a64]" />
                <span className="animate-signal-pulse absolute bottom-2 left-5 h-2.5 w-2.5 rounded-full bg-white/80 [animation-delay:-1.2s]" />
                <span className="animate-signal-pulse absolute right-5 top-1/2 h-2 w-2 -translate-y-1/2 rounded-full bg-[#ffb17d] [animation-delay:-2.1s]" />
              </motion.div>
              <div className="absolute inset-x-0 top-0 h-[28%] bg-[linear-gradient(180deg,rgba(255,255,255,0.04),transparent)]" />

              <motion.div
                className="absolute left-1/2 top-[38%] h-24 w-24 -translate-x-1/2 -translate-y-1/2"
                style={{ opacity: logoPulse }}
                animate={{ scale: [0.985, 1.02, 0.985], rotateZ: [0, -0.4, 0, 0.4, 0] }}
                transition={{ duration: 5.8, repeat: Infinity, ease: "easeInOut" }}
              >
                <Logo width={104} variant="hero" />
              </motion.div>

              <motion.div
                className="absolute left-1/2 top-[38%] h-32 w-32 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#ff6d63]/18"
                animate={{ scale: [0.94, 1.03, 0.94], opacity: [0.12, 0.2, 0.12] }}
                transition={{ duration: 4.6, repeat: Infinity, ease: "easeInOut" }}
              />

              <div className="absolute bottom-8 left-6 right-6">
                <div className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.22em] text-[#f4dfcf]">
                  <p className="text-[11px] tracking-[0.26em] text-[#fff2e6]">ANTIAGENCY</p>
                  <span className="text-[#ff8c3a]">Live</span>
                </div>
                <div className="mt-4 rounded-[0.9rem] border border-white/8 bg-white/[0.03] px-3 py-3">
                  <p className="text-[12px] font-semibold uppercase tracking-[0.24em] text-[#fff2e6]">
                    Brand token
                  </p>
                  <p className="mt-1 text-[10px] leading-5 text-[#f4dfcf]/60">
                    Antiagency identity signal inside a live product surface.
                  </p>
                </div>
                <div className="mt-3 flex items-center gap-2 text-[9px] font-semibold uppercase tracking-[0.18em] text-[#f4dfcf]/42">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#ee2b3a]" />
                  <span>Signal active</span>
                </div>
                <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/10">
                  <motion.span
                    className="block h-full rounded-full bg-[#ee2b3a]"
                    animate={{ x: ["-86%", "118%"], opacity: [0.7, 1, 0.7] }}
                    transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
                    style={{ width: "56%" }}
                  />
                </div>
              </div>
            </div>

            <div className="absolute left-1/2 top-3 h-5 w-24 -translate-x-1/2 rounded-full bg-black/85 shadow-[0_1px_0_rgba(255,255,255,0.04)]" />
            <div className="absolute -right-[2px] top-[30%] h-16 w-[4px] rounded-full bg-white/14" />
            <div className="absolute -right-[2px] top-[42%] h-10 w-[4px] rounded-full bg-white/10" />
          </motion.div>
        </div>

        <motion.svg
          className="pointer-events-none absolute left-1/2 top-1/2 z-[35] hidden h-[70vh] w-[72vw] -translate-x-1/2 -translate-y-1/2 overflow-visible lg:block"
          viewBox="0 0 1000 640"
          style={{ opacity: focusLineOpacity, scale: focusLineScale }}
          aria-hidden="true"
        >
          <path d="M500 320 C330 112 125 118 98 330" fill="none" stroke="rgba(33,23,19,0.14)" strokeWidth="1.5" />
          <path d="M500 320 C680 92 880 116 916 300" fill="none" stroke="rgba(33,23,19,0.14)" strokeWidth="1.5" />
          <path d="M500 320 C340 520 150 530 96 430" fill="none" stroke="rgba(33,23,19,0.12)" strokeWidth="1.5" />
          <path d="M500 320 C684 522 880 520 920 422" fill="none" stroke="rgba(33,23,19,0.12)" strokeWidth="1.5" />
          <motion.path
            d="M96 430 C240 250 360 250 500 320 C650 395 790 340 920 422"
            fill="none"
            stroke="#ee2b3a"
            strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray="90 880"
            animate={{ strokeDashoffset: [0, -970], opacity: [0.55, 1, 0.55] }}
            transition={{ duration: 3.8, repeat: Infinity, ease: "linear" }}
          />
          <motion.circle
            cx="500"
            cy="320"
            r="16"
            fill="none"
            stroke="rgba(238,43,58,0.32)"
            animate={{ r: [12, 34, 12], opacity: [0.42, 0.08, 0.42] }}
            transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.svg>
        <motion.div
          className="pointer-events-none absolute bottom-8 right-[7vw] z-40 hidden text-[10px] font-semibold uppercase tracking-[0.24em] text-[#8d7f75] md:block"
          style={{ opacity: taglineOpacity }}
        >
          Motion-led product reveal
        </motion.div>
      </motion.div>
    </section>
  );
}
