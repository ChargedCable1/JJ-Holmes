"use client";

import { createContext, useContext, useMemo, ReactNode, useRef, useEffect } from "react";
import { useScroll, useTransform, MotionValue } from "framer-motion";

export type SectionId =
  | "home"
  | "hero"
  | "about"
  | "stats"
  | "services"
  | "projects"
  | "pricing"
  | "testimonials"
  | "faq"
  | "blog"
  | "quote";

export interface SectionWaypoint {
  id: SectionId;
  start: number;
  end: number;
  progress: MotionValue<number>;
  isActive: MotionValue<number>;
}

const SECTION_WAYPOINTS: Record<SectionId, { start: number; end: number }> = {
  home: { start: 0.0, end: 0.1 },
  hero: { start: 0.0, end: 0.1 },
  about: { start: 0.1, end: 0.2 },
  stats: { start: 0.2, end: 0.3 },
  services: { start: 0.3, end: 0.4 },
  projects: { start: 0.4, end: 0.5 },
  pricing: { start: 0.5, end: 0.6 },
  testimonials: { start: 0.6, end: 0.7 },
  faq: { start: 0.7, end: 0.8 },
  blog: { start: 0.8, end: 0.9 },
  quote: { start: 0.9, end: 1.0 },
};

const SECTION_IDS: SectionId[] = [
  "home", "hero", "about", "stats", "services", "projects",
  "pricing", "testimonials", "faq", "blog", "quote"
];

interface ScrollNarrativeContextValue {
  scrollY: MotionValue<number>;
  scrollProgress: MotionValue<number>;
  sections: SectionWaypoint[];
  getSectionProgress: (id: SectionId) => MotionValue<number>;
  getSectionActive: (id: SectionId) => MotionValue<number>;
  registerSection: (id: SectionId, element: HTMLElement) => void;
  unregisterSection: (id: SectionId) => void;
}

const ScrollNarrativeContext = createContext<ScrollNarrativeContextValue | null>(null);

