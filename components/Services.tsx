"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";
import { CharacterReveal } from "./CharacterReveal";
import { Logo } from "./Logo";
import { SMOOTH_EASE } from "./motionTokens";

const services = [
  {
    number: "01",
    title: "Website Design & Development",
    description:
      "High-performance websites, eCommerce builds, landing pages, and custom digital experiences designed to look sharp, work hard, and convert.",
    eyebrow: "Digital experience",
    accent: "#ff2b2b",
    glow: "rgba(255,43,43,0.52)",
    logoFilter: "hue-rotate(0deg) saturate(1.2)",
    href: "/services/website-design-development",
  },
  {
    number: "02",
    title: "Branding & Packaging",
    description:
      "Complete brand identity systems, logo design, packaging, and guidelines that communicate your values and make the brand immediately recognizable.",
    eyebrow: "Identity system",
    accent: "#d8ff39",
    glow: "rgba(216,255,57,0.46)",
    logoFilter: "hue-rotate(70deg) saturate(1.8) brightness(1.08)",
    href: "/services/branding-packaging",
  },
  {
    number: "03",
    title: "Social Media Management & Marketing",
    description:
      "Strategy, planning, creation, community management, and platform-specific campaigns that increase visibility and build real audience connection.",
    eyebrow: "Audience growth",
    accent: "#e36be9",
    glow: "rgba(227,107,233,0.44)",
    logoFilter: "hue-rotate(128deg) saturate(1.4) brightness(1.05)",
    href: "/services/social-media-marketing",
  },
  {
    number: "04",
    title: "Video Production, Shoots & Editing",
    description:
      "Brand films, product videos, commercials, reels, and polished post-production built to carry your message with clarity and style.",
    eyebrow: "Motion storytelling",
    accent: "#2f5dff",
    glow: "rgba(47,93,255,0.46)",
    logoFilter: "hue-rotate(196deg) saturate(1.7) brightness(1.04)",
    href: "/services/video-production",
  },
  {
    number: "05",
    title: "AI-Implemented Content Solutions",
    description:
      "AI-assisted content systems for websites, blogs, social, and search visibility, built to scale output without losing brand voice.",
    eyebrow: "Intelligent scale",
    accent: "#ff8c3a",
    glow: "rgba(255,140,58,0.42)",
    logoFilter: "hue-rotate(28deg) saturate(1.55) brightness(1.04)",
    href: "/services/ai-implemented-content",
  },
];

const cardRotations = [-4.5, 2.8, -3.4, 3.6, -2.6];

