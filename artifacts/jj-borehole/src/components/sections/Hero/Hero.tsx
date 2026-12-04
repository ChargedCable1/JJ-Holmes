"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useTransform } from "framer-motion";
import { ArrowRight, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DepthGauge } from "./DepthGauge";
import { TrustTicker } from "./TrustTicker";
import { useScrollNarrative, useSectionScroll, useGlobalProgress } from "@/hooks/useScrollNarrative";

const featureHighlights = [
  { title: "Borehole Drilling", desc: "To 300m+ with yield testing", metric: "500m³/day" },
  { title: "Solar Pump Systems", desc: "Load-shedding proof water", metric: "Zero grid cost" },
  { title: "24/7 Emergency", desc: "2hr response guarantee", metric: "All provinces" },
  { title: "Premium Brands Only", desc: "Grundfos, Lorentz, JoJo", metric: "SABS certified" },
];

// Scroll-driven water flow particles emanating from the pump outlet - DRAMATIC ENHANCED
function WaterFlowParticles({ scrollProgress, density = 1 }: { scrollProgress: number; density?: number }) {
  const prefersReduced = typeof window !== "undefined"
    ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
    : false;

  // Guard against NaN, undefined, null from MotionValue initial emissions
  const safeProgress = Number(scrollProgress) || 0;

  if (prefersReduced || safeProgress <= 0) return null;

  // Calculate particle count based on scroll progress - INCREASED for drama
  const particleCount = Math.floor(8 + safeProgress * 16 * density);

  return (
    <motion.div
      className="absolute top-16 right-16 w-64 h-64 pointer-events-none overflow-visible"
      animate={{ opacity: safeProgress }}
      transition={{ duration: 0.3 }}
    >
      {/* MIST CLOUD - Large atmospheric mist at pump outlet */}
      <motion.div
        className="absolute top-8 left-8 w-40 h-30"
        animate={{
          opacity: [0.15 * safeProgress, 0.3 * safeProgress, 0.15 * safeProgress],
          scale: [0.8, 1.1, 0.8],
        }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        style={{
          background: "radial-gradient(ellipse at center, hsl(var(--primary) / 0.25) 0%, hsl(var(--primary) / 0.08) 40%, transparent 70%)",
          filter: "blur(12px)",
          borderRadius: "50%",
        }}
      />

      {/* SECONDARY MIST PUFF */}
      <motion.div
        className="absolute top-4 left-16 w-30 h-24"
        animate={{
          opacity: [0.1 * safeProgress, 0.2 * safeProgress, 0.1 * safeProgress],
          scale: [0.9, 1.15, 0.9],
          x: [0, 8, 0],
        }}
        transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        style={{
          background: "radial-gradient(ellipse at center, hsl(var(--primary) / 0.18) 0%, transparent 70%)",
          filter: "blur(8px)",
          borderRadius: "50%",
        }}
      />

      {/* MAIN WATER STREAM - SVG arc with gradient */}
      <motion.svg
        className="absolute -left-12 -top-8 w-80 h-50"
        viewBox="0 0 200 120"
        preserveAspectRatio="none"
        animate={{
          opacity: 0.8 * safeProgress,
          pathLength: safeProgress,
        }}
        transition={{ duration: 0.3 }}
        style={{ filter: "blur(0.8px)" }}
      >
        <defs>
          <linearGradient id="waterStreamGradMain" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity={0.6} />
            <stop offset="30%" stopColor="hsl(var(--primary-border))" stopOpacity={0.4} />
            <stop offset="60%" stopColor="hsl(var(--primary))" stopOpacity={0.2} />
            <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity={0} />
          </linearGradient>
          <linearGradient id="waterStreamHighlight" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="hsl(var(--primary) / 0.8)" stopOpacity={0.5} />
            <stop offset="50%" stopColor="hsl(var(--primary) / 0.6)" stopOpacity={0.3} />
            <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity={0} />
          </linearGradient>
        </defs>
        {/* Main thick stream */}
        <path
          d="M 25 60 Q 70 20, 120 50 T 175 60"
          stroke="url(#waterStreamGradMain)"
          strokeWidth="5"
          fill="none"
          strokeLinecap="round"
          strokeDasharray="12 6"
        >
          <animate
            attributeName="strokeDashoffset"
            from="0"
            to="36"
            dur="1.5s"
            repeatCount="indefinite"
          />
        </path>
        {/* Inner highlight stream */}
        <path
          d="M 25 58 Q 70 22, 120 48 T 175 58"
          stroke="url(#waterStreamHighlight)"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
          strokeDasharray="10 5"
        >
          <animate
            attributeName="strokeDashoffset"
            from="0"
            to="30"
            dur="1.2s"
            repeatCount="indefinite"
          />
        </path>
        {/* Sparkle particles along stream - MORE */}
        {[...Array(Math.floor(5 + safeProgress * 5))].map((_, i) => (
          <motion.circle
            key={`sparkle-${i}`}
            r="2.5"
            fill="hsl(var(--primary))"
            fillOpacity={0.8 * safeProgress}
            animate={{
              opacity: [0, 0.9 * safeProgress, 0],
              r: [0, 4, 0],
              cx: [25 + i * 25, 175],
              cy: [60, 62],
            }}
            transition={{
              duration: 1.8,
              delay: i * 0.2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </motion.svg>

      {/* DISCRETE SPRAY PARTICLES - More dramatic */}
      {[...Array(particleCount)].map((_, i) => (
        <motion.div
          key={`particle-${i}`}
          className="absolute"
          style={{
            left: `${32 + (i % 5) * 8}px`,
            top: `${32 + Math.floor(i / 5) * 8}px`,
          }}
          animate={{
            x: [0, (i % 5 - 2) * 50 + (Math.random() - 0.5) * 30],
            y: [0, -30 - Math.floor(i / 5) * 35 - Math.random() * 40],
            scale: [0, 1.2, 0.4, 0],
            opacity: [0, 1 * safeProgress, 0.5 * safeProgress, 0],
            rotate: [0, Math.random() * 360],
          }}
          transition={{
            duration: 1.2 + Math.random() * 0.6,
            delay: i * 0.05 + Math.random() * 0.2,
            repeat: Infinity,
            repeatDelay: Math.random() * 0.3,
            ease: "easeOut",
          }}
        >
          <svg viewBox="0 0 16 16" className="w-4 h-4" style={{ color: "hsl(var(--primary))" }}>
            <path
              d="M8 1 C11.5 1 14 4 14 7.5 C14 11 8 15 8 15 C8 15 2 11 2 7.5 C2 4 4.5 1 8 1 Z"
              fill="currentColor"
              fillOpacity={0.7}
            />
            <ellipse cx="8" cy="5" rx="3" ry="1.5" fill="currentColor" fillOpacity={0.35} />
          </svg>
        </motion.div>
      ))}

      {/* FOAM/BUBBLE PARTICLES - Near pump outlet */}
      {[...Array(Math.floor(6 + safeProgress * 8))].map((_, i) => (
        <motion.div
          key={`foam-${i}`}
          className="absolute"
          style={{
            left: `${20 + (i % 3) * 12}px`,
            top: `${12 + Math.floor(i / 3) * 10}px`,
          }}
          animate={{
            x: [0, (Math.random() - 0.5) * 20],
            y: [0, -10 - Math.random() * 15],
            scale: [0, 1, 0.2, 0],
            opacity: [0, 0.6 * safeProgress, 0.2 * safeProgress, 0],
          }}
          transition={{
            duration: 0.8 + Math.random() * 0.4,
            delay: i * 0.1 + Math.random() * 0.2,
            repeat: Infinity,
            repeatDelay: Math.random() * 0.4,
            ease: "easeOut",
          }}
        >
          <svg viewBox="0 0 10 10" className="w-2.5 h-2.5" style={{ color: "hsl(var(--primary))" }}>
            <circle cx="5" cy="5" r="4" fill="currentColor" fillOpacity={0.5} />
            <circle cx="4" cy="4" r="1.5" fill="currentColor" fillOpacity={0.3} />
          </svg>
        </motion.div>
      ))}
    </motion.div>
  );
}

// Pump Status Indicator - scroll-driven state changes
function PumpStatus({ safeProgress }: { safeProgress: number }) {
  const statuses = [
    { label: "PRIMING", threshold: 0, color: "text-muted-foreground" },
    { label: "STARTING", threshold: 0.15, color: "text-secondary" },
    { label: "RUNNING", threshold: 0.5, color: "text-primary" },
    { label: "STABLE", threshold: 0.85, color: "text-primary font-bold" },
  ];

  const currentStatus = statuses
    .filter(s => safeProgress >= s.threshold)
    .pop() || statuses[0];

  const nextStatus = statuses.find(s => s.threshold > safeProgress);
  const progressToNext = nextStatus
    ? (safeProgress - currentStatus.threshold) / (nextStatus.threshold - currentStatus.threshold)
    : 1;

  return (
    <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-step--1 font-mono" aria-live="polite">
      <div className="flex items-center gap-2">
        <motion.span
          className={`${currentStatus.color} tracking-wider`}
          animate={{ opacity: [1, 0.7, 1] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          {currentStatus.label}
        </motion.span>
        <motion.div
          className="relative w-32 h-1 bg-muted rounded-full overflow-hidden"
          aria-label="Pump status progress"
        >
          <motion.div
            className="h-full bg-primary"
            animate={{ width: `${Math.min(100, progressToNext * 100)}%` }}
            transition={{ duration: 0.3, ease: "easeOut" }}
          />
        </motion.div>
        {nextStatus && (
          <span className="text-muted-foreground/50 tracking-wider">{nextStatus.label}</span>
        )}
      </div>
      <motion.p className="text-muted-foreground/60 text-center max-w-xs">
        {safeProgress < 0.15 && "Pressurizing borehole casing..."}
        {safeProgress >= 0.15 && safeProgress < 0.5 && "Motor spooling up, checking valves..."}
        {safeProgress >= 0.5 && safeProgress < 0.85 && "Water column rising, flow stabilizing..."}
        {safeProgress >= 0.85 && "Optimal delivery pressure achieved. System nominal."}
      </motion.p>
    </div>
  );
}

export function Hero() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const sectionRef = useRef<HTMLElement>(null);
  const { registerSection, unregisterSection, progress: sectionProgress } = useSectionScroll("home");
  const globalProgress = useGlobalProgress();

  // Local state for scroll-driven animations
  const [isScrolling, setIsScrolling] = useState(false);
  const [heroScrollProgress, setHeroScrollProgress] = useState(0);
  const [depthGaugeProgress, setDepthGaugeProgress] = useState(0);

  useEffect(() => {
    if (sectionRef.current) {
      registerSection("home", sectionRef.current);
    }
    return () => unregisterSection("home");
  }, [registerSection, unregisterSection]);

  // Sync MotionValues to state for use in non-motion components
  useEffect(() => {
    const unsubscribeGlobal = globalProgress.on("change", (v) => {
      setHeroScrollProgress(Math.min(1, v / 0.3));
    });
    const unsubscribeSection = sectionProgress.on("change", (v) => {
      setDepthGaugeProgress(v);
    });
    return () => {
      unsubscribeGlobal();
      unsubscribeSection();
    };
  }, [globalProgress, sectionProgress]);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background texture-paper water-caustics"
      aria-labelledby="hero-heading"
    >
      {/* Atmospheric depth gradient */}
      <div className="absolute inset-0 depth-gradient pointer-events-none" />
      <div className="absolute inset-0 tech-grid opacity-[0.02] pointer-events-none" />

      <div className="container mx-auto relative z-10 section-py">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-section lg:gap-3xl items-start">

            {/* Left: Content */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Trust Ticker - scroll-driven speed, pause on hover */}
              <TrustTicker scrollProgress={heroScrollProgress} className="mb-xl" />

              {/* Main headline - staggered entrance on load */}
              <motion.h1
                id="hero-heading"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="font-display text-step-7 lg:text-step-8 font-bold tracking-tightest text-foreground leading-[1.0] mb-lg text-balance"
              >
                Borehole & Pump{" "}
                <br />
                <span className="gradient-text">Infrastructure Specialists</span>
                <br />
                <span className="text-step-4 font-medium text-foreground/50">for Southern Africa</span>
              </motion.h1>

              {/* Subheadline */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="text-step-1 text-muted-foreground max-w-xl mb-xl leading-relaxed font-light"
              >
                From emergency pump repairs to full solar water systems — 40+ years delivering clean water
                to homes, farms & businesses across Gauteng, North West & beyond.
              </motion.p>

              {/* CTA Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col sm:flex-row gap-md"
              >
                <Button
                  size="lg"
                  className="w-full sm:w-auto gap-sm h-14 text-step-0 btn-primary"
                  asChild
                >
                  <a href="#quote" onClick={(e) => { e.preventDefault(); scrollTo("quote"); }}>
                    <ArrowRight className="w-5 h-5" />
                    Request a Quote
                  </a>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="w-full sm:w-auto gap-sm h-14 text-step-0 btn-outline"
                  asChild
                >
                  <a href="tel:0697823969">
                    <Zap className="w-5 h-5" />
                    Call: 069 782 3969
                  </a>
                </Button>
              </motion.div>

              {/* Feature highlights */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.45, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="mt-xl lg:mt-2xl grid grid-cols-2 gap-card"
              >
                {featureHighlights.map((feature, i) => (
                  <motion.div
                    key={feature.title}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.45 + i * 0.08, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    whileHover={{ y: -2, transition: { duration: 0.15 } }}
                    className="spec-card-lg group"
                  >
                    <h3 className="font-display text-step-1 font-bold text-foreground mb-sm">{feature.title}</h3>
                    <p className="text-step--1 text-muted-foreground mb-md">{feature.desc}</p>
                    <span className="badge badge-primary text-step--2 font-mono">{feature.metric}</span>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>

            {/* Right: Depth Gauge Visualization — Enhanced with dramatic water flow */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex justify-center items-center lg:justify-end"
            >
              <div className="relative">
                {/* Enhanced Depth Gauge with dramatic water flow — scroll-driven */}
                <DepthGauge
                  targetDepth={150}
                  scrollProgress={Number.isNaN(depthGaugeProgress) ? 0 : depthGaugeProgress}
                  className="relative z-10"
                />

                {/* Floating atmospheric elements */}
                <motion.div
                  className="absolute -top-8 -right-8 w-56 h-56 bg-primary/5 rounded-full blur-3xl"
                  animate={{
                    scale: [1, 1.15, 1],
                    opacity: [0.6, 0.8, 0.6]
                  }}
                  transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                />
                <motion.div
                  className="absolute bottom-8 left-8 w-40 h-40 bg-secondary/5 rounded-full blur-3xl"
                  animate={{
                    scale: [1, 1.1, 1],
                    opacity: [0.5, 0.7, 0.5]
                  }}
                  transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                />

                {/* Water splash particles emanating from gauge top right — scroll-driven */}
                <WaterFlowParticles scrollProgress={Number.isNaN(heroScrollProgress) ? 0 : heroScrollProgress} density={1.5} />

                {/* Technical annotations */}
                <div className="absolute top-4 right-4 text-step--2 font-mono text-primary/60">
                  SITE: JHB-001
                </div>
                <div className="absolute bottom-4 left-4 text-step--2 font-mono text-secondary/60">
                  CASING: 165mm PVC
                </div>

                {/* Pump Status Indicator */}
                <PumpStatus safeProgress={Number.isNaN(heroScrollProgress) ? 0 : heroScrollProgress} />
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Scroll indicator - fades out as user scrolls */}
      <motion.div
        style={{ opacity: 1 - heroScrollProgress }}
        animate={{ y: [0, 12, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted-foreground/50 pointer-events-none"
        aria-hidden="true"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </motion.div>
    </section>
  );
}