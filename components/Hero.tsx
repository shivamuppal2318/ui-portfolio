"use client";

import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { Logo3D } from "./Logo3D";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

function RevealWords({ text, delay = 0 }: { text: string; delay?: number }) {
  return (
    <span className="block">
      {text.split(" ").map((word, index) => (
        <motion.span
          key={`${word}-${index}`}
          initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.8, delay: delay + index * 0.05, ease: EASE }}
          className="mr-[0.18em] inline-block"
        >
          {word}
        </motion.span>
      ))}
    </span>
  );
}

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress: rawProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });
  const progress = useSpring(rawProgress, { stiffness: 72, damping: 22, mass: 0.32 });

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothMouseX = useSpring(mouseX, { stiffness: 70, damping: 20, mass: 0.6 });
  const smoothMouseY = useSpring(mouseY, { stiffness: 70, damping: 20, mass: 0.6 });

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      if (!stageRef.current || prefersReducedMotion) return;
      const rect = stageRef.current.getBoundingClientRect();
      mouseX.set((event.clientX - rect.left - rect.width / 2) * 0.018);
      mouseY.set((event.clientY - rect.top - rect.height / 2) * 0.018);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY, prefersReducedMotion]);

  const introOpacity = useTransform(progress, [0, 0.05, 0.2, 0.29], [0, 1, 1, 0]);
  const introLeftX = useTransform(progress, [0, 0.12, 0.29], [-24, 0, -70]);
  const introRightX = useTransform(progress, [0, 0.12, 0.29], [24, 0, 70]);

  const freeLogoOpacity = useTransform(progress, [0, 0.04, 0.2, 0.32], [0, 1, 1, 0]);
  const freeLogoScale = useTransform(progress, [0, 0.14, 0.3], [0.82, 1, 0.58]);
  const freeLogoY = useTransform(progress, [0, 0.18, 0.31], [28, 0, -90]);
  const freeLogoRotate = useTransform(progress, [0, 0.16, 0.3], [-5, 5, 16]);

  const poweredOpacity = useTransform(progress, [0.2, 0.29, 0.57, 0.68], [0, 1, 1, 0]);
  const poweredY = useTransform(progress, [0.2, 0.32, 0.66], [34, 0, -34]);
  const poweredBlur = useTransform(progress, [0.2, 0.29, 0.6, 0.68], ["blur(14px)", "blur(0px)", "blur(0px)", "blur(12px)"]);

  const handOpacity = useTransform(progress, [0.22, 0.31, 0.72, 0.84], [0, 1, 1, 0]);
  const handY = useTransform(progress, [0.22, 0.38, 0.62, 0.84], [250, 56, 20, -90]);
  const handScale = useTransform(progress, [0.22, 0.42, 0.66, 0.84], [0.76, 0.96, 1.04, 0.72]);
  const handRotate = useTransform(progress, [0.22, 0.42, 0.65, 0.84], [-6, 0, 2, -8]);

  const glowOpacity = useTransform(progress, [0.32, 0.44, 0.58, 0.7], [0, 0.2, 0.9, 0]);
  const glowScale = useTransform(progress, [0.32, 0.56, 0.7], [0.8, 1.08, 1.2]);

  const productOpacity = useTransform(progress, [0.68, 0.77, 0.96, 1], [0, 1, 1, 0.7]);
  const productScale = useTransform(progress, [0.68, 0.82, 1], [0.72, 1, 1.04]);
  const productRotateY = useTransform(progress, [0.68, 0.84, 1], [-26, 0, 8]);
  const productY = useTransform(progress, [0.68, 0.8, 0.92, 1], [110, -18, -62, -78]);
  const frameRotate = useTransform(progress, [0.72, 1], [0, 24]);

  const finalCopyOpacity = useTransform(progress, [0.72, 0.8, 0.98], [0, 1, 1]);
  const finalCopyX = useTransform(progress, [0.72, 0.84], [-28, 0]);
  const creamOverlayOpacity = useTransform(progress, [0.94, 1], [0, 1]);
  const scrollOpacity = useTransform(progress, [0, 0.12], [1, 0]);

  return (
    <section id="top" ref={ref} className="relative h-[420vh] bg-[#130d0b]">
      <div ref={stageRef} className="sticky top-0 h-screen overflow-hidden bg-[#130d0b] text-[#f6eadc]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_12%_82%,rgba(155,74,34,0.32),transparent_34%),radial-gradient(circle_at_51%_46%,rgba(83,35,23,0.35),transparent_32%),linear-gradient(90deg,#1b110e_0%,#120c0b_50%,#140d0c_100%)]" />

        <motion.div
          style={{ opacity: glowOpacity, scale: glowScale }}
          className="absolute inset-0 bg-[radial-gradient(circle_at_50%_56%,rgba(255,82,154,0.34),transparent_30%),radial-gradient(circle_at_8%_40%,rgba(69,230,255,0.2),transparent_26%),radial-gradient(circle_at_96%_28%,rgba(244,32,255,0.26),transparent_28%)] blur-2xl"
        />

        <div className="absolute inset-0 opacity-[0.035] [background-image:linear-gradient(rgba(255,255,255,0.3)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.3)_1px,transparent_1px)] [background-size:8vw_8vw]" />

        <motion.div
          style={{ opacity: introOpacity, x: introLeftX }}
          className="absolute left-[4vw] top-[51%] z-20 hidden max-w-[19rem] -translate-y-1/2 lg:block xl:left-[5vw] xl:max-w-[21rem]"
        >
          <div className="mb-8 flex items-center gap-3 text-[0.6rem] font-semibold uppercase tracking-[0.32em] text-[#c9ac9c]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#d45536]" />
            Brand Systems / 01
          </div>
          <div className="font-display text-[clamp(3.2rem,5.1vw,5.8rem)] font-bold leading-[0.88] tracking-[-0.065em]">
            <RevealWords text="We don't" delay={0.15} />
            <RevealWords text="just" delay={0.28} />
            <RevealWords text="market." delay={0.41} />
          </div>
          <div className="mt-8 h-px w-28 bg-[#d45536]/70" />
        </motion.div>

        <motion.div
          style={{ opacity: introOpacity, x: introRightX }}
          className="absolute right-[3vw] top-[46%] z-30 hidden max-w-[18rem] -translate-y-1/2 lg:block xl:right-[5vw] xl:max-w-[21rem]"
        >
          <div className="mb-8 text-[0.6rem] font-semibold uppercase tracking-[0.32em] text-[#d45536]">
            Anti-Agency / Adaptive
          </div>
          <div className="font-display text-[clamp(2.4rem,3.6vw,4rem)] font-bold leading-[0.9] tracking-[-0.065em] text-[#d95a3a]">
            <RevealWords text="We build" delay={0.28} />
            <RevealWords text="systems" delay={0.41} />
            <RevealWords text="that adapt." delay={0.54} />
          </div>
          <p className="mt-8 max-w-[20rem] border-l border-[#d45536]/45 pl-5 text-[0.98rem] leading-7 text-[#d8c7bb]">
            Strategy, identity, digital products, and AI workflows operating as one repeatable brand system.
          </p>
        </motion.div>

        <motion.div
          style={{
            opacity: freeLogoOpacity,
            scale: freeLogoScale,
            y: freeLogoY,
            rotateZ: freeLogoRotate,
            x: useTransform(smoothMouseX, (value) => value * 0.32),
          }}
          className="absolute left-[52%] top-[52%] z-20 -translate-x-1/2 -translate-y-1/2"
        >
          <div className="absolute inset-[-30%] rounded-full bg-[radial-gradient(circle,rgba(212,84,54,0.34),transparent_66%)] blur-3xl" />
          <div className="absolute left-1/2 top-1/2 h-[29rem] w-[29rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/12" />
          <Logo3D width={520} height={390} variant="hero" autoRotate />
        </motion.div>

        <motion.div
          style={{ opacity: poweredOpacity, y: poweredY, filter: poweredBlur }}
          className="absolute inset-x-0 top-[13%] z-30 text-center"
        >
          <h2 className="font-display text-[clamp(4rem,9vw,9rem)] font-medium leading-none tracking-[-0.07em] text-[#f6eadc]">
            Powered by AI<sup className="align-top text-[0.38em]">*</sup>
          </h2>
          <div className="mt-2 text-[0.72rem] font-semibold uppercase tracking-[0.24em] text-[#d45536]">ANTI-01</div>
        </motion.div>

        <motion.div
          style={{
            opacity: handOpacity,
            y: handY,
            scale: handScale,
            rotateZ: handRotate,
            x: useTransform(smoothMouseX, (value) => value * 0.16),
          }}
          className="absolute bottom-[-12rem] left-1/2 z-20 w-[38rem] -translate-x-1/2 md:bottom-[-15rem] md:w-[50rem]"
        >
          <Image
            src="/hand-disc-cutout.png"
            alt=""
            width={787}
            height={762}
            priority
            className="h-auto w-full select-none"
          />

        </motion.div>

        <motion.div
          style={{ opacity: poweredOpacity }}
          className="absolute bottom-[12%] left-[9%] z-30 hidden text-center text-[0.58rem] font-semibold uppercase tracking-[0.24em] text-[#bda497] md:block"
        >
          <div className="mb-4 text-2xl font-light">♧</div>
          Move over the object
        </motion.div>

        <motion.div
          style={{ opacity: poweredOpacity }}
          className="absolute bottom-[13%] right-[8%] z-30 hidden max-w-[18rem] font-display text-[1.15rem] font-bold uppercase leading-[1.05] text-[#f6eadc] md:block"
        >
          AI fills in the gaps.
          <br />
          We keep the brand human.
        </motion.div>

        <motion.div
          style={{
            opacity: productOpacity,
            scale: productScale,
            y: productY,
            rotateY: productRotateY,
            x: useTransform(smoothMouseX, (value) => value * 0.22),
          }}
          className="absolute left-[68%] top-[54%] z-30 flex h-[22rem] w-[22rem] -translate-x-1/2 -translate-y-1/2 items-center justify-center md:h-[29rem] md:w-[29rem] lg:left-[67%] lg:top-[52%]"
        >
          <motion.div
            style={{ rotate: frameRotate }}
            className="absolute inset-0 rounded-full border border-dashed border-white/18"
          />
          <div className="absolute inset-[10%] rounded-full border border-white/10" />
          <div className="absolute left-1/2 top-[-16%] h-[25%] border-l border-dashed border-white/18" />
          <div className="absolute bottom-[-16%] left-1/2 h-[25%] border-l border-dashed border-white/18" />
          <div className="absolute left-[-16%] top-1/2 w-[25%] border-t border-dashed border-white/18" />
          <div className="absolute right-[-16%] top-1/2 w-[25%] border-t border-dashed border-white/18" />

          <div className="relative flex h-[68%] w-[68%] items-center justify-center rounded-full bg-[radial-gradient(circle,rgba(212,84,54,0.2),rgba(57,24,16,0.8)_68%)] shadow-[0_28px_70px_rgba(0,0,0,0.4)]">
            <Logo3D width={350} height={245} variant="hero" autoRotate />
          </div>
        </motion.div>

        <motion.div
          style={{ opacity: finalCopyOpacity, x: finalCopyX }}
          className="absolute left-[6vw] top-1/2 z-30 hidden -translate-y-1/2 lg:block"
        >
          <div className="text-[0.62rem] font-semibold uppercase tracking-[0.3em] text-[#c5a99a]">So portable,</div>
          <div className="mt-4 font-display text-[clamp(3rem,5vw,5.4rem)] font-bold leading-[0.9] tracking-[-0.06em]">
            One system.
            <br />
            Every surface.
          </div>
        </motion.div>

        <motion.div
          style={{ opacity: finalCopyOpacity }}
          className="absolute bottom-[6%] left-[68%] z-30 -translate-x-1/2 text-[0.58rem] font-semibold uppercase tracking-[0.26em] text-[#bda497] lg:left-[67%]"
        >
          Scroll to continue
        </motion.div>

        <motion.div style={{ opacity: scrollOpacity }} className="absolute bottom-8 left-1/2 z-30 flex -translate-x-1/2 items-center gap-4 text-[0.62rem] font-semibold uppercase tracking-[0.28em] text-[#a88f81]">
          <motion.span
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-lg text-[#f6eadc]"
            animate={prefersReducedMotion ? undefined : { y: [0, 5, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          >
            ↓
          </motion.span>
          Scroll to explore
        </motion.div>

        <motion.div
          style={{ opacity: creamOverlayOpacity }}
          className="pointer-events-none absolute inset-0 z-40 bg-[linear-gradient(180deg,rgba(255,248,239,0)_0%,rgba(255,248,239,0.35)_45%,#fff8ef_100%)]"
        />
      </div>
    </section>
  );
}
