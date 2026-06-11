"use client";

import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

type FadeInProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  withZoom?: boolean;
  minScale?: number;
};

export function FadeIn({
  children,
  className = "",
  delay = 0,
  withZoom = false,
  minScale = 0.9,
}: FadeInProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  // Scroll-based zoom effect
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 85%", "end 30%"],
  });

  const zoomScale = useTransform(scrollYProgress, [0, 0.4, 1], [minScale, 1, 1]);

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y: 24 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      style={withZoom ? { scale: zoomScale } : {}}
    >
      {children}
    </motion.div>
  );
}
