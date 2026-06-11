"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { HandwrittenTransform } from "./HandwrittenTransform";

const systemMoments = [
  {
    number: "01",
    title: "Understand",
    description: "Ingest data. Classify patterns. Map relationships.",
    action: "brand-analysis-protocol",
  },
  {
    number: "02",
    title: "Generate",
    description: "Create variants. Test hypotheses. Iterate workflows.",
    action: "content-generation-loop",
  },
  {
    number: "03",
    title: "Automate",
    description: "Deploy systems. Manage channels. Optimize bidding.",
    action: "automation-deployment",
  },
  {
    number: "04",
    title: "Improve",
    description: "Gather signals. Learn from results. Refine approach.",
    action: "continuous-optimization",
  },
];

export function PoweredByAI() {
  const ref = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeMoment, setActiveMoment] = useState(0);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start center", "end center"],
  });

  // Auto-advance through moments based on scroll
  useEffect(() => {
    const unsubscribe = scrollYProgress.on("change", (v) => {
      const moment = Math.min(3, Math.floor(v * 4));
      setActiveMoment(moment);
    });
    return () => unsubscribe();
  }, [scrollYProgress]);

  const titleOpacity = useTransform(scrollYProgress, [0, 0.15], [0, 1]);

  return (
    <section ref={ref} id="ai" className="relative py-32 md:py-48 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Section heading */}
        <motion.div
          style={{ opacity: titleOpacity }}
          className="mb-20 md:mb-32"
        >
          <p className="text-label text-neutral-400 mb-4">
            <HandwrittenTransform>POWERED</HandwrittenTransform>
            {" "}
            <HandwrittenTransform>BY</HandwrittenTransform>
            {" "}
            <HandwrittenTransform>AI</HandwrittenTransform>
          </p>
          <h2 className="text-display-xl font-display font-bold max-w-2xl">
            <HandwrittenTransform>The</HandwrittenTransform>
            {" "}
            <HandwrittenTransform>system</HandwrittenTransform>
            {" "}
            <HandwrittenTransform>learns.</HandwrittenTransform>
          </h2>
        </motion.div>

        {/* Abstract AI visualization + system moments */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Abstract AI system visualization */}
          <div ref={containerRef} className="relative h-96 md:h-[480px] rounded-2xl border border-neutral-800 overflow-hidden bg-black/40 glass-minimal">
            <svg
              className="w-full h-full"
              viewBox="0 0 400 400"
              preserveAspectRatio="xMidYMid slice"
            >
              {/* Grid background */}
              <defs>
                <pattern
                  id="grid"
                  width="40"
                  height="40"
                  patternUnits="userSpaceOnUse"
                >
                  <path
                    d="M 40 0 L 0 0 0 40"
                    fill="none"
                    stroke="rgba(238,43,58,0.05)"
                    strokeWidth="0.5"
                  />
                </pattern>
              </defs>

              <rect width="400" height="400" fill="url(#grid)" />

              {/* Connected nodes */}
              {[
                { x: 100, y: 100, label: "Ingest" },
                { x: 300, y: 100, label: "Classify" },
                { x: 100, y: 300, label: "Generate" },
                { x: 300, y: 300, label: "Optimize" },
                { x: 200, y: 200, label: "Core" },
              ].map((node, i) => (
                <motion.g key={`node-${i}`}>
                  {/* Node circle */}
                  <motion.circle
                    cx={node.x}
                    cy={node.y}
                    r="8"
                    fill="none"
                    stroke={
                      activeMoment === i
                        ? "rgba(238,43,58,0.8)"
                        : "rgba(200,200,200,0.3)"
                    }
                    strokeWidth="1.5"
                    animate={{
                      r: activeMoment === i ? [8, 12, 8] : 8,
                      stroke:
                        activeMoment === i
                          ? "rgba(238,43,58,0.8)"
                          : "rgba(200,200,200,0.3)",
                    }}
                    transition={{
                      duration: 2,
                      repeat: activeMoment === i ? Infinity : 0,
                    }}
                  />

                  {/* Node label */}
                  <text
                    x={node.x}
                    y={node.y + 20}
                    textAnchor="middle"
                    className="text-xs fill-neutral-400"
                    opacity="0.6"
                  >
                    {node.label}
                  </text>
                </motion.g>
              ))}

              {/* Connection lines */}
              {[
                { x1: 100, y1: 100, x2: 300, y2: 100 },
                { x1: 300, y1: 100, x2: 300, y2: 300 },
                { x1: 300, y1: 300, x2: 100, y2: 300 },
                { x1: 100, y1: 300, x2: 100, y2: 100 },
                { x1: 100, y1: 100, x2: 200, y2: 200 },
                { x1: 300, y1: 100, x2: 200, y2: 200 },
                { x1: 300, y1: 300, x2: 200, y2: 200 },
                { x1: 100, y1: 300, x2: 200, y2: 200 },
              ].map((line, i) => (
                <motion.line
                  key={`line-${i}`}
                  x1={line.x1}
                  y1={line.y1}
                  x2={line.x2}
                  y2={line.y2}
                  stroke="rgba(200,200,200,0.2)"
                  strokeWidth="0.5"
                  animate={{
                    stroke: activeMoment >= 1 
                      ? "rgba(238,43,58,0.3)"
                      : "rgba(200,200,200,0.2)",
                  }}
                  transition={{ duration: 0.5 }}
                />
              ))}

              {/* Flowing data particles */}
              {[...Array(3)].map((_, i) => (
                <motion.circle
                  key={`particle-${i}`}
                  cx="100"
                  cy="100"
                  r="2"
                  fill="rgba(238,43,58,0.6)"
                  animate={{
                    cx: [100, 300, 300, 100, 100],
                    cy: [100, 100, 300, 300, 100],
                  }}
                  transition={{
                    duration: 8,
                    repeat: Infinity,
                    delay: i * 2.5,
                    ease: "linear",
                  }}
                />
              ))}

              {/* Text fragments */}
              <motion.text
                x="50"
                y="50"
                className="text-xs fill-neutral-500"
                opacity={activeMoment === 0 ? 1 : 0.3}
                animate={{
                  opacity: activeMoment === 0 ? 1 : 0.3,
                }}
              >
                pattern_match
              </motion.text>
              <motion.text
                x="320"
                y="70"
                className="text-xs fill-neutral-500"
                opacity={activeMoment === 1 ? 1 : 0.3}
                animate={{
                  opacity: activeMoment === 1 ? 1 : 0.3,
                }}
              >
                signal_gen
              </motion.text>
              <motion.text
                x="40"
                y="350"
                className="text-xs fill-neutral-500"
                opacity={activeMoment === 2 ? 1 : 0.3}
                animate={{
                  opacity: activeMoment === 2 ? 1 : 0.3,
                }}
              >
                deploy
              </motion.text>
              <motion.text
                x="300"
                y="360"
                className="text-xs fill-neutral-500"
                opacity={activeMoment === 3 ? 1 : 0.3}
                animate={{
                  opacity: activeMoment === 3 ? 1 : 0.3,
                }}
              >
                learn
              </motion.text>
            </svg>
          </div>

          {/* Right: System moments */}
          <div className="space-y-8">
            {systemMoments.map((moment, i) => (
              <motion.div
                key={moment.number}
                className={`border-l-2 pl-6 py-4 transition-all duration-300 cursor-pointer`}
                onClick={() => setActiveMoment(i)}
                style={{
                  borderColor:
                    activeMoment === i
                      ? "rgba(238,43,58,0.8)"
                      : "rgba(200,200,200,0.2)",
                }}
              >
                <motion.div
                  animate={{
                    color:
                      activeMoment === i
                        ? "rgb(245,245,245)"
                        : "rgb(168,168,168)",
                  }}
                  transition={{ duration: 0.3 }}
                  className="flex items-baseline gap-3"
                >
                  <span className="text-xs font-display font-bold">
                    {moment.number}
                  </span>
                  <h3 className="text-lg md:text-xl font-display font-semibold">
                    {moment.title}
                  </h3>
                </motion.div>

                <motion.p
                  initial={{ opacity: 0, height: 0 }}
                  animate={{
                    opacity: activeMoment === i ? 1 : 0,
                    height: activeMoment === i ? "auto" : 0,
                  }}
                  transition={{ duration: 0.3 }}
                  className="mt-2 text-neutral-400 text-sm md:text-base overflow-hidden"
                >
                  {moment.description}
                </motion.p>

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{
                    opacity: activeMoment === i ? 1 : 0.5,
                  }}
                  transition={{ duration: 0.3 }}
                  className="mt-2 text-xs font-mono text-neutral-600"
                >
                  {moment.action}
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
