"use client";

import { motion } from "framer-motion";
import { MapPin, Droplets, Sun, Wrench, Calendar, Clock, CheckCircle2, ExternalLink } from "lucide-react";
import { useSectionScroll } from "@/hooks/useScrollNarrative";
import { useState, useRef, useEffect } from "react";

interface FieldReport {
  id: string;
  siteName: string;
  location: string;
  coordinates: string;
  date: string;
  depth: string;
  yield: string;
  pumpModel: string;
  powerType: string;
  duration: string;
  challenge: string;
  outcome: string;
  tags: string[];
  image: string;
}

const fieldReports: FieldReport[] = [
  {
    id: "bryanston-01",
    siteName: "Bryanston Manor Estate",
    location: "Bryanston, Sandton",
    coordinates: "26°03'S 28°01'E",
    date: "Jan 2024",
    depth: "280 m",
    yield: "18 m³/hr",
    pumpModel: "Grundfos SQE 5-70",
    powerType: "Solar hybrid 8kW",
    duration: "4 days",
    challenge: "Deep water table at 240m with collapsing quartzite formations. Silent operation required for luxury estate.",
    outcome: "Consistent 18 m³/hr at 3.5 bar. Zero grid dependency. <25 dB at property boundary.",
    tags: ["Residential", "Solar Hybrid", "Deep Aquifer"],
    image: "🏠",
  },
  {
    id: "beaufort-02",
    siteName: "Karoo Agricultural Holdings",
    location: "Beaufort West, Western Cape",
    coordinates: "32°21'S 22°35'E",
    date: "Mar 2024",
    depth: "180 m",
    yield: "45 m³/hr",
    pumpModel: "Lorentz PSk3-13 CS17-14",
    powerType: "Solar direct 22kW",
    duration: "6 days",
    challenge: "Remote site, no grid. Saline aquifer. High-volume irrigation for 200ha centre pivots.",
    outcome: "45 m³/hr sustained 10hr/day. R2.3M/yr diesel savings. 100% solar.",
    tags: ["Agricultural", "Solar Direct", "Saline Aquifer"],
    image: "🚜",
  },
  {
    id: "pretoria-03",
    siteName: "Pretoria CBD Tower",
    location: "Pretoria Central, Gauteng",
    coordinates: "25°44'S 28°11'E",
    date: "Nov 2023",
    depth: "150 m",
    yield: "25 m³/hr",
    pumpModel: "Grundfos SP77-8",
    powerType: "Grid + VSD",
    duration: "3 days",
    challenge: "Urban site, basement plant room 3 floors down. Strict noise limits. Rehab existing borehole.",
    outcome: "25 m³/hr at 6 bar constant pressure. <35 dB(A) at plant room. Municipal backup integrated.",
    tags: ["Commercial", "Rehabilitation", "High-Rise"],
    image: "🏢",
  },
  {
    id: "centurion-04",
    siteName: "Centurino Golf Estate",
    location: "Centurion, Gauteng",
    coordinates: "25°52'S 28°10'E",
    date: "Jun 2024",
    depth: "220 m",
    yield: "32 m³/hr",
    pumpModel: "Grundfos SP60-9",
    powerType: "Solar hybrid 15kW",
    duration: "5 days",
    challenge: "Irrigation for 18-hole championship course. Dolomitic formations with cavity risk. Night-time only operation.",
    outcome: "32 m³/hr at 4.2 bar. Cavity grouted successfully. Night irrigation silent. 40% energy cost reduction.",
    tags: ["Irrigation", "Dolomite", "Solar Hybrid"],
    image: "⛳",
  },
  {
    id: "nelspruit-05",
    siteName: "Lowveld Macadamia Farm",
    location: "Nelspruit, Mpumalanga",
    coordinates: "25°28'S 30°58'E",
    date: "Feb 2024",
    depth: "160 m",
    yield: "38 m³/hr",
    pumpModel: "Lorentz PSk2-9 CS13-8",
    powerType: "Solar direct 18kW",
    duration: "4 days",
    challenge: "Off-grid farm. High iron content water. Seasonal demand variation. Cyclone-prone region.",
    outcome: "38 m³/hr with iron filtration. Cyclone-rated mounting. Seasonal VSD scheduling. Zero downtime YTD.",
    tags: ["Agricultural", "Iron Filtration", "Off-Grid"],
    image: "🌰",
  },
  {
    id: "jhb-south-06",
    siteName: "Johannesburg South Industrial",
    location: "Johannesburg South, Gauteng",
    coordinates: "26°15'S 28°02'E",
    date: "Apr 2024",
    depth: "120 m",
    yield: "22 m³/hr",
    pumpModel: "DAB S4 15/19",
    powerType: "Grid + VSD",
    duration: "2 days",
    challenge: "Manufacturing plant process water. Existing borehole yield decline. 24/7 continuous demand.",
    outcome: "Rehabilitated to 22 m³/hr. VSD constant pressure. Remote monitoring. 99.9% uptime Q2.",
    tags: ["Industrial", "Rehabilitation", "Process Water"],
    image: "🏭",
  },
];

