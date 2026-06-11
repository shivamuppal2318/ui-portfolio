import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ServicePageData } from "@/content/servicePages";
import { Footer } from "./Footer";
import { Header } from "./Header";

export function ServiceDetailPage({ service }: { service: ServicePageData }) {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#fff8ef] text-[#211713]">
      <Header />

      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(33,23,19,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(33,23,19,0.03)_1px,transparent_1px)] bg-[size:72px_72px] opacity-[0.22]" />
        <div className="absolute left-[10%] top-[8%] h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(238,43,58,0.09),transparent_70%)] blur-3xl" />
        <div className="absolute right-[8%] top-[20%] h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(255,172,118,0.14),transparent_72%)] blur-3xl" />
      </div>

      <section className="relative mx-auto max-w-7xl px-6 pb-16 pt-36 md:px-8 md:pb-24 md:pt-44">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(22rem,0.95fr)] lg:items-end">
          <div>
            <p className="text-label mb-5 text-[#8d7f75]">{service.heroLabel}</p>
            <h1 className="max-w-[12ch] font-display text-[clamp(3.4rem,8vw,7rem)] font-bold leading-[0.88] tracking-[-0.06em] text-[#211713]">
              {service.heroTitle}
            </h1>
          </div>

          <div className="rounded-[2rem] border border-[#211713]/10 bg-white/55 p-7 shadow-[0_24px_80px_rgba(33,23,19,0.06)] backdrop-blur-sm md:p-8">
            <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#8d7f75]">
              Service Overview
            </p>
            <p className="mt-5 text-base leading-7 text-[#5f5048] md:text-lg">
              {service.heroSummary}
            </p>
            <Link
              href="#contact"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#211713] px-5 py-3 text-sm font-semibold text-[#fff8ef] transition hover:bg-[#34241e]"
            >
              Start a project
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {service.intro.map((paragraph) => (
            <div
              key={paragraph}
              className="rounded-[1.5rem] border border-[#211713]/10 bg-[linear-gradient(135deg,rgba(255,255,255,0.75),rgba(255,248,239,0.88))] p-6"
            >
              <p className="text-base leading-7 text-[#5f5048] md:text-lg">{paragraph}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="relative mx-auto max-w-7xl px-6 py-12 md:px-8 md:py-16">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(24rem,1.1fr)]">
          <div>
            <p className="text-label mb-4 text-[#8d7f75]">Why It Matters</p>
            <h2 className="max-w-[12ch] font-display text-[clamp(2.4rem,5vw,4.6rem)] font-bold leading-[0.92] tracking-[-0.05em] text-[#211713]">
              {service.reasonsTitle}
            </h2>
            <p className="mt-5 max-w-xl text-base leading-7 text-[#5f5048] md:text-lg">
              {service.reasonsIntro}
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {service.reasons.map((reason, index) => (
              <div
                key={reason}
                className="rounded-[1.3rem] border border-[#211713]/10 bg-white/60 p-5 backdrop-blur-sm"
              >
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#ee2b3a]">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <p className="mt-3 text-sm leading-6 text-[#4f433c] md:text-[15px]">{reason}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative mx-auto max-w-7xl px-6 py-12 md:px-8 md:py-16">
        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-label mb-4 text-[#8d7f75]">Core Services</p>
            <h2 className="max-w-[10ch] font-display text-[clamp(2.4rem,5vw,4.6rem)] font-bold leading-[0.92] tracking-[-0.05em] text-[#211713]">
              {service.coreServicesTitle}
            </h2>
          </div>
          <Link href="/services" className="text-sm font-semibold text-[#211713] transition hover:text-[#ee2b3a]">
            View all services
          </Link>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {service.coreServices.map((item) => (
            <article
              key={item.title}
              className="rounded-[1.8rem] border border-[#211713]/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.76),rgba(250,239,228,0.92))] p-6 shadow-[0_16px_60px_rgba(33,23,19,0.05)]"
            >
              <h3 className="font-display text-2xl font-semibold tracking-[-0.03em] text-[#211713]">
                {item.title}
              </h3>
              <p className="mt-4 text-sm leading-6 text-[#5f5048] md:text-[15px]">
                {item.description}
              </p>
              <div className="mt-6 space-y-3">
                {item.bullets.map((bullet) => (
                  <div key={bullet} className="flex items-start gap-3">
                    <span className="mt-2 h-2 w-2 rounded-full bg-[#ee2b3a]" />
                    <p className="text-sm leading-6 text-[#4f433c]">{bullet}</p>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="relative mx-auto max-w-7xl px-6 py-12 md:px-8 md:py-16">
        <div className="mb-10">
          <p className="text-label mb-4 text-[#8d7f75]">Process</p>
          <h2 className="max-w-[10ch] font-display text-[clamp(2.4rem,5vw,4.4rem)] font-bold leading-[0.92] tracking-[-0.05em] text-[#211713]">
            {service.processTitle}
          </h2>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {service.process.map((item) => (
            <div key={item.step} className="rounded-[1.5rem] border border-[#211713]/10 bg-white/55 p-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#ee2b3a]">
                {item.step}
              </p>
              <h3 className="mt-4 font-display text-xl font-semibold text-[#211713]">{item.title}</h3>
              <p className="mt-3 text-sm leading-6 text-[#5f5048] md:text-[15px]">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="relative mx-auto max-w-7xl px-6 py-12 md:px-8 md:py-16">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,0.92fr)_minmax(22rem,1.08fr)]">
          <div>
            <p className="text-label mb-4 text-[#8d7f75]">Why Anti-Agency</p>
            <h2 className="max-w-[11ch] font-display text-[clamp(2.4rem,5vw,4.4rem)] font-bold leading-[0.92] tracking-[-0.05em] text-[#211713]">
              {service.whyTitle}
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {service.whyPoints.map((point) => (
              <div key={point.title} className="rounded-[1.5rem] border border-[#211713]/10 bg-white/60 p-6">
                <h3 className="font-display text-xl font-semibold text-[#211713]">{point.title}</h3>
                <p className="mt-3 text-sm leading-6 text-[#5f5048] md:text-[15px]">{point.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative mx-auto max-w-7xl px-6 py-12 md:px-8 md:py-16">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
          <div>
            <p className="text-label mb-4 text-[#8d7f75]">Industries</p>
            <h2 className="max-w-[10ch] font-display text-[clamp(2.4rem,5vw,4.2rem)] font-bold leading-[0.92] tracking-[-0.05em] text-[#211713]">
              {service.industriesTitle}
            </h2>
          </div>

          <div className="flex flex-wrap gap-3">
            {service.industries.map((industry) => (
              <span
                key={industry}
                className="rounded-full border border-[#211713]/10 bg-white/58 px-4 py-2 text-sm text-[#4f433c]"
              >
                {industry}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="relative mx-auto max-w-7xl px-6 py-12 md:px-8 md:py-16">
        <div className="mb-10">
          <p className="text-label mb-4 text-[#8d7f75]">FAQ</p>
          <h2 className="max-w-[8ch] font-display text-[clamp(2.4rem,5vw,4.2rem)] font-bold leading-[0.92] tracking-[-0.05em] text-[#211713]">
            Frequently asked questions
          </h2>
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          {service.faqs.map((faq) => (
            <div key={faq.question} className="rounded-[1.5rem] border border-[#211713]/10 bg-white/60 p-6">
              <h3 className="font-display text-xl font-semibold text-[#211713]">{faq.question}</h3>
              <p className="mt-3 text-sm leading-6 text-[#5f5048] md:text-[15px]">{faq.answer}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="contact" className="relative mx-auto max-w-7xl px-6 py-16 md:px-8 md:py-24">
        <div className="rounded-[2rem] border border-[#211713]/12 bg-[linear-gradient(135deg,rgba(33,23,19,0.98),rgba(72,42,34,0.95))] px-6 py-10 text-[#fff8ef] shadow-[0_28px_90px_rgba(33,23,19,0.16)] md:px-10 md:py-14">
          <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#f3b28e]">
            Final CTA
          </p>
          <h2 className="mt-4 max-w-[10ch] font-display text-[clamp(2.4rem,5vw,4.8rem)] font-bold leading-[0.92] tracking-[-0.05em]">
            {service.closingTitle}
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-7 text-[#f6e7dc] md:text-lg">
            {service.closingText}
          </p>
          <p className="mt-4 max-w-2xl text-sm leading-6 text-[#d9c4b7] md:text-[15px]">
            {service.closingCta}
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/#contact"
              className="inline-flex items-center gap-2 rounded-full bg-[#fff8ef] px-5 py-3 text-sm font-semibold text-[#211713] transition hover:bg-white"
            >
              Talk to Anti-Agency
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-3 text-sm font-semibold text-[#fff8ef] transition hover:bg-white/8"
            >
              Back to services
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
