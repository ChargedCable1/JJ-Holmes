"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown, ChevronLeft, ChevronRight, MapPin, Droplets, Sun, Wrench, ExternalLink } from "lucide-react";
import { useSectionScroll } from "@/hooks/useScrollNarrative";
import { useRef, useEffect } from "react";

interface CaseStudy {
  id: string;
  title: string;
  location: string;
  type: string;
  depth: string;
  yield: string;
  pump: string;
  power: string;
  duration: string;
  challenge: string;
  solution: string;
  outcome: string;
  specs: { label: string; value: string }[];
  image: string;
}

const caseStudies: CaseStudy[] = [
  {
    id: "sandton-residential",
    title: "Sandton Estate — Deep Residential",
    location: "Sandton, Gauteng",
    type: "Luxury residential estate",
    depth: "280 m",
    yield: "18 m³/hr",
    pump: "Grundfos SQE 5-70",
    power: "Solar hybrid 8kW",
    duration: "4 days",
    challenge: "Deep water table at 240m with collapsing formations. Client required silent, solar-powered supply for off-grid capability during load-shedding.",
    solution: "DTH drilling through hard quartzite. 165mm steel casing to 280m with 120m slotted screen. Grundfos SQE with CU301 controller, 8kW solar array with battery backup for 24hr autonomy.",
    outcome: "Consistent 18 m³/hr at 3.5 bar. Zero grid dependency. Silent operation. Commissioned January 2024.",
    specs: [
      { label: "Formation", value: "Quartzite / Shale" },
      { label: "Casing", value: "Steel 165mm CL12" },
      { label: "Screen", value: "120m wire-wrap 1mm" },
      { label: "Pump Depth", value: "260m" },
      { label: "Control", value: "CU301 + Solar MPPT" },
      { label: "Warranty", value: "5 years" },
    ],
    image: "🏠",
  },
  {
    id: "karoo-agricultural",
    title: "Karoo Farm — Agricultural Scale",
    location: "Beaufort West, Western Cape",
    type: "Centre-pivot irrigation",
    depth: "180 m",
    yield: "45 m³/hr",
    pump: "Lorentz PSk3-13 CS17-14",
    power: "Solar direct 22kW",
    duration: "6 days",
    challenge: "Remote farm with no grid access. High-volume irrigation demand. Saline aquifer required corrosion-resistant materials throughout.",
    solution: "Rotary mud drilling to 180m. 200mm uPVC casing with 316L stainless screen. Lorentz helical rotor pump — handles sand and salinity. 22kW solar array, direct drive no batteries.",
    outcome: "45 m³/hr sustained for 10hr/day irrigation cycles. 100% solar. R2.3M annual diesel savings. Commissioned March 2024.",
    specs: [
      { label: "Formation", value: "Karoo sandstone" },
      { label: "Casing", value: "uPVC 200mm CL12" },
      { label: "Screen", value: "316L SS 0.75mm slot" },
      { label: "Pump Depth", value: "160m" },
      { label: "Control", value: "Lorentz PSk3 MPPT" },
      { label: "Warranty", value: "5 years" },
    ],
    image: "🚜",
  },
  {
    id: "pretoria-commercial",
    title: "Pretoria CBD — Commercial Tower",
    location: "Pretoria Central, Gauteng",
    type: "High-rise commercial",
    depth: "150 m",
    yield: "25 m³/hr",
    pump: "Grundfos SP77-8",
    power: "Grid + VSD",
    duration: "3 days",
    challenge: "Constrained urban site. Basement plant room 3 floors down. Strict noise limits. Existing borehole rehabilitation required.",
    solution: "Borehole camera survey + brush clean + acid treatment. New 155mm steel liner inserted. Grundfos SP77-8 with CUE VSD for constant pressure across 22 floors. Sound-attenuated installation.",
    outcome: "25 m³/hr at 6 bar constant pressure. <35 dB(A) at plant room door. Municipal backup integrated. Commissioned November 2023.",
    specs: [
      { label: "Formation", value: "Transvaal dolomite" },
      { label: "Casing", value: "Steel liner 155mm" },
      { label: "Screen", value: "Existing rehabilitated" },
      { label: "Pump Depth", value: "130m" },
      { label: "Control", value: "CUE VSD constant pressure" },
      { label: "Warranty", value: "5 years" },
    ],
    image: "🏢",
  },
];

