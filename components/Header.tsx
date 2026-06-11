"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Logo3D } from "./Logo3D";
import { MenuIcon } from "./Buttons";
import { useState } from "react";
import { usePathname } from "next/navigation";

const navLinks = [
  { href: "#services", label: "Services" },
  { href: "#loop", label: "The Loop" },
  { href: "#ai", label: "AI" },
  { href: "#work", label: "Work" },
  { href: "#contact", label: "Contact" },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const resolveHref = (href: string) => (pathname === "/" ? href : `/${href}`);

  return (
    <>
      <motion.header
        className="fixed inset-x-0 top-0 z-40 bg-transparent transition-all duration-500 py-4 md:py-5"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 2.2 }}
      >
        <div className="mx-auto max-w-7xl px-6 md:px-8 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 md:gap-3 group hover:opacity-70 transition-opacity">
            <Logo3D width={44} autoRotate={false} className="shrink-0" />
            <span className="hidden sm:inline font-display font-bold text-sm md:text-base text-[#211713]/90 group-hover:text-[#211713] transition-colors">
              ANTIAGENCY
            </span>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={resolveHref(link.href)}
                className="px-3 lg:px-4 py-2 text-xs lg:text-sm text-[#6f625a] hover:text-[#211713] transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Menu Button (Oryzo style) */}
          <motion.button
            onClick={() => setMenuOpen(!menuOpen)}
            className="hidden md:flex w-14 h-14 rounded-full border-2 border-dashed border-[#211713]/45 items-center justify-center text-[#211713] hover:border-[#211713] transition-all hover:bg-[#211713]/5"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <MenuIcon />
          </motion.button>

          {/* Mobile Menu Button */}
          <motion.button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden w-12 h-12 rounded-full border-2 border-dashed border-[#211713]/45 flex items-center justify-center text-[#211713] hover:border-[#211713] transition-all"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <MenuIcon />
          </motion.button>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      {menuOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-30 bg-[#fff8ef]/92 backdrop-blur-sm pt-24"
          onClick={() => setMenuOpen(false)}
        >
          <motion.nav
            initial={{ y: -20 }}
            animate={{ y: 0 }}
            className="flex flex-col gap-6 px-6 py-8"
            onClick={(e) => e.stopPropagation()}
          >
            {navLinks.map((link, idx) => (
              <Link
                key={link.href}
                href={resolveHref(link.href)}
                onClick={() => setMenuOpen(false)}
                className="text-lg font-display font-semibold text-[#211713] hover:text-[#ee2b3a] transition-colors"
              >
                <motion.span
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                >
                  {link.label}
                </motion.span>
              </Link>
            ))}
          </motion.nav>
        </motion.div>
      )}
    </>
  );
}

