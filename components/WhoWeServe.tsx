"use client";

import {
  Briefcase,
  CodeXml,
  Rocket,
  ShoppingBag,
  User,
  Users,
} from "lucide-react";
import { FadeIn } from "./FadeIn";
import { SectionLabel } from "./SectionLabel";

const audiences = [
  { icon: Rocket, label: "Startups" },
  { icon: User, label: "Personal Brands" },
  { icon: ShoppingBag, label: "D2C Brands" },
  { icon: CodeXml, label: "SaaS Companies" },
  { icon: Briefcase, label: "Founders" },
  { icon: Users, label: "Agencies / Teams" },
];

export function WhoWeServe() {
  return (
    <section id="who" className="relative py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <FadeIn>
          <SectionLabel number="07" label="Who we serve" />
        </FadeIn>
        <div className="mt-6 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <FadeIn delay={0.1}>
            <h2 className="font-display text-4xl md:text-6xl font-semibold max-w-2xl">
              Who we serve
            </h2>
          </FadeIn>
          <FadeIn delay={0.15}>
            <p className="max-w-md text-neutral-400">
              Whether you&apos;re launching, rebuilding, or scaling, we build
              the systems that make growth more consistent.
            </p>
          </FadeIn>
        </div>

        <div className="mt-14 grid grid-cols-2 md:grid-cols-3 gap-4">
          {audiences.map((item, i) => (
            <FadeIn key={item.label} delay={0.05 * i}>
              <div className="glass rounded-2xl p-6 flex items-center gap-4">
                <div className="h-10 w-10 rounded-full bg-white/5 border border-white/10 grid place-items-center">
                  <item.icon className="h-4 w-4 text-white/80" />
                </div>
                <span className="font-display text-lg">{item.label}</span>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
