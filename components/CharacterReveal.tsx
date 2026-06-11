"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface CharacterRevealProps {
  children: string;
  as?: "h1" | "h2" | "h3" | "p" | "span" | "div";
  className?: string;
  delay?: number;
  staggerDelay?: number;
  duration?: number;
}

export function CharacterReveal({
  children,
  as: Component = "span",
  className = "",
  delay = 0,
  staggerDelay = 0.02,
  duration = 0.4,
}: CharacterRevealProps) {
  const characters = children.split("");
  
  const container = {
    hidden: { opacity: 0 },
    visible: (i = 1) => ({
      opacity: 1,
      transition: {
        staggerChildren: staggerDelay,
        delayChildren: delay,
      },
    }),
  };

  const child = {
    hidden: {
      opacity: 0,
      y: 20,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        damping: 12,
        stiffness: 200,
        duration,
      },
    },
  };

  return (
    <motion.div
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.5 }}
      className={className}
    >
      {characters.map((char, index) => (
        <motion.span
          key={`${index}-${char}`}
          variants={child}
          className="inline-block"
          style={{
            whiteSpace: char === " " ? "pre" : "normal",
          }}
        >
          {char}
        </motion.span>
      ))}
    </motion.div>
  );
}

interface LineRevealProps {
  lines: string[];
  as?: "h1" | "h2" | "h3" | "p" | "span" | "div";
  className?: string;
  delay?: number;
  staggerDelay?: number;
}

export function LineReveal({
  lines,
  as: Component = "div",
  className = "",
  delay = 0,
  staggerDelay = 0.1,
}: LineRevealProps) {
  const container = {
    hidden: { opacity: 0 },
    visible: (i = 1) => ({
      opacity: 1,
      transition: {
        staggerChildren: staggerDelay,
        delayChildren: delay,
      },
    }),
  };

  const line = {
    hidden: {
      opacity: 0,
      y: 30,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        damping: 12,
        stiffness: 200,
      },
    },
  };

  return (
    <motion.div
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.5 }}
      className={className}
    >
      {lines.map((lineText, index) => (
        <motion.div key={index} variants={line} className="block">
          {lineText}
        </motion.div>
      ))}
    </motion.div>
  );
}
