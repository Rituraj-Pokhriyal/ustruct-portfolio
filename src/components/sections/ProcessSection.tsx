"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PROCESS_STEPS } from "@/lib/constants";
import { Check } from "lucide-react";

// Animated SVG visuals for each step
function StepVisual({ step }: { step: number }) {
  if (step === 0) {
    // Blueprint drawing itself
    return (
      <div className="w-full h-full flex items-center justify-center p-8">
        <svg viewBox="0 0 300 200" fill="none" className="w-full max-w-sm">
          <rect x="10" y="10" width="280" height="180" stroke="#2A5298" strokeWidth="1.5" fill="rgba(26,58,107,0.2)" rx="2"/>
          <motion.line x1="30" y1="40" x2="270" y2="40" stroke="#4FAEFF" strokeWidth="1"
            initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1, delay: 0.2 }}/>
          <motion.line x1="30" y1="60" x2="220" y2="60" stroke="#4FAEFF" strokeWidth="1"
            initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.8, delay: 0.4 }}/>
          <motion.line x1="30" y1="80" x2="250" y2="80" stroke="#4FAEFF" strokeWidth="1"
            initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.9, delay: 0.5 }}/>
          <motion.rect x="30" y="100" width="120" height="70" stroke="#4FAEFF" strokeWidth="1.5"
            initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.2, delay: 0.7 }}/>
          <motion.line x1="90" y1="100" x2="90" y2="170" stroke="#4FAEFF" strokeWidth="1"
            initial={{ scaleY: 0 }} animate={{ scaleY: 1 }} style={{ transformOrigin: "90px 100px" }} transition={{ delay: 1.2 }}/>
          <motion.text x="160" y="120" fill="#4FAEFF" fontSize="8" fontFamily="monospace"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 }}>
            W14×132
          </motion.text>
          <motion.text x="160" y="140" fill="#4FAEFF" fontSize="8" fontFamily="monospace"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.7 }}>
            {"24'-0\""}
          </motion.text>
          <motion.text x="160" y="160" fill="#8A9AB5" fontSize="7" fontFamily="monospace"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.9 }}>
            AISC 360-22
          </motion.text>
        </svg>
      </div>
    );
  }

  if (step === 1) {
    // 3D model wireframe
    return (
      <div className="w-full h-full flex items-center justify-center p-8">
        <motion.svg viewBox="0 0 300 240" fill="none" className="w-full max-w-sm"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
          {/* Isometric I-beam wireframe */}
          <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ staggerChildren: 0.1 }}>
            {/* Top flange */}
            <motion.polygon points="60,80 180,40 220,60 100,100" stroke="#1E90FF" strokeWidth="1.5" fill="rgba(30,144,255,0.08)"
              initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1 }}/>
            {/* Web */}
            <motion.polygon points="100,100 100,160 220,120 220,60" stroke="#1E90FF" strokeWidth="1.5" fill="rgba(30,144,255,0.05)"
              initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1, delay: 0.3 }}/>
            {/* Bottom flange */}
            <motion.polygon points="60,140 180,100 220,120 100,160" stroke="#4FAEFF" strokeWidth="1.5" fill="rgba(79,174,255,0.06)"
              initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1, delay: 0.6 }}/>
            {/* Left cap */}
            <motion.polygon points="60,80 60,140 100,160 100,100" stroke="#1E90FF" strokeWidth="1" fill="rgba(30,144,255,0.12)"
              initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.8, delay: 0.9 }}/>
          </motion.g>
          {/* Dimension annotations */}
          <motion.text x="140" y="200" fill="#4A5568" fontSize="9" fontFamily="monospace" textAnchor="middle"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 }}>
            Tekla Structures LOD 400
          </motion.text>
        </motion.svg>
      </div>
    );
  }

  if (step === 2) {
    // Connection network
    const nodes = [
      [80, 60], [200, 60], [80, 130], [200, 130], [140, 95]
    ];
    const connections = [[0,4],[1,4],[2,4],[3,4],[0,1],[0,2],[1,3],[2,3]];

    return (
      <div className="w-full h-full flex items-center justify-center p-8">
        <svg viewBox="0 0 300 200" fill="none" className="w-full max-w-sm">
          {connections.map(([a, b], i) => (
            <motion.line
              key={i}
              x1={nodes[a][0] + 60} y1={nodes[a][1] + 20}
              x2={nodes[b][0] + 60} y2={nodes[b][1] + 20}
              stroke="#2A5298"
              strokeWidth="1.5"
              strokeDasharray="4,3"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
            />
          ))}
          {nodes.map(([x, y], i) => (
            <motion.g key={i} initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: i * 0.15 + 0.5 }}>
              <circle cx={x + 60} cy={y + 20} r="8" stroke="#1E90FF" strokeWidth="1.5" fill="rgba(30,144,255,0.15)"/>
              {i === 4 && (
                <circle cx={x + 60} cy={y + 20} r="14" stroke="#FF6B1A" strokeWidth="1" fill="none" strokeDasharray="3,2"/>
              )}
            </motion.g>
          ))}
        </svg>
      </div>
    );
  }

  if (step === 3) {
    // QA checklist
    const items = ["Member sizes verified", "AISC connections checked", "Weld specifications", "Bolt patterns confirmed", "Dimensions cross-checked"];
    return (
      <div className="w-full h-full flex flex-col justify-center p-8 gap-4">
        {items.map((item, i) => (
          <motion.div
            key={item}
            className="flex items-center gap-3"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.3 + 0.2 }}
          >
            <motion.div
              className="w-6 h-6 rounded-full border flex items-center justify-center flex-shrink-0"
              initial={{ borderColor: "#3A5070", backgroundColor: "transparent" }}
              animate={{ borderColor: "#22C55E", backgroundColor: "rgba(34,197,94,0.15)" }}
              transition={{ delay: i * 0.3 + 0.5 }}
            >
              <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: i * 0.3 + 0.7, type: "spring" }}>
                <Check size={12} color="#22C55E" />
              </motion.div>
            </motion.div>
            <span className="font-body text-sm text-[#8A9AB5]">{item}</span>
          </motion.div>
        ))}
      </div>
    );
  }

  // Step 4: Delivery
  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-8 gap-6">
      <motion.div
        initial={{ scale: 0, rotate: -10 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
        className="w-24 h-20 border-2 border-steel-blue rounded-sm bg-surface flex items-center justify-center"
      >
        <svg viewBox="0 0 48 36" fill="none" className="w-16">
          <rect x="2" y="8" width="44" height="26" stroke="#4FAEFF" strokeWidth="1.5" rx="2"/>
          <polyline points="2,8 24,22 46,8" stroke="#4FAEFF" strokeWidth="1.5"/>
        </svg>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="px-6 py-2 border border-orange-molten rounded-sm"
      >
        <span className="font-heading font-black text-2xl text-orange-molten">48 hr</span>
        <span className="font-mono text-xs text-[#8A9AB5] ml-2">delivered</span>
      </motion.div>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9 }}
        className="flex gap-2 flex-wrap justify-center"
      >
        {["DXF", "DWG", "PDF", "IFC", "Tekla"].map((fmt) => (
          <span key={fmt} className="px-2 py-1 bg-border-dim font-mono text-[10px] text-[#8A9AB5] tracking-wider uppercase">
            {fmt}
          </span>
        ))}
      </motion.div>
    </div>
  );
}

