"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { FadeIn } from "./FadeIn";
import { SectionLabel } from "./SectionLabel";

const posts = [
  {
    category: "Systems",
    title: "The Loop is the Strategy",
    excerpt:
      "Why repeatable systems beat one-off campaigns — every single time.",
  },
  {
    category: "AI",
    title: "The 80/20 of Agent-Led Marketing",
    excerpt:
      "Where to insert AI for compounding gains without losing your voice.",
  },
  {
    category: "Brand",
    title: "Anti-Agency, by Design",
    excerpt:
      "How to organize a creative team that ships like a product team.",
  },
];

export function Journal() {
  return (
    <section id="blog" className="relative py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <FadeIn>
          <SectionLabel number="09" label="Journal" />
        </FadeIn>
        <FadeIn delay={0.1}>
          <h2 className="mt-6 font-display text-4xl md:text-6xl font-semibold max-w-3xl">
            Ideas, systems, and growth thinking.
          </h2>
        </FadeIn>

        <div className="mt-14 grid md:grid-cols-3 gap-5">
          {posts.map((post, i) => (
            <FadeIn key={post.title} delay={0.1 * i}>
              <Link href="#" className="block glass rounded-2xl p-6 h-full">
                <span className="text-[10px] uppercase tracking-widest text-neutral-500">
                  {post.category}
                </span>
                <h3 className="mt-3 font-display text-xl">{post.title}</h3>
                <p className="mt-2 text-sm text-neutral-400">{post.excerpt}</p>
                <div className="mt-6 inline-flex items-center gap-2 text-sm text-white/80">
                  Read <ArrowRight className="h-3.5 w-3.5" />
                </div>
              </Link>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
