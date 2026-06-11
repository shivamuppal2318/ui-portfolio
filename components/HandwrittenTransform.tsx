"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

interface HandwrittenTransformProps {
  children: string;
  className?: string;
}

export function HandwrittenTransform({
  children,
  className = "",
}: HandwrittenTransformProps) {
  const [isHandwritten, setIsHandwritten] = useState(false);

  const toggleHandwritten = () => {
    setIsHandwritten(!isHandwritten);
  };

  return (
    <motion.span
      onClick={(e) => {
        e.stopPropagation();
        toggleHandwritten();
      }}
      className={`cursor-pointer relative inline-block align-baseline select-none transition-all duration-300 ${className}`}
      whileHover={{ scale: 1.04, y: -1 }}
      whileTap={{ scale: 0.98 }}
    >
      <AnimatePresence mode="wait">
        {!isHandwritten ? (
          <motion.span
            key="normal"
            initial={{ opacity: 0, scale: 0.8, rotateZ: 1 }}
            animate={{ opacity: 1, scale: 1, rotateZ: 0 }}
            exit={{ opacity: 0, scale: 0.8, rotateZ: -1 }}
            transition={{ duration: 0.3, type: "spring", stiffness: 300, damping: 20 }}
            className="inline-block"
          >
            {children}
          </motion.span>
        ) : (
          <motion.span
            key="handwritten"
            initial={{ opacity: 0, scale: 0.8, rotateZ: -3 }}
            animate={{ opacity: 1, scale: 1, rotateZ: 0 }}
            exit={{ opacity: 0, scale: 0.8, rotateZ: 3 }}
            transition={{ duration: 0.35, type: "spring", stiffness: 300, damping: 20 }}
            className="inline-block"
            style={{
              fontFamily: 'var(--font-caveat), cursive',
              fontWeight: 600,
              fontSize: "1.12em",
              fontStyle: "italic",
              textShadow: "0 2px 4px rgba(238,43,58,0.15)",
              color: "#ee2b3a",
              transform: "scaleY(1.05)",
            }}
          >
            {children}
          </motion.span>
        )}
      </AnimatePresence>
    </motion.span>
  );
}