export default function ProcessSection() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section id="process" className="py-24 bg-deep">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-center gap-3 mb-4"
        >
          <div className="w-8 h-px bg-orange-molten" />
          <span className="font-mono text-[11px] tracking-[0.2em] text-orange-glow uppercase">
            03 · Process
          </span>
        </motion.div>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="font-heading font-black text-section-title text-[#F0F4FF] mb-16"
        >
          From Brief to
          <br />
          <span className="text-steel-light">Delivery.</span>
        </motion.h2>

        {/* Step navigation */}
        <div className="flex gap-0 mb-12 border border-border-dim rounded-sm overflow-hidden">
          {PROCESS_STEPS.map((step, i) => (
            <button
              key={step.number}
              onClick={() => setActiveStep(i)}
              className={`flex-1 py-3 px-2 text-center transition-all duration-300 relative ${
                activeStep === i
                  ? "bg-surface text-[#F0F4FF]"
                  : "bg-transparent text-[#4A5568] hover:text-[#8A9AB5]"
              }`}
            >
              <div className="font-mono text-[10px] tracking-wider text-orange-molten">{step.number}</div>
              <div className="font-heading font-bold text-xs hidden sm:block mt-0.5 truncate px-1">{step.title}</div>
              {activeStep === i && (
                <motion.div className="absolute bottom-0 left-0 right-0 h-[2px] bg-orange-molten" layoutId="stepIndicator" />
              )}
            </button>
          ))}
        </div>

        {/* Content area */}
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[400px]">
          {/* Left: text */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStep}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.4 }}
            >
              {/* Ghost number */}
              <div
                className="font-heading font-black text-[10rem] leading-none text-[#1A2035] -mb-8 select-none"
                aria-hidden="true"
              >
                {PROCESS_STEPS[activeStep].number}
              </div>

              <h3 className="font-heading font-black text-3xl sm:text-4xl text-[#F0F4FF] mb-2">
                {PROCESS_STEPS[activeStep].title}
              </h3>
              <p className="font-mono text-sm text-orange-glow mb-4 tracking-wider uppercase">
                {PROCESS_STEPS[activeStep].subtitle}
              </p>
              <p className="font-body text-base text-[#8A9AB5] leading-relaxed max-w-md">
                {PROCESS_STEPS[activeStep].description}
              </p>

              {/* Step navigation arrows */}
              <div className="flex gap-3 mt-8">
                <button
                  onClick={() => setActiveStep((prev) => Math.max(0, prev - 1))}
                  disabled={activeStep === 0}
                  className="px-4 py-2 border border-border-dim text-[#8A9AB5] hover:border-steel-blue hover:text-steel-light disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-200 font-mono text-xs"
                >
                  ← PREV
                </button>
                <button
                  onClick={() => setActiveStep((prev) => Math.min(PROCESS_STEPS.length - 1, prev + 1))}
                  disabled={activeStep === PROCESS_STEPS.length - 1}
                  className="px-4 py-2 border border-border-dim text-[#8A9AB5] hover:border-steel-blue hover:text-steel-light disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-200 font-mono text-xs"
                >
                  NEXT →
                </button>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Right: visual */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStep}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.02 }}
              transition={{ duration: 0.4 }}
              className="h-72 bg-surface border border-border-dim rounded-sm relative overflow-hidden"
            >
              {/* Corner marks */}
              <div className="absolute top-2 left-2 w-4 h-4 border-l border-t border-border-bright" />
              <div className="absolute top-2 right-2 w-4 h-4 border-r border-t border-border-bright" />
              <div className="absolute bottom-2 left-2 w-4 h-4 border-l border-b border-border-bright" />
              <div className="absolute bottom-2 right-2 w-4 h-4 border-r border-b border-border-bright" />
              <StepVisual step={activeStep} />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Vertical progress */}
        <div className="flex items-center gap-3 mt-12">
          <div className="h-1 flex-1 bg-border-dim rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-orange-molten rounded-full"
              animate={{ width: `${((activeStep + 1) / PROCESS_STEPS.length) * 100}%` }}
              transition={{ duration: 0.4 }}
            />
          </div>
          <span className="font-mono text-[11px] text-[#4A5568]">
            {activeStep + 1} / {PROCESS_STEPS.length}
          </span>
        </div>
      </div>
    </section>
  );
}
