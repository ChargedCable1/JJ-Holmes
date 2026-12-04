"use client";

import { useRef, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useSectionScroll } from "@/hooks/useScrollNarrative";

interface TelemetryMetric {
  id: string;
  label: string;
  value: number;
  unit: string;
  trend: "up" | "down" | "stable";
  trendValue: string;
  precision: number;
  color: string;
  description: string;
  sparklineData: number[];
}

const metrics: TelemetryMetric[] = [
  {
    id: "depth",
    label: "DEPTH",
    value: 320,
    unit: "m",
    trend: "up",
    trendValue: "+40m vs avg",
    precision: 0,
    color: "hsl(190 60% 22%)",
    description: "Deepest completed borehole this quarter",
    sparklineData: [280, 285, 290, 295, 300, 305, 310, 315, 320],
  },
  {
    id: "yield",
    label: "YIELD",
    value: 42,
    unit: "m³/hr",
    trend: "up",
    trendValue: "+12% YoY",
    precision: 0,
    color: "hsl(190 45% 35%)",
    description: "Mean tested yield across all projects",
    sparklineData: [35, 36, 37, 38, 39, 40, 41, 41.5, 42],
  },
  {
    id: "efficiency",
    label: "EFFICIENCY",
    value: 87,
    unit: "%",
    trend: "stable",
    trendValue: "±1% target",
    precision: 1,
    color: "hsl(28 45% 38%)",
    description: "Wire-to-water efficiency at duty point",
    sparklineData: [85, 85.5, 86, 86.2, 86.5, 86.8, 87, 86.8, 87],
  },
  {
    id: "uptime",
    label: "UPTIME",
    value: 99.8,
    unit: "%",
    trend: "up",
    trendValue: "+0.2% Q/Q",
    precision: 1,
    color: "hsl(200 35% 42%)",
    description: "Monitored installations, rolling 12-month",
    sparklineData: [99.2, 99.3, 99.4, 99.5, 99.6, 99.7, 99.75, 99.78, 99.8],
  },
  {
    id: "response",
    label: "RESPONSE",
    value: 1.7,
    unit: "hrs",
    trend: "down",
    trendValue: "-0.3h vs target",
    precision: 1,
    color: "hsl(0 65% 45%)",
    description: "Mean time to site, Gauteng region",
    sparklineData: [2.2, 2.1, 2.0, 1.9, 1.85, 1.8, 1.75, 1.72, 1.7],
  },
  {
    id: "solar",
    label: "SOLAR",
    value: 156,
    unit: "systems",
    trend: "up",
    trendValue: "+34% YoY",
    precision: 0,
    color: "hsl(45 85% 50%)",
    description: "Off-grid & hybrid systems commissioned",
    sparklineData: [110, 118, 125, 132, 138, 143, 148, 152, 156],
  },
];

function generateSparklinePath(data: number[], width: number, height: number): string {
  if (data.length < 2) return "";

  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;

  const stepX = width / (data.length - 1);

  return data.map((value, index) => {
    const x = index * stepX;
    const y = height - ((value - min) / range) * height * 0.8 - height * 0.1;
    return `${index === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`;
  }).join(" ");
}

function Sparkline({ data, color, width = 240, height = 60 }: {
  data: number[];
  color: string;
  width?: number;
  height?: number;
}) {
  // Guard against empty data or NaN calculations
  const safeData = Array.isArray(data) && data.length > 0 ? data : [0];
  const path = generateSparklinePath(safeData, width, height);
  const min = Math.min(...safeData);
  const max = Math.max(...safeData);
  const range = max - min || 1;
  const lastValue = safeData[safeData.length - 1];
  const cy = height - ((lastValue - min) / range) * height * 0.8 - height * 0.1;
  const safeCy = Number.isNaN(cy) ? height / 2 : cy;

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} className="sparkline" aria-hidden="true">
      <defs>
        <linearGradient id={`sparkline-gradient-${color.replace(/[^a-z0-9]/gi, '')}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={color} stopOpacity="0.3" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      {/* Area fill */}
      <path
        d={`${path} L ${width} ${height} L 0 ${height} Z`}
        fill={`url(#sparkline-gradient-${color.replace(/[^a-z0-9]/gi, '')})`}
      />
      {/* Line */}
      <path
        d={path}
        stroke={color}
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="sparkline-path"
      />
      {/* Current value dot */}
      <circle
        cx={width}
        cy={safeCy}
        r="4"
        fill={color}
        stroke="hsl(0 0% 100%)"
        strokeWidth="2"
        className="sparkline-dot"
      />
    </svg>
  );
}

