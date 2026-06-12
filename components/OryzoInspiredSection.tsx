"use client";

import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { useRef } from "react";
import { Logo3D } from "./Logo3D";
import { FLOAT_TRANSITION, SLOW_FLOAT_TRANSITION, SOFT_SPRING } from "./motionTokens";

function MeasurementFrame() {
  return (
    <div className="absolute inset-0 pointer-events-none">
      <div className="absolute left-1/2 top-[-18%] h-[32%] border-l border-dashed border-[#2a1712]/18" />
      <div className="absolute bottom-[-18%] left-1/2 h-[32%] border-l border-dashed border-[#2a1712]/18" />
      <div className="absolute left-[-14%] top-1/2 w-[28%] border-t border-dashed border-[#2a1712]/18" />
      <div className="absolute right-[-14%] top-1/2 w-[28%] border-t border-dashed border-[#2a1712]/18" />
      <div className="absolute left-[14%] top-[14%] h-2 w-2 rounded-full bg-[#2a1712]/20" />
      <div className="absolute right-[12%] top-[18%] h-2.5 w-2.5 rounded-full bg-[#ee2b3a]" />
      <div className="absolute bottom-[16%] left-[18%] h-2 w-2 rounded-full bg-[#2a1712]/16" />
      <div className="absolute inset-[22%] rounded-full border border-dashed border-[#2a1712]/12" />
      <div className="absolute inset-[4%] rounded-full border border-[#2a1712]/6" />
    </div>
  );
}

