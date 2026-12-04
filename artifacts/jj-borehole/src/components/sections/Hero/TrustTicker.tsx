"use client";

import { useRef, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Award, Users, Shield, MapPin, Droplets, Zap, Wrench, Clock } from "lucide-react";

const trustItems = [
  { icon: Award, value: "40+", label: "Years Experience" },
  { icon: Users, value: "9,800+", label: "Jobs Completed" },
  { icon: Shield, value: "5,000+", label: "Trusted Clients" },
  { icon: MapPin, value: "9", label: "Provinces Covered" },
  { icon: Droplets, value: "300m", label: "Max Drill Depth" },
  { icon: Zap, value: "24/7", label: "Solar Uptime" },
  { icon: Wrench, value: "15+", label: "Premium Brands" },
  { icon: Clock, value: "2hr", label: "Emergency Response" },
];

export function TrustTicker({
  scrollProgress = 0,
  className = "",
  paused: initialPaused = false
}: {
  scrollProgress?: number;
  className?: string;
  paused?: boolean;
}) {
  const prefersReduced = typeof window !== "undefined"
    ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
    : false;

  const containerRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [isPaused, setIsPaused] = useState(initialPaused);

  // Calculate animation duration based on scroll progress
  // Base: 40s at scrollProgress=0, speeds up to 15s at scrollProgress=1
  // Guard against NaN from MotionValue initial emissions
  const safeProgress = Number.isNaN(scrollProgress) ? 0 : scrollProgress;
  const baseDuration = 40;
  const minDuration = 15;
  const duration = baseDuration - (baseDuration - minDuration) * safeProgress;

  // Pause on hover or when explicitly paused
  const effectivePaused = isPaused || isHovered || prefersReduced;

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.style.animationPlayState = effectivePaused ? "paused" : "running";
      containerRef.current.style.animationDuration = `${duration}s`;
    }
  }, [effectivePaused, duration]);

  const handleMouseEnter = () => setIsHovered(true);
  const handleMouseLeave = () => setIsHovered(false);

  return (
    <div
      className={`overflow-hidden border-y border-border/40 py-4 ${className}`}
      aria-live="polite"
      aria-label="Trust indicators"
    >
      <div
        ref={containerRef}
        className="flex gap-10 whitespace-nowrap will-change-transform"
        style={{
          animation: prefersReduced ? "none" : `marquee-trust ${duration}s linear infinite`,
          animationPlayState: effectivePaused ? "paused" : "running",
        }}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        {[
          ...trustItems,
          ...trustItems,
          ...trustItems,
        ].map((item, i) => (
          <motion.div
            key={`${i}-${item.label}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05, duration: 0.4 }}
            className="flex items-center gap-3 shrink-0 px-2"
          >
            <div className="w-9 h-9 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
              <item.icon className="w-4 h-4 text-primary" />
            </div>
            <div className="flex flex-col leading-tight">
              <span className="font-display text-lg font-bold text-foreground tabular-nums">{item.value}</span>
              <span className="text-step--1 text-muted-foreground font-medium">{item.label}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}