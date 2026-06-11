"use client";

import { motion } from "framer-motion";

type AnimatedBgProps = {
  variant?: "subtle" | "medium" | "vibrant";
};

export function AnimatedBackground({ variant = "subtle" }: AnimatedBgProps) {
  const configs = {
    subtle: {
      opacity: 0.08,
      colors: ["rgba(238, 43, 58, 0.08)", "rgba(100, 200, 255, 0.05)"],
    },
    medium: {
      opacity: 0.12,
      colors: ["rgba(238, 43, 58, 0.12)", "rgba(100, 200, 255, 0.1)"],
    },
    vibrant: {
      opacity: 0.15,
      colors: ["rgba(238, 43, 58, 0.15)", "rgba(100, 200, 255, 0.12)"],
    },
  };

  const config = configs[variant];

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Floating blob 1 */}
      <motion.div
        className="absolute w-96 h-96 rounded-full blur-3xl"
        style={{
          background: `radial-gradient(circle, ${config.colors[0]}, transparent)`,
          left: "10%",
          top: "10%",
        }}
        animate={{
          x: [0, 50, 0],
          y: [0, 100, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Floating blob 2 */}
      <motion.div
        className="absolute w-80 h-80 rounded-full blur-3xl"
        style={{
          background: `radial-gradient(circle, ${config.colors[1]}, transparent)`,
          right: "15%",
          top: "40%",
        }}
        animate={{
          x: [0, -60, 0],
          y: [0, -80, 0],
          scale: [1, 1.15, 1],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1,
        }}
      />

      {/* Floating blob 3 */}
      <motion.div
        className="absolute w-72 h-72 rounded-full blur-3xl"
        style={{
          background: `radial-gradient(circle, ${config.colors[0]}, transparent)`,
          left: "40%",
          bottom: "-10%",
        }}
        animate={{
          x: [0, 100, 0],
          y: [0, 50, 0],
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2,
        }}
      />
    </div>
  );
}
