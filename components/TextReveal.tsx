"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

type TextRevealProps = {
  children: string;
  className?: string;
  staggerDelay?: number;
};

export function TextReveal({
  children,
  className = "",
  staggerDelay = 0.03,
}: TextRevealProps) {
  const words = children.split(" ");

  return (
    <motion.span className={className}>
      {words.map((word, wordIdx) => (
        <motion.span
          key={wordIdx}
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.5,
            delay: wordIdx * staggerDelay,
            ease: [0.22, 1, 0.36, 1],
          }}
          viewport={{ once: true, margin: "-80px" }}
          className="inline-block mr-1"
        >
          {word}
        </motion.span>
      ))}
    </motion.span>
  );
}
