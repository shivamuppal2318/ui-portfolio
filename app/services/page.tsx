import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { servicePages } from "@/content/servicePages";

export default function ServicesIndexPage() {
  return (
    <main className="min-h-screen bg-[#fff8ef] text-[#211713]">
      <Header />

      <section className="relative overflow-hidden px-6 pb-20 pt-36 md:px-8 md:pb-28 md:pt-44">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute inset-0 bg-[linear-gradient(rgba(33,23,19,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(33,23,19,0.025)_1px,transparent_1px)] bg-[size:72px_72px] opacity-[0.2]" />
          <div className="absolute left-[12%] top-[10%] h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(238,43,58,0.08),transparent_70%)] blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-7xl">
          <div className="grid gap-10 border-b border-[#211713]/10 pb-12 md:grid-cols-[minmax(0,1fr)_minmax(22rem,0.8fr)] md:items-end">
            <div>
              <p className="text-label mb-5 text-[#8d7f75]">Service Pages</p>
              <h1 className="max-w-[10ch] font-display text-[clamp(3.2rem,8vw,6.8rem)] font-bold leading-[0.88] tracking-[-0.06em]">
                Detailed services built as real pages.
              </h1>
            </div>
            <p className="max-w-lg text-base leading-7 text-[#5f5048] md:text-lg">
              These pages hold the long-form content properly, so the homepage stays editorial and the deeper service messaging gets the space it needs.
            </p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {servicePages.map((service, index) => (
              <article
                key={service.slug}
                className="group rounded-[2rem] border border-[#211713]/10 bg-[linear-gradient(135deg,rgba(255,255,255,0.72),rgba(250,239,228,0.94))] p-7 shadow-[0_18px_60px_rgba(33,23,19,0.05)] transition hover:-translate-y-1 hover:border-[#211713]/16"
              >
                <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#ee2b3a]">
                  {String(index + 1).padStart(2, "0")} / {service.heroLabel}
                </p>
                <h2 className="mt-5 max-w-[14ch] font-display text-[clamp(2rem,3vw,3rem)] font-semibold leading-[0.94] tracking-[-0.04em] text-[#211713]">
                  {service.navLabel}
                </h2>
                <p className="mt-4 max-w-xl text-sm leading-6 text-[#5f5048] md:text-[15px]">
                  {service.heroSummary}
                </p>
                <Link
                  href={`/services/${service.slug}`}
                  className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[#211713] transition group-hover:text-[#ee2b3a]"
                >
                  Open service page
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
