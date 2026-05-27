"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { SERVICES } from "@/lib/constants";

// Service-specific SVG icons
const ServiceIcons: Record<string, React.ReactNode> = {
  beam: (
    <svg viewBox="0 0 64 64" fill="none" className="w-full h-full">
      <rect x="8" y="12" width="48" height="6" stroke="currentColor" strokeWidth="1.5"/>
      <rect x="8" y="18" width="4" height="28" stroke="currentColor" strokeWidth="1.5"/>
      <rect x="52" y="18" width="4" height="28" stroke="currentColor" strokeWidth="1.5"/>
      <rect x="8" y="46" width="48" height="6" stroke="currentColor" strokeWidth="1.5"/>
      <line x1="12" y1="24" x2="52" y2="24" stroke="currentColor" strokeWidth="0.5" strokeDasharray="3,3"/>
      <line x1="12" y1="32" x2="52" y2="32" stroke="currentColor" strokeWidth="0.5" strokeDasharray="3,3"/>
      <line x1="12" y1="40" x2="52" y2="40" stroke="currentColor" strokeWidth="0.5" strokeDasharray="3,3"/>
    </svg>
  ),
  misc: (
    <svg viewBox="0 0 64 64" fill="none" className="w-full h-full">
      <polyline points="10,54 10,20 30,8 50,20 50,54" stroke="currentColor" strokeWidth="1.5"/>
      <line x1="10" y1="54" x2="50" y2="54" stroke="currentColor" strokeWidth="1.5"/>
      <line x1="30" y1="8" x2="30" y2="54" stroke="currentColor" strokeWidth="1.5"/>
      <line x1="10" y1="35" x2="50" y2="35" stroke="currentColor" strokeWidth="1"/>
      <polyline points="10,54 10,50 14,50 14,54" stroke="currentColor" strokeWidth="1"/>
      <polyline points="50,54 50,50 46,50 46,54" stroke="currentColor" strokeWidth="1"/>
    </svg>
  ),
  drawing: (
    <svg viewBox="0 0 64 64" fill="none" className="w-full h-full">
      <rect x="8" y="8" width="48" height="48" stroke="currentColor" strokeWidth="1.5" rx="2"/>
      <line x1="8" y1="18" x2="56" y2="18" stroke="currentColor" strokeWidth="1"/>
      <line x1="8" y1="46" x2="56" y2="46" stroke="currentColor" strokeWidth="1"/>
      <line x1="20" y1="8" x2="20" y2="56" stroke="currentColor" strokeWidth="1"/>
      <line x1="16" y1="24" x2="44" y2="24" stroke="currentColor" strokeWidth="1.5"/>
      <line x1="16" y1="30" x2="36" y2="30" stroke="currentColor" strokeWidth="1.5"/>
      <line x1="16" y1="36" x2="40" y2="36" stroke="currentColor" strokeWidth="1.5"/>
      <circle cx="48" cy="30" r="4" stroke="currentColor" strokeWidth="1.5"/>
    </svg>
  ),
  ga: (
    <svg viewBox="0 0 64 64" fill="none" className="w-full h-full">
      <rect x="6" y="6" width="52" height="52" stroke="currentColor" strokeWidth="1.5"/>
      <line x1="6" y1="22" x2="58" y2="22" stroke="currentColor" strokeWidth="1"/>
      <line x1="6" y1="38" x2="58" y2="38" stroke="currentColor" strokeWidth="1"/>
      <line x1="22" y1="6" x2="22" y2="58" stroke="currentColor" strokeWidth="1"/>
      <line x1="38" y1="6" x2="38" y2="58" stroke="currentColor" strokeWidth="1"/>
      <circle cx="22" cy="22" r="2" fill="currentColor"/>
      <circle cx="38" cy="22" r="2" fill="currentColor"/>
      <circle cx="22" cy="38" r="2" fill="currentColor"/>
      <circle cx="38" cy="38" r="2" fill="currentColor"/>
    </svg>
  ),
  erection: (
    <svg viewBox="0 0 64 64" fill="none" className="w-full h-full">
      <line x1="32" y1="8" x2="32" y2="56" stroke="currentColor" strokeWidth="2"/>
      <line x1="10" y1="56" x2="54" y2="56" stroke="currentColor" strokeWidth="1.5"/>
      <line x1="32" y1="20" x2="14" y2="56" stroke="currentColor" strokeWidth="1.5"/>
      <line x1="32" y1="20" x2="50" y2="56" stroke="currentColor" strokeWidth="1.5"/>
      <line x1="16" y1="38" x2="48" y2="38" stroke="currentColor" strokeWidth="1" strokeDasharray="4,3"/>
      <circle cx="32" cy="8" r="3" stroke="currentColor" strokeWidth="1.5"/>
      <circle cx="14" cy="56" r="2" fill="currentColor"/>
      <circle cx="50" cy="56" r="2" fill="currentColor"/>
    </svg>
  ),
  connection: (
    <svg viewBox="0 0 64 64" fill="none" className="w-full h-full">
      <rect x="8" y="26" width="48" height="12" stroke="currentColor" strokeWidth="1.5"/>
      <rect x="26" y="8" width="12" height="48" stroke="currentColor" strokeWidth="1.5"/>
      <circle cx="22" cy="32" r="3" stroke="currentColor" strokeWidth="1.5"/>
      <circle cx="42" cy="32" r="3" stroke="currentColor" strokeWidth="1.5"/>
      <circle cx="32" cy="22" r="3" stroke="currentColor" strokeWidth="1.5"/>
      <circle cx="32" cy="42" r="3" stroke="currentColor" strokeWidth="1.5"/>
      <circle cx="32" cy="32" r="5" stroke="currentColor" strokeWidth="2"/>
    </svg>
  ),
  tekla: (
    <svg viewBox="0 0 64 64" fill="none" className="w-full h-full">
      <polyline points="32,6 56,18 56,46 32,58 8,46 8,18 32,6" stroke="currentColor" strokeWidth="1.5"/>
      <polyline points="32,6 32,32 56,18" stroke="currentColor" strokeWidth="1" strokeDasharray="3,2"/>
      <polyline points="32,32 8,18" stroke="currentColor" strokeWidth="1" strokeDasharray="3,2"/>
      <polyline points="32,32 32,58" stroke="currentColor" strokeWidth="1" strokeDasharray="3,2"/>
      <polyline points="32,32 56,46" stroke="currentColor" strokeWidth="1" strokeDasharray="3,2"/>
      <polyline points="32,32 8,46" stroke="currentColor" strokeWidth="1" strokeDasharray="3,2"/>
      <circle cx="32" cy="32" r="3" fill="currentColor"/>
    </svg>
  ),
  bim: (
    <svg viewBox="0 0 64 64" fill="none" className="w-full h-full">
      <rect x="8" y="8" width="48" height="48" stroke="currentColor" strokeWidth="1.5" rx="3"/>
      <rect x="16" y="16" width="13" height="13" stroke="currentColor" strokeWidth="1.5"/>
      <rect x="35" y="16" width="13" height="13" stroke="currentColor" strokeWidth="1.5"/>
      <rect x="16" y="35" width="13" height="13" stroke="currentColor" strokeWidth="1.5"/>
      <rect x="35" y="35" width="13" height="13" stroke="currentColor" strokeWidth="1.5"/>
      <line x1="29" y1="22" x2="35" y2="22" stroke="currentColor" strokeWidth="1"/>
      <line x1="22" y1="29" x2="22" y2="35" stroke="currentColor" strokeWidth="1"/>
      <line x1="48" y1="29" x2="48" y2="35" stroke="currentColor" strokeWidth="1"/>
      <line x1="29" y1="42" x2="35" y2="42" stroke="currentColor" strokeWidth="1"/>
    </svg>
  ),
};

