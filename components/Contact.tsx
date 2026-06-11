"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { FormEvent, useRef, useState } from "react";
import { Logo3D } from "./Logo3D";
import { useParticleEffect } from "@/hooks/useParticleEffect";
import { WaveReveal } from "./TextAnimations";

export function Contact() {
  const ref = useRef<HTMLElement>(null);
  const [showForm, setShowForm] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const { triggerParticles } = useParticleEffect();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start center", "end center"],
  });

  // Zoom effect for contact section
  const containerScale = useTransform(scrollYProgress, [0, 0.15, 0.85, 1], [0.9, 1, 1, 0.94]);
  const containerOpacity = useTransform(scrollYProgress, [-0.1, 0.1, 0.9, 1.1], [0.65, 1, 1, 0.65]);

  const logoOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0.3]);
  const logoScale = useTransform(scrollYProgress, [0, 0.3], [1, 0.8]);
  const headingOpacity = useTransform(scrollYProgress, [0.1, 0.35], [0, 1]);
  const ctaOpacity = useTransform(scrollYProgress, [0.2, 0.4], [0, 1]);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setShowForm(false);
    }, 800);
  }

  const handleCTAClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    triggerParticles(e);
    setShowForm(true);
  };

  return (
    <motion.section 
      ref={ref} 
      id="contact" 
      className="relative min-h-screen py-32 px-6"
      style={{
        scale: containerScale,
        opacity: containerOpacity,
      }}
    >
      <div className="max-w-6xl mx-auto h-full flex flex-col items-center justify-center">
        {/* Spotlight */}
        <div className="absolute inset-0 opacity-25 pointer-events-none -z-10">
          <div className="spotlight spotlight-section" />
        </div>

        {/* Logo section - fades in as you scroll */}
        <motion.div
          style={{
            opacity: logoOpacity,
            scale: logoScale,
          }}
          className="mb-12 md:mb-20"
        >
          <motion.div
            animate={{
              rotate: [0, 2, -2, 0],
              scale: [1, 1.02, 1],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
            }}
          >
            <Logo3D width={360} variant="hero" autoRotate={true} />
          </motion.div>
        </motion.div>

        {/* Main heading - fades in with word reveals */}
        <motion.div
          style={{ opacity: headingOpacity }}
          className="text-center max-w-3xl mb-8 md:mb-12"
        >
          <h1 className="text-epic font-display font-bold text-[#211713]">
            {["LET'S", "BUILD"].map((word, idx) => (
              <motion.span
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.6,
                  delay: idx * 0.15,
                  ease: [0.22, 1, 0.36, 1],
                }}
                viewport={{ once: true }}
                className="inline-block mr-2"
              >
                {word}
              </motion.span>
            ))}
            <br />
            {["SOMETHING", "REMARKABLE."].map((word, idx) => (
              <motion.span
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.6,
                  delay: (idx + 2) * 0.15,
                  ease: [0.22, 1, 0.36, 1],
                }}
                viewport={{ once: true }}
                className="inline-block mr-2"
              >
                {word}
              </motion.span>
            ))}
          </h1>
          <p className="mt-6 text-lg md:text-xl text-[#5f5048] leading-relaxed max-w-2xl mx-auto">
            Your brand deserves more than marketing. It deserves a clear identity, a strong digital presence, meaningful customer connections, and a growth strategy built for the future.
          </p>
          <p className="mt-4 text-base md:text-lg text-[#6f625a] leading-relaxed max-w-2xl mx-auto">
            Whether you&apos;re launching, rebranding, or scaling, we become an extension of your team and help bring the vision to life.
          </p>
        </motion.div>

        {/* CTA Button */}
        <motion.div
          style={{ opacity: ctaOpacity }}
          className="mt-8"
        >
          <motion.button
            onClick={handleCTAClick}
            className="group relative px-10 py-4 md:px-12 md:py-5 bg-white text-black rounded-full font-display font-semibold text-base md:text-lg overflow-hidden"
            whileHover={{
              scale: 1.08,
              boxShadow: "0 15px 40px rgba(0, 0, 0, 0.4)",
            }}
            whileTap={{ scale: 0.95 }}
            transition={{ duration: 0.3 }}
          >
            <span className="relative z-10">READY TO BUILD YOUR BRAND?</span>
            <motion.div 
              className="absolute inset-0 bg-neutral-200 rounded-full scale-0 group-hover:scale-100 transition-transform origin-center" 
              style={{ transitionDuration: "400ms" }} 
            />
          </motion.button>
        </motion.div>

        {/* Final tagline */}
        <motion.div
          style={{ opacity: ctaOpacity }}
          className="mt-16 md:mt-24 text-center text-sm md:text-base text-[#6f625a] font-display tracking-wide"
        >
          <WaveReveal 
            delay={0.2}
            colorHex="#ee2b3a"
          >
            Strategic brand-first approach. Creative and technical execution. AI-powered systems.
          </WaveReveal>
        </motion.div>
      </div>

      {/* Contact Form Modal */}
      {showForm && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center px-6 bg-[#211713]/45 backdrop-blur-sm"
          onClick={() => !submitting && setShowForm(false)}
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl max-h-[90vh] overflow-auto rounded-3xl border border-[#211713]/12 bg-[#fff8ef] p-8 md:p-12 text-[#211713]"
          >
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-3xl md:text-4xl font-display font-bold">
                Let's talk
              </h2>
              <button
                onClick={() => setShowForm(false)}
                className="text-[#6f625a] hover:text-[#211713] transition-colors"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs uppercase tracking-widest text-[#6f625a] mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    placeholder="Your name"
                    className="w-full bg-white/70 border border-[#211713]/15 rounded-lg px-4 py-3 text-[#211713] placeholder:text-[#8d7f75] focus:outline-none focus:border-[#ee2b3a]/60 transition"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-widest text-[#6f625a] mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    placeholder="you@company.com"
                    className="w-full bg-white/70 border border-[#211713]/15 rounded-lg px-4 py-3 text-[#211713] placeholder:text-[#8d7f75] focus:outline-none focus:border-[#ee2b3a]/60 transition"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs uppercase tracking-widest text-[#6f625a] mb-2">
                    Company
                  </label>
                  <input
                    type="text"
                    name="company"
                    placeholder="Your company"
                    className="w-full bg-white/70 border border-[#211713]/15 rounded-lg px-4 py-3 text-[#211713] placeholder:text-[#8d7f75] focus:outline-none focus:border-[#ee2b3a]/60 transition"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-widest text-[#6f625a] mb-2">
                    Phone (optional)
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    placeholder="+1 (555) 000-0000"
                    className="w-full bg-white/70 border border-[#211713]/15 rounded-lg px-4 py-3 text-[#211713] placeholder:text-[#8d7f75] focus:outline-none focus:border-[#ee2b3a]/60 transition"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-widest text-[#6f625a] mb-2">
                  Tell us about your challenge
                </label>
                <textarea
                  name="message"
                  rows={5}
                  placeholder="What's your current situation? What are you hoping to achieve?"
                  className="w-full bg-white/70 border border-[#211713]/15 rounded-lg px-4 py-3 text-[#211713] placeholder:text-[#8d7f75] focus:outline-none focus:border-[#ee2b3a]/60 transition resize-none"
                  required
                />
              </div>

              <div className="flex items-center justify-between pt-4">
                <p className="text-xs text-neutral-500">
                  We typically respond within 24 hours.
                </p>
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-8 py-3 bg-white text-black rounded-full font-display font-semibold hover:bg-neutral-100 transition disabled:opacity-50"
                >
                  {submitting ? "Sending..." : "Send"}
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </motion.section>
  );
}