export function Services() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start center", "end center"],
  });

  const containerScale = useTransform(scrollYProgress, [0, 0.15, 0.85, 1], [0.97, 1, 1, 0.985]);
  const containerOpacity = useTransform(scrollYProgress, [-0.05, 0.1, 0.9, 1.05], [0.84, 1, 1, 0.84]);

  return (
    <motion.section
      ref={ref}
      id="services"
      className="relative overflow-hidden bg-[#fff8ef] px-3 pb-20 pt-12 text-[#f8efde] md:px-5 md:pb-28 md:pt-16"
      style={{ scale: containerScale, opacity: containerOpacity }}
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(33,23,19,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(33,23,19,0.03)_1px,transparent_1px)] bg-[size:88px_88px] opacity-[0.1]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_62%,rgba(188,32,23,0.08),transparent_20%),radial-gradient(circle_at_82%_18%,rgba(76,42,255,0.06),transparent_20%)]" />
        <div className="animate-drift-blob absolute left-[18%] top-[56%] h-52 w-52 rounded-full bg-[radial-gradient(circle,rgba(255,43,43,0.08),transparent_68%)] blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-[1400px]">
        <div className="relative overflow-hidden rounded-[2.4rem] border border-[#211713]/12 bg-[linear-gradient(180deg,rgba(255,252,247,0.96),rgba(255,244,235,0.98))] px-5 py-8 shadow-[0_24px_80px_rgba(92,63,48,0.08)] md:px-8 md:py-10 lg:px-10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_44%,rgba(238,43,58,0.04),transparent_12%),linear-gradient(90deg,rgba(255,255,255,0.34),transparent_28%,transparent_72%,rgba(255,255,255,0.18))]" />
          <div className="animate-panel-shine absolute inset-y-[-24%] left-[-6%] w-28 bg-[linear-gradient(180deg,rgba(255,255,255,0),rgba(255,255,255,0.95),rgba(255,255,255,0))] opacity-70 blur-2xl" />

          <div className="relative z-10 flex items-start justify-between gap-6">
            <div className="max-w-[52rem]">
              <p className="text-label text-[#6f625a]">WHAT WE DO</p>
              <p className="mt-6 text-[clamp(1rem,1.3vw,1.35rem)] font-semibold uppercase tracking-[0.26em] text-[#8d7f75]">
                BRAND-BUILDING SYSTEM
              </p>
              <h2 className="mt-3 max-w-[13ch] font-display text-[clamp(3.2rem,6vw,6rem)] font-bold leading-[0.9] tracking-[-0.075em] text-[#211713] md:max-w-[14ch]">
                <CharacterReveal delay={0} staggerDelay={0.014} className="block">
                  We build brand
                </CharacterReveal>
                <CharacterReveal delay={0.12} staggerDelay={0.014} className="block">
                  systems, not
                </CharacterReveal>
                <CharacterReveal delay={0.24} staggerDelay={0.014} className="block">
                  fragments.
                </CharacterReveal>
              </h2>
            </div>
            <div className="hidden max-w-sm pt-1 lg:block">
              <p className="text-right text-sm leading-7 text-[#5f5048]">
                Every offering is built to support one thing: a stronger brand with a clearer identity, better digital presence, and systems ready for long-term growth.
              </p>
              <div className="mt-8 flex justify-end gap-8 text-[#211713]">
                <div>
                  <p className="font-display text-3xl font-bold">05</p>
                  <p className="mt-1 text-[11px] uppercase tracking-[0.22em] text-[#8d7f75]">Capabilities</p>
                </div>
                <div>
                  <p className="font-display text-3xl font-bold">1</p>
                  <p className="mt-1 text-[11px] uppercase tracking-[0.22em] text-[#8d7f75]">Brand-first system</p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative z-20 mt-16 grid gap-5 md:mt-20 md:grid-cols-2 xl:grid-cols-5">
            {services.map((service, idx) => (
              <motion.article
                key={service.number}
                initial={{ opacity: 0, y: 48, rotate: cardRotations[idx] - 2 }}
                whileInView={{ opacity: 1, y: 0, rotate: cardRotations[idx] }}
                viewport={{ once: true, amount: 0.22 }}
                transition={{ duration: 0.65, delay: idx * 0.08, ease: SMOOTH_EASE }}
                whileHover={{ y: -16, rotate: cardRotations[idx] * 0.4, scale: 1.02 }}
                className="group relative min-h-[29rem] origin-bottom overflow-hidden border border-white/80 bg-[linear-gradient(180deg,rgba(255,250,244,0.95),rgba(247,233,223,0.92))] px-6 pb-8 pt-7 shadow-[0_28px_70px_rgba(96,64,46,0.14)] backdrop-blur-sm"
                style={{ rotate: `${cardRotations[idx]}deg` }}
              >
                <div className="absolute inset-0 bg-[linear-gradient(rgba(33,23,19,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(33,23,19,0.03)_1px,transparent_1px)] bg-[size:44px_44px] opacity-30" />
                <div
                  className="absolute inset-x-[16%] top-[16%] h-36 rounded-full blur-3xl transition-transform duration-500 group-hover:scale-110"
                  style={{ background: `radial-gradient(circle, ${service.glow} 0%, transparent 68%)` }}
                />
                <div className="absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.92),transparent)] opacity-80" />
                <div className="absolute inset-y-0 right-0 w-px bg-[linear-gradient(180deg,transparent,rgba(255,255,255,0.6),transparent)] opacity-70" />

                <div className="relative z-10 flex h-full flex-col">
                  <div className="flex items-start justify-between gap-4">
                    <span className="text-xl font-bold tracking-[0.16em] text-[#2a1712]">{service.number}</span>
                    <span
                      className="mt-1 h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: service.accent, boxShadow: `0 0 18px ${service.accent}` }}
                    />
                  </div>

                  <motion.div
                    className="relative mx-auto mt-12 flex h-32 w-full items-center justify-center"
                    animate={{ y: [0, -8, 0], scale: [1, 1.03, 1] }}
                    transition={{ duration: 4.8, repeat: Infinity, delay: idx * 0.18, ease: "easeInOut" }}
                  >
                    <div
                      className="absolute inset-x-[20%] top-1/2 h-20 -translate-y-1/2 rounded-full blur-2xl"
                      style={{ background: `radial-gradient(circle, ${service.glow} 0%, transparent 72%)` }}
                    />
                    <div
                      className="relative"
                      style={{ filter: `${service.logoFilter} drop-shadow(0 0 14px ${service.accent}) drop-shadow(0 0 36px ${service.glow})` }}
                    >
                      <Logo width={122} className="scale-[2.15]" />
                    </div>
                  </motion.div>

                  <div className="mt-4">
                    <p className="text-[11px] uppercase tracking-[0.2em] text-[#8d7b70]">{service.eyebrow}</p>
                    <h3 className="mt-4 font-display text-[clamp(1.8rem,2vw,2.45rem)] font-bold leading-[0.94] tracking-[-0.05em] text-[#211713]">
                      {service.title}
                    </h3>
                    <p className="mt-5 text-sm leading-7 text-[#5f5048] md:text-[0.98rem]">
                      {service.description}
                    </p>
                  </div>

                  <div className="mt-auto pt-8">
                    <Link
                      href={service.href}
                      className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#211713] transition group-hover:translate-x-1"
                    >
                      Open page
                      <span className="text-sm">→</span>
                    </Link>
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
            <p className="max-w-3xl text-sm uppercase tracking-[0.22em] text-[#8d7f75] md:text-[0.82rem]">
              From identity and websites to content engines and campaigns, each service is designed to feed the same brand system.
            </p>
            <div className="flex items-center gap-3 text-[#8d7f75]">
              <span className="h-px w-12 bg-[#211713]/16" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.26em]">Next: Selected work</span>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
}
