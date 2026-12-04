"use client";

import { motion } from "framer-motion";
import { BoreholeCrossSection } from "./About/BoreholeCrossSection";

export function About() {
  return (
    <section
      id="about"
      className="section-py bg-background relative overflow-hidden"
      aria-labelledby="about-heading"
    >
      {/* Atmospheric gradients */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-10 w-96 h-96 bg-secondary/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute inset-0 tech-grid opacity-[0.015] pointer-events-none" />

      <div className="section-container relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="section-header"
        >
          <span className="section-header-eyebrow">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
            </span>
            Our Approach
          </span>
          <h2 id="about-heading" className="section-header-title">
            Borehole anatomy —{" "}
            <span className="gradient-text">every layer matters</span>
          </h2>
          <p className="section-header-desc">
            A borehole is not a hole in the ground. It is an engineered system — each layer specified, installed, and tested for decades of reliable yield.
          </p>
        </motion.div>

        {/* Cross-Section Visualization */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ delay: 0.2, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <BoreholeCrossSection />
        </motion.div>

        {/* Key Principles */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="section-grid section-grid-3"
        >
          {principles.map((principle, index) => (
            <motion.article
              key={principle.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 + index * 0.1, duration: 0.5 }}
              className="spec-card-lg text-center"
            >
              <div className="w-12 h-12 mx-auto mb-lg rounded-xl flex items-center justify-center"
                style={{ backgroundColor: principle.color + "15", borderColor: principle.color }}
              >
                <div className="w-6 h-6 rounded" style={{ backgroundColor: principle.color }} />
              </div>
              <h3 className="font-display text-step-1 font-bold text-foreground mb-sm">{principle.title}</h3>
              <p className="text-step-0 text-muted-foreground leading-relaxed">{principle.description}</p>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

const principles = [
  {
    title: "Precision Siting",
    description: "Geophysical survey + hydrogeological modelling before a single metre is drilled. We locate the optimal aquifer intersection.",
    color: "hsl(190 60% 22%)",
  },
  {
    title: "Material Integrity",
    description: "SABS-certified casing, 304/316 stainless screens, graded silica pack — no shortcuts, no budget substitutes, ever.",
    color: "hsl(200 35% 42%)",
  },
  {
    title: "System Thinking",
    description: "Pump curve matched to aquifer yield. VSD control for constant pressure. Solar integration from day one. The whole system, not just parts.",
    color: "hsl(28 45% 38%)",
  },
];