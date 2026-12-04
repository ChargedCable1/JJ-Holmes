"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronRight, Calendar, Clock, MapPin, Droplets, Wrench, Sun, FlaskConical, ExternalLink } from "lucide-react";
import { useSectionScroll } from "@/hooks/useScrollNarrative";
import { useRef, useEffect } from "react";

interface Article {
  id: string;
  category: string;
  title: string;
  excerpt: string;
  author: string;
  date: string;
  readTime: string;
  tags: string[];
  depth?: string;
  yield?: string;
  image: string;
}

const articles: Article[] = [
  {
    id: "aquifer-testing-methods",
    category: "Testing",
    title: "Step-Drawdown vs Constant Rate: Which Yield Test Does Your Borehole Need?",
    excerpt: "A technical comparison of SABS-compliant yield testing methods. When to use step-drawdown, when constant rate suffices, and how to interpret the Jacob straight-line method for transmissivity.",
    author: "J. Holmes, Pr.Eng",
    date: "2024-06-15",
    readTime: "12 min",
    tags: ["SANS 10299", "Aquifer Parameters", "Transmissivity"],
    depth: "N/A",
    yield: "N/A",
    image: "📊",
  },
  {
    id: "solar-pump-sizing-guide",
    category: "Solar",
    title: "Sizing Solar Pump Arrays: MPPT Voltage Windows and the Pump Curve Intersection",
    excerpt: "Why your 5kW array might only deliver 3kW to the pump. Understanding Vmp, Voc, and the critical intersection of solar I-V curve with pump power curve. Includes Lorentz PSk / Grundfos SQFlex sizing worksheet.",
    author: "S. van der Merwe, M.Eng",
    date: "2024-05-28",
    readTime: "15 min",
    tags: ["MPPT", "Pump Curve", "Array Sizing"],
    depth: "10–200m",
    yield: "Variable",
    image: "☀️",
  },
  {
    id: "dolomite-drilling-risks",
    category: "Drilling",
    title: "Drilling in Dolomite: Cavity Detection, Grouting Strategies, and Casing Design",
    excerpt: "Gauteng's dolomitic terrain presents unique risks. Geophysical cavity detection (microgravity, ERT), cement grout mix designs for void filling, and why steel casing with centralizers is non-negotiable below 100m.",
    author: "J. Holmes, Pr.Eng",
    date: "2024-04-10",
    readTime: "18 min",
    tags: ["Dolomite", "Cavity Risk", "Grouting"],
    depth: "60–300m",
    yield: "Variable",
    image: "🪨",
  },
  {
    id: "vsd-energy-savings",
    category: "Pumps",
    title: "Measured VSD Energy Savings: 18 Months of Telemetry Data from 47 Installations",
    excerpt: "Real-world data from our SCADA-monitored sites. Average 31% energy reduction vs DOL. Break-even at 14 months. Includes pump affinity law deviations at low speed and harmonic mitigation lessons learned.",
    author: "M. Ndlovu, B.Eng",
    date: "2024-03-22",
    readTime: "10 min",
    tags: ["VSD", "Energy Audit", "Telemetry"],
    depth: "N/A",
    yield: "N/A",
    image: "📈",
  },
  {
    id: "iron-manganese-treatment",
    category: "Water Quality",
    title: "Iron & Manganese Removal: Oxidation Kinetics, Filter Media Selection, and Backwash Design",
    excerpt: "Why simple aeration fails above 5mg/L Fe. Catalytic media (MnO2, Birm, Greensand Plus) compared. Contact time calculations. Backwash flow rates for South African media. Commissioning checklist.",
    author: "L. Pretorius, Pr.Sci.Nat",
    date: "2024-02-18",
    readTime: "14 min",
    tags: ["SABS 241", "Oxidation", "Filter Design"],
    depth: "N/A",
    yield: "N/A",
    image: "🧪",
  },
  {
    id: "borehole-rehabilitation-roi",
    category: "Maintenance",
    title: "Borehole Rehabilitation ROI: When to Clean, When to Re-drill, When to Walk Away",
    excerpt: "Decision framework based on 200+ rehabilitation jobs. Specific capacity recovery thresholds. Chemical vs mechanical cleaning economics. The 60% rule: if post-rehab yield <60% of original, re-drill.",
    author: "J. Holmes, Pr.Eng",
    date: "2024-01-30",
    readTime: "11 min",
    tags: ["Rehabilitation", "Specific Capacity", "Economics"],
    depth: "Variable",
    yield: "Variable",
    image: "🔧",
  },
];