export function CaseStudySpread() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { registerSection, unregisterSection } = useSectionScroll("projects");
  const { progress: sectionProgress, isActive } = useSectionScroll("projects");
  const [activeIndex, setActiveIndex] = useState(0);
  const [isExpanded, setIsExpanded] = useState(false);
  const [scrollProgressValue, setScrollProgressValue] = useState(0);

  useEffect(() => {
    if (sectionRef.current) {
      registerSection("projects", sectionRef.current);
    }
    return () => unregisterSection("projects");
  }, [registerSection, unregisterSection]);

  // Sync scroll progress to state for calculations
  useEffect(() => {
    const unsubscribe = sectionProgress.on("change", (v) => {
      setScrollProgressValue(v);
    });
    return unsubscribe;
  }, [sectionProgress]);

  const current = caseStudies[activeIndex];
  const prev = caseStudies[(activeIndex - 1 + caseStudies.length) % caseStudies.length];
  const next = caseStudies[(activeIndex + 1) % caseStudies.length];

  const goToPrev = () => {
    setActiveIndex((i) => (i - 1 + caseStudies.length) % caseStudies.length);
    setIsExpanded(false);
  };
  const goToNext = () => {
    setActiveIndex((i) => (i + 1) % caseStudies.length);
    setIsExpanded(false);
  };

  // Calculate depth band progress for each case study
  const depthBandProgress = Math.max(0, Math.min(1, scrollProgressValue * 2)); // Fills in first half of section

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="section-py bg-background relative overflow-hidden"
      aria-labelledby="projects-heading"
      data-section="projects"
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
          <h2 id="projects-heading" className="section-header-title">
            Commissioned systems —{" "}
            <span className="gradient-text">documented outcomes</span>
          </h2>
          <p className="section-header-desc">
            Three representative installations. Real depths, real yields, real clients. Every project teaches the next.
          </p>
        </motion.div>

        {/* Case Study Spread */}
        <div className="section-grid">
          {/* Navigation */}
          <div className="flex items-center justify-between mb-8">
            <motion.button
              onClick={goToPrev}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="p-3 rounded-xl bg-card border border-border hover:bg-muted transition-colors"
              aria-label="Previous case study"
            >
              <ChevronLeft className="w-6 h-6 text-foreground" />
            </motion.button>

            <div className="flex items-center gap-3">
              {caseStudies.map((_, i) => (
                <motion.button
                  key={i}
                  onClick={() => { setActiveIndex(i); setIsExpanded(false); }}
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.9 }}
                  className={`w-2.5 h-2.5 rounded-full transition-all ${
                    i === activeIndex
                      ? "bg-primary w-8"
                      : "bg-muted hover:bg-muted-foreground/50"
                  }`}
                  aria-label={`View case study ${i + 1}`}
                  aria-current={i === activeIndex ? "true" : "false"}
                />
              ))}
            </div>

            <motion.button
              onClick={goToNext}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="p-3 rounded-xl bg-card border border-border hover:bg-muted transition-colors"
              aria-label="Next case study"
            >
              <ChevronRight className="w-6 h-6 text-foreground" />
            </motion.button>
          </div>

          {/* Main Spread */}
          <motion.div
            key={current.id}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="grid lg:grid-cols-[1fr_1.25fr] gap-10 lg:gap-14"
          >
            {/* Left: Visual / Key Metrics */}
            <div className="relative space-y-7 lg:space-y-8">
              {/* Project Technical Diagram */}
              <div className="aspect-[4/5] rounded-2xl overflow-hidden relative bg-background">
                <div className="absolute inset-0 tech-grid opacity-[0.02]" />
                <div className="absolute inset-0 flex items-center justify-center p-8">
                  <ProjectDiagram type={current.id} className="w-full h-full max-w-xs max-h-[300px]" progress={depthBandProgress} />
                </div>
                <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-background/90 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex flex-wrap gap-2">
                  <span className="badge badge-primary">{current.type}</span>
                  <span className="badge">{current.location}</span>
                </div>
              </div>

              {/* Key Metrics Cards */}
              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  { label: "Depth", value: current.depth, icon: Droplets, color: "hsl(190 60% 22%)" },
                  { label: "Tested Yield", value: current.yield, icon: Droplets, color: "hsl(190 45% 35%)" },
                  { label: "Pump Model", value: current.pump, icon: Wrench, color: "hsl(200 35% 42%)" },
                  { label: "Power", value: current.power, icon: Sun, color: "hsl(45 85% 50%)" },
                ].map((metric, i) => (
                  <motion.div
                    key={metric.label}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 + i * 0.06, duration: 0.4 }}
                    className="spec-card p-4 lg:p-5"
                    style={{ borderLeft: `3px solid ${metric.color}` }}
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <metric.icon className="w-4 h-4" style={{ color: metric.color }} />
                      <span className="text-step--1 font-mono font-medium text-muted-foreground uppercase tracking-wider">
                        {metric.label}
                      </span>
                    </div>
                    <div className="font-display text-step-2 font-bold text-foreground">{metric.value}</div>
                  </motion.div>
                ))}
              </div>

              {/* Expand Toggle */}
              <motion.button
                onClick={() => setIsExpanded(!isExpanded)}
                whileHover={{ x: isExpanded ? -4 : 4 }}
                whileTap={{ scale: 0.98 }}
                className="btn-outline w-full gap-2 justify-center"
              >
                {isExpanded ? "Collapse Technical Specification" : "Expand Technical Specification"}
                <ChevronDown
                  className="w-4 h-4 transition-transform"
                  style={{ transform: isExpanded ? "rotate(180deg)" : "rotate(0)" }}
                />
              </motion.button>
            </div>

            {/* Right: Technical Detail */}
            <div className="space-y-7 lg:space-y-8">
              {/* Header */}
              <div>
                <div className="flex items-center gap-2 text-step--1 text-muted-foreground font-mono mb-2">
                  <MapPin className="w-3 h-3" />
                  <span>{current.location}</span>
                </div>
                <h3 className="font-display text-step-4 lg:text-step-5 font-bold tracking-tight text-foreground mb-2">
                  {current.title}
                </h3>
                <p className="text-step-1 text-muted-foreground leading-relaxed max-w-xl">
                  {current.challenge}
                </p>
              </div>

              {/* Challenge / Solution / Outcome */}
              <div className="space-y-5">
                {[
                  { title: "Challenge", content: current.challenge, color: "hsl(0 65% 45%)" },
                  { title: "Solution", content: current.solution, color: "hsl(190 60% 22%)" },
                  { title: "Outcome", content: current.outcome, color: "hsl(28 45% 38%)" },
                ].map((section) => (
                  <motion.div
                    key={section.title}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3, duration: 0.4 }}
                    className="spec-card p-4 lg:p-5 relative"
                    style={{ borderLeft: `3px solid ${section.color}` }}
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-2 h-2 rounded-full" style={{ backgroundColor: section.color }} />
                      <span className="font-display text-step-0 font-bold text-foreground">{section.title}</span>
                    </div>
                    <p className="text-step-0 text-muted-foreground leading-relaxed">{section.content}</p>
                  </motion.div>
                ))}
              </div>

              {/* Expandable Specs Table */}
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: isExpanded ? 1 : 0, height: isExpanded ? "auto" : 0 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden"
              >
                {isExpanded && (
                  <div className="spec-card p-4 lg:p-6">
                    <h4 className="font-display text-step-1 font-bold text-foreground mb-5">Complete Technical Specification</h4>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4 lg:gap-5 text-step-0">
                      {current.specs.map((spec) => (
                        <div key={spec.label} className="flex flex-col gap-1">
                          <span className="text-step--1 text-muted-foreground font-mono uppercase tracking-wider">{spec.label}</span>
                          <span className="font-medium text-foreground">{spec.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </motion.div>

              {/* Duration badge */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6, duration: 0.4 }}
                className="flex items-center gap-2 text-step-0 text-muted-foreground"
              >
                <span className="badge">Install Duration: {current.duration}</span>
                <span className="font-mono">Commissioned</span>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="section-cta"
        >
          <p className="text-muted-foreground mb-4">Want a portfolio like these? Start your own project</p>
          <a
            href="#quote"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById("quote")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="btn-primary gap-2"
          >
            Request Full Portfolio
            <ExternalLink className="w-5 h-5" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}

// Technical diagram illustrations for each project type
function ProjectDiagram({ type, className, progress = 1 }: { type: string; className?: string; progress?: number }) {
  // Guard against NaN from MotionValue initial emissions
  const safeProgress = Number.isNaN(progress) ? 0 : progress;

  const diagrams: Record<string, React.ReactNode> = {
    "sandton-residential": (
      <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
        <defs>
          <linearGradient id="sky-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="hsl(190 60% 22%)" stopOpacity={0.1} />
            <stop offset="100%" stopColor="hsl(190 45% 35%)" stopOpacity={0.03} />
          </linearGradient>
        </defs>
        <rect width="200" height="200" fill="url(#sky-grad)" />
        {/* Ground surface */}
        <path d="M20 100 Q100 95 180 100" stroke="hsl(30 15% 45%)" strokeWidth="3" fill="none" strokeLinecap="round" />
        {/* Casing - animated with stroke-dashoffset */}
        <path
          d="M100 100 L100 180"
          stroke="url(#steel-gradient)"
          strokeWidth="10"
          fill="none"
          strokeLinecap="round"
          strokeDasharray="80"
          strokeDashoffset={80 * (1 - safeProgress)}
          style={{ transition: "stroke-dashoffset 0.8s ease-out" }}
        />
        <defs>
          <linearGradient id="steel-gradient" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="hsl(200 20% 70%)" />
            <stop offset="50%" stopColor="hsl(200 25% 55%)" />
            <stop offset="100%" stopColor="hsl(200 20% 70%)" />
          </linearGradient>
        </defs>
        {/* Pump */}
        <rect x="90" y="180" width="20" height="15" fill="hsl(190 35% 25%)" rx="1" style={{ opacity: safeProgress }} />
        {/* Solar panel */}
        <rect x="30" y="30" width="50" height="35" fill="hsl(190 35% 20%)" rx="2" style={{ opacity: safeProgress }} />
        <rect x="35" y="35" width="40" height="25" fill="hsl(190 60% 22%)" rx="1" style={{ opacity: safeProgress }} />
        {/* House */}
        <path d="M140 100 L125 70 L110 100" stroke="hsl(190 25% 10%)" strokeWidth="2" fill="hsl(190 15% 95%)" style={{ opacity: safeProgress }} />
        <rect x="118" y="80" width="10" height="20" fill="hsl(190 35% 25%)" style={{ opacity: safeProgress }} />
      </svg>
    ),
    "karoo-agricultural": (
      <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
        <defs>
          <linearGradient id="sky-grad2" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="hsl(45 85% 50%)" stopOpacity={0.1} />
            <stop offset="100%" stopColor="hsl(28 45% 38%)" stopOpacity={0.03} />
          </linearGradient>
        </defs>
        <rect width="200" height="200" fill="url(#sky-grad2)" />
        {/* Ground */}
        <path d="M20 110 Q100 105 180 110" stroke="hsl(30 15% 45%)" strokeWidth="3" fill="none" strokeLinecap="round" />
        {/* Casing - animated with stroke-dashoffset */}
        <path
          d="M87.5 110 L87.5 180"
          stroke="hsl(200 25% 55%)"
          strokeWidth="15"
          fill="none"
          strokeLinecap="round"
          strokeDasharray="70"
          strokeDashoffset={70 * (1 - safeProgress)}
          style={{ transition: "stroke-dashoffset 0.8s ease-out" }}
        />
        {/* Pump */}
        <rect x="75" y="180" width="25" height="15" fill="hsl(190 35% 25%)" rx="1" style={{ opacity: safeProgress }} />
        {/* Solar array */}
        <rect x="10" y="20" width="80" height="50" fill="hsl(190 35% 20%)" rx="2" style={{ opacity: safeProgress }} />
        <g fill="hsl(190 60% 22%)">
          <rect x="15" y="25" width="18" height="18" rx="1" style={{ opacity: safeProgress }} />
          <rect x="38" y="25" width="18" height="18" rx="1" style={{ opacity: safeProgress }} />
          <rect x="61" y="25" width="18" height="18" rx="1" style={{ opacity: safeProgress }} />
        </g>
        {/* Pivot irrigation */}
        <path d="M130 110 Q150 60 170 110" stroke="hsl(190 35% 25%)" strokeWidth="3" fill="none" strokeLinecap="round" style={{ opacity: safeProgress }} />
        <circle cx="170" cy="110" r="8" fill="hsl(190 35% 25%)" style={{ opacity: safeProgress }} />
      </svg>
    ),
    "pretoria-commercial": (
      <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
        <defs>
          <linearGradient id="sky-grad3" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="hsl(190 35% 25%)" stopOpacity={0.1} />
            <stop offset="100%" stopColor="hsl(190 25% 10%)" stopOpacity={0.03} />
          </linearGradient>
        </defs>
        <rect width="200" height="200" fill="url(#sky-grad3)" />
        {/* Building */}
        <rect x="110" y="30" width="60" height="70" fill="hsl(190 15% 20%)" rx="1" style={{ opacity: safeProgress }} />
        <g fill="hsl(190 60% 22%)" fillOpacity={0.3}>
          <rect x="115" y="35" width="15" height="15" rx="1" style={{ opacity: safeProgress }} />
          <rect x="135" y="35" width="15" height="15" rx="1" style={{ opacity: safeProgress }} />
          <rect x="155" y="35" width="15" height="15" rx="1" style={{ opacity: safeProgress }} />
          <rect x="115" y="55" width="15" height="15" rx="1" style={{ opacity: safeProgress }} />
          <rect x="135" y="55" width="15" height="15" rx="1" style={{ opacity: safeProgress }} />
          <rect x="155" y="55" width="15" height="15" rx="1" style={{ opacity: safeProgress }} />
          <rect x="115" y="75" width="15" height="15" rx="1" style={{ opacity: safeProgress }} />
          <rect x="135" y="75" width="15" height="15" rx="1" style={{ opacity: safeProgress }} />
          <rect x="155" y="75" width="15" height="15" rx="1" style={{ opacity: safeProgress }} />
        </g>
        {/* Ground */}
        <path d="M20 100 Q100 98 180 100" stroke="hsl(30 15% 45%)" strokeWidth="3" fill="none" strokeLinecap="round" />
        {/* Casing - animated with stroke-dashoffset */}
        <path
          d="M46 100 L46 180"
          stroke="hsl(200 25% 55%)"
          strokeWidth="12"
          fill="none"
          strokeLinecap="round"
          strokeDasharray="80"
          strokeDashoffset={80 * (1 - safeProgress)}
          style={{ transition: "stroke-dashoffset 0.8s ease-out" }}
        />
        {/* Pump in basement */}
        <rect x="35" y="180" width="22" height="15" fill="hsl(190 35% 25%)" rx="1" style={{ opacity: safeProgress }} />
        {/* VSD panel */}
        <rect x="10" y="100" width="25" height="40" fill="hsl(190 35% 15%)" rx="2" style={{ opacity: safeProgress }} />
      </svg>
    ),
  };

  return diagrams[type] || diagrams["sandton-residential"];
}