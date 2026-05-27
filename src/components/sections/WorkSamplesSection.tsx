"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Download, ChevronLeft, ChevronRight, FileText } from "lucide-react";
import { PDF_SAMPLES } from "@/lib/constants";

function PDFCard({ sample, onClick }: { sample: typeof PDF_SAMPLES[0]; onClick: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -4, borderColor: "#3A5070" }}
      className="group relative bg-surface border border-border-dim rounded-sm p-5 flex flex-col gap-4 cursor-pointer overflow-hidden"
      onClick={onClick}
      data-cursor="card"
    >
      {/* Blueprint drawing icon */}
      <div className="flex items-start gap-4">
        <div className="w-12 h-14 border border-border-mid bg-blueprint/20 flex-shrink-0 relative overflow-hidden">
          {/* Mini blueprint lines */}
          <div className="absolute inset-1 opacity-40">
            <div className="w-full h-px bg-blueprint-bright mb-1" />
            <div className="w-3/4 h-px bg-blueprint-bright mb-1" />
            <div className="w-full h-px bg-blueprint-bright mb-1" />
            <div className="w-1/2 h-px bg-blueprint-bright mb-2" />
            <div className="w-full h-4 border border-blueprint-bright" />
          </div>
          {/* Page count badge */}
          <div className="absolute -bottom-0 -right-0 bg-orange-molten px-1 py-0.5">
            <span className="font-mono text-[8px] text-white">{sample.pages}p</span>
          </div>
        </div>

        <div className="flex-1 min-w-0">
          <span className="font-mono text-[9px] tracking-[0.15em] text-orange-glow uppercase block mb-1">
            {sample.category}
          </span>
          <h3 className="font-heading font-bold text-sm text-[#F0F4FF] leading-snug mb-1 line-clamp-2">
            {sample.title}
          </h3>
          <p className="font-body text-xs text-[#8A9AB5] line-clamp-1">{sample.subtitle}</p>
        </div>
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-1.5">
        {sample.tags.map((tag) => (
          <span
            key={tag}
            className="px-2 py-0.5 bg-border-dim font-mono text-[9px] tracking-wide text-[#4A5568] uppercase"
          >
            {tag}
          </span>
        ))}
      </div>

      {/* CTA */}
      <div className="flex items-center gap-2 mt-auto">
        <div className="flex-1 h-px bg-border-dim group-hover:bg-steel-blue transition-colors duration-300" />
        <span className="font-mono text-[10px] tracking-wider text-steel-light uppercase flex items-center gap-1">
          <FileText size={10} />
          VIEW SAMPLE
        </span>
      </div>

      {/* Hover overlay */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        initial={{ opacity: 0 }}
        whileHover={{ opacity: 1 }}
        style={{
          background: "radial-gradient(ellipse 80% 80% at 0% 100%, rgba(30,144,255,0.04) 0%, transparent 70%)",
        }}
      />
    </motion.div>
  );
}