const categories = ["All", "Testing", "Solar", "Drilling", "Pumps", "Water Quality", "Maintenance"];

export function TechnicalArticles() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { registerSection, unregisterSection } = useSectionScroll("blog");
  const { progress: sectionProgress, isActive } = useSectionScroll("blog");
  const [activeCategory, setActiveCategory] = useState("All");
  const [scrollProgressValue, setScrollProgressValue] = useState(0);

  useEffect(() => {
    if (sectionRef.current) {
      registerSection("blog", sectionRef.current);
    }
    return () => unregisterSection("blog");
  }, [registerSection, unregisterSection]);

  // Sync scroll progress to state for calculations
  useEffect(() => {
    const unsubscribe = sectionProgress.on("change", (v) => {
      setScrollProgressValue(v);
    });
    return unsubscribe;
  }, [sectionProgress]);

  const filteredArticles = articles.filter((article) =>
    activeCategory === "All" || article.category === activeCategory
  );

  // Journal page turn progress - pages turn in 3D as section progresses
  const pageTurnProgress = filteredArticles.map((_, index) => {
    const pageStart = index / filteredArticles.length * 0.8;
    const pageEnd = pageStart + 0.25;
    return Math.max(0, Math.min(1, (scrollProgressValue - pageStart) / (pageEnd - pageStart)));
  });

  return (
    <section
      ref={sectionRef}
      id="blog"
      className="section-py bg-background relative overflow-hidden"
      aria-labelledby="blog-heading"
      data-section="blog"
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
            Technical Articles
          </span>
          <h2 id="blog-heading" className="section-header-title">
            Engineering insights —{" "}
            <span className="gradient-text">from the field</span>
          </h2>
          <p className="section-header-desc">
            Peer-reviewed technical papers, sizing guides, and field data analyses. Written by our engineers for engineers, drillers, and technical decision-makers.
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="flex flex-wrap gap-2 justify-center mb-xl"
          role="tablist"
          aria-label="Filter articles by category"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              role="tab"
              aria-selected={activeCategory === cat}
              className={`px-4 py-1.5 rounded-full text-step--1 font-mono font-medium transition-all duration-200 ${
                activeCategory === cat
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground"
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Articles Grid */}
        <div className="section-grid section-grid-3 perspective-[1000px]">
          {filteredArticles.map((article, index) => {
            const turnProgress = pageTurnProgress[index];
            return (
              <motion.article
                key={article.id}
                initial={{ opacity: 0, rotateY: 30, x: 50 }}
                animate={{
                  opacity: 1,
                  rotateY: 0,
                  x: 0,
                }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.1 + index * 0.08 }}
                className="spec-card p-5 lg:p-6 relative overflow-hidden group flex flex-col transform-gpu"
                style={{
                  borderLeft: `3px solid ${categoryColors[article.category]}`,
                  transformStyle: "preserve-3d",
                  transformOrigin: "left center",
                  transform: `rotateY(${turnProgress * -15}deg)`,
                }}
              >
              {/* Header */}
              <div className="flex items-start justify-between gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                  style={{ backgroundColor: categoryColors[article.category] + "15" }}>
                  <ArticleIcon category={article.category} className="w-6 h-6" style={{ color: categoryColors[article.category] }} />
                </div>
                <span className="badge badge-primary shrink-0">{article.category}</span>
              </div>

              {/* Title */}
              <h3 className="font-display text-step-1 font-bold text-foreground mb-3 leading-snug group-hover:text-primary transition-colors">
                {article.title}
              </h3>

              {/* Excerpt */}
              <p className="text-step-0 text-muted-foreground leading-relaxed mb-4 flex-1">
                {article.excerpt}
              </p>

              {/* Meta */}
              <div className="flex flex-wrap items-center gap-4 lg:gap-5 text-step--1 text-muted-foreground font-mono mb-4 lg:mb-5">
                <span className="flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5" />
                  {formatDate(article.date)}
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5" />
                  {article.readTime}
                </span>
                {article.depth && article.yield && (
                  <>
                    <span className="flex items-center gap-1.5">
                      <Droplets className="w-3.5 h-3.5" />
                      {article.depth}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Droplets className="w-3.5 h-3.5" />
                      {article.yield}
                    </span>
                  </>
                )}
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-1.5 lg:gap-2 mb-4 lg:mb-5">
                {article.tags.map((tag, i) => (
                  <span key={i} className="badge badge-secondary text-step--2">{tag}</span>
                ))}
              </div>

              {/* Author & Read Link */}
              <div className="flex items-center justify-between pt-4 lg:pt-5 border-t border-border">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center">
                    <span className="text-step-0 font-bold text-primary">
                      {article.author.split(" ").map(n => n[0]).join("")}
                    </span>
                  </div>
                  <span className="text-step--1 text-muted-foreground font-medium">{article.author}</span>
                </div>
                <a
                  href="#quote"
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById("quote")?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="btn-ghost text-step-0 gap-1"
                >
                  Get Full Briefing
                  <ChevronRight className="w-4 h-4" />
                </a>
              </div>
            </motion.article>
          );
        })}
        </div>

        {filteredArticles.length === 0 && (
          <div className="text-center py-12 text-muted-foreground">
            <span className="text-4xl mb-4 block">📄</span>
            <p className="text-step-1">No articles in this category</p>
          </div>
        )}

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="section-cta"
        >
          <p className="text-muted-foreground mb-4">Subscribe to receive technical briefings directly</p>
          <a
            href="https://wa.me/27697823969?text=Hi%20JJ%20Holmes%2C%20please%20add%20me%20to%20the%20technical%20briefings%20list."
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary gap-2"
          >
            Subscribe via WhatsApp
            <ExternalLink className="w-5 h-5" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}

function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  return date.toLocaleDateString("en-ZA", { year: "numeric", month: "short", day: "numeric" });
}

const categoryColors: Record<string, string> = {
  "Testing": "hsl(190 45% 35%)",
  "Solar": "hsl(45 85% 50%)",
  "Drilling": "hsl(190 60% 22%)",
  "Pumps": "hsl(200 35% 42%)",
  "Water Quality": "hsl(190 35% 25%)",
  "Maintenance": "hsl(28 45% 38%)",
};

// Technical icon illustrations for each article category
function ArticleIcon({ category, className, style }: { category: string; className?: string; style?: React.CSSProperties }) {
  const icons: Record<string, React.ReactNode> = {
    "Testing": (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className={className} style={style}>
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
        <path d="M17 3h.01" />
        <path d="M7 3h.01" />
        <path d="M3 15h.01" />
        <path d="M12 9v6" />
        <path d="M12 3v4" />
      </svg>
    ),
    "Solar": (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className={className} style={style}>
        <circle cx="12" cy="12" r="5" />
        <path d="M12 1v2" />
        <path d="M12 21v2" />
        <path d="M4.22 4.22l1.42 1.42" />
        <path d="M18.36 18.36l1.42 1.42" />
        <path d="M1 12h2" />
        <path d="M21 12h2" />
        <path d="M4.22 19.78l1.42-1.42" />
        <path d="M18.36 5.64l1.42-1.42" />
      </svg>
    ),
    "Drilling": (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className={className} style={style}>
        <path d="M12 2v20" />
        <path d="M17 5H7" />
      </svg>
    ),
    "Pumps": (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className={className} style={style}>
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
      </svg>
    ),
    "Water Quality": (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className={className} style={style}>
        <path d="M6 2a6 6 0 0 0-6 6v10a6 6 0 0 0 6 6h12a6 6 0 0 0 6-6V8a6 6 0 0 0-6-6z" />
        <path d="M12 4v4" />
        <path d="M12 16h.01" />
      </svg>
    ),
    "Maintenance": (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className={className} style={style}>
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
      </svg>
    ),
  };

  return icons[category] || icons["Drilling"];
}