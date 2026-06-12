"use client";

import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { useRef } from "react";
import { Logo3D } from "./Logo3D";
import { SOFT_SPRING } from "./motionTokens";

function MeasurementFrame() {
  return (
    <div className="pointer-events-none absolute inset-0">
      <div className="absolute left-1/2 top-[-15%] h-[28%] border-l border-dashed border-[#2a1712]/16" />
      <div className="absolute bottom-[-15%] left-1/2 h-[28%] border-l border-dashed border-[#2a1712]/16" />
      <div className="absolute left-[-12%] top-1/2 w-[25%] border-t border-dashed border-[#2a1712]/16" />
      <div className="absolute right-[-12%] top-1/2 w-[25%] border-t border-dashed border-[#2a1712]/16" />
      <div className="absolute inset-[4%] rounded-full border border-[#2a1712]/7" />
      <div className="absolute inset-[18%] rounded-full border border-dashed border-[#2a1712]/14" />
      <div className="absolute left-[12%] top-[18%] h-2 w-2 rounded-full bg-[#ee2b3a]" />
      <div className="absolute bottom-[14%] right-[15%] h-2.5 w-2.5 rounded-full border border-[#2a1712]/20 bg-white/40" />
    </div>
  );
}

export function OryzoInspiredSection() {
  const ref = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress: rawProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });
  const progress = useSpring(rawProgress, SOFT_SPRING);

  const background = useTransform(
    progress,
    [0, 0.42, 0.72, 1],
    [
      "radial-gradient(circle at 62% 54%, rgba(238,43,58,0.12), transparent 26%), linear-gradient(135deg, #fff8ef 0%, #f9e9dc 52%, #fffaf4 100%)",
      "radial-gradient(circle at 56% 52%, rgba(238,43,58,0.16), transparent 29%), linear-gradient(135deg, #fff8ef 0%, #f4dfd1 54%, #fffaf4 100%)",
      "radial-gradient(circle at 72% 56%, rgba(238,43,58,0.12), transparent 25%), linear-gradient(135deg, #fff8ef 0%, #f7e8dc 58%, #fffaf4 100%)",
      "radial-gradient(circle at 68% 50%, rgba(238,43,58,0.08), transparent 28%), linear-gradient(135deg, #fff8ef 0%, #faeee5 58%, #fffaf4 100%)",
    ],
  );

  const introOpacity = useTransform(progress, [0, 0.06, 0.25, 0.34], [0, 1, 1, 0]);
  const introY = useTransform(progress, [0, 0.12, 0.34], [34, 0, -38]);

  const statementOpacity = useTransform(progress, [0.24, 0.36, 0.6, 0.7], [0, 1, 1, 0]);
  const statementX = useTransform(progress, [0.24, 0.42, 0.7], [120, 0, -90]);
  const statementScale = useTransform(progress, [0.24, 0.48, 0.7], [0.92, 1, 1.03]);

  const finalOpacity = useTransform(progress, [0.62, 0.74, 1], [0, 1, 1]);
  const finalX = useTransform(progress, [0.62, 0.8], [-70, 0]);
  const finalY = useTransform(progress, [0.62, 0.82], [28, 0]);

  const objectX = useTransform(progress, [0, 0.28, 0.48, 0.7, 1], ["18vw", "8vw", "0vw", "17vw", "20vw"]);
  const objectY = useTransform(progress, [0, 0.28, 0.52, 0.76, 1], ["7vh", "1vh", "4vh", "2vh", "-1vh"]);
  const objectScale = useTransform(progress, [0, 0.26, 0.5, 0.72, 1], [0.76, 1, 1.13, 0.94, 1.02]);
  const objectRotateX = useTransform(progress, [0, 0.28, 0.55, 0.8, 1], [12, -5, 4, -3, 0]);
  const objectRotateY = useTransform(progress, [0, 0.3, 0.58, 0.82, 1], [-18, 12, -7, 8, 0]);
  const objectOpacity = useTransform(progress, [0, 0.06, 0.94, 1], [0, 1, 1, 0.82]);

  const frameScale = useTransform(progress, [0, 0.42, 0.72, 1], [0.9, 1.05, 0.96, 1]);
  const frameRotate = useTransform(progress, [0, 1], [-8, 22]);
  const haloScale = useTransform(progress, [0, 0.5, 1], [0.86, 1.15, 0.98]);
  const ribbonOpacity = useTransform(progress, [0.3, 0.42, 0.63, 0.72], [0, 0.7, 0.6, 0]);
  const ribbonLeftX = useTransform(progress, [0.3, 0.48, 0.7], ["-42vw", "-8vw", "18vw"]);
  const ribbonRightX = useTransform(progress, [0.3, 0.48, 0.7], ["42vw", "8vw", "24vw"]);
  const indicatorOpacity = useTransform(progress, [0, 0.12, 0.88, 1], [0, 1, 1, 0]);

  return (
    <section id="motion-study" ref={ref} className="relative h-[300vh]">
      <motion.div style={{ background }} className="sticky top-0 h-screen overflow-hidden text-[#2a1712]">
        <div className="absolute inset-0 opacity-[0.1] [background-image:linear-gradient(rgba(42,23,18,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(42,23,18,0.08)_1px,transparent_1px)] [background-size:10vw_10vw]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_110%,rgba(255,255,255,0.8),transparent_46%)]" />

        <motion.div
          style={{ opacity: introOpacity, y: introY }}
          className="absolute left-[6vw] top-[24%] z-20 max-w-[38rem]"
        >
          <div className="mb-6 flex items-center gap-3 text-[0.62rem] font-bold uppercase tracking-[0.32em] text-[#a56958]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#ee2b3a]" />
            Adaptive brand systems
          </div>
          <h2 className="font-display text-[clamp(3.8rem,7.5vw,7.8rem)] font-black leading-[0.86] tracking-[-0.07em]">
            Built to learn.
            <br />
            Ready to move.
          </h2>
          <p className="mt-8 max-w-[27rem] border-l border-[#ee2b3a]/45 pl-5 text-[1rem] leading-7 text-[#66534b]">
            Strategy, design, content, and automation connected through one repeatable operating system.
          </p>
        </motion.div>

        <motion.div
          style={{ opacity: statementOpacity, x: statementX, scale: statementScale }}
          className="absolute inset-x-0 top-[22%] z-10 text-center"
        >
          <div className="mb-5 text-[0.62rem] font-bold uppercase tracking-[0.36em] text-[#a56958]">
            Not static. Not disposable.
          </div>
          <h2 className="whitespace-nowrap font-display text-[clamp(4.5rem,10vw,10rem)] font-black leading-[0.84] tracking-[-0.075em]">
            it&apos;s adaptive
          </h2>
        </motion.div>

        <motion.div
          style={{ opacity: finalOpacity, x: finalX, y: finalY }}
          className="absolute left-[6vw] top-[25%] z-20 max-w-[42rem]"
        >
          <div className="mb-6 text-[0.62rem] font-bold uppercase tracking-[0.34em] text-[#ee2b3a]">
            The Anti-Agency Loop
          </div>
          <h2 className="font-display text-[clamp(3.8rem,7vw,7.2rem)] font-black leading-[0.86] tracking-[-0.07em]">
            Learn.
            <br />
            Build.
            <br />
            Improve.
          </h2>
          <p className="mt-7 max-w-[26rem] text-[1rem] leading-7 text-[#66534b]">
            Each cycle sharpens the brand, improves execution, and makes the next release faster.
          </p>
        </motion.div>

        <motion.div
          style={{ x: ribbonLeftX, opacity: ribbonOpacity }}
          className="absolute left-0 top-[58%] z-20 h-5 w-[30vw] rounded-r-full bg-[#ee2b3a] shadow-[0_0_28px_rgba(238,43,58,0.2)]"
        />
        <motion.div
          style={{ x: ribbonRightX, opacity: ribbonOpacity }}
          className="absolute right-0 top-[58%] z-20 h-5 w-[25vw] rounded-l-full bg-[#ee2b3a] shadow-[0_0_28px_rgba(238,43,58,0.2)]"
        />

        <motion.div
          style={{
            x: objectX,
            y: objectY,
            scale: frameScale,
            rotate: frameRotate,
            opacity: objectOpacity,
          }}
          className="absolute left-1/2 top-[57%] z-30 h-[min(54vw,440px)] w-[min(54vw,440px)] -translate-x-1/2 -translate-y-1/2"
        >
          <MeasurementFrame />
        </motion.div>

        <motion.div
          style={{
            x: objectX,
            y: objectY,
            scale: objectScale,
            rotateX: objectRotateX,
            rotateY: objectRotateY,
            opacity: objectOpacity,
          }}
          className="absolute left-1/2 top-[57%] z-40 flex h-[min(46vw,360px)] w-[min(46vw,360px)] -translate-x-1/2 -translate-y-1/2 items-center justify-center"
        >
          <motion.div
            style={{ scale: haloScale }}
            className="absolute inset-[-22%] rounded-full bg-[radial-gradient(circle,rgba(238,43,58,0.2),rgba(238,43,58,0.07)_38%,transparent_70%)] blur-3xl"
          />
          <div className="absolute inset-[5%] rounded-full border border-white/28 bg-white/10 shadow-[inset_0_0_70px_rgba(255,255,255,0.22)] backdrop-blur-sm" />
          <motion.div
            className="absolute left-[8%] top-[18%] h-3 w-3 rounded-full bg-[#ee2b3a]"
            animate={prefersReducedMotion ? undefined : { x: [0, 5, 0], y: [0, -8, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            animate={prefersReducedMotion ? undefined : { y: [0, -6, 0], rotateZ: [0, -1, 0, 1, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          >
            <Logo3D width={330} variant="hero" autoRotate />
          </motion.div>
        </motion.div>

        <motion.div
          style={{ opacity: indicatorOpacity }}
          className="absolute bottom-8 left-1/2 z-50 flex -translate-x-1/2 items-center gap-3 text-[0.6rem] font-bold uppercase tracking-[0.28em] text-[#705e56]"
        >
          <motion.span
            className="grid h-7 w-7 place-items-center rounded-full border border-[#2a1712]/20"
            animate={prefersReducedMotion ? undefined : { y: [0, 5, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          >
            ↓
          </motion.span>
          Scroll to continue
        </motion.div>

        <div className="absolute bottom-9 right-8 z-20 hidden text-right text-[0.58rem] font-bold uppercase tracking-[0.24em] text-[#806b61] md:block">
          Adaptive
          <br />
          Loop systems
        </div>
      </motion.div>
    </section>
  );
}