interface ServiceCardProps {
  service: (typeof SERVICES)[0];
  index: number;
}

function ServiceCard({ service }: ServiceCardProps) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      className="relative flex-shrink-0 w-72 h-[420px] bg-surface border border-border-dim rounded-sm p-7 flex flex-col group cursor-pointer overflow-hidden"
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      whileHover={{ y: -8, borderColor: "#1E90FF" }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      data-cursor="card"
    >
      {/* Category badge */}
      <span className="absolute top-4 right-4 font-mono text-[9px] tracking-[0.15em] text-[#4A5568] uppercase">
        {service.category}
      </span>

      {/* Icon */}
      <div
        className="w-14 h-14 mb-6 text-steel-blue transition-all duration-300"
        style={{
          filter: hovered
            ? "drop-shadow(0 0 12px rgba(30,144,255,0.6))"
            : "drop-shadow(0 0 4px rgba(30,144,255,0.2))",
        }}
      >
        {ServiceIcons[service.icon] || ServiceIcons.beam}
      </div>

      {/* Title */}
      <h3 className="font-heading font-bold text-xl text-[#F0F4FF] mb-4 leading-tight">
        {service.title}
      </h3>

      {/* Description */}
      <p className="font-body text-sm text-[#8A9AB5] mb-5 leading-relaxed">
        {service.description}
      </p>

      {/* Bullets */}
      <ul className="space-y-1.5 mb-auto">
        {service.bullets.map((bullet) => (
          <li key={bullet} className="flex items-start gap-2">
            <span className="mt-1.5 w-1 h-1 rounded-full bg-orange-molten flex-shrink-0" />
            <span className="font-body text-xs text-[#8A9AB5]">{bullet}</span>
          </li>
        ))}
      </ul>

      {/* Learn more */}
      <div className="mt-5 flex items-center gap-2 text-steel-light group-hover:text-orange-glow transition-colors duration-300">
        <span className="font-mono text-xs tracking-wider uppercase">Details</span>
        <motion.span
          animate={{ x: hovered ? 4 : 0 }}
          transition={{ duration: 0.2 }}
        >
          →
        </motion.span>
      </div>

      {/* Bottom hover bar */}
      <motion.div
        className="absolute bottom-0 left-0 h-[3px] bg-orange-molten"
        initial={{ width: 0 }}
        animate={{ width: hovered ? "100%" : "0%" }}
        transition={{ duration: 0.4, ease: "easeInOut" }}
      />

      {/* Background gradient on hover */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: hovered ? 1 : 0 }}
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 30% 30%, rgba(30,144,255,0.06) 0%, transparent 70%)",
        }}
      />
    </motion.div>
  );
}

