"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (cursorRef.current) {
        cursorRef.current.animate(
          {
            left: `${e.clientX}px`,
            top: `${e.clientY}px`,
          },
          { duration: 0, fill: "forwards" }
        );
      }

      if (dotRef.current) {
        dotRef.current.animate(
          {
            left: `${e.clientX}px`,
            top: `${e.clientY}px`,
          },
          { duration: 200, fill: "forwards", easing: "cubic-bezier(0.22, 1, 0.36, 1)" }
        );
      }
    };

    const handleMouseEnterInteractive = () => {
      if (cursorRef.current) {
        cursorRef.current.style.borderColor = "rgba(238, 43, 58, 0.8)";
        cursorRef.current.style.boxShadow = "0 0 20px rgba(238, 43, 58, 0.5), inset 0 0 10px rgba(238, 43, 58, 0.3)";
      }
    };

    const handleMouseLeaveInteractive = () => {
      if (cursorRef.current) {
        cursorRef.current.style.borderColor = "rgba(255, 255, 255, 0.5)";
        cursorRef.current.style.boxShadow = "0 0 10px rgba(255, 255, 255, 0.2)";
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    
    // Add event listeners to interactive elements
    const interactiveElements = document.querySelectorAll("button, a, [role='button']");
    interactiveElements.forEach((el) => {
      el.addEventListener("mouseenter", handleMouseEnterInteractive);
      el.addEventListener("mouseleave", handleMouseLeaveInteractive);
    });

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      interactiveElements.forEach((el) => {
        el.removeEventListener("mouseenter", handleMouseEnterInteractive);
        el.removeEventListener("mouseleave", handleMouseLeaveInteractive);
      });
    };
  }, []);

  return (
    <>
      {/* Outer ring cursor */}
      <div
        ref={cursorRef}
        className="fixed w-8 h-8 pointer-events-none z-[9999] left-0 top-0"
        style={{
          borderRadius: "50%",
          border: "2px solid rgba(255, 255, 255, 0.5)",
          boxShadow: "0 0 10px rgba(255, 255, 255, 0.2)",
          transform: "translate(-50%, -50%)",
          transition: "border-color 0.3s ease, box-shadow 0.3s ease",
        }}
      />

      {/* Inner dot cursor */}
      <div
        ref={dotRef}
        className="fixed w-2 h-2 pointer-events-none z-[9999] left-0 top-0 bg-white rounded-full"
        style={{
          transform: "translate(-50%, -50%)",
          boxShadow: "0 0 8px rgba(238, 43, 58, 0.6)",
        }}
      />
    </>
  );
}
