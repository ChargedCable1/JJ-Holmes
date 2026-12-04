"use client";

import { useRef, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useSectionScroll } from "@/hooks/useScrollNarrative";

interface BoreholeLayer {
  id: string;
  name: string;
  description: string;
  depthRange: string;
  color: string;
  spec: { label: string; value: string }[];
  yStart: number;
  yEnd: number;
}

const layers: BoreholeLayer[] = [
  {
    id: "surface",
    name: "Ground Surface",
    description: "Topsoil and overburden. Site preparation and access.",
    depthRange: "0–3 m",
    color: "hsl(30 15% 45%)",
    spec: [
      { label: "Material", value: "Topsoil / Overburden" },
      { label: "Prep", value: "Cleared & leveled" },
      { label: "Access", value: "Rig positioning" },
    ],
    yStart: 0,
    yEnd: 40,
  },
  {
    id: "casing",
    name: "Surface Casing",
    description: "Steel or PVC casing prevents collapse and isolates aquifers.",
    depthRange: "0–20 m",
    color: "hsl(200 25% 55%)",
    spec: [
      { label: "Material", value: "Steel SABS 62 / PVC Class 12" },
      { label: "Diameter", value: "155–200 mm OD" },
      { label: "Wall", value: "4.5–6.3 mm" },
      { label: "Grout", value: "Cement bentonite seal" },
    ],
    yStart: 40,
    yEnd: 180,
  },
  {
    id: "gravel",
    name: "Gravel Pack",
    description: "Graded silica sand surrounds screen — filters fines, maximizes flow.",
    depthRange: "Screened interval",
    color: "hsl(35 35% 70%)",
    spec: [
      { label: "Material", value: "Graded silica sand 2–4 mm" },
      { label: "Thickness", value: "75–100 mm annulus" },
      { label: "Uniformity", value: "Cu < 2.5" },
      { label: "Purpose", value: "Natural filter pack" },
    ],
    yStart: 180,
    yEnd: 280,
  },
  {
    id: "screen",
    name: "Well Screen",
    description: "Slotted pipe admits water — slot size matched to formation.",
    depthRange: "Aquifer zone",
    color: "hsl(190 45% 35%)",
    spec: [
      { label: "Type", value: "Wire-wrap / Louver / Bridge" },
      { label: "Slot", value: "0.5–1.5 mm (matched)" },
      { label: "Open Area", value: "3–5% typical" },
      { label: "Material", value: "304/316 SS or uPVC" },
    ],
    yStart: 280,
    yEnd: 380,
  },
  {
    id: "pump",
    name: "Submersible Pump",
    description: "Multi-stage centrifugal — sized to yield and head curve.",
    depthRange: "Below water table",
    color: "hsl(190 35% 25%)",
    spec: [
      { label: "Type", value: "Multi-stage centrifugal" },
      { label: "Stages", value: "Calculated to duty point" },
      { label: "Motor", value: "Water-filled / Oil-filled" },
      { label: "Control", value: "VSD / Soft start / DOL" },
    ],
    yStart: 380,
    yEnd: 450,
  },
  {
    id: "water",
    name: "Water Table",
    description: "Static water level — determines pump setting depth.",
    depthRange: "Varies by site",
    color: "hsl(190 60% 22%)",
    spec: [
      { label: "Static Level", value: "Site specific (m bgl)" },
      { label: "Drawdown", value: "Tested at safe yield" },
      { label: "Recovery", value: "95% in 24 hrs" },
      { label: "Monitoring", value: "Pressure transducer" },
    ],
    yStart: 450,
    yEnd: 520,
  },
];

