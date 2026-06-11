"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ScrollZoom, Rotate3D, Parallax, RevealOnScroll } from "./ScrollEffects";

export function EffectsShowcase() {
  const ref = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start center", "end center"],
  });

  // Staggered scale animations
  const box1Scale = useTransform(scrollYProgress, [0, 0.3, 0.6, 1], [0.8, 1, 1, 0.9]);
  const box2Scale = useTransform(scrollYProgress, [0.1, 0.4, 0.7, 1], [0.7, 1, 1, 0.85]);
  const box3Scale = useTransform(scrollYProgress, [0.2, 0.5, 0.8, 1], [0.6, 1, 1, 0.8]);

  const box1Rotate = useTransform(scrollYProgress, [0, 1], [0, 360]);
  const box2RotateX = useTransform(scrollYProgress, [0, 1], [0, 45]);
  const box3RotateY = useTransform(scrollYProgress, [0, 1], [0, 45]);

  return (
    <section ref={ref} className="relative h-[180vh] bg-[#fff8ef] overflow-hidden">
      {/* Sticky showcase */}
      <motion.div 
        className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center"
      >
        {/* Background gradient animation */}
        <div className="absolute inset-0 opacity-30">
          <div className="spotlight spotlight-section" />
        </div>

        {/* Content container */}
        <div
          ref={containerRef}
          className="relative h-full w-full flex flex-col items-center justify-center px-6"
        >
          {/* Top label */}
          <RevealOnScroll className="absolute top-12 text-center pointer-events-none">
            <p className="text-label text-[#6f625a] mb-2">SCROLL EFFECTS</p>
            <h2 className="text-display-xl font-display font-bold">
              Zoom. Rotate. Transform.
            </h2>
          </RevealOnScroll>

          {/* 3D Boxes showcase */}
          <div className="relative w-full h-full flex items-center justify-center gap-8">
            {/* Box 1: Scale + Rotate */}
            <Rotate3D className="absolute">
              <motion.div
                style={{
                  scale: box1Scale,
                  rotate: box1Rotate,
                }}
                className="w-32 h-32 md:w-48 md:h-48 rounded-2xl"
                whileHover={{ scale: 1.1 }}
              >
                <div className="w-full h-full rounded-2xl bg-gradient-to-br from-red-600 to-red-900 shadow-2xl flex items-center justify-center">
                  <span className="text-white font-display font-bold text-2xl">01</span>
                </div>
              </motion.div>
            </Rotate3D>

            {/* Box 2: RotateX */}
            <Rotate3D className="absolute" perspective={1500}>
              <motion.div
                style={{
                  scale: box2Scale,
                  rotateX: box2RotateX,
                }}
                className="w-32 h-32 md:w-48 md:h-48 rounded-2xl"
              >
                <div className="w-full h-full rounded-2xl bg-gradient-to-br from-purple-600 to-purple-900 shadow-2xl flex items-center justify-center">
                  <span className="text-white font-display font-bold text-2xl">02</span>
                </div>
              </motion.div>
            </Rotate3D>

            {/* Box 3: RotateY */}
            <Rotate3D className="absolute">
              <motion.div
                style={{
                  scale: box3Scale,
                  rotateY: box3RotateY,
                }}
                className="w-32 h-32 md:w-48 md:h-48 rounded-2xl"
              >
                <div className="w-full h-full rounded-2xl bg-gradient-to-br from-cyan-600 to-cyan-900 shadow-2xl flex items-center justify-center">
                  <span className="text-white font-display font-bold text-2xl">03</span>
                </div>
              </motion.div>
            </Rotate3D>
          </div>

          {/* Bottom text */}
          <motion.div
            style={{
              opacity: useTransform(scrollYProgress, [0.5, 1], [0, 1]),
            }}
            className="absolute bottom-12 text-center pointer-events-none max-w-2xl"
          >
            <p className="text-neutral-400 text-sm md:text-base leading-relaxed">
              Keep scrolling to see 3D rotations, zoom effects, parallax movements, and staggered reveals.
              This is what makes modern web experiences feel premium.
            </p>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
