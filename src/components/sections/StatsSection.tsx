"use client";

import { useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { STATS } from "@/lib/constants";
import { gsap } from "gsap";

function StatCounter({
  value,
  suffix,
  label,
  description,
  delay,
}: (typeof STATS)[0] & { delay: number }) {
  const countRef = useRef<HTMLSpanElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const inView = useInView(containerRef, { once: true, margin: "-20%" });
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (inView && !hasAnimated.current && countRef.current) {
      hasAnimated.current = true;
      const obj = { val: 0 };
      gsap.to(obj, {
        val: value,
        duration: 2,
        delay,
        ease: "power2.out",
        onUpdate: () => {
          if (countRef.current) {
            countRef.current.textContent = Math.round(obj.val).toString();
          }
        },
      });
    }
  }, [inView, value, delay]);

  return (
    <motion.div
      ref={containerRef}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-20%" }}
      transition={{ duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }}
      className="group flex flex-col items-center text-center px-6 relative"
    >
      {/* Value */}
      <div className="flex items-end gap-0.5 mb-2">
        <span
          ref={countRef}
          className="font-heading font-black text-5xl sm:text-6xl text-steel-light leading-none"
        >
          0
        </span>
        <span className="font-heading font-black text-3xl sm:text-4xl text-orange-molten leading-tight mb-1">
          {suffix}
        </span>
      </div>

      {/* Label */}
      <p className="font-heading font-bold text-sm text-[#F0F4FF] uppercase tracking-wider mb-1">
        {label}
      </p>
      <p className="font-body text-xs text-[#8A9AB5]">{description}</p>

      {/* Hover line from center */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 h-px w-0 bg-orange-molten group-hover:w-3/4 transition-all duration-500" />
    </motion.div>
  );
}

export default function StatsSection() {
  return (
    <section className="py-16 bg-deep border-y border-border-dim relative overflow-hidden">
      {/* Subtle gradient */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 100% at 50% 0%, rgba(30, 144, 255, 0.05) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-5xl mx-auto px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0 lg:divide-x lg:divide-border-dim">
          {STATS.map((stat, i) => (
            <StatCounter key={stat.label} {...stat} delay={i * 0.15} />
          ))}
        </div>
      </div>
    </section>
  );
}
