"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { PROJECTS } from "@/lib/constants";

const FILTERS = ["ALL", "COMMERCIAL", "INDUSTRIAL", "MIXED-USE"];

function ProjectCard({ project, index }: { project: typeof PROJECTS[0]; index: number }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 60 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      className="relative overflow-hidden rounded-sm cursor-pointer group"
      style={{ aspectRatio: index % 3 === 1 ? "3/4" : index % 5 === 0 ? "16/9" : "4/3" }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      data-cursor="card"
    >
      {/* Image */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="w-full h-full"
          animate={{ scale: hovered ? 1.05 : 1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <Image
            src={project.imageUrl}
            alt={project.title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </motion.div>
      </div>

      {/* Gradient overlay */}
      <div
        className="absolute inset-0 transition-opacity duration-300"
        style={{
          background: "linear-gradient(to top, rgba(10,11,13,0.97) 0%, rgba(10,11,13,0.5) 50%, transparent 80%)",
          opacity: hovered ? 1 : 0.7,
        }}
      />

      {/* Content */}
      <div className="absolute inset-0 p-5 flex flex-col justify-end">
        {/* Type badge */}
        <motion.span
          className="absolute top-4 left-4 font-mono text-[9px] tracking-[0.15em] text-[#F0F4FF] bg-black/40 backdrop-blur-sm px-2 py-1 uppercase"
          initial={{ opacity: 0 }}
          animate={{ opacity: hovered ? 1 : 0.6 }}
        >
          {project.type}
        </motion.span>

        {/* Title */}
        <motion.h3
          className="font-heading font-black text-lg text-[#F0F4FF] leading-tight mb-1"
          animate={{ y: hovered ? 0 : 8 }}
          transition={{ duration: 0.3 }}
        >
          {project.title}
        </motion.h3>

        {/* Location */}
        <motion.p
          className="font-mono text-[10px] tracking-wider text-[#8A9AB5] mb-3"
          animate={{ opacity: hovered ? 1 : 0.6 }}
        >
          {project.location}
        </motion.p>

        {/* Tags - only on hover */}
        <motion.div
          className="flex flex-wrap gap-1.5"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: hovered ? 1 : 0, y: hovered ? 0 : 10 }}
          transition={{ duration: 0.3 }}
        >
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="px-2 py-0.5 bg-orange-molten/20 border border-orange-molten/40 font-mono text-[9px] tracking-wider text-orange-glow uppercase"
            >
              {tag}
            </span>
          ))}
        </motion.div>

        {/* Scope on hover */}
        <motion.p
          className="font-body text-xs text-[#8A9AB5] mt-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: hovered ? 1 : 0 }}
          transition={{ duration: 0.3, delay: 0.1 }}
        >
          {project.scope}
        </motion.p>
      </div>

      {/* Arrow */}
      <motion.div
        className="absolute bottom-4 right-4 w-8 h-8 bg-orange-molten/90 flex items-center justify-center rounded-full"
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: hovered ? 1 : 0, scale: hovered ? 1 : 0.5 }}
        transition={{ duration: 0.25 }}
      >
        <span className="text-white text-sm">→</span>
      </motion.div>
    </motion.div>
  );
}

export default function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState("ALL");

  return (
    <section id="projects" className="py-24 bg-void">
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
            04 · Portfolio
          </span>
        </motion.div>

        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-heading font-black text-section-title text-[#F0F4FF]"
          >
            The Work
            <br />
            <span className="text-steel-light">Speaks.</span>
          </motion.h2>

          {/* Filter tabs */}
          <div className="flex gap-1 p-1 bg-surface border border-border-dim rounded-sm">
            {FILTERS.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`relative px-3 py-1.5 font-mono text-[10px] tracking-wider uppercase transition-colors duration-200 rounded-sm ${
                  activeFilter === filter ? "text-[#F0F4FF]" : "text-[#4A5568] hover:text-[#8A9AB5]"
                }`}
              >
                {activeFilter === filter && (
                  <motion.div
                    layoutId="filterBg"
                    className="absolute inset-0 bg-steel-blue/20 border border-steel-blue/30 rounded-sm"
                  />
                )}
                <span className="relative z-10">{filter}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Masonry-style grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4">
          <AnimatePresence>
            {PROJECTS.filter((p) =>
              activeFilter === "ALL" || p.type === activeFilter
            ).map((project, i) => (
              <div key={project.id} className="break-inside-avoid mb-4">
                <ProjectCard project={project} index={i} />
              </div>
            ))}
          </AnimatePresence>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <p className="font-body text-sm text-[#8A9AB5] mb-4">
            These are representative samples. Real client projects available under NDA.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
