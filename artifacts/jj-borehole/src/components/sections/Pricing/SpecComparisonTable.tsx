"use client";

import { motion } from "framer-motion";
import { Check, X, HelpCircle } from "lucide-react";
import { useSectionScroll } from "@/hooks/useScrollNarrative";
import { useRef, useEffect, useState } from "react";

interface SpecRow {
  category: string;
  label: string;
  essential: string | boolean;
  strategic: string | boolean;
  enterprise: string | boolean;
  tooltip?: string;
  [key: string]: string | boolean | undefined;
}

const specRows: SpecRow[] = [
  { category: "Drilling & Casing", label: "Max drilling depth", essential: "150 m", strategic: "300 m", enterprise: "400+ m" },
  { category: "Drilling & Casing", label: "Casing material", essential: "PVC Class 9", strategic: "Steel SABS 62", enterprise: "316 SS / Duplex" },
  { category: "Drilling & Casing", label: "Geophysical survey", essential: false, strategic: true, enterprise: true },
  { category: "Drilling & Casing", label: "Gravel pack (graded silica)", essential: true, strategic: true, enterprise: true },
  { category: "Drilling & Casing", label: "Cement grout seal", essential: true, strategic: true, enterprise: true },
  { category: "Drilling & Casing", label: "Well development (airlift)", essential: true, strategic: true, enterprise: true },

  { category: "Pump & Motor", label: "Pump brand", essential: "DAB / Franklin", strategic: "Grundfos SP / SQE", enterprise: "Grundfos SP / Lorentz PSk" },
  { category: "Pump & Motor", label: "Motor type", essential: "Oil-filled", strategic: "Water-filled premium", enterprise: "Water-filled + temp sensor" },
  { category: "Pump & Motor", label: "Variable speed drive (VSD)", essential: false, strategic: true, enterprise: true },
  { category: "Pump & Motor", label: "Constant pressure control", essential: false, strategic: true, enterprise: true },
  { category: "Pump & Motor", label: "Soft start / protection", essential: true, strategic: true, enterprise: true },
  { category: "Pump & Motor", label: "Pump curve matching", essential: "Basic", strategic: "Optimized", enterprise: "CFD-verified" },

  { category: "Power & Energy", label: "Grid connection", essential: true, strategic: true, enterprise: true },
  { category: "Power & Energy", label: "Solar-ready (MPPT)", essential: false, strategic: "Pre-wired", enterprise: "Integrated array" },
  { category: "Power & Energy", label: "Battery backup", essential: false, strategic: "Optional", enterprise: "Included (4hr)" },
  { category: "Power & Energy", label: "Generator transfer switch", essential: false, strategic: false, enterprise: true },
  { category: "Power & Energy", label: "Energy monitoring", essential: false, strategic: true, enterprise: true },

  { category: "Monitoring & Control", label: "Pressure transducer", essential: false, strategic: true, enterprise: true },
  { category: "Monitoring & Control", label: "Flow meter", essential: false, strategic: true, enterprise: true },
  { category: "Monitoring & Control", label: "Level sensor", essential: false, strategic: true, enterprise: true },
  { category: "Monitoring & Control", label: "Remote telemetry (GSM/LTE)", essential: false, strategic: "Optional", enterprise: "Included" },
  { category: "Monitoring & Control", label: "Mobile app / dashboard", essential: false, strategic: true, enterprise: true },
  { category: "Monitoring & Control", label: "Automated alerts (SMS/email)", essential: false, strategic: true, enterprise: true },
  { category: "Monitoring & Control", label: "SCADA integration", essential: false, strategic: false, enterprise: true },

  { category: "Storage & Treatment", label: "Tank supply (JoJo/SBS)", essential: "5,000 L", strategic: "20,000 L", enterprise: "50,000 L + booster" },
  { category: "Storage & Treatment", label: "Filtration (sediment)", essential: true, strategic: true, enterprise: true },
  { category: "Storage & Treatment", label: "Iron / manganese removal", essential: false, strategic: "Optional", enterprise: "Included" },
  { category: "Storage & Treatment", label: "UV disinfection", essential: false, strategic: false, enterprise: true },
  { category: "Storage & Treatment", label: "pH correction", essential: false, strategic: false, enterprise: true },

  { category: "Service & Warranty", label: "Workmanship warranty", essential: "2 years", strategic: "5 years", enterprise: "7 years" },
  { category: "Service & Warranty", label: "Pump warranty", essential: "2 years", strategic: "5 years", enterprise: "5 years extended" },
  { category: "Service & Warranty", label: "Annual service included", essential: false, strategic: "1 year", enterprise: "3 years" },
  { category: "Service & Warranty", label: "Emergency response SLA", essential: "Best effort", strategic: "4 hours", enterprise: "2 hours" },
  { category: "Service & Warranty", label: "Priority scheduling", essential: false, strategic: true, enterprise: true },
  { category: "Service & Warranty", label: "Digital job cards / reports", essential: false, strategic: true, enterprise: true },

  { category: "Testing & Compliance", label: "Step-drawdown test", essential: false, strategic: true, enterprise: true },
  { category: "Testing & Compliance", label: "Constant rate test (24hr)", essential: false, strategic: true, enterprise: true },
  { category: "Testing & Compliance", label: "Water quality analysis (SABS)", essential: false, strategic: true, enterprise: true },
  { category: "Testing & Compliance", label: "Yield certificate (DWS)", essential: false, strategic: true, enterprise: true },
  { category: "Testing & Compliance", label: "As-built documentation", essential: true, strategic: true, enterprise: true },
];

