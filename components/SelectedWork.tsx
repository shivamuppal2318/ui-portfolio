"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { useParticleEffect } from "@/hooks/useParticleEffect";
import { CharacterReveal } from "./CharacterReveal";
import { Logo } from "./Logo";
import { SMOOTH_EASE } from "./motionTokens";

type Project = {
  number: string;
  title: string;
  category: string;
  description: string;
  accent: string;
  glow: string;
  logoFilter: string;
};

const projects: Project[] = [
  {
    number: "01",
    title: "Brand Launch",
    category: "Positioning, identity, and a launch built to travel.",
    description: "A sharper brand system designed to make the first impression stick across every touchpoint.",
    accent: "#ff2b2b",
    glow: "rgba(255,43,43,0.55)",
    logoFilter: "hue-rotate(0deg) saturate(1.2)",
  },
  {
    number: "02",
    title: "Social Campaign",
    category: "A repeatable content loop that keeps attention moving.",
    description: "Campaign mechanics, content flow, and visual hooks that keep the audience in motion.",
    accent: "#d8ff39",
    glow: "rgba(216,255,57,0.5)",
    logoFilter: "hue-rotate(70deg) saturate(1.8) brightness(1.08)",
  },
  {
    number: "03",
    title: "Digital Experience",
    category: "Web and product moments designed around interaction.",
    description: "Interface, motion, and conversion moments tuned to feel fast and memorable.",
    accent: "#e36be9",
    glow: "rgba(227,107,233,0.5)",
    logoFilter: "hue-rotate(128deg) saturate(1.4) brightness(1.05)",
  },
  {
    number: "04",
    title: "Growth Rollout",
    category: "One sharp idea scaled across every useful channel.",
    description: "Launch systems that stretch from landing pages to ads without losing coherence.",
    accent: "#2f5dff",
    glow: "rgba(47,93,255,0.52)",
    logoFilter: "hue-rotate(196deg) saturate(1.7) brightness(1.04)",
  },
];

const cardRotations = [-4.5, 2.5, -3.5, 3.5];

