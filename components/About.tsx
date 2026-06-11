"use client";

import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { useRef } from "react";
import { Logo3D } from "./Logo3D";
import { CharacterReveal } from "./CharacterReveal";
import { FLOAT_TRANSITION, SOFT_SPRING } from "./motionTokens";

export function About() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress: rawScrollYProgress } = useScroll({
    target: ref,
    offset: ["start center", "end center"],
  });
  const scrollYProgress = useSpring(rawScrollYProgress, SOFT_SPRING);

  // Enhanced zoom effect for whole section
  const contentScale = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.9, 1, 1, 0.95]);
  const contentOpacity = useTransform(scrollYProgress, [-0.1, 0.15, 0.85, 1.1], [0.8, 1, 1, 0.8]);

  // Animate each line of text with staggered reveals
  const line1Opacity = useTransform(scrollYProgress, [0, 0.15], [0, 1]);
  const line1Clip = useTransform(scrollYProgress, [0, 0.15], [100, 0]);

  const line2Opacity = useTransform(scrollYProgress, [0.1, 0.25], [0, 1]);
  const line2Clip = useTransform(scrollYProgress, [0.1, 0.25], [100, 0]);

  const bodyOpacity = useTransform(scrollYProgress, [0.2, 0.35], [0, 1]);

  const logoOpacity = useTransform(scrollYProgress, [0.4, 0.55, 0.65], [0, 1, 0]);
  const logoScale = useTransform(scrollYProgress, [0.4, 0.55, 0.65], [0.6, 1, 0.85]);
  const logoY = useTransform(scrollYProgress, [0.4, 0.55, 0.65], [150, 0, -80]);

  const brandPoints = [
    "Strategic brand-first approach",
    "Creative and technical execution",
    "AI-powered systems built to scale",
  ];

  return (
    <section
      ref={ref}
      id="about"
      className="relative h-[150vh] bg-[#fff8ef] overflow-hidden"
    >
      <motion.div 
        className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden"
        style={{
          scale: contentScale,
          opacity: contentOpacity,
        }}
      >
        {/* Spotlight */}
        <div className="absolute inset-0 opacity-20 pointer-events-none">
          <div className="spotlight spotlight-section" />
        </div>

        {/* Main text content */}
        <div className="relative z-10 mx-auto max-w-6xl px-6 md:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(20rem,0.9fr)] lg:gap-16">
            <div className="space-y-8">
              <motion.div
                style={{
                  opacity: line1Opacity,
                  clipPath: line1Clip.get()
                    ? `inset(0 ${line1Clip.get()}% 0 0)`
                    : "inset(0 0 0 0)",
                }}
                className="overflow-hidden"
              >
                <h2 className="max-w-[10ch] font-display text-[clamp(2.8rem,6vw,5.9rem)] font-bold leading-[0.9] tracking-[-0.06em] text-[#211713]">
                  <CharacterReveal delay={0} staggerDelay={0.03} className="block">
                    YOUR BRAND DESERVES MEMORY.
                  </CharacterReveal>
                </h2>
              </motion.div>

              <motion.div
                style={{ opacity: bodyOpacity }}
                className="space-y-6 max-w-2xl"
              >
                <p className="text-sm font-display font-semibold uppercase tracking-[0.22em] text-[#8d7f75]">
                  Anti-Agency | Your brand-building partner
                </p>
                <p className="text-lg md:text-[1.55rem] text-[#4f433c] leading-[1.55]">
                  Most agencies focus on campaigns, ads, and short-term results.
                </p>
                <p className="text-lg md:text-[1.55rem] text-[#4f433c] leading-[1.55]">
                  We focus on building brands that people remember, trust, and choose.
                </p>
              </motion.div>
            </div>

            <motion.div
              style={{ opacity: line2Opacity }}
              className="relative lg:pl-6"
            >
              <div className="rounded-[2rem] border border-[#211713]/10 bg-[linear-gradient(135deg,rgba(255,255,255,0.72),rgba(250,239,228,0.94))] p-6 shadow-[0_20px_70px_rgba(33,23,19,0.05)] md:p-8">
                <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#8d7f75]">
                  What changes with us
                </p>
                <p className="mt-5 text-base leading-7 text-[#5f5048] md:text-lg">
                  From strategy and branding to digital experiences and AI-powered content, every solution is designed to strengthen your brand and accelerate your business.
                </p>

                <div className="mt-8 space-y-4">
                  {brandPoints.map((point, index) => (
                    <div key={point} className="flex items-start gap-4 border-t border-[#211713]/8 pt-4 first:border-t-0 first:pt-0">
                      <span className="mt-0.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#ee2b3a]">
                        0{index + 1}
                      </span>
                      <p className="text-sm leading-6 text-[#4f433c] md:text-[15px]">{point}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Cinematic logo sequence - triggers mid-scroll */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-20">
          {/* Large logo on the right */}
          <motion.div
            style={{
              opacity: logoOpacity,
              scale: logoScale,
              y: logoY,
              position: "absolute",
              right: "9%",
              top: "14%",
              zIndex: 20,
            }}
            className="w-40 md:w-56"
          >
            <motion.div
              animate={{
                y: [0, 16, 0],
                rotate: [0, 0.8, 0],
              }}
              transition={FLOAT_TRANSITION}
            >
              <Logo3D width={320} variant="hero" autoRotate={true} />
            </motion.div>
          </motion.div>
        </div>

        {/* Background elements */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(238,43,58,0.02),transparent_70%)]" />
        </div>
      </motion.div>
    </section>
  );
}
