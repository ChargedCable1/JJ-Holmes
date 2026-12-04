"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ChevronDown, Droplets, Wrench, Sun, FlaskConical, Truck, Building2, ShieldCheck } from "lucide-react";
import { useSectionScroll } from "@/hooks/useScrollNarrative";

interface ServiceSpec {
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  depthRange: string;
  pumpClass: string;
  metric: string;
  metricLabel: string;
  specs: { label: string; value: string }[];
  href: string;
}

export function ServiceSpecCard({ service, index }: { service: ServiceSpec; index: number }) {
  const [expanded, setExpanded] = useState(false);
  const { progress: sectionProgress } = useSectionScroll("services");
  const [isVisible, setIsVisible] = useState(false);

  // Each card animates at a staggered progress point
  const cardStart = index / 6 * 0.8; // Staggered across 0-0.8
  const cardEnd = cardStart + 0.15;

  // Sync scroll progress to visibility state
  useEffect(() => {
    const unsubscribe = sectionProgress.on("change", (v) => {
      setIsVisible(v >= cardStart);
    });
    return unsubscribe;
  }, [sectionProgress, cardStart]);

  return (
    <motion.article
      className="spec-card group overflow-hidden flex-shrink-0 snap-start w-[380px] max-w-[380px] lg:w-[420px] lg:max-w-[420px]"
      style={{ scrollSnapAlign: "start" }}
      initial={{ opacity: 0, x: 50, scale: 0.95 }}
      animate={{
        opacity: isVisible ? 1 : 0,
        x: isVisible ? 0 : 50,
        scale: isVisible ? 1 : 0.95,
      }}
      transition={{
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1],
        delay: index * 0.08,
      }}
    >
      <div className="flex gap-6 lg:gap-8 h-full flex-col">
        {/* Left: Visual / Metrics */}
        <div className="w-full lg:w-52 shrink-0 flex flex-col items-center gap-5">
          <div className="w-14 h-14 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center group-hover:bg-primary/15 group-hover:border-primary/30 transition-colors">
            <service.icon className="w-7 h-7 text-primary" />
          </div>

          {/* Depth range bar */}
          <div className="w-full space-y-2">
            <div className="flex justify-between text-step--2 font-mono text-muted-foreground">
              <span>DEPTH</span>
              <span className="text-foreground font-medium">{service.depthRange}</span>
            </div>
            <div className="h-2 bg-muted rounded-full overflow-hidden">
              <div className="h-full bg-primary relative w-[75%]">
                <span className="absolute right-1 top-1/2 -translate-y-1/2 text-[8px] font-mono text-primary-foreground opacity-0 group-hover:opacity-100 transition-opacity">
                  {service.depthRange.split("–")[1]?.replace("m", "")}m
                </span>
              </div>
            </div>
          </div>

          {/* Key metric */}
          <div className="text-center pt-3 border-t border-border w-full">
            <div className="font-display text-step-3 lg:text-step-4 font-bold text-foreground tabular-nums">{service.metric}</div>
            <div className="text-step--1 text-muted-foreground font-medium mt-1">{service.metricLabel}</div>
          </div>
        </div>

        {/* Right: Content */}
        <div className="flex-1 min-w-0 flex flex-col">
          <div className="flex items-start justify-between gap-4 lg:gap-6 mb-4">
            <div>
              <h3 className="font-display text-step-2 font-bold text-foreground mb-1">{service.title}</h3>
              <div className="flex items-center gap-4 text-step--1 text-muted-foreground font-mono">
                <span>Class: <span className="text-foreground">{service.pumpClass}</span></span>
              </div>
            </div>
            <button
              onClick={() => setExpanded(!expanded)}
              className="p-2 rounded-lg hover:bg-muted transition-colors shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              aria-expanded={expanded}
              aria-label={expanded ? "Collapse specifications" : "Expand specifications"}
            >
              <ChevronDown
                className="w-5 h-5 text-muted-foreground transition-transform duration-200"
                style={{ transform: expanded ? "rotate(180deg)" : "rotate(0)" }}
              />
            </button>
          </div>

          <p className="text-step-0 text-muted-foreground leading-relaxed mb-4 flex-1">{service.description}</p>

          {/* Specs table - collapsible */}
          <div className="overflow-hidden transition-all duration-300 ease-[0.22,1,0.36,1]">
            <div className={`border-t border-border pt-5 mt-5 ${expanded ? "opacity-100 max-h-96" : "opacity-0 max-h-0"}`}>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 lg:gap-5 text-step-0">
                {service.specs.map((spec) => (
                  <div key={spec.label} className="flex flex-col gap-1">
                    <span className="text-step--1 text-muted-foreground font-mono uppercase tracking-wider">{spec.label}</span>
                    <span className="font-medium text-foreground">{spec.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="mt-5 pt-5 border-t border-border">
            <a
              href={service.href}
              onClick={(e) => {
                e.preventDefault();
                document.getElementById("quote")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="btn-ghost text-step-0 gap-1 inline-flex items-center hover:bg-muted/50 transition-colors"
            >
              Request Technical Spec
              <ChevronDown className="w-4 h-4 rotate-90" />
            </a>
          </div>
        </div>
      </div>
    </motion.article>
  );
}