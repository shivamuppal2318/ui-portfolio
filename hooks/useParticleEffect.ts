"use client";

import { useCallback, useRef } from "react";

export function useParticleEffect() {
  const particleCountRef = useRef(0);

  const triggerParticles = useCallback((e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;

    for (let i = 0; i < 12; i++) {
      const particle = document.createElement("div");
      const angle = (i / 12) * Math.PI * 2;
      const distance = 100 + Math.random() * 50;
      const endX = x + Math.cos(angle) * distance;
      const endY = y + Math.sin(angle) * distance;

      particle.style.position = "fixed";
      particle.style.left = `${x}px`;
      particle.style.top = `${y}px`;
      particle.style.width = "12px";
      particle.style.height = "12px";
      particle.style.borderRadius = "50%";
      particle.style.background = `hsl(${Math.random() * 20 + 340}, 100%, 50%)`;
      particle.style.pointerEvents = "none";
      particle.style.zIndex = "9998";
      particle.style.boxShadow = "0 0 8px rgba(238, 43, 58, 0.8)";

      document.body.appendChild(particle);

      let startTime: number | null = null;
      const animate = (currentTime: number) => {
        if (!startTime) startTime = currentTime;
        const elapsed = currentTime - startTime;
        const duration = 800;
        const progress = elapsed / duration;

        if (progress >= 1) {
          document.body.removeChild(particle);
          return;
        }

        const easeProgress = progress;
        const currentX = x + (endX - x) * easeProgress;
        const currentY = y + (endY - y) * easeProgress;
        const opacity = 1 - progress;
        const scale = 1 - progress;

        particle.style.left = `${currentX}px`;
        particle.style.top = `${currentY}px`;
        particle.style.opacity = `${opacity}`;
        particle.style.transform = `translate(-50%, -50%) scale(${scale})`;

        requestAnimationFrame(animate);
      };

      requestAnimationFrame(animate);
    }
  }, []);

  return { triggerParticles };
}
