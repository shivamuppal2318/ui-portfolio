"use client";

import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { useRef, useEffect } from "react";
import { Logo3D } from "./Logo3D";
import { CharacterReveal } from "./CharacterReveal";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end center"],
  });

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothMouseX = useSpring(mouseX, { stiffness: 90, damping: 20, mass: 0.6 });
  const smoothMouseY = useSpring(mouseY, { stiffness: 90, damping: 20, mass: 0.6 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current || prefersReducedMotion) {
        return;
      }

      const rect = containerRef.current.getBoundingClientRect();
      mouseX.set((e.clientX - rect.left - rect.width / 2) * 0.035);
      mouseY.set((e.clientY - rect.top - rect.height / 2) * 0.03);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY, prefersReducedMotion]);

  const logoOpacity = useTransform(scrollYProgress, [0, 0.3, 0.6], [1, 1, 0]);
  const logoScale = useTransform(scrollYProgress, [0, 0.3, 0.6], [1, 0.8, 0.4]);
  const logoZ = useTransform(scrollYProgress, [0, 0.6], [0, 400]);
  const logoRotateX = useTransform(scrollYProgress, [0, 0.4], [0, 15]);
  const portalScale = useTransform(scrollYProgress, [0, 0.25, 0.7, 1], [0.82, 1, 1.08, 0.92]);
  const portalOpacity = useTransform(scrollYProgress, [0, 0.08, 0.78, 1], [0.2, 1, 1, 0.24]);
  const portalRotateX = useTransform(scrollYProgress, [0, 0.15, 0.8, 1], [22, 0, 0, 16]);
  const indicatorOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);
  const haloOpacity = useTransform(scrollYProgress, [0, 0.2, 0.55], [0.35, 0.55, 0]);
  const haloScale = useTransform(scrollYProgress, [0, 0.6], [0.9, 1.18]);

  return (
    <section id="top" ref={ref} className="relative h-[250vh]">
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-[#fff8ef] perspective">
        <motion.div
          style={{
            background: "radial-gradient(circle, rgba(238,43,58,0.08) 0%, rgba(255,248,239,0.28) 58%, rgba(236,218,202,0.72) 100%)",
          }}
          className="absolute inset-0 pointer-events-none z-0"
        />

        <div className="absolute inset-0 opacity-30 pointer-events-none z-0">
          <div className="spotlight spotlight-hero" />
        </div>

        <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
          <motion.div
            className="absolute h-72 w-72 rounded-full md:h-80 md:w-80"
            style={{
              left: "-6rem",
              top: "16%",
              background: "radial-gradient(circle at 30% 30%, rgba(255,255,255,0.42), rgba(246,223,214,0.12) 48%, rgba(177,93,73,0.18) 100%)",
              boxShadow: "inset -24px -24px 72px rgba(98,49,36,0.18), inset 24px 24px 48px rgba(255,255,255,0.36), 0 40px 90px rgba(180,108,86,0.12)",
              border: "1px solid rgba(255,255,255,0.58)",
            }}
            animate={prefersReducedMotion ? undefined : { y: [0, 25, 0], scale: [1, 1.08, 1] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          />

          <motion.div
            className="absolute h-80 w-80 rounded-full md:h-96 md:w-96"
            style={{
              right: "-7rem",
              top: "12%",
              background: "radial-gradient(circle at 38% 35%, rgba(255,255,255,0.48), rgba(248,231,223,0.1) 44%, rgba(164,81,68,0.16) 100%)",
              boxShadow: "inset -30px -30px 80px rgba(98,49,36,0.14), inset 28px 28px 60px rgba(255,255,255,0.28), 0 42px 90px rgba(187,93,76,0.1)",
              border: "1px solid rgba(255,255,255,0.52)",
            }}
            animate={prefersReducedMotion ? undefined : { y: [0, -30, 0], scale: [1, 1.05, 1] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
          />

          <motion.div
            className="absolute left-1/2 top-1/2 h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#ee2b3a]/12"
            style={{ opacity: haloOpacity, scale: haloScale }}
          />
          <motion.div
            className="absolute left-1/2 top-1/2 h-[42rem] w-[42rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#211713]/6"
            style={{ opacity: useTransform(scrollYProgress, [0, 0.25, 0.55], [0.1, 0.24, 0]), scale: useTransform(scrollYProgress, [0, 0.65], [0.82, 1.12]) }}
          />
        </div>

        <motion.div
          style={{ scale: portalScale, opacity: portalOpacity, rotateX: portalRotateX, perspective: 1200 }}
          className="absolute inset-0 pointer-events-none will-change-transform z-10"
        >
          <motion.div style={{ opacity: portalOpacity }} className="absolute inset-0 bg-gradient-to-b from-red-500/10 via-transparent to-orange-300/20 blur-2xl pointer-events-none" />

          {/* Tunnel vortex effect */}
          <motion.div
            className="absolute inset-0 pointer-events-none"
            style={{
              opacity: useTransform(scrollYProgress, [0, 0.5], [0, 0.3]),
              background: 'radial-gradient(circle, transparent 30%, rgba(0,0,0,0.4) 100%)',
            }}
          />
        </motion.div>

        <div ref={containerRef} className="relative z-20 h-full w-full overflow-hidden">
          <motion.div className="absolute inset-0 flex items-center justify-center pointer-events-none z-20" style={{ opacity: useTransform(logoOpacity, (value) => value * 0.72) }}>
            <motion.div
              style={{ 
                scale: useTransform(scrollYProgress, [0, 0.4], [0.94, 1.42]),
                rotateX: logoRotateX, 
                z: logoZ, 
                x: useTransform(smoothMouseX, (value) => value * 0.62 + 320),
                y: useTransform(smoothMouseY, (value) => value * 0.58 + 26),
              }}
              className="relative hidden transform-gpu group pointer-events-auto lg:block"
            >
              <motion.div
                animate={prefersReducedMotion ? undefined : { y: [0, 15, 0], rotateZ: [0, -1.5, 0, 1.5, 0] }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
              >
                <Logo3D width={820} height={820} variant="hero" autoRotate={true} />
              </motion.div>
            </motion.div>
          </motion.div>

          <div className="relative z-10 flex h-full flex-col items-center justify-start px-5 pb-10 pt-28 pointer-events-none md:px-8 md:pb-14 md:pt-32">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="grid w-full max-w-7xl items-start gap-8 lg:pt-8 lg:grid-cols-[minmax(0,1.04fr)_minmax(420px,0.96fr)] lg:gap-6"
            >
                <div className="flex max-w-[44rem] flex-col items-start gap-5 md:gap-7">
                  <div className="rounded-full border border-[#211713]/8 bg-white/35 px-4 py-2 text-[0.68rem] font-semibold uppercase tracking-[0.28em] text-[#7a6b63] backdrop-blur-md">
                    ANTI-AGENCY | BRAND-BUILDING PARTNER
                  </div>

                  <h1 className="max-w-[10.6ch] font-display text-[clamp(3rem,6.2vw,6.6rem)] font-bold leading-[0.9] tracking-[-0.075em] text-[#211713] md:max-w-[11.4ch]">
                    <div className="block text-[#3a2e29]">
                      <CharacterReveal delay={0} staggerDelay={0.03} className="block">
                        We don&apos;t
                      </CharacterReveal>
                    </div>
                    <div className="block">
                      <CharacterReveal delay={0.15} staggerDelay={0.03} className="block">
                        market brands.
                      </CharacterReveal>
                    </div>
                    <div className="mt-1 block text-[#9f221d]">
                      <CharacterReveal delay={0.3} staggerDelay={0.03} className="block">
                        We build them.
                      </CharacterReveal>
                    </div>
                  </h1>

                  <p className="max-w-[36rem] text-[1.02rem] leading-8 text-[#655750] md:text-[1.08rem]">
                    At Anti-Agency, we shape identity, sharpen market presence, and build scalable systems that keep brands clear, consistent, and ready for long-term growth.
                  </p>

                  <div className="mt-3 flex flex-col gap-4 pointer-events-auto sm:flex-row">
                    <motion.button className="rounded-full bg-[#211713] px-10 py-4 font-display text-sm font-semibold text-[#fff8ef] shadow-lg transition-all hover:bg-[#34241e] hover:shadow-xl md:px-12 md:py-5 md:text-base" whileHover={{ scale: 1.04, y: -3 }} whileTap={{ scale: 0.97 }}>
                      START A PROJECT
                    </motion.button>
                    <motion.button className="rounded-full border border-[#211713]/16 bg-white/40 px-10 py-4 font-display text-sm font-semibold text-[#211713] shadow-[0_20px_45px_rgba(80,51,40,0.07)] transition-all backdrop-blur-xl hover:bg-white/60 md:px-12 md:py-5 md:text-base" whileHover={{ scale: 1.04, y: -3, borderColor: "rgba(238, 43, 58, 0.35)" }} whileTap={{ scale: 0.97 }}>
                      EXPLORE THE LOOP
                    </motion.button>
                  </div>
                </div>

                <div className="relative hidden h-[36rem] overflow-hidden rounded-[2.8rem] border border-white/45 bg-[radial-gradient(circle_at_50%_42%,rgba(255,233,229,0.72),rgba(255,245,239,0.18)_55%,transparent_100%)] shadow-[0_40px_120px_rgba(122,73,57,0.08)] lg:block">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_46%,rgba(238,43,58,0.2),transparent_36%),radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.28),transparent_62%)]" />
                  <div className="absolute inset-x-8 top-8 flex items-center justify-between text-[0.72rem] font-semibold uppercase tracking-[0.3em] text-[#8b6d61]">
                    <span>Brand System</span>
                    <span>Loop Active</span>
                  </div>
                  <div className="absolute inset-x-8 bottom-8 grid grid-cols-2 gap-4 text-[#5d4f48]">
                    <div className="rounded-[1.4rem] border border-white/55 bg-white/34 p-5 shadow-[0_18px_40px_rgba(100,60,46,0.05)] backdrop-blur-xl">
                      <div className="text-[0.72rem] font-semibold uppercase tracking-[0.24em] text-[#8d7b70]">Positioning</div>
                      <p className="mt-3 text-sm leading-6">Sharper identity, stronger presence, cleaner digital systems.</p>
                    </div>
                    <div className="rounded-[1.4rem] border border-white/55 bg-white/34 p-5 shadow-[0_18px_40px_rgba(100,60,46,0.05)] backdrop-blur-xl">
                      <div className="text-[0.72rem] font-semibold uppercase tracking-[0.24em] text-[#8d7b70]">Execution</div>
                      <p className="mt-3 text-sm leading-6">Strategy, websites, content, and AI workflows moving together.</p>
                    </div>
                  </div>
                  <div className="absolute left-9 top-24 h-2 w-2 rounded-full bg-[#ff938e]" />
                  <div className="absolute right-10 top-28 h-3 w-3 rounded-full border border-[#ef8f82]/55 bg-white/55" />
                </div>
              </motion.div>

              <motion.div
                style={{ opacity: indicatorOpacity }}
                className="absolute bottom-12 flex flex-col items-center gap-2 text-xs text-[#6f625a] pointer-events-none md:bottom-20 md:text-sm"
              >
                <span className="tracking-wider">SCROLL TO ENTER</span>
                <motion.svg width="20" height="30" viewBox="0 0 20 30" fill="none" animate={{ y: [0, 8, 0] }} transition={{ duration: 2, repeat: Infinity }}>
                  <path d="M10 2v18M5 20l5 5 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </motion.svg>
              </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
