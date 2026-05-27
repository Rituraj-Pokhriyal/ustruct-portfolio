"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

function ClockIcon() {
  return (
    <svg viewBox="0 0 48 48" fill="none" className="w-12 h-12">
      <circle cx="24" cy="24" r="20" stroke="#1E90FF" strokeWidth="1.5"/>
      <line x1="24" y1="12" x2="24" y2="24" stroke="#4FAEFF" strokeWidth="2" strokeLinecap="round"/>
      <line x1="24" y1="24" x2="33" y2="28" stroke="#FF6B1A" strokeWidth="2" strokeLinecap="round"/>
      <motion.circle
        cx="24" cy="24" r="18"
        stroke="#1E90FF" strokeWidth="1" fill="none"
        strokeDasharray="113"
        strokeDashoffset="113"
        animate={{ strokeDashoffset: 0 }}
        transition={{ duration: 2, ease: "easeOut", delay: 0.5 }}
      />
      <circle cx="24" cy="24" r="2" fill="#FF6B1A"/>
    </svg>
  );
}

function GlobeIcon() {
  return (
    <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10">
      <circle cx="24" cy="24" r="20" stroke="#1E90FF" strokeWidth="1.5"/>
      <ellipse cx="24" cy="24" rx="10" ry="20" stroke="#1E90FF" strokeWidth="1"/>
      <line x1="4" y1="24" x2="44" y2="24" stroke="#1E90FF" strokeWidth="1"/>
      <motion.line x1="8" y1="14" x2="24" y2="14" stroke="#FF6B1A" strokeWidth="1.5"
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1, delay: 0.5 }}/>
      <motion.circle cx="24" cy="14" r="3" fill="#FF6B1A"
        initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 1.5, type: "spring" }}/>
    </svg>
  );
}

function AccuracyGauge() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const circumference = 2 * Math.PI * 36;

  return (
    <div ref={ref} className="relative w-20 h-20">
      <svg viewBox="0 0 80 80" className="w-full h-full -rotate-90">
        <circle cx="40" cy="40" r="36" stroke="#1A2035" strokeWidth="6" fill="none"/>
        <motion.circle
          cx="40" cy="40" r="36"
          stroke="#1E90FF" strokeWidth="6" fill="none"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={inView ? circumference * 0.02 : circumference}
          transition={{ duration: 2, delay: 0.3, ease: "easeOut" }}
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="font-heading font-black text-lg text-steel-light">98%</span>
      </div>
    </div>
  );
}

function CostBar() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <div ref={ref} className="space-y-2 w-full">
      <div>
        <div className="flex justify-between text-[10px] font-mono text-[#4A5568] mb-1">
          <span>USA FIRMS</span>
          <span>$$$$$</span>
        </div>
        <div className="h-2 bg-border-dim rounded-sm overflow-hidden">
          <motion.div className="h-full bg-[#4A5568]" initial={{ width: 0 }} animate={inView ? { width: "100%" } : {}} transition={{ duration: 1 }}/>
        </div>
      </div>
      <div>
        <div className="flex justify-between text-[10px] font-mono text-orange-glow mb-1">
          <span>USTRUCT</span>
          <span>$$$</span>
        </div>
        <div className="h-2 bg-border-dim rounded-sm overflow-hidden">
          <motion.div className="h-full bg-orange-molten" initial={{ width: 0 }} animate={inView ? { width: "60%" } : {}} transition={{ duration: 1, delay: 0.3 }}/>
        </div>
      </div>
    </div>
  );
}

