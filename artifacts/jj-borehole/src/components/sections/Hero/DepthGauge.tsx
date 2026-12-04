"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { motion } from "framer-motion";

interface DepthGaugeProps {
  className?: string;
  targetDepth?: number;
  currentDepth?: number;
  static?: boolean;
  scrollProgress?: number; // 0-1 scroll progress for scroll-driven animation
}

interface WaterParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  opacity: number;
  life: number;
  maxLife: number;
}

const GAUGE_WIDTH = 120;
const GAUGE_HEIGHT = 400;
const MAX_DEPTH = 300;

function createWaterParticles(): WaterParticle[] {
  const gaugeX = GAUGE_WIDTH / 2 - 24;
  const gaugeW = 48;
  const pumpY = GAUGE_HEIGHT - 60 + 4;

  const newParticles: WaterParticle[] = [];
  // Dramatically increased particle count for more visible water flow
  const particleCount = 8 + Math.floor(Math.random() * 6);

  for (let i = 0; i < particleCount; i++) {
    // Wider spray angle for dramatic effect
    const angle = -Math.PI / 2 + (Math.random() - 0.5) * 1.2;
    const speed = 3 + Math.random() * 5;
    newParticles.push({
      x: gaugeX + gaugeW / 2 + (Math.random() - 0.5) * (gaugeW * 0.8),
      y: pumpY,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      size: 3 + Math.random() * 3,
      opacity: 0.7 + Math.random() * 0.3,
      life: 80 + Math.floor(Math.random() * 60),
      maxLife: 140,
    });
  }

  return newParticles;
}

