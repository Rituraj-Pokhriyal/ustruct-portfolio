"use client";

import { useRef, useEffect } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import dynamic from "next/dynamic";
import BlueprintCanvas from "@/components/ui/BlueprintCanvas";
import { cn } from "@/lib/utils";

const ParticleField = dynamic(() => import("@/components/three/ParticleField"), {
  ssr: false,
  loading: () => null,
});

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08, delayChildren: 0.6 },
  },
};

const wordVariants = {
  hidden: { y: "120%", opacity: 0 },
  visible: {
    y: "0%",
    opacity: 1,
    transition: { duration: 0.9, ease: "easeOut" as const },
  },
};

function HeroWord({ word, className }: { word: string; className?: string }) {
  return (
    <span className="inline-block overflow-hidden pb-1">
      <motion.span
        variants={wordVariants}
        className={cn("inline-block", className)}
      >
        {word}
      </motion.span>
    </span>
  );
}

export default function HeroSection() {
  const heroRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const canvasX = useSpring(mouseX, { stiffness: 40, damping: 20 });
  const canvasY = useSpring(mouseY, { stiffness: 40, damping: 20 });
  const textX = useSpring(mouseX, { stiffness: 20, damping: 15 });
  const textY = useSpring(mouseY, { stiffness: 20, damping: 15 });

  useEffect(() => {
    const handleMouse = (e: MouseEvent) => {
      const rect = heroRef.current?.getBoundingClientRect();
      if (!rect) return;
      const x = (e.clientX - rect.width / 2) * 0.015;
      const y = (e.clientY - rect.height / 2) * 0.015;
      mouseX.set(x);
      mouseY.set(y);
    };
    window.addEventListener("mousemove", handleMouse);
    return () => window.removeEventListener("mousemove", handleMouse);
  }, [mouseX, mouseY]);

  const scrollToContact = () => {
    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
  };
  const scrollToProjects = () => {
    document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      ref={heroRef}
      className="relative min-h-dvh flex flex-col justify-center overflow-hidden bg-void"
      aria-label="Hero"
    >
      {/* Radial hero glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% -10%, rgba(30, 144, 255, 0.12) 0%, transparent 70%)",
        }}
      />

      {/* Blueprint canvas layer */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{ x: canvasX, y: canvasY }}
      >
        <BlueprintCanvas animate={true} />
      </motion.div>

      {/* Particle sparks */}
      <div className="absolute inset-0 pointer-events-none">
        <ParticleField />
      </div>

      {/* Ticker bar */}
      <div className="absolute top-16 left-0 right-0 overflow-hidden border-b border-border-dim/40 py-2">
        <div className="flex animate-ticker whitespace-nowrap" style={{ width: "200%" }}>
          {[...Array(2)].map((_, i) => (
            <div key={i} className="flex items-center gap-8 px-8 flex-shrink-0" style={{ width: "50%" }}>
              {[
                "AISC CERTIFIED",
                "TEKLA STRUCTURES",
                "48HR TURNAROUND",
                "500+ PROJECTS",
                "98% ACCURACY",
                "SHOP DRAWINGS",
                "BIM COORDINATION",
                "SERVING USA MARKET",
              ].map((item) => (
                <span key={item} className="flex items-center gap-4">
                  <span className="font-mono text-[11px] tracking-[0.2em] text-[#4A5568] uppercase">
                    {item}
                  </span>
                  <span className="text-orange-molten/60">·</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Main content */}
      <motion.div
        className="relative z-10 max-w-7xl mx-auto px-6 pt-32 pb-20"
        style={{ x: textX, y: textY }}
      >
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex items-center gap-3 mb-8"
        >
          <div className="w-8 h-px bg-orange-molten" />
          <span className="font-mono text-[11px] tracking-[0.2em] text-orange-glow uppercase">
            Structural Steel Detailing · USA Market
          </span>
        </motion.div>

        {/* Main headline */}
        <motion.h1
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="font-heading font-black text-hero text-[#F0F4FF] mb-2 leading-[0.92] uppercase"
          aria-label="Precision Steel Detailing for America's Skyline"
        >
          <div className="block">
            {"PRECISION STEEL".split(" ").map((word) => (
              <span key={word} className="mr-[0.2em]">
                <HeroWord word={word} />
              </span>
            ))}
          </div>
          <div className="block">
            {"DETAILING FOR".split(" ").map((word) => (
              <span key={word} className="mr-[0.2em]">
                <HeroWord word={word} />
              </span>
            ))}
          </div>
          <div className="block">
            <span className="mr-[0.2em]">
              <HeroWord word="AMERICA'S" />
            </span>
            <span className="inline-block overflow-hidden pb-1">
              <motion.span
                variants={wordVariants}
                className="inline-block gradient-text-steel"
              >
                SKYLINE.
              </motion.span>
            </span>
          </div>
        </motion.h1>

        {/* Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.4, ease: [0.16, 1, 0.3, 1] }}
          className="font-body text-lg text-[#8A9AB5] mt-8 mb-10 max-w-xl leading-relaxed"
        >
          Shop drawings, 3D Tekla models, and BIM coordination —{" "}
          <span className="text-[#F0F4FF]">48-hour turnaround</span> from
          Tekla-certified engineers, AISC 360-22 compliant.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.7, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-wrap gap-4 items-center"
        >
          <button
            onClick={scrollToContact}
            className="group relative px-8 py-4 bg-orange-molten hover:bg-orange-glow text-white font-heading font-bold text-sm tracking-widest uppercase rounded-sm overflow-hidden transition-all duration-300"
            data-cursor="button"
          >
            <span className="relative z-10">REQUEST A QUOTE →</span>
            <span className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
          </button>

          <button
            onClick={scrollToProjects}
            className="group px-8 py-4 border border-[#3A5070] hover:border-steel-light text-[#8A9AB5] hover:text-[#F0F4FF] font-heading font-bold text-sm tracking-widest uppercase rounded-sm transition-all duration-300"
            data-cursor="button"
          >
            VIEW PROJECTS ↓
          </button>
        </motion.div>

        {/* Trust badges */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 2.1 }}
          className="flex flex-wrap gap-4 mt-12"
        >
          {["AISC 360-22", "LOD 400 Modeling", "IFC / DWG / DXF", "Tekla Certified"].map((badge) => (
            <span
              key={badge}
              className="px-3 py-1 border border-border-dim bg-surface/50 font-mono text-[10px] tracking-[0.12em] text-[#4A5568] uppercase"
            >
              {badge}
            </span>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="font-mono text-[10px] tracking-[0.2em] text-[#4A5568] uppercase">
          Scroll
        </span>
        <div className="w-px h-12 bg-gradient-to-b from-[#4A5568] to-transparent relative overflow-hidden">
          <motion.div
            className="absolute top-0 w-full bg-steel-blue"
            style={{ height: "40%" }}
            animate={{ y: ["0%", "250%"] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
          />
        </div>
      </motion.div>

      {/* Corner registration marks */}
      {[
        "top-4 left-4",
        "top-4 right-4",
        "bottom-4 left-4",
        "bottom-4 right-4",
      ].map((pos) => (
        <div
          key={pos}
          className={`absolute ${pos} w-6 h-6 pointer-events-none`}
          aria-hidden="true"
        >
          <div className="absolute top-0 left-0 w-full h-px bg-steel-blue/30" />
          <div className="absolute top-0 left-0 h-full w-px bg-steel-blue/30" />
        </div>
      ))}
    </section>
  );
}