export function SelectedWork() {
  const ref = useRef<HTMLElement>(null);
  const { triggerParticles } = useParticleEffect();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start center", "end center"],
  });

  const containerScale = useTransform(scrollYProgress, [0, 0.15, 0.85, 1], [0.98, 1, 1, 0.985]);
  const containerOpacity = useTransform(scrollYProgress, [-0.1, 0.1, 0.9, 1.1], [0.84, 1, 1, 0.84]);

  return (
    <motion.section
      ref={ref}
      id="work"
      className="relative -mt-2 overflow-hidden bg-[#fff8ef] px-3 pb-20 pt-12 text-[#f8efde] md:px-5 md:pb-28 md:pt-16"
      style={{ scale: containerScale, opacity: containerOpacity }}
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(33,23,19,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(33,23,19,0.03)_1px,transparent_1px)] bg-[size:92px_92px] opacity-[0.1]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_24%_62%,rgba(188,32,23,0.08),transparent_20%),radial-gradient(circle_at_78%_20%,rgba(76,42,255,0.06),transparent_20%)]" />
        <div className="animate-drift-blob absolute left-[18%] top-[54%] h-52 w-52 rounded-full bg-[radial-gradient(circle,rgba(255,43,43,0.08),transparent_68%)] blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-[1400px]">
        <div className="relative overflow-hidden rounded-[2.4rem] border border-[#211713]/12 bg-[linear-gradient(180deg,rgba(255,252,247,0.96),rgba(255,244,235,0.98))] px-5 py-8 shadow-[0_24px_80px_rgba(92,63,48,0.08)] md:px-8 md:py-10 lg:px-10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_44%,rgba(238,43,58,0.04),transparent_12%),linear-gradient(90deg,rgba(255,255,255,0.34),transparent_28%,transparent_72%,rgba(255,255,255,0.18))]" />
          <div className="animate-panel-shine absolute inset-y-[-24%] left-[-6%] w-28 bg-[linear-gradient(180deg,rgba(255,255,255,0),rgba(255,255,255,0.95),rgba(255,255,255,0))] opacity-70 blur-2xl" />

          <div className="relative z-10 flex items-start justify-between gap-6">
            <div>
              <p className="text-label text-[#6f625a]">PROJECTS / WORK</p>
              <p className="mt-6 text-[clamp(1rem,1.3vw,1.35rem)] font-semibold uppercase tracking-[0.26em] text-[#8d7f75]">
                THE LOOP PROCESS
              </p>
              <h2 className="mt-2 max-w-[12ch] font-display text-[clamp(3.1rem,6.8vw,6.4rem)] font-bold leading-[0.88] tracking-[-0.06em] text-[#211713]">
                <CharacterReveal delay={0} staggerDelay={0.014} className="block">
                  Ideas designed to keep working.
                </CharacterReveal>
              </h2>
            </div>
            <p className="hidden pt-2 text-right text-[11px] font-semibold uppercase tracking-[0.34em] text-[#8d7f75] lg:block">
              Strategy · Creative · Growth
            </p>
          </div>

          <div className="relative z-20 mt-16 grid gap-5 md:mt-20 md:grid-cols-2 xl:grid-cols-4">
            {projects.map((project, idx) => (
              <motion.article
                key={project.number}
                initial={{ opacity: 0, y: 48, rotate: cardRotations[idx] - 2 }}
                whileInView={{ opacity: 1, y: 0, rotate: cardRotations[idx] }}
                viewport={{ once: true, amount: 0.24 }}
                transition={{ duration: 0.65, delay: idx * 0.08, ease: SMOOTH_EASE }}
                whileHover={{ y: -16, rotate: cardRotations[idx] * 0.4, scale: 1.02 }}
                className="group relative min-h-[29rem] origin-bottom overflow-hidden border border-white/80 bg-[linear-gradient(180deg,rgba(255,250,244,0.95),rgba(247,233,223,0.92))] px-6 pb-8 pt-7 shadow-[0_28px_70px_rgba(96,64,46,0.14)] backdrop-blur-sm"
                style={{ rotate: `${cardRotations[idx]}deg` }}
              >
                <div className="absolute inset-0 bg-[linear-gradient(rgba(33,23,19,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(33,23,19,0.03)_1px,transparent_1px)] bg-[size:44px_44px] opacity-30" />
                <div
                  className="absolute inset-x-[18%] top-[18%] h-40 rounded-full blur-3xl transition-transform duration-500 group-hover:scale-110"
                  style={{ background: `radial-gradient(circle, ${project.glow} 0%, transparent 68%)` }}
                />
                <div className="absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.92),transparent)] opacity-80" />
                <div className="absolute inset-y-0 right-0 w-px bg-[linear-gradient(180deg,transparent,rgba(255,255,255,0.6),transparent)] opacity-70" />

                <div className="relative z-10 flex h-full flex-col">
                  <div className="flex items-start justify-between">
                    <span className="text-xl font-bold tracking-[0.16em] text-[#2a1712]">{project.number}</span>
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: project.accent, boxShadow: `0 0 18px ${project.accent}` }}
                    />
                  </div>

                  <motion.div
                    className="relative mx-auto mt-14 flex h-36 w-full items-center justify-center"
                    animate={{ y: [0, -8, 0], scale: [1, 1.03, 1] }}
                    transition={{ duration: 4.6, repeat: Infinity, delay: idx * 0.18, ease: "easeInOut" }}
                  >
                    <div
                      className="absolute inset-x-[22%] top-1/2 h-20 -translate-y-1/2 rounded-full blur-2xl"
                      style={{ background: `radial-gradient(circle, ${project.glow} 0%, transparent 72%)` }}
                    />
                    <div
                      className="relative"
                      style={{ filter: `${project.logoFilter} drop-shadow(0 0 14px ${project.accent}) drop-shadow(0 0 36px ${project.glow})` }}
                    >
                      <Logo width={122} className="scale-[2.15]" />
                    </div>
                  </motion.div>

                  <div className="mt-auto">
                    <h3 className="font-display text-[clamp(2rem,2.2vw,2.75rem)] font-bold leading-[0.94] tracking-[-0.05em] text-[#211713]">
                      {project.title}
                    </h3>
                    <p className="mt-4 text-[1.02rem] leading-8 text-[#4f433c]">{project.category}</p>
                    <p className="mt-3 max-w-[26ch] text-sm leading-7 text-[#6a5b52] md:text-[0.98rem]">
                      {project.description}
                    </p>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative z-20 mt-14 flex flex-col items-center justify-between gap-6 border-t border-[#211713]/10 pt-8 md:flex-row"
          >
            <p className="max-w-2xl text-sm uppercase tracking-[0.22em] text-[#8d7f75] md:text-[0.82rem]">
              Positioning, content, product, and rollout work held inside one motion system.
            </p>
            <motion.button
              onClick={triggerParticles}
              className="group relative inline-flex overflow-hidden rounded-full border border-[#211713]/12 bg-white/70 px-8 py-4 font-display text-sm font-semibold uppercase tracking-[0.14em] text-[#211713] shadow-[0_18px_40px_rgba(98,60,46,0.08)] backdrop-blur-md"
              whileHover={{ scale: 1.04, y: -2 }}
              transition={{ duration: 0.2 }}
            >
              <span className="relative z-10">Let&apos;s discuss</span>
              <motion.div className="absolute inset-0 rounded-full bg-[#f7d7c9] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            </motion.button>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
}
