"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { CharacterReveal } from "./CharacterReveal";

export function TheMark() {
  const ref = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  // Portal zoom effect - scales up as you scroll into it
  const portalScale = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.35, 1, 1.15, 0.4]);
  const portalOpacity = useTransform(scrollYProgress, [0, 0.12, 0.88, 1], [0, 1, 1, 0]);
  const portalRotateX = useTransform(scrollYProgress, [0, 0.15, 0.85, 1], [50, 0, 0, 40]);
  
  // Content reveals inside portal
  const contentOpacity = useTransform(scrollYProgress, [0, 0.18, 0.65, 1], [0, 0.2, 1, 0.3]);
  const contentScale = useTransform(scrollYProgress, [0, 0.22, 0.75, 1], [0.5, 0.8, 1, 0.85]);
  
  // Circle animations tied to scroll
  const circle1Rotation = useTransform(scrollYProgress, [0, 1], [0, 360]);
  const circle2Rotation = useTransform(scrollYProgress, [0, 1], [360, 0]);
  const circle3Rotation = useTransform(scrollYProgress, [0, 1], [0, -360]);
  
  // Background blur/vignette effect
  const bgBlur = useTransform(scrollYProgress, [0, 0.25, 0.75, 1], [0, 4, 4, 12]);
  const flashOpacity = useTransform(scrollYProgress, [0.82, 0.92, 1], [0, 0.24, 0.95]);
  const flashScale = useTransform(scrollYProgress, [0.82, 1], [0.4, 2.2]);
  const burstScale = useTransform(scrollYProgress, [0.76, 1], [0.2, 1.45]);
  const burstOpacity = useTransform(scrollYProgress, [0.76, 0.92, 1], [0, 0.42, 0]);
  const nextSectionLift = useTransform(scrollYProgress, [0.82, 0.94, 1], [0, -14, -120]);
  const shockwaveScale = useTransform(scrollYProgress, [0.8, 1], [0.28, 1.9]);
  const shockwaveOpacity = useTransform(scrollYProgress, [0.8, 0.96, 1], [0, 0.36, 0]);
  const impactScale = useTransform(scrollYProgress, [0.76, 0.84, 0.92, 1], [1, 1.26, 0.9, 0.24]);
  const impactRotate = useTransform(scrollYProgress, [0.76, 0.9, 1], [0, 3, -6]);
  const shakeX = useTransform(scrollYProgress, [0.8, 0.845, 0.89, 0.94, 1], [0, -12, 10, -4, 0]);
  const shakeY = useTransform(scrollYProgress, [0.8, 0.84, 0.88, 0.92, 1], [0, 8, -7, 3, 0]);

  // Circle positions for orbital effect
  const orbits = [
    { size: 300, distance: 120, speed: "20s" },
    { size: 280, distance: 160, speed: "30s" },
    { size: 260, distance: 200, speed: "40s" },
  ];

  return (
    <section
      ref={ref}
      className="relative h-[400vh] bg-gradient-to-b from-[#fff8ef] via-[#fff2e6] to-[#fff8ef]"
    >
      {/* Pinned container */}
      <motion.div
        className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden bg-[#fff8ef] perspective"
        style={{ x: shakeX, y: shakeY }}
      >
        
        {/* Background blur/vignette */}
        <motion.div
          style={{
            filter: bgBlur,
            background: "radial-gradient(circle, rgba(238,43,58,0.08) 0%, rgba(255,248,239,0.24) 50%, rgba(238,219,202,0.7) 100%)"
          }}
          className="absolute inset-0 pointer-events-none"
        />

        <motion.div
          className="pointer-events-none absolute left-1/2 top-1/2 h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#ee2b3a]/18"
          style={{ opacity: shockwaveOpacity, scale: shockwaveScale }}
        />
        <motion.div
          className="pointer-events-none absolute left-1/2 top-1/2 h-[22rem] w-[22rem] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
          style={{
            opacity: flashOpacity,
            scale: flashScale,
            background:
              "radial-gradient(circle, rgba(255,255,255,0.88) 0%, rgba(255,211,188,0.56) 26%, rgba(238,43,58,0.18) 48%, transparent 74%)",
          }}
        />

        {/* Portal wrapper - creates the 3D effect */}
        <motion.div
          ref={containerRef}
          style={{
            opacity: portalOpacity,
            scale: portalScale,
            rotateX: portalRotateX,
            perspective: 1200,
            y: nextSectionLift,
          }}
          className="relative w-full h-full flex items-center justify-center will-change-transform"
        >
          {/* Portal glow background */}
          <motion.div
            style={{
              opacity: contentOpacity,
            }}
            className="absolute inset-0 bg-gradient-to-b from-[#d97745]/14 via-transparent to-[#ee2b3a]/10 blur-3xl pointer-events-none"
          />

          {/* Animated orbital circles */}
          {orbits.map((orbit, idx) => (
            <motion.div
              key={idx}
              className="absolute rounded-full border-2 border-dashed border-[#d97745]/42 shadow-xl"
              style={{
                width: orbit.size,
                height: orbit.size,
                rotate: [circle1Rotation, circle2Rotation, circle3Rotation][idx],
                boxShadow: "0 0 30px rgba(217, 119, 69, 0.1)",
              }}
            >
              {/* Dots on the circle */}
              {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => {
                const rad = (angle * Math.PI) / 180;
                const x = (orbit.size / 2) * Math.cos(rad);
                const y = (orbit.size / 2) * Math.sin(rad);

                return (
                  <motion.div
                    key={angle}
                    className="absolute h-2 w-2 rounded-full bg-[#e67b3f] shadow-md"
                    style={{
                      left: `calc(50% + ${x}px - 4px)`,
                      top: `calc(50% + ${y}px - 4px)`,
                      opacity: contentOpacity,
                    }}
                    animate={{
                      boxShadow: [
                        "0 0 4px rgba(230, 123, 63, 0.3)",
                        "0 0 14px rgba(230, 123, 63, 0.72)",
                        "0 0 4px rgba(230, 123, 63, 0.3)",
                      ],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      delay: angle / 1000,
                    }}
                  />
                );
              })}
            </motion.div>
          ))}

          {/* Center content */}
          <motion.div
            style={{
              scale: contentScale,
              opacity: contentOpacity,
              rotateZ: impactRotate,
            }}
            className="relative z-10 text-center drop-shadow-2xl"
          >
            {/* Top label */}
            <motion.p
              className="mb-8 text-sm font-bold tracking-widest text-[#d56f3c] drop-shadow-lg"
              animate={{
                textShadow: [
                  "0 0 10px rgba(217, 119, 69, 0)",
                  "0 0 25px rgba(217, 119, 69, 0.42)",
                  "0 0 10px rgba(217, 119, 69, 0)",
                ],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
              }}
            >
              THE MARK
            </motion.p>

            {/* Main title with character reveal */}
            <motion.div className="mb-8" style={{ scale: impactScale }}>
              <h2 className="text-7xl font-bold text-[#211713] tracking-tighter drop-shadow-2xl">
                <CharacterReveal
                  delay={0.3}
                  staggerDelay={0.04}
                  className="block"
                >
                  ANTIAGENCY
                </CharacterReveal>
              </h2>
            </motion.div>

            {/* Description */}
            <motion.p
              className="mx-auto max-w-md text-sm leading-relaxed text-[#6a5b52] drop-shadow-lg"
              animate={{
                textShadow: [
                  "0 0 8px rgba(255, 255, 255, 0)",
                  "0 0 16px rgba(255, 255, 255, 0.22)",
                  "0 0 8px rgba(255, 255, 255, 0)",
                ],
              }}
              transition={{
                duration: 2.5,
                repeat: Infinity,
              }}
            >
              Not just a name. A system designed to think, adapt, and evolve
              with every cycle.
            </motion.p>

            {/* Floating dots around text */}
            {[...Array(6)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute h-1.5 w-1.5 rounded-full bg-[#d56f3c] shadow-md"
                style={{
                  left: `calc(50% + ${Math.cos((i / 6) * Math.PI * 2) * 100}px - 3px)`,
                  top: `calc(50% + ${Math.sin((i / 6) * Math.PI * 2) * 100}px - 3px)`,
                  opacity: contentOpacity,
                }}
                animate={{
                  y: [0, -16, 0],
                  x: [0, -12, 0],
                  boxShadow: [
                    "0 0 4px rgba(217, 119, 69, 0.32)",
                    "0 0 12px rgba(217, 119, 69, 0.62)",
                    "0 0 4px rgba(217, 119, 69, 0.32)",
                  ],
                }}
                transition={{
                  duration: 3.5 + i * 0.3,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: i * 0.18,
                }}
              />
            ))}
          </motion.div>

          <motion.div
            className="pointer-events-none absolute left-1/2 top-1/2 z-20 h-[30rem] w-[30rem] -translate-x-1/2 -translate-y-1/2"
            style={{ opacity: burstOpacity, scale: burstScale }}
          >
            {[...Array(12)].map((_, i) => {
              const angle = (i / 12) * Math.PI * 2;
              const x = Math.cos(angle) * 160;
              const y = Math.sin(angle) * 160;

              return (
                <motion.div
                  key={i}
                  className="absolute left-1/2 top-1/2 h-20 w-[3px] -translate-x-1/2 -translate-y-full rounded-full"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(255,255,255,0.95) 0%, rgba(255,170,122,0.82) 34%, rgba(238,43,58,0) 100%)",
                    rotate: `${(angle * 180) / Math.PI}deg`,
                    transformOrigin: "bottom center",
                    x,
                    y,
                    filter: "blur(0.4px)",
                  }}
                />
              );
            })}
          </motion.div>

          {/* Bottom gradient accent */}
          <motion.div
            style={{
              opacity: portalOpacity,
              scale: portalScale,
            }}
            className="absolute bottom-16 h-2 w-56 rounded-full bg-gradient-to-r from-[#d97745] via-[#ee2b3a] to-[#c05f39] blur-lg shadow-2xl"
          />

          {/* Side glow effect */}
          <motion.div
            style={{
              opacity: contentOpacity,
            }}
            className="absolute inset-0 rounded-full bg-gradient-to-r from-[#d97745]/8 via-transparent to-[#ee2b3a]/8 pointer-events-none"
          />
        </motion.div>

        <motion.div
          className="pointer-events-none absolute inset-0 z-30 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.96),rgba(255,240,228,0.68)_22%,rgba(255,248,239,0)_58%)]"
          style={{ opacity: flashOpacity }}
        />

      </motion.div>
    </section>
  );
}