export function FieldReportCard() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { registerSection, unregisterSection } = useSectionScroll("testimonials");
  const { progress: sectionProgress, isActive } = useSectionScroll("testimonials");
  const [scrollProgressValue, setScrollProgressValue] = useState(0);

  useEffect(() => {
    if (sectionRef.current) {
      registerSection("testimonials", sectionRef.current);
    }
    return () => unregisterSection("testimonials");
  }, [registerSection, unregisterSection]);

  // Sync scroll progress to state for calculations
  useEffect(() => {
    const unsubscribe = sectionProgress.on("change", (v) => {
      setScrollProgressValue(v);
    });
    return unsubscribe;
  }, [sectionProgress]);

  // Map pin drop milestones - guard against NaN from scroll progress
  const pinMilestones = fieldReports.map((_, index) => {
    const safeProgress = Number.isNaN(scrollProgressValue) ? 0 : scrollProgressValue;
    const milestoneStart = index / fieldReports.length;
    const milestoneEnd = milestoneStart + 0.15;
    return Math.max(0, Math.min(1, (safeProgress - milestoneStart) / (milestoneEnd - milestoneStart)));
  });

  return (
    <section
      ref={sectionRef}
      id="testimonials"
      className="section-py bg-background relative overflow-hidden"
      aria-labelledby="testimonials-heading"
      data-section="testimonials"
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
            Field Reports
          </span>
          <h2 id="testimonials-heading" className="section-header-title">
            Commissioned installations —{" "}
            <span className="gradient-text">measured performance</span>
          </h2>
          <p className="section-header-desc">
            Real projects. Real depths. Real yields. Every installation documented with technical specification and verified outcomes.
          </p>
        </motion.div>

        {/* Field Report Cards - Horizontal Scroll on Mobile, Grid on Desktop */}
        <div className="section-grid section-grid-3 relative">
          {/* Map background with pin drop animations */}
          <div className="absolute inset-0 -z-10 opacity-5 pointer-events-none">
            <svg viewBox="0 0 100 100" className="w-full h-full" preserveAspectRatio="none">
              {fieldReports.map((report, index) => {
                const pinProgress = pinMilestones[index];
                const x = 10 + (index % 3) * 35;
                const y = 15 + Math.floor(index / 3) * 40;
                return (
                  <motion.g key={report.id}>
                    <motion.circle
                      cx={x}
                      cy={y}
                      r={8}
                      fill="hsl(var(--primary))"
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: pinProgress, opacity: pinProgress }}
                      transition={{ type: "spring", stiffness: 200, damping: 15, delay: index * 0.1 }}
                    />
                    <motion.text
                      x={x}
                      y={y + 15}
                      textAnchor="middle"
                      fontSize="4"
                      fill="hsl(var(--muted-foreground))"
                      fontFamily="var(--font-mono)"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: pinProgress }}
                      transition={{ delay: index * 0.1 + 0.3 }}
                    >
                      {report.siteName}
                    </motion.text>
                  </motion.g>
                );
              })}
            </svg>
          </div>
            {fieldReports.map((report, index) => {
              const pinProgress = pinMilestones[index];
              return (
                <motion.article
                  key={report.id}
                  initial={{ opacity: 0, y: 30, scale: 0.95 }}
                  animate={{
                    opacity: 1,
                    y: 0,
                    scale: 1,
                  }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: 0.1 + index * 0.08 }}
                  className="spec-card p-5 lg:p-6 relative overflow-hidden group"
                  style={{ borderLeft: `3px solid ${report.tags[1] === "Solar Hybrid" || report.tags[1] === "Solar Direct" ? "hsl(45 85% 50%)" : report.tags[1] === "Rehabilitation" ? "hsl(28 45% 38%)" : "hsl(190 60% 22%)"}` }}
                >
                {/* Header */}
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div>
                    <div className="flex items-center gap-1.5 text-step--2 text-muted-foreground font-mono mb-1">
                      <MapPin className="w-3 h-3" />
                      <span>{report.coordinates}</span>
                    </div>
                    <h3 className="font-display text-step-1 font-bold text-foreground">{report.siteName}</h3>
                    <p className="text-step-0 text-muted-foreground">{report.location}</p>
                  </div>
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 opacity-30 group-hover:opacity-50 transition-opacity" style={{ backgroundColor: "hsl(var(--muted))" }}>
                    <FieldReportIcon type={report.id} className="w-8 h-8" />
                  </div>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {report.tags.map((tag, i) => (
                    <span key={i} className={`badge ${i === 0 ? "badge-primary" : "badge-secondary"}`}>
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Key Metrics Grid */}
                <div className="grid grid-cols-2 gap-4 mb-5 p-4 rounded-lg bg-muted/30">
                  <div>
                    <div className="text-step--2 font-mono text-muted-foreground uppercase tracking-wider">Depth</div>
                    <div className="font-display text-step-1 lg:text-step-2 font-bold text-foreground mt-1">{report.depth}</div>
                  </div>
                  <div>
                    <div className="text-step--2 font-mono text-muted-foreground uppercase tracking-wider">Yield</div>
                    <div className="font-display text-step-1 lg:text-step-2 font-bold text-foreground mt-1">{report.yield}</div>
                  </div>
                  <div>
                    <div className="text-step--2 font-mono text-muted-foreground uppercase tracking-wider">Pump</div>
                    <div className="font-mono text-step-0 font-medium text-foreground truncate mt-1">{report.pumpModel}</div>
                  </div>
                  <div>
                    <div className="text-step--2 font-mono text-muted-foreground uppercase tracking-wider">Power</div>
                    <div className="font-mono text-step-0 font-medium text-foreground truncate mt-1">{report.powerType}</div>
                  </div>
                </div>

                {/* Challenge / Outcome */}
                <div className="space-y-4 mb-5">
                  <div className="flex items-start gap-3 p-4 rounded-xl" style={{ backgroundColor: "hsl(0 65% 45% / 0.08)", borderColor: "hsl(0 65% 45% / 0.2)" }}>
                    <div className="w-6 h-6 flex-shrink-0 mt-0.5" style={{ clipPath: "polygon(50% 0%, 0% 100%, 100% 100%)", backgroundColor: "hsl(0 65% 45%)" }} />
                    <div>
                      <div className="text-step-0 font-semibold text-foreground">Challenge</div>
                      <p className="text-step-0 text-muted-foreground mt-1 leading-relaxed">{report.challenge}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-4 rounded-xl" style={{ backgroundColor: "hsl(190 60% 22% / 0.08)", borderColor: "hsl(190 60% 22% / 0.2)" }}>
                    <CheckCircle2 className="w-6 h-6 flex-shrink-0 mt-0.5" style={{ color: "hsl(190 60% 22%)" }} />
                    <div>
                      <div className="text-step-0 font-semibold text-foreground">Outcome</div>
                      <p className="text-step-0 text-muted-foreground mt-1 leading-relaxed">{report.outcome}</p>
                    </div>
                  </div>
                </div>

                {/* Footer Meta */}
                <div className="flex flex-wrap items-center gap-4 lg:gap-6 text-step--1 text-muted-foreground font-mono border-t border-border pt-4">
                  <span className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5" />
                    {report.date}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5" />
                    {report.duration}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Droplets className="w-3.5 h-3.5" />
                    {report.yield}
                  </span>
                </div>

                {/* View Details Link */}
                <motion.a
                  href="#projects"
                  whileHover={{ x: 4 }}
                  className="inline-flex items-center gap-1 mt-3 text-step-0 font-medium text-primary hover:text-primary/80 transition-colors"
                >
                  View Technical Report
                  <ExternalLink className="w-3 h-3" />
                </motion.a>
              </motion.article>
          );
        })}
          </div>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="section-cta"
        >
          <p className="text-muted-foreground mb-4">Explore all commissioned projects with full technical documentation</p>
          <a
            href="#projects"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="btn-primary gap-2"
          >
            All Field Reports
            <ExternalLink className="w-5 h-5" />
          </a>
        </motion.div>
    </section>
  );
}