export function DepthGauge({
  className = "",
  targetDepth = 150,
  currentDepth = 0,
  static: isStatic = false,
  scrollProgress = 0,
}: DepthGaugeProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [animatedDepth, setAnimatedDepth] = useState(0);
  const [pressure, setPressure] = useState(0);
  const [flowRate, setFlowRate] = useState(0);
  const [waterParticles, setWaterParticles] = useState<WaterParticle[]>([]);
  const animationIdRef = useRef<number | undefined>(undefined);
  const startTimeRef = useRef<number | undefined>(undefined);
  const lastScrollProgressRef = useRef(0);
  const isScrollDrivenRef = useRef(false);

  const spawnWaterParticles = useCallback(() => {
    const newParticles = createWaterParticles();
    setWaterParticles(prev => [...prev, ...newParticles].slice(-100));
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { alpha: true, desynchronized: true });
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    canvas.width = GAUGE_WIDTH * dpr;
    canvas.height = GAUGE_HEIGHT * dpr;
    canvas.style.width = `${GAUGE_WIDTH}px`;
    canvas.style.height = `${GAUGE_HEIGHT}px`;
    ctx.scale(dpr, dpr);

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Check if we're in a scroll-driven context (scrollProgress is being used)
    const isScrollDriven = typeof scrollProgress === "number" && scrollProgress > 0;
    isScrollDrivenRef.current = isScrollDriven;

    if (prefersReduced || isStatic) {
      setAnimatedDepth(targetDepth);
      setPressure((targetDepth / 10) * 1.02);
      setFlowRate(Math.max(5, targetDepth * 0.8 + Math.random() * 10));
      for (let i = 0; i < 5; i++) {
        spawnWaterParticles();
      }
      draw(0);
      return;
    }

    // For scroll-driven: start with initial state, then update on scroll
    if (isScrollDriven) {
      // Initialize with scroll progress
      const depth = targetDepth * easeOutCubic(Math.min(scrollProgress, 1));
      setAnimatedDepth(depth);
      setPressure((depth / 10) * 1.02 + Math.sin(scrollProgress * 8) * 0.05);
      const newFlowRate = Math.max(5, depth * 0.8 + Math.sin(scrollProgress * 12) * 3);
      setFlowRate(newFlowRate);

      // Spawn initial particles
      for (let i = 0; i < 8; i++) {
        spawnWaterParticles();
      }

      draw(scrollProgress);
    } else {
      // Time-based animation (fallback)
      startTimeRef.current = performance.now();

      const animate = (timestamp: number) => {
        const elapsed = (timestamp - (startTimeRef.current || timestamp)) / 1000;
        const duration = 2.5;

        if (elapsed < duration) {
          const progress = easeOutCubic(Math.min(elapsed / duration, 1));
          const depth = targetDepth * progress;
          setAnimatedDepth(depth);
          setPressure((depth / 10) * 1.02 + Math.sin(elapsed * 8) * 0.05);
          const newFlowRate = Math.max(5, depth * 0.8 + Math.sin(elapsed * 12) * 3);
          setFlowRate(newFlowRate);

          // Spawn water particles during animation
          if (Math.random() < 0.2) {
            spawnWaterParticles();
          }

          // Update particles
          setWaterParticles(prev => {
            const updated = prev.map(p => ({
              ...p,
              x: p.x + p.vx,
              y: p.y + p.vy,
              vy: p.vy - 0.02,
              life: p.life - 1,
              opacity: p.opacity * 0.98
            })).filter(p => p.life > 0 && p.opacity > 0.02);
            return updated;
          });

          draw(elapsed);
          animationIdRef.current = requestAnimationFrame(animate);
        } else {
          setAnimatedDepth(targetDepth);
          setPressure((targetDepth / 10) * 1.02);
          setFlowRate(Math.max(5, targetDepth * 0.8 + Math.random() * 10));
          draw(elapsed);
          // Subtle idle animation
          idleAnimate();
        }
      };

      const idleAnimate = () => {
        let idleTime = 0;
        const idle = (ts: number) => {
          idleTime = (ts - (startTimeRef.current || ts)) / 1000;
          const pressureVariation = Math.sin(idleTime * 2) * 0.03;
          const flowVariation = Math.sin(idleTime * 3.7) * 1.5;
          setPressure((targetDepth / 10) * 1.02 + pressureVariation);
          setFlowRate(Math.max(5, targetDepth * 0.8 + flowVariation));

          // Spawn water particles from pump
          if (Math.random() < 0.3) {
            spawnWaterParticles();
          }

          // Update particles
          setWaterParticles(prev => {
            const updated = prev.map(p => ({
              ...p,
              x: p.x + p.vx,
              y: p.y + p.vy,
              vy: p.vy - 0.02, // gravity
              life: p.life - 1,
              opacity: p.opacity * 0.98
            })).filter(p => p.life > 0 && p.opacity > 0.02);
            return updated;
          });

          draw(idleTime);
          animationIdRef.current = requestAnimationFrame(idle);
        };
        animationIdRef.current = requestAnimationFrame(idle);
      };

      animate(performance.now());
    }

    return () => {
      if (animationIdRef.current) cancelAnimationFrame(animationIdRef.current);
    };
  }, [targetDepth, isStatic]);

  // Handle scroll-driven updates
  useEffect(() => {
    if (!isScrollDrivenRef.current) return;

    const clampedProgress = Math.min(1, Math.max(0, scrollProgress));
    const progress = easeOutCubic(clampedProgress);
    const depth = targetDepth * progress;

    setAnimatedDepth(depth);
    setPressure((depth / 10) * 1.02 + Math.sin(clampedProgress * 8) * 0.05);
    setFlowRate(Math.max(5, depth * 0.8 + Math.sin(clampedProgress * 12) * 3));

    // Spawn water particles based on scroll velocity
    const velocity = Math.abs(clampedProgress - lastScrollProgressRef.current);
    if (velocity > 0.001 && Math.random() < velocity * 50) {
      spawnWaterParticles();
    }

    // Update particles
    setWaterParticles(prev => {
      const updated = prev.map(p => ({
        ...p,
        x: p.x + p.vx,
        y: p.y + p.vy,
        vy: p.vy - 0.02,
        life: p.life - 1,
        opacity: p.opacity * 0.98
      })).filter(p => p.life > 0 && p.opacity > 0.02);
      return updated;
    });

    lastScrollProgressRef.current = clampedProgress;
    draw(clampedProgress);
  }, [scrollProgress, targetDepth]);

  const draw = (elapsed: number = 0) => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!ctx || !canvas) return;

    const w = GAUGE_WIDTH;
    const h = GAUGE_HEIGHT;
    ctx.clearRect(0, 0, w, h);

    // Colors (CSS variables resolved via getComputedStyle)
    const style = getComputedStyle(document.documentElement);
    const primary = style.getPropertyValue("--primary").trim() || "190 60% 22%";
    const primaryLight = style.getPropertyValue("--primary-border").trim() || "190 50% 35%";
    const secondary = style.getPropertyValue("--secondary").trim() || "28 35% 42%";
    const border = style.getPropertyValue("--border").trim() || "190 15% 88%";
    const bg = style.getPropertyValue("--background").trim() || "45 15% 97%";
    const fg = style.getPropertyValue("--foreground").trim() || "190 25% 10%";

    const primaryColor = `hsl(${primary})`;
    const primaryLightColor = `hsl(${primaryLight})`;
    const secondaryColor = `hsl(${secondary})`;
    const borderColor = `hsl(${border})`;
    const bgColor = `hsl(${bg})`;
    const fgColor = `hsl(${fg})`;

    const fillHeight = (animatedDepth / MAX_DEPTH) * (h - 60);
    const gaugeX = w / 2 - 24;
    const gaugeY = 30;
    const gaugeW = 48;
    const gaugeH = h - 60;

    // Background casing
    ctx.fillStyle = `hsl(0 0% 85%)`;
    ctx.fillRect(gaugeX - 4, gaugeY - 4, gaugeW + 8, gaugeH + 8);

    // Casing shadow
    const casingGrad = ctx.createLinearGradient(gaugeX - 4, 0, gaugeX + gaugeW + 4, 0);
    casingGrad.addColorStop(0, "hsl(0 0% 70%)");
    casingGrad.addColorStop(0.5, "hsl(0 0% 88%)");
    casingGrad.addColorStop(1, "hsl(0 0% 70%)");
    ctx.fillStyle = casingGrad;
    ctx.fillRect(gaugeX - 4, gaugeY - 4, 4, gaugeH + 8);
    ctx.fillRect(gaugeX + gaugeW, gaugeY - 4, 4, gaugeH + 8);

    // Water column
    const waterGrad = ctx.createLinearGradient(0, gaugeY + gaugeH, 0, gaugeY + gaugeH - fillHeight);
    waterGrad.addColorStop(0, primaryColor);
    waterGrad.addColorStop(0.5, primaryLightColor);
    waterGrad.addColorStop(1, `hsl(${primary} / 0.7)`);
    ctx.fillStyle = waterGrad;
    ctx.fillRect(gaugeX, gaugeY + gaugeH - fillHeight, gaugeW, fillHeight);

    // Water surface reflection
    ctx.fillStyle = `hsl(${primary} / 0.3)`;
    ctx.fillRect(gaugeX + 4, gaugeY + gaugeH - fillHeight, gaugeW - 8, 4);

    // Bubbles
    ctx.fillStyle = `hsl(${primary} / 0.4)`;
    for (let i = 0; i < 8; i++) {
      const bx = gaugeX + 8 + (i % 3) * 10;
      const by = gaugeY + gaugeH - fillHeight + 20 + (i * 35) % (fillHeight - 20);
      const br = 1.5 + Math.sin(Date.now() / 300 + i) * 0.5;
      if (by > gaugeY && by < gaugeY + gaugeH) {
        ctx.beginPath();
        ctx.arc(bx, by, br, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Depth markers
    ctx.strokeStyle = `hsl(${border} / 0.5)`;
    ctx.lineWidth = 1;
    ctx.font = "10px 'JetBrains Mono', monospace";
    ctx.fillStyle = `hsl(${fg} / 0.5)`;
    ctx.textAlign = "right";

    for (let m = 0; m <= MAX_DEPTH; m += 25) {
      const my = gaugeY + gaugeH - (m / MAX_DEPTH) * gaugeH;
      if (m % 50 === 0) {
        ctx.beginPath();
        ctx.moveTo(gaugeX - 12, my);
        ctx.lineTo(gaugeX, my);
        ctx.stroke();
        ctx.fillText(`${m}m`, gaugeX - 16, my + 3);
      } else {
        ctx.beginPath();
        ctx.moveTo(gaugeX - 6, my);
        ctx.lineTo(gaugeX, my);
        ctx.stroke();
      }
    }

    // Target depth indicator
    const targetY = gaugeY + gaugeH - (targetDepth / MAX_DEPTH) * gaugeH;
    ctx.strokeStyle = secondaryColor;
    ctx.lineWidth = 2;
    ctx.setLineDash([6, 4]);
    ctx.beginPath();
    ctx.moveTo(gaugeX + gaugeW, targetY);
    ctx.lineTo(gaugeX + gaugeW + 20, targetY);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle = secondaryColor;
    ctx.font = "bold 10px 'JetBrains Mono', monospace";
    ctx.textAlign = "left";
    ctx.fillText(`TARGET ${targetDepth}m`, gaugeX + gaugeW + 24, targetY + 3);

    // Current depth marker (animated)
    const currentY = gaugeY + gaugeH - (animatedDepth / MAX_DEPTH) * gaugeH;
    ctx.fillStyle = primaryColor;
    ctx.beginPath();
    ctx.moveTo(gaugeX - 18, currentY);
    ctx.lineTo(gaugeX - 6, currentY - 6);
    ctx.lineTo(gaugeX - 6, currentY + 6);
    ctx.closePath();
    ctx.fill();

    ctx.font = "bold 11px 'JetBrains Mono', monospace";
    ctx.textAlign = "right";
    ctx.fillText(`${animatedDepth.toFixed(0)}m`, gaugeX - 22, currentY + 4);

    // Pump housing at bottom
    const pumpY = gaugeY + gaugeH + 4;
    ctx.fillStyle = `hsl(0 0% 30%)`;
    ctx.fillRect(gaugeX - 2, pumpY, gaugeW + 4, 24);

    // Pump outlet - water flowing out
    drawWaterFlow(ctx, gaugeX, gaugeW, pumpY, primaryColor, primaryLightColor, waterParticles, flowRate, elapsed);

    // Pump label
    ctx.fillStyle = `hsl(${fg} / 0.6)`;
    ctx.font = "9px 'JetBrains Mono', monospace";
    ctx.textAlign = "center";
    ctx.fillText("PUMP", w / 2, pumpY + 16);

    // Pressure gauge (right side)
    drawPressureGauge(ctx, w - 50, 40, 36, pressure, primaryColor, fgColor);
    // Flow gauge (right side, lower)
    drawFlowGauge(ctx, w - 50, 120, 36, flowRate, secondaryColor, fgColor);
  };

  const drawWaterFlow = (
    ctx: CanvasRenderingContext2D,
    gaugeX: number,
    gaugeW: number,
    pumpY: number,
    primaryColor: string,
    primaryLightColor: string,
    particles: WaterParticle[],
    flowRate: number,
    elapsed: number
  ) => {
    const primaryHSL = primaryColor.replace('hsl(', '').replace(')', '');
    const centerX = gaugeX + gaugeW / 2;
    const outletY = pumpY;
    const outletW = gaugeW * 0.5;
    const time = elapsed || Date.now() / 1000;

    // === DRAMATIC WATER STREAM ===
    // Main water stream with dynamic wave animation - LONGER and more visible
    const streamGrad = ctx.createLinearGradient(centerX, outletY, centerX + 120, outletY);
    streamGrad.addColorStop(0, primaryColor);
    streamGrad.addColorStop(0.2, primaryLightColor);
    streamGrad.addColorStop(0.5, `hsl(${primaryHSL} / 0.4)`);
    streamGrad.addColorStop(0.8, `hsl(${primaryHSL} / 0.15)`);
    streamGrad.addColorStop(1, `hsl(${primaryHSL} / 0)`);

    // Main water stream - THICKER with animated wave
    const waveAmplitude = 6 + Math.sin(time * 5) * 2;
    const waveOffset = Math.sin(time * 7) * 3;

    ctx.fillStyle = streamGrad;
    ctx.beginPath();
    ctx.moveTo(centerX - outletW / 2, outletY);
    // Top curve with dynamic wave
    for (let x = 0; x <= 120; x += 2) {
      const progress = x / 120;
      const wave = Math.sin(progress * Math.PI * 2.5 + time * 3.5) * waveAmplitude * (1 - progress * 0.4);
      const y = outletY + wave + waveOffset;
      ctx.lineTo(centerX + x, y);
    }
    // Bottom curve with dynamic wave
    for (let x = 120; x >= 0; x -= 2) {
      const progress = x / 120;
      const wave = Math.sin(progress * Math.PI * 2.5 + time * 3.5 + 0.8) * waveAmplitude * (1 - progress * 0.4);
      const y = outletY + 8 + wave + waveOffset;
      ctx.lineTo(centerX + x, y);
    }
    ctx.closePath();
    ctx.fill();

    // Stream highlight (inner reflection) - BRIGHTER
    const highlightGrad = ctx.createLinearGradient(centerX, outletY + 1, centerX + 100, outletY + 1);
    highlightGrad.addColorStop(0, `hsl(${primaryHSL} / 0.7)`);
    highlightGrad.addColorStop(0.3, `hsl(${primaryHSL} / 0.35)`);
    highlightGrad.addColorStop(0.7, `hsl(${primaryHSL} / 0.1)`);
    highlightGrad.addColorStop(1, `hsl(${primaryHSL} / 0)`);

    ctx.fillStyle = highlightGrad;
    ctx.beginPath();
    ctx.moveTo(centerX - outletW / 2 + 2, outletY + 2);
    for (let x = 0; x <= 100; x += 2) {
      const progress = x / 100;
      const wave = Math.sin(progress * Math.PI * 2.5 + time * 3.5 + 0.3) * (waveAmplitude * 0.4) * (1 - progress * 0.3);
      ctx.lineTo(centerX + x + 2, outletY + 2 + wave);
    }
    for (let x = 100; x >= 0; x -= 2) {
      const progress = x / 100;
      const wave = Math.sin(progress * Math.PI * 2.5 + time * 3.5 + 1.0) * (waveAmplitude * 0.4) * (1 - progress * 0.3);
      ctx.lineTo(centerX + x + 2, outletY + 5 + wave);
    }
    ctx.closePath();
    ctx.fill();

    // === TURBULENT FOAM & AERATION ===
    // Heavy foam at pump outlet
    ctx.fillStyle = `hsl(${primaryHSL} / 0.4)`;
    for (let i = 0; i < 12; i++) {
      const foamX = centerX + 2 + i * 8 + Math.sin(time * 15 + i) * 4;
      const foamY = outletY + 1 + Math.sin(time * 12 + i * 1.2) * 4;
      const foamSize = 2 + Math.sin(time * 18 + i) * 1.5;
      ctx.beginPath();
      ctx.arc(foamX, foamY, foamSize, 0, Math.PI * 2);
      ctx.fill();
    }

    // Mid-stream foam clusters
    for (let cluster = 0; cluster < 3; cluster++) {
      const clusterX = centerX + 30 + cluster * 30;
      for (let i = 0; i < 5; i++) {
        const foamX = clusterX + (i - 2) * 4 + Math.sin(time * 10 + cluster * 2 + i) * 3;
        const foamY = outletY + 2 + Math.sin(time * 8 + cluster * 1.5 + i) * 3;
        const foamSize = 1.5 + Math.sin(time * 14 + i) * 1;
        ctx.fillStyle = `hsl(${primaryHSL} / ${0.25 + Math.random() * 0.15})`;
        ctx.beginPath();
        ctx.arc(foamX, foamY, foamSize, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // === ANIMATED WATER PARTICLES SPRAYING OUT ===
    particles.forEach(particle => {
      const alpha = particle.opacity;
      ctx.globalAlpha = alpha;
      const particleGrad = ctx.createRadialGradient(
        particle.x, particle.y, 0,
        particle.x, particle.y, particle.size
      );
      particleGrad.addColorStop(0, `hsl(${primaryHSL} / ${alpha})`);
      particleGrad.addColorStop(0.5, `hsl(${primaryHSL} / ${alpha * 0.5})`);
      particleGrad.addColorStop(1, `hsl(${primaryHSL} / 0)`);
      ctx.fillStyle = particleGrad;
      ctx.beginPath();
      ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.globalAlpha = 1;

    // === DRAMATIC DROPLET SPLASHES AT END OF STREAM ===
    const splashCount = Math.min(5 + Math.floor(flowRate / 20), 10);
    for (let i = 0; i < splashCount; i++) {
      const phase = time * 4 + i * 0.9;
      const splashX = centerX + 80 + Math.sin(phase) * 18 + i * 3;
      const splashY = outletY + 4 + Math.cos(phase * 1.5) * 8 - Math.abs(Math.sin(phase)) * 12;
      const splashSize = 3 + Math.sin(time * 10 + i) * 2;
      const splashAlpha = 0.5 + Math.sin(phase * 2.5) * 0.3;

      // Main splash droplet
      ctx.fillStyle = `hsl(${primaryHSL} / ${splashAlpha})`;
      ctx.beginPath();
      ctx.arc(splashX, splashY, splashSize, 0, Math.PI * 2);
      ctx.fill();

      // Droplet trails (secondary droplets)
      if (Math.sin(phase) > 0.3) {
        for (let t = 1; t <= 3; t++) {
          ctx.fillStyle = `hsl(${primaryHSL} / ${splashAlpha * 0.4})`;
          ctx.beginPath();
          ctx.arc(splashX - t * 4, splashY + t * 2, splashSize * (0.7 - t * 0.15), 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }

    // === EXPANSIVE MIST/SPRAY CLOUD AT IMPACT ZONE ===
    // Large mist cloud
    const mistGrad = ctx.createRadialGradient(
      centerX + 100, outletY, 0,
      centerX + 100, outletY, 45
    );
    mistGrad.addColorStop(0, `hsl(${primaryHSL} / 0.25)`);
    mistGrad.addColorStop(0.4, `hsl(${primaryHSL} / 0.1)`);
    mistGrad.addColorStop(1, `hsl(${primaryHSL} / 0)`);
    ctx.fillStyle = mistGrad;
    ctx.beginPath();
    ctx.ellipse(centerX + 100, outletY, 50, 22, 0, 0, Math.PI * 2);
    ctx.fill();

    // Secondary mist puff (oscillating)
    const mist2Grad = ctx.createRadialGradient(
      centerX + 120 + Math.sin(time * 2) * 10, outletY + Math.cos(time * 1.7) * 5, 0,
      centerX + 120 + Math.sin(time * 2) * 10, outletY + Math.cos(time * 1.7) * 5, 30
    );
    mist2Grad.addColorStop(0, `hsl(${primaryHSL} / 0.18)`);
    mist2Grad.addColorStop(1, `hsl(${primaryHSL} / 0)`);
    ctx.fillStyle = mist2Grad;
    ctx.beginPath();
    ctx.ellipse(centerX + 120 + Math.sin(time * 2) * 10, outletY + Math.cos(time * 1.7) * 5, 35, 15, 0, 0, Math.PI * 2);
    ctx.fill();

    // === PUMP OUTLET GLOW ===
    // Bright glow at pump outlet
    const outletGlow = ctx.createRadialGradient(
      centerX, outletY, 0,
      centerX, outletY, 15
    );
    outletGlow.addColorStop(0, `hsl(${primaryHSL} / 0.4)`);
    outletGlow.addColorStop(0.5, `hsl(${primaryHSL} / 0.15)`);
    outletGlow.addColorStop(1, `hsl(${primaryHSL} / 0)`);
    ctx.fillStyle = outletGlow;
    ctx.beginPath();
    ctx.ellipse(centerX, outletY, 18, 10, 0, 0, Math.PI * 2);
    ctx.fill();
  };

  const drawPressureGauge = (
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    r: number,
    value: number,
    accent: string,
    textColor: string
  ) => {
    const maxPressure = 35;
    const angle = -Math.PI * 0.75 + (value / maxPressure) * Math.PI * 1.5;

    // Background arc
    ctx.strokeStyle = `hsl(var(--border) / 0.3)`;
    ctx.lineWidth = 4;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.arc(x, y, r, -Math.PI * 0.75, Math.PI * 0.75);
    ctx.stroke();

    // Value arc
    ctx.strokeStyle = accent;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(x, y, r, -Math.PI * 0.75, angle);
    ctx.stroke();

    // Center
    ctx.fillStyle = accent;
    ctx.beginPath();
    ctx.arc(x, y, 8, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = `hsl(var(--primary-foreground))`;
    ctx.beginPath();
    ctx.arc(x, y, 4, 0, Math.PI * 2);
    ctx.fill();

    // Needle
    ctx.strokeStyle = `hsl(var(--foreground))`;
    ctx.lineWidth = 2;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(
      x + Math.cos(angle) * (r - 6),
      y + Math.sin(angle) * (r - 6)
    );
    ctx.stroke();

    // Label
    ctx.fillStyle = textColor;
    ctx.font = "9px 'JetBrains Mono', monospace";
    ctx.textAlign = "center";
    ctx.fillText("BAR", x, y + r + 16);
    ctx.font = "bold 11px 'JetBrains Mono', monospace";
    ctx.fillText(value.toFixed(1), x, y + r + 28);
  };

  const drawFlowGauge = (
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    r: number,
    value: number,
    accent: string,
    textColor: string
  ) => {
    const maxFlow = 200;
    const angle = -Math.PI * 0.75 + (Math.min(value, maxFlow) / maxFlow) * Math.PI * 1.5;

    ctx.strokeStyle = `hsl(var(--border) / 0.3)`;
    ctx.lineWidth = 4;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.arc(x, y, r, -Math.PI * 0.75, Math.PI * 0.75);
    ctx.stroke();

    ctx.strokeStyle = accent;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(x, y, r, -Math.PI * 0.75, angle);
    ctx.stroke();

    ctx.fillStyle = accent;
    ctx.beginPath();
    ctx.arc(x, y, 8, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = `hsl(var(--secondary-foreground))`;
    ctx.beginPath();
    ctx.arc(x, y, 4, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = `hsl(var(--foreground))`;
    ctx.lineWidth = 2;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(
      x + Math.cos(angle) * (r - 6),
      y + Math.sin(angle) * (r - 6)
    );
    ctx.stroke();

    ctx.fillStyle = textColor;
    ctx.font = "9px 'JetBrains Mono', monospace";
    ctx.textAlign = "center";
    ctx.fillText("L/min", x, y + r + 16);
    ctx.font = "bold 11px 'JetBrains Mono', monospace";
    ctx.fillText(Math.round(value).toString(), x, y + r + 28);
  };

  return (
    <motion.div
      className={`relative ${className}`}
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      style={{ width: 120, height: 400 }}
    >
      <canvas
        ref={canvasRef}
        width={120}
        height={400}
        aria-label={`Borehole depth gauge showing ${animatedDepth.toFixed(0)} meters of ${targetDepth}m target`}
        role="img"
      />
    </motion.div>
  );
}

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}