function StatusLED({ status }: { status: "up" | "down" | "stable" }) {
  const colors = {
    up: "hsl(142 76% 36%)",
    down: "hsl(0 84% 60%)",
    stable: "hsl(48 96% 53%)",
  };

  return (
    <div
      className="status-led"
      style={{
        backgroundColor: colors[status],
        boxShadow: `0 0 8px ${colors[status]}, 0 0 16px ${colors[status]}`
      }}
      aria-label={`Status: ${status}`}
    />
  );
}

function MetricPanel({
  metric,
  index,
  isVisible
}: {
  metric: TelemetryMetric;
  index: number;
  isVisible: boolean;
}) {
  const [animatedValue, setAnimatedValue] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    if (isVisible && !hasAnimated) {
      const duration = 1200;
      const startTime = Date.now();
      const startValue = 0;
      const endValue = metric.value;

      const animate = () => {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = startValue + (endValue - startValue) * eased;
        setAnimatedValue(current);

        if (progress < 1) {
          requestAnimationFrame(animate);
        } else {
          setAnimatedValue(endValue);
          setHasAnimated(true);
        }
      };

      const delay = setTimeout(() => {
        requestAnimationFrame(animate);
      }, index * 100);

      return () => clearTimeout(delay);
    }
    return;
  }, [isVisible, metric.value, metric.precision, index, hasAnimated]);

  const formatValue = (value: number, precision: number) => {
    if (precision === 0) return Math.round(value).toLocaleString();
    return value.toFixed(precision).replace(/\.0$/, "");
  };

  return (
    <motion.article
      className="telemetry-panel"
      style={{ minWidth: "280px" }}
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.08, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="panel-inner">
        {/* Panel Header */}
        <div className="panel-header">
          <span className="panel-label">{metric.label}</span>
          <StatusLED status={metric.trend} />
        </div>

        {/* Main Counter */}
        <div className="panel-counter" style={{ color: metric.color }}>
          <span className="counter-value" data-value={formatValue(animatedValue, metric.precision)}>
            {formatValue(animatedValue, metric.precision)}
          </span>
          <span className="counter-unit">{metric.unit}</span>
        </div>

        {/* Sparkline */}
        <div className="panel-sparkline">
          <Sparkline data={metric.sparklineData} color={metric.color} width={240} height={50} />
        </div>

        {/* Trend & Description */}
        <div className="panel-footer">
          <div
            className={`panel-trend ${metric.trend}`}
            style={{ color: metric.trend === "up" ? "hsl(142 76% 36%)" :
                             metric.trend === "down" ? "hsl(0 84% 60%)" :
                             "hsl(48 96% 53%)" }}
          >
            {metric.trendValue}
          </div>
          <p className="panel-description">{metric.description}</p>
        </div>
      </div>

      {/* Panel accent border */}
      <div
        className="panel-accent"
        style={{ backgroundColor: metric.color }}
      />
    </motion.article>
  );
}