// Technical icon illustrations for each field report type
function FieldReportIcon({ type, className }: { type: string; className?: string }) {
  const icons: Record<string, React.ReactNode> = {
    "bryanston-01": (
      <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
        {/* House with solar */}
        <path d="M24 8 L12 20 L12 36 L36 36 L36 20 Z" stroke="currentColor" strokeWidth="1.5" fill="hsl(190 15% 95%)" />
        <path d="M24 8 L24 20" stroke="currentColor" strokeWidth="1.5" />
        <rect x="16" y="24" width="8" height="12" fill="hsl(190 35% 25%)" rx="1" />
        <rect x="24" y="24" width="8" height="12" fill="hsl(190 35% 25%)" rx="1" />
        {/* Solar panel */}
        <rect x="6" y="6" width="16" height="10" fill="hsl(190 35% 20%)" rx="1" />
        <rect x="8" y="8" width="12" height="6" fill="hsl(190 60% 22%)" rx="0.5" />
      </svg>
    ),
    "beaufort-02": (
      <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
        {/* Pivot irrigation */}
        <path d="M40 32 Q30 16 24 32" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" />
        <circle cx="24" cy="32" r="4" fill="currentColor" />
        {/* Solar array */}
        <rect x="4" y="4" width="20" height="12" fill="hsl(190 35% 20%)" rx="1" />
        <g fill="hsl(190 60% 22%)">
          <rect x="6" y="6" width="5" height="8" rx="0.5" />
          <rect x="13" y="6" width="5" height="8" rx="0.5" />
          <rect x="20" y="6" width="5" height="8" rx="0.5" />
        </g>
      </svg>
    ),
    "pretoria-03": (
      <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
        {/* Building */}
        <rect x="26" y="4" width="18" height="30" fill="hsl(190 15% 20%)" rx="1" />
        <g fill="hsl(190 60% 22%)" fillOpacity={0.3}>
          <rect x="28" y="6" width="6" height="6" rx="0.5" />
          <rect x="36" y="6" width="6" height="6" rx="0.5" />
          <rect x="28" y="14" width="6" height="6" rx="0.5" />
          <rect x="36" y="14" width="6" height="6" rx="0.5" />
          <rect x="28" y="22" width="6" height="6" rx="0.5" />
          <rect x="36" y="22" width="6" height="6" rx="0.5" />
        </g>
        {/* Borehole in basement */}
        <rect x="8" y="30" width="8" height="16" fill="hsl(200 25% 55%)" rx="1" />
        <rect x="6" y="46" width="12" height="8" fill="hsl(190 35% 25%)" rx="1" />
      </svg>
    ),
    "centurion-04": (
      <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
        {/* Golf flag */}
        <path d="M36 24 L36 14 Q28 10 24 14 L24 24" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" />
        <path d="M24 14 L20 18 L28 18 Z" fill="currentColor" />
        {/* Solar */}
        <rect x="4" y="4" width="16" height="10" fill="hsl(190 35% 20%)" rx="1" />
        <rect x="6" y="6" width="12" height="6" fill="hsl(190 60% 22%)" rx="0.5" />
        {/* Borehole */}
        <rect x="10" y="30" width="8" height="16" fill="hsl(200 25% 55%)" rx="1" />
      </svg>
    ),
    "nelspruit-05": (
      <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
        {/* Tree/macadamia */}
        <circle cx="40" cy="20" r="10" fill="hsl(120 40% 45%)" fillOpacity={0.3} stroke="currentColor" strokeWidth="1" />
        <circle cx="36" cy="18" r="3" fill="currentColor" />
        <circle cx="42" cy="18" r="3" fill="currentColor" />
        <circle cx="40" cy="24" r="3" fill="currentColor" />
        {/* Solar */}
        <rect x="4" y="4" width="16" height="10" fill="hsl(190 35% 20%)" rx="1" />
        <rect x="6" y="6" width="12" height="6" fill="hsl(190 60% 22%)" rx="0.5" />
        {/* Filtration tank */}
        <rect x="8" y="30" width="14" height="16" fill="hsl(190 15% 20%)" rx="1" />
        <rect x="10" y="32" width="10" height="12" fill="hsl(190 60% 22%)" fillOpacity={0.2} rx="0.5" />
      </svg>
    ),
    "jhb-south-06": (
      <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
        {/* Factory */}
        <rect x="28" y="8" width="16" height="24" fill="hsl(190 15% 20%)" rx="1" />
        <rect x="22" y="14" width="8" height="8" fill="hsl(190 35% 15%)" rx="1" />
        <rect x="34" y="14" width="8" height="8" fill="hsl(190 35% 15%)" rx="1" />
        <path d="M36 8 L36 4 L30 4" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" />
        {/* VSD panel */}
        <rect x="4" y="8" width="14" height="18" fill="hsl(190 35% 15%)" rx="1" />
        <rect x="6" y="10" width="10" height="14" fill="hsl(190 60% 22%)" fillOpacity={0.2} rx="0.5" />
        {/* Borehole */}
        <rect x="10" y="32" width="8" height="14" fill="hsl(200 25% 55%)" rx="1" />
      </svg>
    ),
  };

  return icons[type] || icons["bryanston-01"];
}