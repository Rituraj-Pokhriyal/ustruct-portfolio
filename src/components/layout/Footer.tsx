"use client";

import { COMPANY } from "@/lib/constants";

const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "Process", href: "#process" },
  { label: "Portfolio", href: "#projects" },
  { label: "Samples", href: "#samples" },
  { label: "Why Us", href: "#why-us" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  const scrollTo = (href: string) => {
    if (href.startsWith("#")) {
      document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-void border-t border-border-dim">
      {/* Title block (engineering drawing style) */}
      <div className="border-b border-border-dim">
        <div className="max-w-7xl mx-auto">
          {/* Main footer grid — mimics drawing title block */}
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-border-dim">
            {/* Left: Brand */}
            <div className="p-8">
              <div className="mb-4">
                <span className="font-heading font-black text-2xl">
                  <span className="text-orange-molten">U</span>
                  <span className="text-[#F0F4FF]">STRUCT</span>
                </span>
                <p className="font-mono text-[10px] tracking-[0.2em] text-[#4A5568] uppercase mt-1">
                  Steel Detailing
                </p>
              </div>
              <p className="font-body text-sm text-[#8A9AB5] leading-relaxed mb-4">
                Precision Tekla engineering for America&apos;s structural industry. Shop drawings, 3D models, and BIM coordination — delivered in 48 hours.
              </p>
              <p className="font-mono text-[11px] text-[#FF6B1A] italic">
                &ldquo;{COMPANY.tagline}&rdquo;
              </p>
            </div>

            {/* Center: Navigation */}
            <div className="p-8">
              <p className="font-mono text-[10px] tracking-[0.15em] text-[#4A5568] uppercase mb-4">Navigation</p>
              <div className="grid grid-cols-2 gap-2">
                {NAV_LINKS.map((link) => (
                  <button
                    key={link.href}
                    onClick={() => scrollTo(link.href)}
                    className="font-body text-sm text-[#8A9AB5] hover:text-[#F0F4FF] transition-colors text-left"
                  >
                    {link.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Right: Drawing title block cells */}
            <div className="p-8">
              <p className="font-mono text-[10px] tracking-[0.15em] text-[#4A5568] uppercase mb-4">Project Info</p>
              <div className="border border-border-dim text-xs">
                {[
                  ["COMPANY", "UStruct Steel Detailing"],
                  ["LOCATION", "Pune, India"],
                  ["MARKET", "USA — All States"],
                  ["REVISION", "REV. 01 — 2024"],
                  ["SCALE", "N/A — Digital"],
                  ["EMAIL", COMPANY.email],
                ].map(([key, val]) => (
                  <div key={key} className="flex border-b border-border-dim last:border-0">
                    <span className="font-mono text-[9px] tracking-wider text-[#4A5568] uppercase px-3 py-2 w-24 flex-shrink-0 border-r border-border-dim">
                      {key}
                    </span>
                    <span className="font-mono text-[10px] text-[#8A9AB5] px-3 py-2 truncate">
                      {val}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom strip */}
      <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="font-mono text-[10px] text-[#4A5568] tracking-wider">
          © {new Date().getFullYear()} UStruct Steel Detailing · All Rights Reserved
        </p>
        <p className="font-mono text-[10px] text-[#4A5568] tracking-wider italic">
          Designed in India. Built for America.
        </p>
        <div className="flex items-center gap-4">
          <a
            href={COMPANY.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-[10px] tracking-wider text-[#4A5568] hover:text-steel-light transition-colors uppercase"
          >
            LinkedIn
          </a>
          <a
            href={COMPANY.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-[10px] tracking-wider text-[#4A5568] hover:text-green-400 transition-colors uppercase"
          >
            WhatsApp
          </a>
        </div>
      </div>
    </footer>
  );
}
