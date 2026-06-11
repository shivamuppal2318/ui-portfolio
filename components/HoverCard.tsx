"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

type HoverCardProps = {
  children: ReactNode;
  className?: string;
  hoverEffect?: "lift" | "glow" | "scale" | "slideUp";
};

export function HoverCard({
  children,
  className = "",
  hoverEffect = "lift",
}: HoverCardProps) {
  const effects = {
    lift: {
      initial: { y: 0, boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)" },
      hover: {
        y: -8,
        boxShadow: "0 20px 40px rgba(238, 43, 58, 0.15)",
      },
    },
    glow: {
      initial: { backgroundColor: "rgba(0, 0, 0, 0)" },
      hover: {
        backgroundColor: "rgba(238, 43, 58, 0.05)",
        boxShadow: "0 0 40px rgba(238, 43, 58, 0.2)",
      },
    },
    scale: {
      initial: { scale: 1 },
      hover: { scale: 1.02 },
    },
    slideUp: {
      initial: { y: 0, opacity: 0.9 },
      hover: { y: -4, opacity: 1 },
    },
  };

  return (
    <motion.div
      className={className}
      initial={effects[hoverEffect].initial}
      whileHover={effects[hoverEffect].hover}
      transition={{
        duration: 0.3,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  );
}
