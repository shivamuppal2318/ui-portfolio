"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface CircularButtonProps {
  children?: ReactNode;
  onClick?: () => void;
  icon?: ReactNode;
  size?: "sm" | "md" | "lg" | "xl";
  variant?: "primary" | "secondary" | "outline" | "ghost";
  className?: string;
  disabled?: boolean;
}

export function CircularButton({
  children,
  onClick,
  icon,
  size = "md",
  variant = "primary",
  className = "",
  disabled = false,
}: CircularButtonProps) {
  const sizeClasses = {
    sm: "w-12 h-12 text-sm",
    md: "w-16 h-16 text-base",
    lg: "w-20 h-20 text-lg",
    xl: "w-24 h-24 text-xl",
  };

  const variantClasses = {
    primary:
      "bg-white text-black hover:bg-neutral-100 shadow-lg hover:shadow-xl",
    secondary:
      "bg-neutral-800 text-white hover:bg-neutral-700 border border-neutral-600",
    outline:
      "border-2 border-white text-white hover:bg-white/10 backdrop-blur-sm",
    ghost:
      "border border-neutral-600 text-neutral-400 hover:text-white hover:border-white",
  };

  return (
    <motion.button
      onClick={onClick}
      disabled={disabled}
      className={`rounded-full flex items-center justify-center transition-all duration-300 font-display font-semibold ${sizeClasses[size]} ${variantClasses[variant]} ${className}`}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      {icon || children}
    </motion.button>
  );
}

interface DottedBorderButtonProps {
  children: ReactNode;
  onClick?: () => void;
  className?: string;
  disabled?: boolean;
}

export function DottedBorderButton({
  children,
  onClick,
  className = "",
  disabled = false,
}: DottedBorderButtonProps) {
  return (
    <motion.button
      onClick={onClick}
      disabled={disabled}
      className={`px-6 py-3 rounded-full border-2 border-dashed border-white text-white font-display font-semibold text-sm uppercase tracking-wider hover:bg-white/5 transition-all duration-300 backdrop-blur-sm ${className}`}
      whileHover={{ scale: 1.03, borderColor: "rgba(238, 43, 58, 0.6)" }}
      whileTap={{ scale: 0.97 }}
    >
      {children}
    </motion.button>
  );
}

interface GlassButtonProps {
  children: ReactNode;
  onClick?: () => void;
  icon?: ReactNode;
  className?: string;
  disabled?: boolean;
}

export function GlassButton({
  children,
  onClick,
  icon,
  className = "",
  disabled = false,
}: GlassButtonProps) {
  return (
    <motion.button
      onClick={onClick}
      disabled={disabled}
      className={`px-8 py-4 rounded-full backdrop-blur-md bg-white/10 border border-white/20 text-white font-display font-semibold flex items-center gap-3 hover:bg-white/20 hover:border-white/40 transition-all duration-300 ${className}`}
      whileHover={{ scale: 1.05, y: -2 }}
      whileTap={{ scale: 0.95 }}
    >
      {icon}
      {children}
    </motion.button>
  );
}

interface MinimalButtonProps {
  children: ReactNode;
  onClick?: () => void;
  className?: string;
  disabled?: boolean;
  underline?: boolean;
}

export function MinimalButton({
  children,
  onClick,
  className = "",
  disabled = false,
  underline = false,
}: MinimalButtonProps) {
  return (
    <motion.button
      onClick={onClick}
      disabled={disabled}
      className={`text-white font-display font-semibold uppercase tracking-wider text-sm hover:text-neutral-300 transition-colors ${underline ? "border-b border-white hover:border-neutral-300" : ""} ${className}`}
      whileHover={{ x: 4 }}
      whileTap={{ scale: 0.95 }}
    >
      {children}
    </motion.button>
  );
}

interface IconButtonProps {
  icon: ReactNode;
  onClick?: () => void;
  size?: "sm" | "md" | "lg";
  className?: string;
  disabled?: boolean;
}

export function IconButton({
  icon,
  onClick,
  size = "md",
  className = "",
  disabled = false,
}: IconButtonProps) {
  const sizeClasses = {
    sm: "w-10 h-10",
    md: "w-14 h-14",
    lg: "w-20 h-20",
  };

  return (
    <motion.button
      onClick={onClick}
      disabled={disabled}
      className={`rounded-full flex items-center justify-center border border-neutral-600 text-neutral-400 hover:text-white hover:border-white transition-all ${sizeClasses[size]} ${className}`}
      whileHover={{ scale: 1.1, borderColor: "#ffffff" }}
      whileTap={{ scale: 0.9 }}
    >
      {icon}
    </motion.button>
  );
}

// Arrow icon for scroll CTA
export function ScrollArrowIcon() {
  return (
    <motion.svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      animate={{ y: [0, 8, 0] }}
      transition={{ duration: 2, repeat: Infinity }}
    >
      <path
        d="M12 5v12M8 15l4 4 4-4"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </motion.svg>
  );
}

// Play icon
export function PlayIcon() {
  return (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="currentColor">
      <polygon points="10,5 10,35 30,20" fill="currentColor" />
    </svg>
  );
}

// Menu icon
export function MenuIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="3" fill="currentColor" />
    </svg>
  );
}