export function ScrollNarrativeProvider({ children }: { children: ReactNode }) {
  const targetRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    targetRef.current = document.body;
  }, []);

  const { scrollY, scrollYProgress } = useScroll({
    target: targetRef,
  });

  const scrollProgress = useTransform(scrollYProgress, [0, 1], [0, 1]);

  // Create section MotionValues at top level (not in useMemo/callback) to obey Rules of Hooks
  // We have exactly 11 sections, so we call useTransform 22 times unconditionally
  const homeProgress = useTransform(scrollProgress, [0.0, 0.1], [0, 1], { clamp: true });
  const homeActive = useTransform(scrollProgress, [0.0, 0.1], [0, 1], { clamp: true });
  const heroProgress = useTransform(scrollProgress, [0.0, 0.1], [0, 1], { clamp: true });
  const heroActive = useTransform(scrollProgress, [0.0, 0.1], [0, 1], { clamp: true });
  const aboutProgress = useTransform(scrollProgress, [0.1, 0.2], [0, 1], { clamp: true });
  const aboutActive = useTransform(scrollProgress, [0.1, 0.2], [0, 1], { clamp: true });
  const statsProgress = useTransform(scrollProgress, [0.2, 0.3], [0, 1], { clamp: true });
  const statsActive = useTransform(scrollProgress, [0.2, 0.3], [0, 1], { clamp: true });
  const servicesProgress = useTransform(scrollProgress, [0.3, 0.4], [0, 1], { clamp: true });
  const servicesActive = useTransform(scrollProgress, [0.3, 0.4], [0, 1], { clamp: true });
  const projectsProgress = useTransform(scrollProgress, [0.4, 0.5], [0, 1], { clamp: true });
  const projectsActive = useTransform(scrollProgress, [0.4, 0.5], [0, 1], { clamp: true });
  const pricingProgress = useTransform(scrollProgress, [0.5, 0.6], [0, 1], { clamp: true });
  const pricingActive = useTransform(scrollProgress, [0.5, 0.6], [0, 1], { clamp: true });
  const testimonialsProgress = useTransform(scrollProgress, [0.6, 0.7], [0, 1], { clamp: true });
  const testimonialsActive = useTransform(scrollProgress, [0.6, 0.7], [0, 1], { clamp: true });
  const faqProgress = useTransform(scrollProgress, [0.7, 0.8], [0, 1], { clamp: true });
  const faqActive = useTransform(scrollProgress, [0.7, 0.8], [0, 1], { clamp: true });
  const blogProgress = useTransform(scrollProgress, [0.8, 0.9], [0, 1], { clamp: true });
  const blogActive = useTransform(scrollProgress, [0.8, 0.9], [0, 1], { clamp: true });
  const quoteProgress = useTransform(scrollProgress, [0.9, 1.0], [0, 1], { clamp: true });
  const quoteActive = useTransform(scrollProgress, [0.9, 1.0], [0, 1], { clamp: true });

  // Collect into arrays for easy indexing
  const sectionProgressValues = [
    homeProgress, heroProgress, aboutProgress, statsProgress, servicesProgress,
    projectsProgress, pricingProgress, testimonialsProgress, faqProgress, blogProgress, quoteProgress
  ];
  const sectionActiveValues = [
    homeActive, heroActive, aboutActive, statsActive, servicesActive,
    projectsActive, pricingActive, testimonialsActive, faqActive, blogActive, quoteActive
  ];

  // Build the sections array from the pre-created MotionValues
  const sections = useMemo<SectionWaypoint[]>(() => {
    return SECTION_IDS.map((id, index) => ({
      id,
      start: SECTION_WAYPOINTS[id].start,
      end: SECTION_WAYPOINTS[id].end,
      progress: sectionProgressValues[index],
      isActive: sectionActiveValues[index],
    }));
  }, [sectionProgressValues, sectionActiveValues]);

  // Pre-create fallback MotionValues at top level to avoid calling hooks in functions
  const fallbackProgress = useTransform(scrollProgress, [0, 1], [0, 1], { clamp: true });
  const fallbackActive = useTransform(scrollProgress, [0, 1], [0, 1], { clamp: true });

  const getSectionProgress = (id: SectionId): MotionValue<number> => {
    const section = sections.find((s) => s.id === id);
    return section?.progress ?? fallbackProgress;
  };

  const getSectionActive = (id: SectionId): MotionValue<number> => {
    const section = sections.find((s) => s.id === id);
    return section?.isActive ?? fallbackActive;
  };

  const registerSection = (id: SectionId, element: HTMLElement) => {
    // Sections are already registered via SECTION_WAYPOINTS
    // This is a no-op for scroll-driven animations but kept for API compatibility
    console.debug(`Section registered: ${id}`);
  };

  const unregisterSection = (id: SectionId) => {
    console.debug(`Section unregistered: ${id}`);
  };

  const value: ScrollNarrativeContextValue = {
    scrollY,
    scrollProgress,
    sections,
    getSectionProgress,
    getSectionActive,
    registerSection,
    unregisterSection,
  };

  return (
    <ScrollNarrativeContext.Provider value={value}>
      {children}
    </ScrollNarrativeContext.Provider>
  );
}

export function useScrollNarrative() {
  const context = useContext(ScrollNarrativeContext);
  if (!context) {
    throw new Error("useScrollNarrative must be used within a ScrollNarrativeProvider");
  }
  return context;
}

export function useGlobalProgress(): MotionValue<number> {
  const { scrollProgress } = useScrollNarrative();
  return scrollProgress;
}

export function useSectionProgress(sectionId: SectionId): MotionValue<number> {
  const { getSectionProgress } = useScrollNarrative();
  return getSectionProgress(sectionId);
}

export function useSectionActive(sectionId: SectionId): MotionValue<number> {
  const { getSectionActive } = useScrollNarrative();
  return getSectionActive(sectionId);
}

export function useSectionScroll(sectionId: SectionId) {
  const { registerSection, unregisterSection, getSectionProgress, getSectionActive } = useScrollNarrative();
  const progress = getSectionProgress(sectionId);
  const isActive = getSectionActive(sectionId);
  return { registerSection, unregisterSection, progress, isActive };
}