export default function ServicesSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  const handleScroll = (e: React.WheelEvent) => {
    if (trackRef.current) {
      trackRef.current.scrollLeft += e.deltaY;
      const max = trackRef.current.scrollWidth - trackRef.current.clientWidth;
      setScrollProgress(trackRef.current.scrollLeft / max);
    }
  };

  return (
    <section id="services" className="py-24 bg-void overflow-hidden">
      {/* Section header */}
      <div className="max-w-7xl mx-auto px-6 mb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-center gap-3 mb-4"
        >
          <div className="w-8 h-px bg-orange-molten" />
          <span className="font-mono text-[11px] tracking-[0.2em] text-orange-glow uppercase">
            02 · Services
          </span>
        </motion.div>
        <div className="flex items-end justify-between gap-4">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-heading font-black text-section-title text-[#F0F4FF]"
          >
            Engineering
            <br />
            <span className="text-steel-light">Excellence</span> Delivered.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="hidden lg:block font-body text-sm text-[#8A9AB5] max-w-xs text-right pb-2"
          >
            Scroll horizontally to explore all 8 services we deliver for USA structural firms.
          </motion.p>
        </div>
      </div>

      {/* Horizontal scroll track */}
      <div
        ref={trackRef}
        className="overflow-x-auto scrollbar-hide cursor-grab active:cursor-grabbing"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        onWheel={handleScroll}
      >
        <div className="flex gap-5 px-6 pb-4" style={{ width: "max-content", paddingLeft: "max(1.5rem, calc((100vw - 80rem) / 2 + 1.5rem))" }}>
          {SERVICES.map((service, i) => (
            <ServiceCard key={service.id} service={service} index={i} />
          ))}
          {/* End spacer */}
          <div className="w-24 flex-shrink-0" />
        </div>
      </div>

      {/* Progress dots */}
      <div className="flex justify-center gap-2 mt-8">
        {SERVICES.map((s, i) => (
          <motion.div
            key={s.id}
            className="h-1 rounded-full transition-all duration-300"
            animate={{
              width: Math.abs(scrollProgress * (SERVICES.length - 1) - i) < 0.8 ? 24 : 8,
              backgroundColor:
                Math.abs(scrollProgress * (SERVICES.length - 1) - i) < 0.8
                  ? "#FF6B1A"
                  : "#2A3550",
            }}
          />
        ))}
      </div>
    </section>
  );
}
