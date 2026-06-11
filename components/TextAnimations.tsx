"use client";

import { motion } from "framer-motion";

interface WaveRevealProps {
  children: string;
  className?: string;
  delay?: number;
  colorHex?: string;
}

export function WaveReveal({
  children,
  className = "",
  delay = 0,
  colorHex = "#ee2b3a",
}: WaveRevealProps) {
  const characters = children.split("");

  const container = {
    hidden: { opacity: 0 },
    visible: (i = 1) => ({
      opacity: 1,
      transition: {
        staggerChildren: 0.03,
        delayChildren: delay,
      },
    }),
  };

  const child = {
    hidden: {
      opacity: 0,
      y: 10,
    },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        damping: 12,
        stiffness: 200,
        delay: i * 0.02,
      },
    }),
  };

  return (
    <motion.div
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.8 }}
      className={className}
    >
      {characters.map((char, index) => (
        <motion.span
          key={`${index}-${char}`}
          custom={index}
          variants={child}
          className="inline-block"
          style={{
            whiteSpace: char === " " ? "pre" : "normal",
            background: `linear-gradient(90deg, rgba(255,255,255,0.3), ${colorHex})`,
            backgroundClip: "text",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
          onMouseEnter={(e) => {
            const target = e.currentTarget as HTMLElement;
            target.style.webkitTextFillColor = "white";
            target.style.filter = "drop-shadow(0 0 8px " + colorHex + ")";
          }}
          onMouseLeave={(e) => {
            const target = e.currentTarget as HTMLElement;
            target.style.webkitTextFillColor = "transparent";
            target.style.filter = "none";
          }}
        >
          {char}
        </motion.span>
      ))}
    </motion.div>
  );
}

interface BlurRevealProps {
  children: string;
  className?: string;
  delay?: number;
  blurAmount?: number;
}

export function BlurReveal({
  children,
  className = "",
  delay = 0,
  blurAmount = 10,
}: BlurRevealProps) {
  const characters = children.split("");

  const container = {
    hidden: { opacity: 0 },
    visible: (i = 1) => ({
      opacity: 1,
      transition: {
        staggerChildren: 0.04,
        delayChildren: delay,
      },
    }),
  };

  const char = {
    hidden: {
      opacity: 0,
      filter: `blur(${blurAmount}px)`,
    },
    visible: {
      opacity: 1,
      filter: "blur(0px)",
      transition: {
        duration: 0.4,
        ease: "easeOut",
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
      {characters.map((character, index) => (
        <motion.span
          key={`${index}-${character}`}
          variants={char}
          className="inline-block"
          style={{
            whiteSpace: character === " " ? "pre" : "normal",
          }}
        >
          {character}
        </motion.span>
      ))}
    </motion.div>
  );
}

interface ScaleRevealProps {
  children: string;
  className?: string;
  delay?: number;
  staggerDelay?: number;
}

export function ScaleReveal({
  children,
  className = "",
  delay = 0,
  staggerDelay = 0.02,
}: ScaleRevealProps) {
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

  const char = {
    hidden: {
      opacity: 0,
      scale: 0,
    },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        type: "spring",
        damping: 15,
        stiffness: 300,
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
      {characters.map((character, index) => (
        <motion.span
          key={`${index}-${character}`}
          variants={char}
          className="inline-block"
          style={{
            whiteSpace: character === " " ? "pre" : "normal",
          }}
        >
          {character}
        </motion.span>
      ))}
    </motion.div>
  );
}
