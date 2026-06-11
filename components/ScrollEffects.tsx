"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, ReactNode, CSSProperties } from "react";

interface ScrollZoomProps {
  children: ReactNode;
  className?: string;
  zoomStart?: number;
  zoomEnd?: number;
}

export function ScrollZoom({
  children,
  className = "",
  zoomStart = 0.8,
  zoomEnd = 1.2,
}: ScrollZoomProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start center", "end center"],
  });

  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [zoomStart, 1, zoomEnd]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.6, 1, 1, 0.6]);

  return (
    <motion.div
      ref={ref}
      style={{ scale, opacity }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface Rotate3DProps {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  perspective?: number;
}

export function Rotate3D({
  children,
  className = "",
  style,
  perspective = 1000,
}: Rotate3DProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start center", "end center"],
  });

  const rotateX = useTransform(scrollYProgress, [0, 0.5, 1], [0, 15, 0]);
  const rotateY = useTransform(scrollYProgress, [0, 0.5, 1], [0, 20, 0]);
  const z = useTransform(scrollYProgress, [0, 0.5, 1], [0, 100, 0]);

  return (
    <motion.div
      ref={ref}
      style={{
        ...style,
        perspective,
        rotateX,
        rotateY,
        z,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface RevealOnScrollProps {
  children: ReactNode;
  className?: string;
  direction?: "up" | "down" | "left" | "right";
  delay?: number;
}

export function RevealOnScroll({
  children,
  className = "",
  direction = "up",
  delay = 0,
}: RevealOnScrollProps) {
  const ref = useRef<HTMLDivElement>(null);

  const directionVariants = {
    up: {
      hidden: { opacity: 0, y: 100 },
      visible: { opacity: 1, y: 0 },
    },
    down: {
      hidden: { opacity: 0, y: -100 },
      visible: { opacity: 1, y: 0 },
    },
    left: {
      hidden: { opacity: 0, x: -100 },
      visible: { opacity: 1, x: 0 },
    },
    right: {
      hidden: { opacity: 0, x: 100 },
      visible: { opacity: 1, x: 0 },
    },
  };

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      variants={directionVariants[direction]}
      transition={{
        duration: 0.8,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface ParallaxProps {
  children: ReactNode;
  className?: string;
  speed?: number;
}

export function Parallax({
  children,
  className = "",
  speed = 0.5,
}: ParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, 300 * speed]);

  return (
    <motion.div
      ref={ref}
      style={{ y }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface StaggerContainerProps {
  children: ReactNode;
  className?: string;
  staggerDelay?: number;
}

export function StaggerContainer({
  children,
  className = "",
  staggerDelay = 0.1,
}: StaggerContainerProps) {
  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: staggerDelay,
        delayChildren: 0.2,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <motion.div
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface ScaleWithScrollProps {
  children: ReactNode;
  className?: string;
}

export function ScaleWithScroll({
  children,
  className = "",
}: ScaleWithScrollProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 80%", "end 20%"],
  });

  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.6, 1, 0.8]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);

  return (
    <motion.div
      ref={ref}
      style={{ scale, opacity }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface PerspectiveTextProps {
  children: string;
  className?: string;
}

export function PerspectiveText({
  children,
  className = "",
}: PerspectiveTextProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 80%", "end 20%"],
  });

  const rotateX = useTransform(scrollYProgress, [0, 0.5, 1], [20, 0, -20]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.3, 1, 1, 0.3]);

  return (
    <motion.div
      ref={ref}
      style={{
        rotateX,
        opacity,
        perspective: 1200,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface GlitchTextProps {
  children: string;
  className?: string;
}

export function GlitchText({
  children,
  className = "",
}: GlitchTextProps) {
  const ref = useRef<HTMLDivElement>(null);

  return (
    <motion.div
      ref={ref}
      className={`relative ${className}`}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
    >
      {/* Original text */}
      <span>{children}</span>

      {/* Glitch copies */}
      <motion.span
        className="absolute top-0 left-0 text-red-600 mix-blend-darken pointer-events-none"
        animate={{
          x: [0, -2, 2, -2, 0],
          y: [0, 2, -2, 2, 0],
        }}
        transition={{
          duration: 0.3,
          repeat: Infinity,
          repeatDelay: 2,
        }}
      >
        {children}
      </motion.span>

      <motion.span
        className="absolute top-0 left-0 text-cyan-500 mix-blend-lighten pointer-events-none"
        animate={{
          x: [0, 2, -2, 2, 0],
          y: [0, -2, 2, -2, 0],
        }}
        transition={{
          duration: 0.3,
          repeat: Infinity,
          repeatDelay: 2,
          delay: 0.1,
        }}
      >
        {children}
      </motion.span>
    </motion.div>
  );
}