const tiers = [
  {
    id: "essential",
    name: "Essential",
    description: "Reliable borehole & pump for standard residential demand",
    price: "R185,000",
    priceNote: "Starting from",
    color: "hsl(190 45% 35%)",
    highlight: false,
  },
  {
    id: "strategic",
    name: "Strategic",
    description: "VSD-controlled, solar-ready, remotely monitored — our recommended tier",
    price: "R340,000",
    priceNote: "Starting from",
    color: "hsl(190 60% 22%)",
    highlight: true,
  },
  {
    id: "enterprise",
    name: "Enterprise",
    description: "Full redundancy, SCADA-grade, 7-year warranty — mission critical",
    price: "R620,000",
    priceNote: "Starting from",
    color: "hsl(28 45% 38%)",
    highlight: false,
  },
];

export function SpecComparisonTable() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { registerSection, unregisterSection } = useSectionScroll("pricing");
  const { progress: sectionProgress, isActive } = useSectionScroll("pricing");
  const [scrollProgressValue, setScrollProgressValue] = useState(0);

  useEffect(() => {
    if (sectionRef.current) {
      registerSection("pricing", sectionRef.current);
    }
    return () => unregisterSection("pricing");
  }, [registerSection, unregisterSection]);

  // Sync scroll progress to state for calculations
  useEffect(() => {
    const unsubscribe = sectionProgress.on("change", (v) => {
      setScrollProgressValue(v);
    });
    return unsubscribe;
  }, [sectionProgress]);

  // Calculate tier focus progress - each tier gets focus in sequence
  const tierFocusProgress = tiers.map((_, index) => {
    const tierStart = index / tiers.length * 0.8;
    const tierEnd = tierStart + 0.3;
    return Math.max(0, Math.min(1, (scrollProgressValue - tierStart) / (tierEnd - tierStart)));
  });

  return (
    <section
      ref={sectionRef}
      id="pricing"
      className="section-py bg-background relative overflow-hidden"
      aria-labelledby="pricing-heading"
      data-section="pricing"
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
            Specification Tiers
          </span>
          <h2 id="pricing-heading" className="section-header-title">
            Choose your{" "}
            <span className="gradient-text">water security level</span>
          </h2>
          <p className="section-header-desc">
            Three engineered tiers. Every system includes drilling, pump, installation, and commissioning. Prices vary by depth, geology, and site access.
          </p>
        </motion.div>

        {/* Tier Cards */}
        <div className="section-grid section-grid-3 mb-2xl">
          {tiers.map((tier, index) => {
            const focus = tierFocusProgress[index];
            const isFocused = focus > 0.5;
            return (
              <motion.article
                key={tier.id}
                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                animate={{
                  opacity: 1,
                  y: 0,
                  scale: 1,
                  boxShadow: isFocused ? `0 0 0 2px hsl(${tier.color}), 0 20px 40px -12px hsl(${tier.color} / 0.2)` : tier.highlight ? `0 0 0 1px hsl(${tier.color}), 0 12px 32px -8px hsl(${tier.color} / 0.15)` : "none",
                }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: index * 0.1 }}
                className={`spec-card p-6 lg:p-7 relative ${tier.highlight ? "ring-2" : ""}`}
                style={{
                  borderColor: isFocused ? `hsl(${tier.color})` : tier.highlight ? `hsl(${tier.color})` : "hsl(var(--card-border))",
                  transform: `scale(${0.95 + focus * 0.05})`,
                }}
              >
              {tier.highlight && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full text-step--2 font-mono font-medium"
                  style={{ backgroundColor: tier.color, color: "hsl(45 15% 97%)" }}>
                  RECOMMENDED
                </div>
              )}
              <div className="w-10 h-10 mx-auto mb-4 rounded-xl flex items-center justify-center" style={{ backgroundColor: tier.color + "15" }}>
                <div className="w-5 h-5 rounded" style={{ backgroundColor: tier.color }} />
              </div>
              <h3 className="font-display text-step-2 font-bold text-center text-foreground mb-2">{tier.name}</h3>
              <p className="text-step-0 text-muted-foreground text-center mb-5 leading-relaxed">{tier.description}</p>
              <div className="text-center mb-6">
                <span className="font-display text-step-5 font-bold text-foreground" style={{ color: tier.color }}>
                  {tier.price}
                </span>
                <div className="text-step--1 text-muted-foreground font-mono">{tier.priceNote}</div>
              </div>
              <div className="space-y-3 mb-6">
                {tierHighlights[tier.id].map((highlight, i) => (
                  <div key={i} className="flex items-center gap-2 text-step-0 text-foreground">
                    <Check className="w-4 h-4 flex-shrink-0" style={{ color: tier.color }} />
                    <span>{highlight}</span>
                  </div>
                ))}
              </div>
              <a
                href="#quote"
                className={`btn-primary w-full justify-center gap-2 ${tier.highlight ? "" : "btn-outline"}`}
                style={tier.highlight ? undefined : { borderColor: tier.color, color: tier.color }}
              >
                Configure {tier.name}
                <span className="w-4 h-4" style={{ clipPath: "polygon(100% 50%, 0 0, 0 100%)" }} />
              </a>
            </motion.article>
          );
        })}
        </div>

        {/* Comparison Table */}
        <div className="max-w-6xl mx-auto overflow-x-auto">
          <div className="spec-card overflow-hidden">
            {/* Table Header */}
            <div className="grid grid-cols-[2fr_repeat(3,1fr)] border-b border-border" style={{ borderColor: "hsl(var(--card-border))" }}>
              <div className="p-4 lg:p-5 font-display text-step-0 font-bold text-foreground">Specification</div>
              {tiers.map((tier) => (
                <div key={tier.id} className="p-4 lg:p-5 text-center relative" style={{ borderLeft: "1px solid hsl(var(--card-border))" }}>
                  <div className="font-display text-step-1 font-bold" style={{ color: tier.color }}>{tier.name}</div>
                  <div className="text-step--1 text-muted-foreground font-mono mt-1">{tier.price}</div>
                </div>
              ))}
            </div>

            {/* Table Body */}
            <div className="divide-y divide-border" style={{ borderColor: "hsl(var(--card-border))" }}>
              {(() => {
                const categories = [...new Set(specRows.map(r => r.category))];
                return categories.map((category, catIndex) => (
                  <div key={category} className={catIndex > 0 ? "border-t" : ""} style={{ borderColor: "hsl(var(--card-border))" }}>
                    {/* Category Header */}
                    <div className="grid grid-cols-[2fr_repeat(3,1fr)] bg-muted/30 px-4 lg:px-5 py-3 lg:py-4">
                      <div className="font-display text-step-0 font-semibold text-foreground">{category}</div>
                      {tiers.map((tier) => (
                        <div key={tier.id} className="text-center" style={{ borderLeft: "1px solid hsl(var(--card-border))" }} />
                      ))}
                    </div>

                    {/* Spec Rows */}
                    {specRows.filter(r => r.category === category).map((row, rowIndex) => {
                      const rowProgress = Math.max(0, Math.min(1, (scrollProgressValue - 0.3 - catIndex * 0.1 - rowIndex * 0.01) / 0.4));
                      return (
                        <motion.div
                          key={`${category}-${row.label}`}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{
                            opacity: rowProgress,
                            x: rowProgress > 0 ? 0 : -10,
                          }}
                          transition={{ duration: 0.3, delay: 0.3 + catIndex * 0.1 + rowIndex * 0.01 }}
                          className="grid grid-cols-[2fr_repeat(3,1fr)] px-4 lg:px-5 py-3 lg:py-4 hover:bg-muted/20 transition-colors"
                        >
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-step-0 text-foreground">{row.label}</span>
                            {row.tooltip && (
                              <span className="cursor-help" title={row.tooltip}>
                                <HelpCircle className="w-3 h-3 text-muted-foreground/50 hover:text-muted-foreground transition-colors" />
                              </span>
                            )}
                          </div>
                          {tiers.map((tier) => (
                            <div key={tier.id} className="flex items-center justify-center px-2" style={{ borderLeft: "1px solid hsl(var(--card-border))" }}>
                              {typeof row[tier.id] === "boolean" ? (
                                row[tier.id] ? (
                                  <motion.div
                                    initial={{ scale: 0 }}
                                    animate={{ scale: rowProgress }}
                                    transition={{ type: "spring", stiffness: 300, damping: 20, delay: 0.1 }}
                                  >
                                    <Check className="w-5 h-5 flex-shrink-0" style={{ color: tier.color }} />
                                  </motion.div>
                                ) : (
                                  <X className="w-5 h-5 flex-shrink-0 text-muted-foreground/30" />
                                )
                              ) : (
                                <motion.span
                                  initial={{ opacity: 0, x: -5 }}
                                  animate={{ opacity: rowProgress, x: 0 }}
                                  transition={{ duration: 0.2, delay: 0.05 }}
                                  className="font-mono text-step-0 text-foreground text-center"
                                >
                                  {row[tier.id]}
                                </motion.span>
                              )}
                            </div>
                          ))}
                        </motion.div>
                      );
                    })}
                  </div>
                ));
              })()}
            </div>
          </div>
        </div>

        {/* Footnote */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="section-cta text-step--1 text-muted-foreground font-mono"
        >
          All prices exclude VAT · Site survey required for final quotation · Finance options available
        </motion.p>
      </div>
    </section>
  );
}

const tierHighlights: Record<string, string[]> = {
  essential: [
    "Drilled to 150m max",
    "PVC casing & basic pump",
    "Grid power only",
    "Standard 2yr warranty",
  ],
  strategic: [
    "Drilled to 300m",
    "Steel casing + VSD pump",
    "Solar-ready + telemetry",
    "5yr warranty + 4hr SLA",
  ],
  enterprise: [
    "Drilled to 400m+",
    "316 SS + premium pump",
    "Full solar + battery + SCADA",
    "7yr warranty + 2hr SLA",
  ],
};