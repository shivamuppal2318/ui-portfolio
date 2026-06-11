"use client";

import { motion } from "framer-motion";
import { useRef, useState } from "react";

type Particle = {
  id: number;
  x: number;
  y: number;
  angle: number;
  distance: number;
};

export function ParticleEffect() {
  const [particles, setParticles] = useState<Particle[]>([]);
  const particleCount = useRef(0);

  const handleButtonClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;

    const newParticles: Particle[] = [];
    for (let i = 0; i < 12; i++) {
      newParticles.push({
        id: particleCount.current++,
        x,
        y,
        angle: (i / 12) * Math.PI * 2,
        distance: 100 + Math.random() * 50,
      });
    }

    setParticles((prev) => [...prev, ...newParticles]);

    // Remove particles after animation
    setTimeout(() => {
      setParticles((prev) => prev.filter((p) => !newParticles.find((np) => np.id === p.id)));
    }, 800);
  };

  return (
    <>
      {particles.map((particle) => (
        <Particle key={particle.id} particle={particle} />
      ))}
      {/* Hidden container to attach click handler */}
      <div
        style={{ display: "none" }}
        data-particle-handler
        onClick={handleButtonClick}
      />
    </>
  );
}

function Particle({ particle }: { particle: Particle }) {
  const endX = particle.x + Math.cos(particle.angle) * particle.distance;
  const endY = particle.y + Math.sin(particle.angle) * particle.distance;

  return (
    <motion.div
      key={particle.id}
      initial={{
        x: particle.x,
        y: particle.y,
        opacity: 1,
        scale: 1,
      }}
      animate={{
        x: endX,
        y: endY,
        opacity: 0,
        scale: 0,
      }}
      transition={{
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="fixed pointer-events-none w-3 h-3 rounded-full bg-gradient-to-r from-red-500 to-red-600"
      style={{
        zIndex: 9998,
        boxShadow: "0 0 8px rgba(238, 43, 58, 0.8)",
      }}
    />
  );
}