export function OryzoInspiredSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress: rawScrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });
  const scrollYProgress = useSpring(rawScrollYProgress, SOFT_SPRING);

  const stageWarmth = useTransform(
    scrollYProgress,
    [0, 0.42, 0.75, 1],
    [
      "radial-gradient(circle at 20% 50%, rgba(255,228,204,0.8), rgba(255,246,234,0.98) 44%, #fffaf2 100%)",
      "radial-gradient(circle at 28% 52%, rgba(255,223,196,0.78), rgba(255,246,234,0.98) 48%, #fffaf2 100%)",
      "radial-gradient(circle at 42% 52%, rgba(255,226,202,0.74), rgba(255,247,238,0.98) 54%, #fffaf2 100%)",
      "radial-gradient(circle at 26% 50%, rgba(255,232,213,0.8), rgba(255,250,244,0.98) 58%, #fffaf2 100%)",
    ],
  );

  const objectX = useTransform(scrollYProgress, [0, 0.22, 0.52, 0.78, 1], ["1vw", "-2vw", "-4vw", "-2vw", "-1vw"]);
  const objectY = useTransform(scrollYProgress, [0, 0.2, 0.48, 0.74, 1], ["12vh", "6vh", "1vh", "-1vh", "0vh"]);
  const objectScale = useTransform(scrollYProgress, [0, 0.2, 0.5, 0.78, 1], [1.08, 1.02, 1.14, 1.22, 1.04]);
  const objectRotate = useTransform(scrollYProgress, [0, 0.32, 0.58, 0.85, 1], [-8, 12, 0, -8, 0]);
  const frameScale = useTransform(scrollYProgress, [0, 0.28, 0.62, 1], [0.92, 1.04, 1.06, 0.94]);
  const frameOpacity = useTransform(scrollYProgress, [0, 0.08, 0.92, 1], [0, 1, 1, 0.72]);
  const introOpacity = useTransform(scrollYProgress, [0, 0.12, 0.24], [1, 1, 0]);
  const introY = useTransform(scrollYProgress, [0, 0.24], [0, -24]);
  const leftCopyX = useTransform(scrollYProgress, [0, 0.16, 0.32], ["-4vw", "0vw", "-2vw"]);
  const leftCopyOpacity = useTransform(scrollYProgress, [0.04, 0.18, 0.42], [0, 1, 0.55]);
  const hugeTextX = useTransform(scrollYProgress, [0.2, 0.46, 0.78, 1], ["28vw", "2vw", "-8vw", "-22vw"]);
  const hugeTextScale = useTransform(scrollYProgress, [0.24, 0.52, 1], [1, 1.08, 0.98]);
  const hugeTextOpacity = useTransform(scrollYProgress, [0.14, 0.26, 0.88, 1], [0, 0.95, 0.92, 0.25]);
  const ribbonLeftX = useTransform(scrollYProgress, [0.45, 0.66, 0.88], ["-52vw", "-8vw", "8vw"]);
  const ribbonRightX = useTransform(scrollYProgress, [0.45, 0.66, 0.88], ["52vw", "8vw", "22vw"]);
  const ribbonOpacity = useTransform(scrollYProgress, [0.42, 0.54, 0.9], [0, 0.68, 0.55]);
  const finalTitleX = useTransform(scrollYProgress, [0.58, 0.78, 1], ["-10vw", "0vw", "0vw"]);
  const finalTitleOpacity = useTransform(scrollYProgress, [0.54, 0.7, 1], [0, 1, 1]);
  const orbitRotate = useTransform(scrollYProgress, [0.2, 1], [0, 18]);
  const haloScale = useTransform(scrollYProgress, [0, 0.4, 0.8, 1], [0.96, 1.14, 1.08, 0.98]);

  return (
    <section id="motion-study" ref={ref} className="relative h-[340vh]">
      <motion.div style={{ background: stageWarmth }} className="sticky top-0 h-screen w-full overflow-hidden text-[#2a1712]">
        <div className="absolute inset-0 opacity-[0.16] [background-image:linear-gradient(rgba(42,23,18,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(42,23,18,0.1)_1px,transparent_1px)] [background-size:9vw_9vw]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_58%_56%,rgba(238,43,58,0.08)_0%,rgba(255,255,255,0)_28%,rgba(42,23,18,0.06)_90%)]" />

        <div className="absolute left-6 top-5 z-20 md:left-16 md:top-10">
          <Logo3D width={150} autoRotate={false} />
        </div>

        <div className="absolute right-5 top-8 z-20 hidden items-start gap-6 text-[9px] font-black uppercase leading-none text-[#2a1712] md:flex">
          {["Intro", "Services", "Loop", "Contact"].map((item, index) => (
            <span key={item} className="relative">
              {index === 0 && <span className="absolute -bottom-2 left-0 h-1 w-1 rounded-full bg-[#2a1712]" />}
              {item}
            </span>
          ))}
        </div>

        <motion.div style={{ opacity: introOpacity, y: introY }} className="absolute left-[50%] top-[17%] z-10 hidden -translate-x-1/2 text-center md:block">
          <p className="font-display text-[clamp(2.8rem,6vw,6.8rem)] font-black leading-none text-[#2a1712]/8" style={{ letterSpacing: 0 }}>
            Powered by AI
          </p>
          <p className="-mt-2 text-xs font-black uppercase text-[#ee2b3a]">ANTI-01</p>
        </motion.div>

        <motion.div style={{ x: leftCopyX, opacity: leftCopyOpacity }} className="absolute left-8 top-[36%] z-20 max-w-[15rem] text-xs font-black uppercase leading-[1.15] text-[#2a1712]/56 md:left-16 md:text-sm">
          So fast,
          <br />
          so repeatable,
          <br />
          so anti-agency.
        </motion.div>

        <motion.h2 style={{ x: hugeTextX, scale: hugeTextScale, opacity: hugeTextOpacity, letterSpacing: 0 }} className="absolute left-[4vw] top-[24%] z-10 whitespace-nowrap font-display text-[clamp(4.5rem,12vw,11rem)] font-black leading-[0.82] text-[#2a1712]">
          it&apos;s adaptive
        </motion.h2>

        <motion.div style={{ x: ribbonLeftX, opacity: ribbonOpacity }} className="absolute left-0 top-[52%] z-20 h-6 w-[34vw] rounded-full bg-[#ee2b3a] shadow-[0_0_22px_rgba(238,43,58,0.26)] md:h-8">
          <div className="h-full w-full rounded-full border-y border-white/20 bg-[linear-gradient(90deg,rgba(255,255,255,0.22),transparent_24%,rgba(0,0,0,0.22)_78%)]" />
        </motion.div>
        <motion.div style={{ x: ribbonRightX, opacity: ribbonOpacity }} className="absolute right-0 top-[52%] z-20 h-6 w-[28vw] rounded-full bg-[#ee2b3a] shadow-[0_0_22px_rgba(238,43,58,0.26)] md:h-8">
          <div className="h-full w-full rounded-full border-y border-white/20 bg-[linear-gradient(90deg,rgba(0,0,0,0.2),transparent_52%,rgba(255,255,255,0.24))]" />
        </motion.div>

        <motion.div style={{ x: objectX, y: objectY, scale: frameScale, opacity: frameOpacity }} className="absolute left-1/2 top-[60%] z-30 h-[min(58vw,420px)] w-[min(58vw,420px)] -translate-x-1/2 -translate-y-1/2">
          <MeasurementFrame />
        </motion.div>

        <motion.div style={{ x: objectX, y: objectY, scale: objectScale, rotateY: objectRotate }} className="absolute left-1/2 top-[60%] z-40 flex h-[min(52vw,360px)] w-[min(52vw,360px)] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full">
          <div className="absolute inset-[-12%] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.48),rgba(255,255,255,0.12)_36%,transparent_72%)] blur-[18px]" />
          <div className="absolute inset-[-4%] rounded-full bg-[radial-gradient(circle,rgba(238,43,58,0.22),rgba(238,43,58,0.08)_38%,transparent_74%)] blur-[42px]" />
          <div className="absolute bottom-[14%] left-1/2 h-[18%] w-[46%] -translate-x-1/2 rounded-[50%] bg-[radial-gradient(ellipse_at_center,rgba(78,25,18,0.22),transparent_72%)] blur-2xl" />
          <motion.div
            className="absolute inset-[8%] rounded-full border border-[#ee2b3a]/10"
            style={{ scale: haloScale }}
          />
          <motion.div
            className="absolute inset-[1%] rounded-full"
            style={{
              rotate: orbitRotate,
              border: "1px dashed rgba(42,23,18,0.14)",
            }}
          />
          <motion.div className="absolute inset-[14%] rounded-full bg-[#ee2b3a]/12 blur-[42px]" style={{ scale: haloScale }} />
          <motion.div
            className="absolute left-[11%] top-[20%] h-3.5 w-3.5 rounded-full bg-[#ee2b3a]"
            animate={{ y: [0, -8, 0], x: [0, 4, 0] }}
            transition={FLOAT_TRANSITION}
          />
          <motion.div
            className="absolute right-[13%] bottom-[18%] h-2.5 w-2.5 rounded-full bg-[#2a1712]/24"
            animate={{ y: [0, 6, 0], x: [0, -5, 0] }}
            transition={SLOW_FLOAT_TRANSITION}
          />
          <motion.div
            className="absolute left-[18%] top-[16%] h-[62%] w-[62%] rounded-full border border-white/20"
            animate={{ rotate: [0, 10, 0] }}
            transition={SLOW_FLOAT_TRANSITION}
          />
          <motion.div
            className="absolute inset-[22%] rounded-full"
            animate={{ opacity: [0.4, 0.7, 0.4] }}
            transition={FLOAT_TRANSITION}
            style={{
              background:
                "conic-gradient(from 180deg, rgba(255,255,255,0) 0deg, rgba(255,255,255,0.16) 46deg, rgba(255,255,255,0) 112deg, rgba(255,255,255,0) 360deg)",
              filter: "blur(2px)",
            }}
          />
          <motion.div
            className="absolute inset-0 flex items-center justify-center"
            animate={{ y: [0, -7, 0], rotateZ: [0, -1.2, 0, 1.2, 0] }}
            transition={FLOAT_TRANSITION}
          >
            <Logo3D width={340} variant="hero" autoRotate={true} />
          </motion.div>
        </motion.div>

        <motion.div style={{ x: finalTitleX, opacity: finalTitleOpacity }} className="absolute left-6 top-20 z-30 md:left-16 md:top-24">
          <p className="font-display text-[clamp(2.6rem,6vw,6.5rem)] font-black leading-[0.82] text-[#2a1712]" style={{ letterSpacing: 0 }}>
            anti-agency
          </p>
          <p className="mt-2 max-w-xs text-xs font-bold uppercase leading-tight text-[#2a1712]/58 md:max-w-sm md:text-sm">
            creative systems that learn, ship, and improve on every loop.
          </p>
        </motion.div>

        <motion.div style={{ opacity: frameOpacity }} className="absolute bottom-8 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 text-[10px] font-black uppercase text-[#2a1712]/70">
          <span className="grid h-4 w-4 place-items-center rounded-full border border-[#2a1712]/35">v</span>
          Scroll to continue
        </motion.div>

        <div className="absolute bottom-10 right-8 z-20 hidden text-right text-[9px] font-black uppercase leading-none text-[#2a1712]/55 md:block">
          <div className="mb-2 border-t border-dashed border-[#2a1712]/40 pt-2">Adaptive</div>
          <div>Loop systems</div>
        </div>
      </motion.div>
    </section>
  );
}
