"use client";

import { ServiceSpecCard } from "./ServiceSpecCard";
import { useSectionScroll } from "@/hooks/useScrollNarrative";
import { motion } from "framer-motion";
import { useRef, useEffect } from "react";

export function Services() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { registerSection, unregisterSection } = useSectionScroll("services");
  const { progress: sectionProgress, isActive } = useSectionScroll("services");

  useEffect(() => {
    if (sectionRef.current) {
      registerSection("services", sectionRef.current);
    }
    return () => unregisterSection("services");
  }, [registerSection, unregisterSection]);

  return (
    <section
      ref={sectionRef}
      id="services"
      className="section-py bg-background relative overflow-hidden"
      aria-labelledby="services-heading"
      data-section="services"
    >
      {/* Atmospheric gradients */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-10 w-96 h-96 bg-secondary/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute inset-0 tech-grid opacity-[0.015] pointer-events-none" />

      <div className="section-container relative z-10">
        {/* Section Header - Left aligned */}
        <div className="section-header text-left mb-xl">
          <span className="section-header-eyebrow inline-flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
            </span>
            Core Disciplines
          </span>
          <h2 id="services-heading" className="section-header-title">
            Water infrastructure{" "}
            <span className="gradient-text">engineered for certainty</span>
          </h2>
          <p className="section-header-desc max-w-2xl">
            Six specialized disciplines. One integrated team. From initial borehole survey to lifelong maintenance — we own the full water lifecycle.
          </p>
        </div>

        {/* Horizontal Scroll Container (Desktop) / Vertical Stack (Mobile) */}
        <div className="relative">
          {/* Gradient fade edges - only visible on desktop when scrollable */}
          <div className="hidden lg:block absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-background to-transparent pointer-events-none z-10" aria-hidden="true" />
          <div className="hidden lg:block absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-background to-transparent pointer-events-none z-10" aria-hidden="true" />

          <div
            className="flex gap-lg lg:gap-xl overflow-x-auto lg:scroll-snap-x lg:scroll-snap-type-x-mandatory snap-x snap-mandatory scrollbar-hide pb-6 lg:pb-0 -mx-px lg:mx-0 px-px lg:px-0"
            role="region"
            aria-label="Services scrollable list"
            tabIndex={0}
          >
            {services.map((service, index) => (
              <ServiceSpecCard key={service.title} service={service} index={index} />
            ))}
          </div>

          {/* Scroll indicator hint - mobile only */}
          <div className="lg:hidden flex justify-center gap-2 mt-4" aria-hidden="true">
            <span className="w-2 h-2 rounded-full bg-primary/50 animate-bounce" style={{ animationDelay: "0ms" }} />
            <span className="w-2 h-2 rounded-full bg-primary/50 animate-bounce" style={{ animationDelay: "150ms" }} />
            <span className="w-2 h-2 rounded-full bg-primary/50 animate-bounce" style={{ animationDelay: "300ms" }} />
          </div>
        </div>

        {/* CTA */}
        <div className="section-cta mt-xl">
          <p className="text-muted-foreground mb-md">Need a custom solution or full system design?</p>
          <a
            href="#quote"
            className="btn-primary gap-sm inline-flex"
          >
            Request a Technical Assessment
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}

const services = [
  {
    title: "Borehole Drilling",
    description: "Precision drilling to 300m+ with geological surveying, casing, and yield testing. We hit water where others miss.",
    icon: (props: React.SVGProps<SVGSVGElement>) => <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}><path d="M12 2v20M17 5H7" strokeLinecap="round" strokeLinejoin="round"/></svg>,
    depthRange: "60–300m",
    pumpClass: "N/A",
    metric: "500",
    metricLabel: "m³/day max yield",
    specs: [
      { label: "Method", value: "Rotary / DTH" },
      { label: "Casing", value: "PVC / Steel SABS" },
      { label: "Logging", value: "Geophysical + chip" },
      { label: "Yield Test", value: "Step-drawdown + constant" },
      { label: "Certificate", value: "SABS / DWS compliant" },
      { label: "Timeline", value: "1–3 days" },
    ],
    href: "#quote",
  },
  {
    title: "Pump Installation",
    description: "Grundfos, Lorentz, and premium brands. Solar-ready, variable speed, smart pressure control — sized for your exact demand.",
    icon: (props: React.SVGProps<SVGSVGElement>) => <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" strokeLinecap="round" strokeLinejoin="round"/></svg>,
    depthRange: "10–250m",
    pumpClass: "Submersible / Surface",
    metric: "15+",
    metricLabel: "premium brands",
    specs: [
      { label: "Brands", value: "Grundfos, Lorentz, DAB, Franklin" },
      { label: "Control", value: "VSD / CU3xx / SQFlex" },
      { label: "Solar Ready", value: "MPPT integrated" },
      { label: "Pressure", value: "Smart constant pressure" },
      { label: "Monitoring", value: "Remote telemetry option" },
      { label: "Warranty", value: "5 years premium" },
    ],
    href: "#quote",
  },
  {
    title: "Solar Pump Systems",
    description: "Off-grid water security. DC pumps, MPPT controllers, battery backup — zero electricity cost, load-shedding proof.",
    icon: (props: React.SVGProps<SVGSVGElement>) => <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" strokeLinecap="round" strokeLinejoin="round"/></svg>,
    depthRange: "10–200m",
    pumpClass: "DC Helical / Centrifugal",
    metric: "0",
    metricLabel: "grid cost",
    specs: [
      { label: "Motor", value: "DC brushless / AC VSD" },
      { label: "Controller", value: "MPPT 98%+ efficiency" },
      { label: "Backup", value: "Battery / hybrid optional" },
      { label: "Array", value: "Sized to pump curve" },
      { label: "Monitoring", value: "Remote via GSM/LTE" },
      { label: "ROI", value: "18–36 months typical" },
    ],
    href: "#quote",
  },
  {
    title: "Borehole Testing",
    description: "Step-drawdown, constant rate, and recovery tests. Certified yield certificates for banks, insurers, and municipal compliance.",
    icon: (props: React.SVGProps<SVGSVGElement>) => <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="M17 3h.01"/><path d="M7 3h.01"/><path d="M3 15h.01"/><path d="M12 9v6"/><path d="M12 3v4"/></svg>,
    depthRange: "Any depth",
    pumpClass: "Test pump provided",
    metric: "SABS",
    metricLabel: "certified",
    specs: [
      { label: "Standards", value: "SANS 10299 / DWS" },
      { label: "Tests", value: "Step + constant rate + recovery" },
      { label: "Equipment", value: "Calibrated flow + level" },
      { label: "Report", value: "Aquifer parameters + safe yield" },
      { label: "Turnaround", value: "48 hrs after test" },
      { label: "Validity", value: "5 years / transferable" },
    ],
    href: "#quote",
  },
  {
    title: "Repairs & Maintenance",
    description: "24/7 emergency response. Motor rewinds, pipe replacement, filtration upgrades, annual service contracts with priority SLA.",
    icon: (props: React.SVGProps<SVGSVGElement>) => <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>,
    depthRange: "All depths",
    pumpClass: "All brands",
    metric: "2hr",
    metricLabel: "emergency response",
    specs: [
      { label: "Response", value: "2hr Gauteng, 4hr regional" },
      { label: "Services", value: "Rewind, replace, upgrade" },
      { label: "Filtration", value: "Iron, manganese, sediment" },
      { label: "Contracts", value: "Annual from R2,800" },
      { label: "SLA", value: "Priority emergency" },
      { label: "Reporting", value: "Digital job cards" },
    ],
    href: "#quote",
  },
  {
    title: "Water Tank Supply",
    description: "JoJo, SBS, and custom steel tanks. Booster pumps, filtration, level monitoring — complete storage solutions installed.",
    icon: (props: React.SVGProps<SVGSVGElement>) => <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>,
    depthRange: "Surface",
    pumpClass: "Booster sets",
    metric: "5k–500k",
    metricLabel: "litre range",
    specs: [
      { label: "Brands", value: "JoJo, SBS, custom steel" },
      { label: "Range", value: "5,000L – 500,000L" },
      { label: "Boosters", value: "VSD constant pressure" },
      { label: "Filtration", value: "Multi-stage optional" },
      { label: "Monitoring", value: "Ultrasonic level + app" },
      { label: "Install", value: "Turnkey civil + plumbing" },
    ],
    href: "#quote",
  },
];