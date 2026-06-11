import { Instagram, Linkedin, Twitter, Youtube } from "lucide-react";
import Link from "next/link";
import { Logo3D } from "./Logo3D";

const navLinks = [
  { href: "/#services", label: "Services" },
  { href: "/#loop", label: "The Loop" },
  { href: "/#ai", label: "AI" },
  { href: "/#work", label: "Work" },
  { href: "/#contact", label: "Contact" },
];

const socialLinks = [
  { icon: Instagram, href: "#" },
  { icon: Twitter, href: "#" },
  { icon: Linkedin, href: "#" },
  { icon: Youtube, href: "#" },
];

export function Footer() {
  return (
    <footer className="relative border-t border-[#211713]/10 bg-gradient-to-b from-[#fff8ef] to-[#f4e2d2]">
      <div className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-4 gap-12">
        <div className="md:col-span-2">
          <div className="flex items-center gap-3">
            <Logo3D width={48} autoRotate={false} className="shrink-0" />
            <span className="font-display font-bold text-lg">ANIT AGENCY</span>
          </div>
          <p className="mt-5 max-w-md text-[#5f5048] text-sm leading-relaxed">
            We help businesses define their identity, establish a strong market presence, and create scalable systems for long-term growth.
          </p>
          <a
            href="mailto:hello@anit.agency"
            className="mt-6 inline-block text-sm text-[#5f5048] hover:text-[#211713] transition-colors"
          >
            hello@anit.agency
          </a>
        </div>

        <div>
          <p className="text-xs uppercase tracking-wider font-display font-semibold text-[#8d7f75] mb-4">
            Sitemap
          </p>
          <ul className="space-y-3 text-sm">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-[#5f5048] hover:text-[#211713] transition-colors"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-xs uppercase tracking-wider font-display font-semibold text-[#8d7f75] mb-4">
            Follow
          </p>
          <div className="flex items-center gap-3">
            {socialLinks.map(({ icon: Icon, href }, i) => (
              <Link
                key={i}
                href={href}
                className="h-9 w-9 rounded-full border border-[#211713]/15 hover:border-[#211713]/35 grid place-items-center text-[#5f5048] hover:text-[#211713] transition"
              >
                <Icon className="h-4 w-4" />
              </Link>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-[#211713]/10">
        <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-[#8d7f75]">
          <p>© 2026 ANIT AGENCY. All rights reserved.</p>
          <p>Build a brand people remember.</p>
        </div>
      </div>
    </footer>
  );
}
