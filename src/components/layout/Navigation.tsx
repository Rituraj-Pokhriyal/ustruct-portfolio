"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "Process", href: "#process" },
  { label: "Projects", href: "#projects" },
  { label: "Samples", href: "#samples" },
  { label: "About", href: "#why-us" },
  { label: "Contact", href: "#contact" },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (href: string) => {
    setMobileOpen(false);
    if (href.startsWith("#")) {
      const el = document.querySelector(href);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <nav
        className={cn(
          "fixed top-0 left-0 right-0 z-[100] transition-all duration-500",
          scrolled
            ? "bg-void/90 backdrop-blur-xl border-b border-border-dim"
            : "bg-transparent"
        )}
      >
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          {/* Logo */}
          <Link
            href="/"
            className="flex flex-col leading-none group"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            <span className="font-heading font-black text-xl tracking-tight">
              <span className="text-orange-molten">U</span>
              <span className="text-[#F0F4FF] group-hover:text-steel-light transition-colors duration-300">STRUCT</span>
            </span>
            <span className="font-mono text-[9px] tracking-[0.2em] text-[#8A9AB5] uppercase">
              Steel Detailing
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <button
                key={link.href}
                onClick={() => scrollToSection(link.href)}
                className="relative font-body text-sm tracking-wide text-[#8A9AB5] hover:text-[#F0F4FF] transition-colors duration-200 group"
                data-cursor="link"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-steel-light group-hover:w-full transition-all duration-300" />
              </button>
            ))}
            <button
              onClick={() => scrollToSection("#contact")}
              className="ml-4 px-5 py-2 bg-orange-molten hover:bg-orange-glow text-white font-heading font-bold text-sm tracking-wide rounded-sm transition-all duration-200 relative overflow-hidden group"
              data-cursor="button"
            >
              <span className="relative z-10">GET A QUOTE</span>
              <span className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            </button>
          </div>

          {/* Mobile hamburger */}
          <button
            className="lg:hidden text-[#F0F4FF] p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-[99] bg-deep flex flex-col justify-center items-center gap-8"
          >
            {NAV_LINKS.map((link, i) => (
              <motion.button
                key={link.href}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
                onClick={() => scrollToSection(link.href)}
                className="font-heading font-black text-3xl text-[#F0F4FF] hover:text-steel-light transition-colors"
              >
                {link.label}
              </motion.button>
            ))}
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: NAV_LINKS.length * 0.06 }}
              onClick={() => scrollToSection("#contact")}
              className="mt-4 px-8 py-3 bg-orange-molten text-white font-heading font-bold text-xl rounded-sm"
            >
              GET A QUOTE
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