function PDFModal({
  sample,
  onClose,
  onPrev,
  onNext,
  hasPrev,
  hasNext,
}: {
  sample: typeof PDF_SAMPLES[0];
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  hasPrev: boolean;
  hasNext: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[200] flex items-center justify-center p-4"
      style={{ backgroundColor: "rgba(10,11,13,0.95)", backdropFilter: "blur(20px)" }}
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 20 }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        className="w-full max-w-4xl h-[85vh] bg-surface border border-border-mid rounded-sm flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal header */}
        <div className="flex items-center justify-between p-4 border-b border-border-dim">
          <div>
            <span className="font-mono text-[10px] tracking-wider text-orange-glow uppercase">{sample.category}</span>
            <h3 className="font-heading font-bold text-base text-[#F0F4FF] mt-0.5">{sample.title}</h3>
            <p className="font-body text-xs text-[#8A9AB5]">{sample.subtitle} · {sample.pages} pages</p>
          </div>
          <div className="flex items-center gap-3">
            <a
              href={sample.file}
              download
              className="flex items-center gap-2 px-3 py-1.5 border border-border-mid text-[#8A9AB5] hover:border-steel-blue hover:text-steel-light transition-all duration-200 font-mono text-xs"
              data-cursor="button"
            >
              <Download size={12} />
              DOWNLOAD
            </a>
            <button
              onClick={onClose}
              className="p-1.5 text-[#4A5568] hover:text-[#F0F4FF] transition-colors"
              data-cursor="button"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {/* PDF embed / placeholder */}
        <div className="flex-1 relative bg-deep flex items-center justify-center">
          {/* Placeholder since we don't have real PDFs yet */}
          <div className="text-center">
            <div className="w-32 h-40 border-2 border-border-mid bg-surface/50 mx-auto mb-6 flex items-center justify-center relative">
              <div className="absolute inset-3 border border-blueprint-line opacity-40">
                <div className="w-full h-1.5 bg-blueprint-line/50 mb-2 mt-2 mx-1" style={{ width: "calc(100% - 8px)" }} />
                <div className="h-1 bg-blueprint-line/30 mb-1 mx-1" style={{ width: "70%" }} />
                <div className="h-1 bg-blueprint-line/30 mb-1 mx-1" style={{ width: "85%" }} />
                <div className="h-1 bg-blueprint-line/30 mb-3 mx-1" style={{ width: "60%" }} />
                <div className="border border-blueprint-line/40 h-8 mx-1" />
              </div>
              <span className="font-mono text-[9px] text-orange-glow uppercase absolute -bottom-5">
                {sample.pages} pages
              </span>
            </div>
            <p className="font-heading font-bold text-lg text-[#F0F4FF] mb-2">{sample.title}</p>
            <p className="font-body text-sm text-[#8A9AB5] mb-6">{sample.subtitle}</p>
            <p className="font-mono text-xs text-[#4A5568] max-w-sm mx-auto leading-relaxed">
              Sample drawing files will be uploaded here.
              <br />Client replaces with real project deliverables.
            </p>
            <div className="flex gap-2 justify-center mt-4 flex-wrap">
              {sample.tags.map((tag) => (
                <span key={tag} className="px-2 py-1 bg-border-dim font-mono text-[9px] text-[#4A5568] uppercase tracking-wider">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-between p-4 border-t border-border-dim">
          <button
            onClick={onPrev}
            disabled={!hasPrev}
            className="flex items-center gap-2 text-[#8A9AB5] hover:text-[#F0F4FF] disabled:opacity-30 disabled:cursor-not-allowed transition-colors font-mono text-xs"
          >
            <ChevronLeft size={14} />
            PREV SAMPLE
          </button>
          <span className="font-mono text-[10px] text-[#4A5568]">
            {PDF_SAMPLES.indexOf(sample) + 1} / {PDF_SAMPLES.length}
          </span>
          <button
            onClick={onNext}
            disabled={!hasNext}
            className="flex items-center gap-2 text-[#8A9AB5] hover:text-[#F0F4FF] disabled:opacity-30 disabled:cursor-not-allowed transition-colors font-mono text-xs"
          >
            NEXT SAMPLE
            <ChevronRight size={14} />
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function WorkSamplesSection() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const selectedSample = selectedIndex !== null ? PDF_SAMPLES[selectedIndex] : null;

  return (
    <>
      <section id="samples" className="py-24 bg-deep">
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
              05 · Sample Deliverables
            </span>
          </motion.div>

          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-4">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="font-heading font-black text-section-title text-[#F0F4FF]"
            >
              See the Precision
              <br />
              <span className="text-steel-light">Behind Every Project.</span>
            </motion.h2>
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="font-body text-sm text-[#8A9AB5] mb-12 max-w-xl"
          >
            Browse sample deliverables across all service types. Real project files delivered in DXF, DWG, IFC, and Tekla native formats.
          </motion.p>

          {/* PDF grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {PDF_SAMPLES.map((sample, i) => (
              <PDFCard
                key={sample.id}
                sample={sample}
                onClick={() => setSelectedIndex(i)}
              />
            ))}
          </div>

          {/* Bottom note */}
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="font-mono text-[10px] tracking-wider text-[#4A5568] text-center mt-10 uppercase"
          >
            All samples are representative · Real project files delivered under NDA
          </motion.p>
        </div>
      </section>

      {/* PDF Modal */}
      <AnimatePresence>
        {selectedSample && selectedIndex !== null && (
          <PDFModal
            sample={selectedSample}
            onClose={() => setSelectedIndex(null)}
            onPrev={() => setSelectedIndex((i) => Math.max(0, (i ?? 0) - 1))}
            onNext={() => setSelectedIndex((i) => Math.min(PDF_SAMPLES.length - 1, (i ?? 0) + 1))}
            hasPrev={selectedIndex > 0}
            hasNext={selectedIndex < PDF_SAMPLES.length - 1}
          />
        )}
      </AnimatePresence>
    </>
  );
}
