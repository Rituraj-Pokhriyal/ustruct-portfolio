"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { TESTIMONIALS } from "@/lib/constants";

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: rating }).map((_, i) => (
        <span key={i} className="text-orange-molten text-sm">★</span>
      ))}
    </div>
  );
}

export default function TestimonialsSection() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-24 bg-void relative overflow-hidden">
      {/* Blueprint bg */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: "linear-gradient(rgba(42,82,152,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(42,82,152,0.04) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      {/* Radial glow center */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse 60% 60% at 50% 50%, rgba(30,144,255,0.04) 0%, transparent 70%)",
        }}
      />

      {/* Giant quote mark */}
      <div
        className="absolute top-8 left-1/2 -translate-x-1/2 font-heading font-black text-[20rem] leading-none select-none pointer-events-none"
        style={{ color: "rgba(30,144,255,0.04)" }}
        aria-hidden="true"
      >
        &ldquo;
      </div>

      <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-center justify-center gap-3 mb-16"
        >
          <div className="w-8 h-px bg-orange-molten" />
          <span className="font-mono text-[11px] tracking-[0.2em] text-orange-glow uppercase">
            07 · Client Voice
          </span>
          <div className="w-8 h-px bg-orange-molten" />
        </motion.div>

        {/* Testimonial */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.02 }}
            transition={{ duration: 0.5 }}
          >
            <StarRating rating={TESTIMONIALS[current].rating} />

            <blockquote className="font-body text-xl sm:text-2xl text-[#F0F4FF] leading-relaxed mt-6 mb-8 italic">
              &ldquo;{TESTIMONIALS[current].quote}&rdquo;
            </blockquote>

            <div className="flex flex-col items-center gap-1">
              <div className="w-8 h-px bg-orange-molten mb-3" />
              <p className="font-heading font-bold text-base text-[#F0F4FF]">
                {TESTIMONIALS[current].author}
              </p>
              <p className="font-mono text-xs text-[#8A9AB5] tracking-wider">
                {TESTIMONIALS[current].company}
              </p>
              <p className="font-mono text-[10px] text-[#4A5568] tracking-wider uppercase">
                {TESTIMONIALS[current].city}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Navigation dots */}
        <div className="flex justify-center gap-2 mt-10">
          {TESTIMONIALS.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className="relative h-1 rounded-full overflow-hidden transition-all duration-300"
              style={{ width: i === current ? 32 : 8, backgroundColor: i === current ? "#FF6B1A" : "#2A3550" }}
              aria-label={`Testimonial ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