export function TelemetryStrip() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const { registerSection, unregisterSection } = useSectionScroll("stats");
  const { progress: sectionProgress, isActive } = useSectionScroll("stats");
  const [visiblePanels, setVisiblePanels] = useState<Set<number>>(new Set());
  const [scrollPosition, setScrollPosition] = useState(0);
  const [scrollProgressValue, setScrollProgressValue] = useState(0);

  useEffect(() => {
    if (sectionRef.current) {
      registerSection("stats", sectionRef.current);
    }
    return () => unregisterSection("stats");
  }, [registerSection, unregisterSection]);

  // Sync scroll progress to state for calculations
  useEffect(() => {
    const unsubscribe = sectionProgress.on("change", (v) => {
      setScrollProgressValue(v);
    });
    return unsubscribe;
  }, [sectionProgress]);

  // Panels activate based on section progress and horizontal scroll
  const panelCount = metrics.length + 1; // +1 for placeholder

  // Track scroll position for parallax effects
  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const handleScroll = () => {
      setScrollPosition(container.scrollLeft);
    };

    container.addEventListener("scroll", handleScroll, { passive: true });
    return () => container.removeEventListener("scroll", handleScroll);
  }, []);

  // Calculate which panels are active based on section progress and horizontal scroll
  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const maxScroll = container.scrollWidth - container.clientWidth;
    if (maxScroll <= 0) return;

    const scrollRatio = container.scrollLeft / maxScroll;
    const combinedProgress = (scrollProgressValue + scrollRatio) / 2;

    const newVisiblePanels = new Set<number>();
    metrics.forEach((_, index) => {
      const panelStart = index / panelCount;
      const panelEnd = (index + 1) / panelCount;
      if (combinedProgress >= panelStart * 0.8 && combinedProgress <= panelEnd * 1.2) {
        newVisiblePanels.add(index);
      }
    });
    // Always show placeholder at the end
    if (combinedProgress > 0.9) newVisiblePanels.add(metrics.length);

    setVisiblePanels(newVisiblePanels);
  }, [sectionProgress, scrollPosition]);

  const formatValue = (value: number, precision: number) => {
    if (precision === 0) return Math.round(value).toLocaleString();
    return value.toFixed(precision).replace(/\.0$/, "");
  };

  return (
    <section
      ref={sectionRef}
      id="telemetry"
      className="section-py bg-background relative overflow-hidden"
      aria-labelledby="telemetry-heading"
      data-section="stats"
    >
      {/* Background layers */}
      <div className="absolute inset-0 depth-gradient-strong pointer-events-none" />
      <div className="absolute inset-0 tech-grid opacity-[0.03] pointer-events-none" />

      {/* Fixed SCADA Header */}
      <div className="scada-header relative z-20">
        <div className="section-container">
          <div className="scada-header-content">
            <div className="scada-title-block">
              <span className="scada-live-indicator" aria-live="polite">
                <span className="live-dot" aria-hidden="true"></span>
                LIVE TELEMETRY
              </span>
              <span className="scada-divider" aria-hidden="true"></span>
              <span className="scada-system">JJ HOLMES SCADA</span>
              <span className="scada-divider" aria-hidden="true"></span>
              <span className="scada-sites">247 SITES</span>
              <span className="scada-divider" aria-hidden="true"></span>
              <time className="scada-timestamp" dateTime="2026-12-01T00:00:00Z">
                UPDATED 00:00
              </time>
            </div>
          </div>
        </div>
      </div>

      {/* Horizontal Scroll Container */}
      <div
        ref={scrollContainerRef}
        className="telemetry-scroll-container"
        role="region"
        aria-label="Telemetry metrics"
        tabIndex={0}
      >
        <div className="telemetry-track">
          {metrics.map((metric, index) => (
            <MetricPanel
              key={metric.id}
              metric={metric}
              index={index}
              isVisible={visiblePanels.has(index)}
            />
          ))}

          {/* Extensibility placeholder panel */}
          <motion.article
            className="telemetry-panel telemetry-panel--placeholder"
            style={{ minWidth: "280px" }}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: metrics.length * 0.08, duration: 0.5 }}
          >
            <div className="panel-inner placeholder-inner">
              <div className="panel-header">
                <span className="panel-label">EXTEND</span>
                <span className="status-led placeholder-led" aria-hidden="true"></span>
              </div>
              <div className="panel-counter placeholder-counter">
                <span className="counter-value">+</span>
                <span className="counter-unit">METRICS</span>
              </div>
              <div className="panel-sparkline placeholder-sparkline">
                <svg width="240" height="50" viewBox="0 0 240 50" aria-hidden="true">
                  <path
                    d="M0,25 L40,25 L40,15 L80,15 L80,35 L120,35 L120,10 L160,10 L160,40 L200,40 L200,25 L240,25"
                    stroke="hsl(0 0% 50%)"
                    strokeWidth="1.5"
                    fill="none"
                    strokeDasharray="8,4"
                    strokeLinecap="round"
                    opacity="0.4"
                  />
                </svg>
              </div>
              <div className="panel-footer">
                <div className="panel-trend placeholder-trend">ADD CUSTOM TELEMETRY</div>
                <p className="panel-description">Configure additional SCADA endpoints in dashboard settings</p>
              </div>
            </div>
            <div className="panel-accent placeholder-accent" />
          </motion.article>
        </div>

        {/* Scroll gradient masks */}
        <div className="scroll-mask scroll-mask--left" aria-hidden="true" />
        <div className="scroll-mask scroll-mask--right" aria-hidden="true" />
      </div>

      {/* Scroll hint */}
      <div className="scroll-hint" aria-hidden="true">
        <span className="scroll-hint-text">SCROLL FOR MORE METRICS</span>
        <svg className="scroll-hint-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M5 12h14M12 5l7 7-7 7" />
        </svg>
      </div>

      {/* Keyboard navigation hint */}
      <p className="sr-only">
        Use left and right arrow keys to navigate between telemetry panels.
        Press Tab to enter the scroll region.
      </p>
    </section>
  );
}