export function BoreholeCrossSection() {
  const svgRef = useRef<SVGSVGElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const { registerSection, unregisterSection } = useSectionScroll("about");
  const [activeLayer, setActiveLayer] = useState<string | null>(null);
  const { progress: sectionProgress, isActive } = useSectionScroll("about");
  const [isInView, setIsInView] = useState(false);
  const [scrollProgressValue, setScrollProgressValue] = useState(0);

  // Register section with scroll narrative
  useEffect(() => {
    if (sectionRef.current) {
      registerSection("about", sectionRef.current);
    }
    return () => unregisterSection("about");
  }, [registerSection, unregisterSection]);

  // Sync scroll progress to state for calculations
  useEffect(() => {
    const unsubscribe = sectionProgress.on("change", (v) => {
      setScrollProgressValue(v);
    });
    return unsubscribe;
  }, [sectionProgress]);

  // Intersection observer for scroll-driven reveal
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { threshold: [0, 0.25, 0.5, 0.75, 1] }
    );

    if (svgRef.current) observer.observe(svgRef.current);
    return () => observer.disconnect();
  }, []);

  // Determine which layer is visible based on scroll progress
  const visibleLayers = layers.filter((_, i) => {
    const layerProgress = (i + 1) / layers.length;
    return scrollProgressValue >= layerProgress * 0.6;
  });

  const currentLayer = layers[Math.min(Math.floor(scrollProgressValue * layers.length), layers.length - 1)];

  return (
    <div ref={sectionRef} className="relative" data-section="about">
      {/* SVG Cross-Section */}
      <div className="relative aspect-[1/2.2] max-w-2xl mx-auto" role="img" aria-label="Borehole cross-section diagram showing geological layers and components">
        <svg
          ref={svgRef}
          viewBox="0 0 300 600"
          preserveAspectRatio="xMidYMid meet"
          className="w-full h-full"
          aria-hidden="true"
        >
          <defs>
            {/* Gradients for each layer */}
            {layers.map((layer) => (
              <linearGradient key={layer.id} id={`grad-${layer.id}`} x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor={layer.color} stopOpacity={0.15} />
                <stop offset="100%" stopColor={layer.color} stopOpacity={0.35} />
              </linearGradient>
            ))}
            {/* Water shimmer */}
            <linearGradient id="water-shimmer" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="hsl(190 60% 22%)" stopOpacity={0.4} />
              <stop offset="50%" stopColor="hsl(190 70% 55%)" stopOpacity={0.6} />
              <stop offset="100%" stopColor="hsl(190 60% 22%)" stopOpacity={0.4} />
            </linearGradient>
            {/* Steel casing gradient */}
            <linearGradient id="steel-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="hsl(200 20% 70%)" />
              <stop offset="50%" stopColor="hsl(200 25% 55%)" />
              <stop offset="100%" stopColor="hsl(200 20% 70%)" />
            </linearGradient>
            {/* Pump gradient */}
            <linearGradient id="pump-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="hsl(190 30% 40%)" />
              <stop offset="50%" stopColor="hsl(190 35% 25%)" />
              <stop offset="100%" stopColor="hsl(190 30% 40%)" />
            </linearGradient>
          </defs>

          {/* Background grid */}
          <g className="tech-grid" stroke="hsl(var(--line-hairline))" strokeWidth="0.5">
            {Array.from({ length: 13 }).map((_, i) => (
              <line key={i} x1="40" y1={40 + i * 40} x2="260" y2={40 + i * 40} />
            ))}
            {Array.from({ length: 6 }).map((_, i) => (
              <line key={i} x1={40 + i * 44} y1="40" x2={40 + i * 44} y2="560" />
            ))}
          </g>

          {/* Depth markers on left */}
          <g fontFamily="var(--font-mono)" fontSize="8" fill="hsl(var(--muted-foreground))" textAnchor="end">
            {Array.from({ length: 13 }).map((_, i) => (
              <text key={i} x="36" y={44 + i * 40} dominantBaseline="middle">
                {i * 50}m
              </text>
            ))}
          </g>

          {/* Borehole walls - outer */}
          <path
            d="M90 40 L90 560"
            stroke="hsl(var(--line-faint))"
            strokeWidth="2"
            strokeDasharray="8 4"
            fill="none"
          />
          <path
            d="M210 40 L210 560"
            stroke="hsl(var(--line-faint))"
            strokeWidth="2"
            strokeDasharray="8 4"
            fill="none"
          />

          {/* Layer fills - animated by scroll narrative */}
          {layers.map((layer, index) => {
            const isCurrent = currentLayer?.id === layer.id;
            // Each layer activates at its progress threshold
            const layerStart = index / layers.length;
            const layerEnd = (index + 1) / layers.length;
            const layerProgress = Math.max(0, Math.min(1, (scrollProgressValue - layerStart) / (layerEnd - layerStart)));
            const isVisible = scrollProgressValue >= layerStart * 0.7;
            const delay = index * 0.1;

            return (
              <motion.g
                key={layer.id}
                initial={{ opacity: 0, scaleY: 0, transformOrigin: "top" }}
                animate={{
                  opacity: isVisible ? 1 : 0,
                  scaleY: isVisible ? layerProgress : 0,
                }}
                transition={{
                  delay,
                  duration: 0.6,
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{ transformOrigin: `center ${layer.yStart + 40}px` }}
              >
                {/* Layer fill */}
                <rect
                  x={90}
                  y={layer.yStart + 40}
                  width={120}
                  height={layer.yEnd - layer.yStart}
                  fill={`url(#grad-${layer.id})`}
                  rx={1}
                />

                {/* Layer top border */}
                <line
                  x1={90}
                  y1={layer.yStart + 40}
                  x2={210}
                  y2={layer.yStart + 40}
                  stroke={layer.color}
                  strokeWidth={isCurrent ? 2 : 1.5}
                  strokeOpacity={isCurrent ? 1 : 0.6}
                />

                {/* Special rendering for specific layers */}
                {layer.id === "casing" && (
                  <>
                    {/* Casing walls */}
                    <rect
                      x={90}
                      y={layer.yStart + 40}
                      width={8}
                      height={layer.yEnd - layer.yStart}
                      fill="url(#steel-gradient)"
                      rx={1}
                    />
                    <rect
                      x={202}
                      y={layer.yStart + 40}
                      width={8}
                      height={layer.yEnd - layer.yStart}
                      fill="url(#steel-gradient)"
                      rx={1}
                    />
                    {/* Casing label */}
                    <text
                      x={85}
                      y={layer.yStart + 40 + (layer.yEnd - layer.yStart) / 2}
                      fontFamily="var(--font-mono)"
                      fontSize="9"
                      fill="hsl(var(--muted-foreground))"
                      textAnchor="end"
                      dominantBaseline="middle"
                      transform={`rotate(-90, 85, ${layer.yStart + 40 + (layer.yEnd - layer.yStart) / 2})`}
                    >
                      CASING
                    </text>
                  </>
                )}

                {layer.id === "gravel" && (
                  <>
                    {/* Gravel pack texture - small dots */}
                    <g fill={layer.color} fillOpacity={0.4}>
                      {Array.from({ length: 20 }).map((_, i) => (
                        <circle
                          key={i}
                          cx={105 + (i % 5) * 20}
                          cy={layer.yStart + 50 + Math.floor(i / 5) * 15}
                          r={1.5}
                        />
                      ))}
                    </g>
                    <text
                      x={85}
                      y={layer.yStart + 40 + (layer.yEnd - layer.yStart) / 2}
                      fontFamily="var(--font-mono)"
                      fontSize="9"
                      fill="hsl(var(--muted-foreground))"
                      textAnchor="end"
                      dominantBaseline="middle"
                      transform={`rotate(-90, 85, ${layer.yStart + 40 + (layer.yEnd - layer.yStart) / 2})`}
                    >
                      GRAVEL PACK
                    </text>
                  </>
                )}

                {layer.id === "screen" && (
                  <>
                    {/* Screen slots */}
                    <g stroke={layer.color} strokeWidth={1.5} strokeOpacity={0.8}>
                      {Array.from({ length: 12 }).map((_, i) => (
                        <line
                          key={i}
                          x1={100}
                          y1={layer.yStart + 50 + i * 22}
                          x2={200}
                          y2={layer.yStart + 50 + i * 22}
                        />
                      ))}
                    </g>
                    <text
                      x={85}
                      y={layer.yStart + 40 + (layer.yEnd - layer.yStart) / 2}
                      fontFamily="var(--font-mono)"
                      fontSize="9"
                      fill="hsl(var(--muted-foreground))"
                      textAnchor="end"
                      dominantBaseline="middle"
                      transform={`rotate(-90, 85, ${layer.yStart + 40 + (layer.yEnd - layer.yStart) / 2})`}
                    >
                      WELL SCREEN
                    </text>
                  </>
                )}

                {layer.id === "pump" && (
                  <>
                    {/* Pump body */}
                    <rect
                      x={120}
                      y={layer.yStart + 40}
                      width={60}
                      height={layer.yEnd - layer.yStart}
                      fill="url(#pump-gradient)"
                      rx={2}
                    />
                    {/* Pump stages indicators */}
                    <g stroke="hsl(190 20% 60%)" strokeWidth={1} strokeOpacity={0.5}>
                      {Array.from({ length: 5 }).map((_, i) => (
                        <line
                          key={i}
                          x1={120}
                          y1={layer.yStart + 55 + i * 12}
                          x2={180}
                          y2={layer.yStart + 55 + i * 12}
                        />
                      ))}
                    </g>
                    {/* Motor */}
                    <rect
                      x={130}
                      y={layer.yEnd + 30}
                      width={40}
                      height={25}
                      fill="hsl(190 35% 20%)"
                      rx={1}
                    />
                    <text
                      x={150}
                      y={layer.yEnd + 48}
                      fontFamily="var(--font-mono)"
                      fontSize="8"
                      fill="hsl(var(--muted-foreground))"
                      textAnchor="middle"
                      dominantBaseline="middle"
                    >
                      MOTOR
                    </text>
                    <text
                      x={85}
                      y={layer.yStart + 40 + (layer.yEnd - layer.yStart) / 2}
                      fontFamily="var(--font-mono)"
                      fontSize="9"
                      fill="hsl(var(--muted-foreground))"
                      textAnchor="end"
                      dominantBaseline="middle"
                      transform={`rotate(-90, 85, ${layer.yStart + 40 + (layer.yEnd - layer.yStart) / 2})`}
                    >
                      PUMP
                    </text>
                  </>
                )}

                {layer.id === "water" && (
                  <>
                    {/* Water table line - guard against NaN from scroll progress */}
                    <motion.line
                      x1={90}
                      y1={layer.yStart + 40}
                      x2={210}
                      y2={layer.yStart + 40}
                      stroke="url(#water-shimmer)"
                      strokeWidth={3}
                      fill="none"
                      initial={{ strokeDashoffset: 120 }}
                      animate={{ strokeDashoffset: 0 }}
                      transition={{ duration: 2, ease: "linear", repeat: Infinity }}
                      style={{ strokeDasharray: "120 40", strokeDashoffset: 0 }}
                    />
                    {/* Water fill */}
                    <rect
                      x={90}
                      y={layer.yStart + 40}
                      width={120}
                      height={layer.yEnd - layer.yStart}
                      fill="hsl(190 60% 22%)"
                      fillOpacity={0.15}
                    />
                    {/* Water level label */}
                    <text
                      x={215}
                      y={layer.yStart + 40}
                      fontFamily="var(--font-mono)"
                      fontSize="9"
                      fill="hsl(var(--primary))"
                      textAnchor="start"
                      dominantBaseline="middle"
                    >
                      ◄ Static Water Level
                    </text>
                  </>
                )}
              </motion.g>
            );
          })}

          {/* Active layer highlight */}
          {activeLayer && layers.find(l => l.id === activeLayer) && (
            <motion.g
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              {(() => {
                const layer = layers.find(l => l.id === activeLayer)!;
                return (
                  <g>
                    <rect
                      x={88}
                      y={layer.yStart + 38}
                      width={124}
                      height={layer.yEnd - layer.yStart + 4}
                      fill="none"
                      stroke="hsl(var(--primary))"
                      strokeWidth={2}
                      rx={2}
                      strokeDasharray="8 4"
                    />
                  </g>
                );
              })()}
            </motion.g>
          )}
        </svg>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: isInView ? 1 : 0 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-4 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-step--2 text-muted-foreground font-mono"
        >
          <kbd className="px-2 py-1 bg-card border border-border rounded font-mono text-step--2">Scroll</kbd>
          <span>to explore layers</span>
        </motion.div>
      </div>

      {/* Layer Detail Panel */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.5 }}
        className="mt-12 lg:mt-14 max-w-3xl mx-auto"
      >
        <div className="spec-card p-6 lg:p-8">
          {currentLayer ? (
            <>
              <div className="flex items-start justify-between gap-4 mb-4">
                <div>
                  <h3 className="font-display text-step-2 font-bold text-foreground mb-1">{currentLayer.name}</h3>
                  <div className="flex items-center gap-3 text-step--1 text-muted-foreground font-mono">
                    <span>Depth: <span className="text-foreground">{currentLayer.depthRange}</span></span>
                  </div>
                </div>
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
                  style={{ backgroundColor: currentLayer.color + "20", borderColor: currentLayer.color }}
                >
                  <div className="w-5 h-5 rounded" style={{ backgroundColor: currentLayer.color }} />
                </div>
              </div>

              <p className="text-step-0 text-muted-foreground leading-relaxed mb-5">{currentLayer.description}</p>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-step-0">
                {currentLayer.spec.map((spec) => (
                  <div key={spec.label} className="flex flex-col gap-0.5">
                    <span className="text-step--1 text-muted-foreground font-mono uppercase tracking-wider">{spec.label}</span>
                    <span className="font-medium text-foreground">{spec.value}</span>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div className="text-center py-8 text-muted-foreground">
              <p className="text-step-1 mb-2">Scroll to reveal borehole layers</p>
              <p className="text-step-0">Each layer represents a critical engineering decision</p>
            </div>
          )}
        </div>

        {/* Layer navigation */}
        <div className="mt-8 flex flex-wrap gap-2.5 justify-center" role="tablist" aria-label="Borehole layers">
          {layers.map((layer, index) => (
            <button
              key={layer.id}
              onClick={() => setActiveLayer(activeLayer === layer.id ? null : layer.id)}
              role="tab"
              aria-selected={activeLayer === layer.id}
              aria-controls={`${layer.id}-panel`}
              className={`px-4 py-2 rounded-full text-step--1 font-mono font-medium transition-all duration-200 ${
                activeLayer === layer.id
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground"
              }`}
              style={{ borderColor: layer.color }}
            >
              {layer.name}
            </button>
          ))}
        </div>
      </motion.div>
    </div>
  );
}