export default function WhyUsSection() {
  return (
    <section id="why-us" className="py-24 bg-void">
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
            06 · Why UStruct
          </span>
        </motion.div>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="font-heading font-black text-section-title text-[#F0F4FF] mb-16"
        >
          The Difference
          <br />
          <span className="text-steel-light">You&apos;ll Feel</span> Immediately.
        </motion.h2>

        {/* Bento grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* Card 1: 48hr Turnaround - Large */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0 }}
            whileHover={{ borderColor: "#1E90FF" }}
            className="sm:col-span-2 bg-surface border border-border-dim rounded-sm p-8 flex flex-col sm:flex-row items-start sm:items-center gap-6"
          >
            <div className="flex-shrink-0">
              <ClockIcon />
            </div>
            <div>
              <h3 className="font-heading font-black text-2xl text-[#F0F4FF] mb-2">48-Hour Turnaround</h3>
              <p className="font-body text-sm text-[#8A9AB5] max-w-sm leading-relaxed">
                Standard delivery in 48 hours. Rush jobs in 24. Your schedule never waits for detailing — we sync with EST/CST to make it happen.
              </p>
            </div>
            <div className="sm:ml-auto flex-shrink-0">
              <span className="font-heading font-black text-5xl text-steel-light/20">48</span>
              <span className="font-mono text-sm text-[#4A5568] ml-1">hr</span>
            </div>
          </motion.div>

          {/* Card 2: USA Time Sync */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            whileHover={{ borderColor: "#1E90FF" }}
            className="bg-surface border border-border-dim rounded-sm p-6 flex flex-col gap-4"
          >
            <GlobeIcon />
            <div>
              <h3 className="font-heading font-bold text-lg text-[#F0F4FF] mb-1">USA Timezone Sync</h3>
              <p className="font-body text-sm text-[#8A9AB5] leading-relaxed">
                Real-time overlap with EST and CST. Not just email — actual live coordination.
              </p>
            </div>
            <div className="flex items-center gap-2 mt-auto">
              <span className="font-mono text-[10px] text-[#4A5568]">INDIA</span>
              <div className="flex-1 h-px relative">
                <div className="absolute inset-0 bg-gradient-to-r from-orange-molten to-steel-blue" />
                <motion.div
                  className="absolute top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-orange-molten"
                  animate={{ x: ["0%", "calc(100% - 8px)"] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                />
              </div>
              <span className="font-mono text-[10px] text-[#4A5568]">USA</span>
            </div>
          </motion.div>

          {/* Card 3: AISC */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
            whileHover={{ borderColor: "#FF6B1A" }}
            className="bg-surface border border-border-dim rounded-sm p-6 flex flex-col gap-4"
          >
            <div className="w-12 h-12 border-2 border-orange-molten rounded-full flex items-center justify-center">
              <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6">
                <polyline points="20 6 9 17 4 12" stroke="#FF6B1A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <div>
              <h3 className="font-heading font-bold text-lg text-[#F0F4FF] mb-1">AISC Standards</h3>
              <p className="font-body text-sm text-[#8A9AB5] leading-relaxed">
                Every connection, every drawing — designed per AISC 360-22 and IBC. No guesswork.
              </p>
            </div>
            <div className="flex gap-1 flex-wrap mt-auto">
              {["AISC 360-22", "IBC", "AWS D1.1"].map((s) => (
                <span key={s} className="px-2 py-0.5 border border-orange-molten/30 font-mono text-[9px] text-orange-glow uppercase">
                  {s}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Card 4: Accuracy */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            whileHover={{ borderColor: "#1E90FF" }}
            className="bg-surface border border-border-dim rounded-sm p-6 flex flex-col items-center justify-center gap-4 text-center"
          >
            <AccuracyGauge />
            <div>
              <h3 className="font-heading font-bold text-lg text-[#F0F4FF] mb-1">First-Pass Accuracy</h3>
              <p className="font-body text-sm text-[#8A9AB5]">60-point QA checklist. We find it before your engineer does.</p>
            </div>
          </motion.div>

          {/* Card 5: Cost */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.25 }}
            whileHover={{ borderColor: "#FF6B1A" }}
            className="bg-surface border border-border-dim rounded-sm p-6 flex flex-col gap-4"
          >
            <div>
              <span className="font-heading font-black text-3xl text-orange-molten">40%</span>
              <span className="font-mono text-sm text-[#8A9AB5] ml-2">LESS</span>
            </div>
            <h3 className="font-heading font-bold text-lg text-[#F0F4FF] mb-1">Cost Savings</h3>
            <CostBar />
            <p className="font-body text-xs text-[#4A5568]">Premium quality at a fraction of domestic costs.</p>
          </motion.div>

          {/* Card 6: Tekla Only */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            whileHover={{ borderColor: "#1E90FF" }}
            className="bg-surface border border-border-dim rounded-sm p-6 flex flex-col gap-4"
          >
            <div className="font-heading font-black text-3xl text-steel-blue">T</div>
            <div>
              <h3 className="font-heading font-bold text-lg text-[#F0F4FF] mb-1">Tekla Structures Only</h3>
              <p className="font-body text-sm text-[#8A9AB5] leading-relaxed">
                One tool, perfected. No AutoCAD workarounds. Pure Tekla LOD 400.
              </p>
            </div>
            <span className="font-mono text-[10px] text-[#4A5568] uppercase tracking-wider mt-auto">
              No outsourcing · No shortcuts
            </span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
