"use client";

import { useState, useEffect } from "react";
import { Menu, X, Droplets, Phone } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";

const navLinks = [
  { name: "Services", id: "services" },
  { name: "Why Us", id: "about" },
  { name: "Projects", id: "projects" },
  { name: "Telemetry", id: "telemetry" },
  { name: "Pricing", id: "pricing" },
  { name: "FAQ", id: "faq" },
  { name: "Contact", id: "quote" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setIsScrolled(scrollY > 50);

      // Calculate scroll progress
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? (scrollY / docHeight) * 100 : 0;
      setScrollProgress(Math.min(100, Math.max(0, progress)));
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll(); // Initial calculation
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setMobileMenuOpen(false);
  };

  return (
    <>
      {/* Scroll Progress Bar */}
      <motion.div
        className="scroll-progress fixed top-0 left-0 right-0 h-1 z-[60] pointer-events-none"
        style={{
          transform: `scaleX(${scrollProgress / 100})`,
          transformOrigin: "left",
        }}
        initial={{ scaleX: 0 }}
        animate={{ scaleX: scrollProgress / 100 }}
        transition={{ duration: 0.1, ease: "linear" }}
        aria-hidden="true"
      >
        <div
          className="h-full"
          style={{
            background: "linear-gradient(90deg, hsl(var(--primary)), hsl(var(--secondary)))",
          }}
        />
      </motion.div>

      <motion.nav
        initial={{ y: -120 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-background/95 backdrop-blur-xl shadow-lg border-b border-border/40 py-2.5"
            : "bg-transparent py-4"
        }`}
      >
        <div className="container mx-auto px-4 md:px-6 flex items-center justify-between gap-6">
          <button
            onClick={() => scrollTo("home")}
            className="flex items-center gap-3 focus:outline-none"
            aria-label="Scroll to top"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-secondary to-primary text-white shadow-lg shadow-secondary/20">
              <Droplets className="h-6 w-6" />
            </div>
            <div className="text-left">
              <p className="text-xs uppercase tracking-[0.35em] text-muted-foreground">JJ Holmes</p>
              <p className={`text-base font-semibold tracking-tight ${isScrolled ? "text-foreground" : "text-white"}`}>
                Borehole Pumps
              </p>
            </div>
          </button>

          <div className="hidden lg:flex items-center gap-10">
            <div className="flex gap-6 lg:gap-7">
              {navLinks.map((link) => (
                <button
                  key={link.name}
                  onClick={() => scrollTo(link.id)}
                  className={`text-sm font-medium transition-colors hover:text-secondary ${
                    isScrolled ? "text-foreground/80" : "text-white/90"
                  }`}
                >
                  {link.name}
                </button>
              ))}
            </div>
            <Button onClick={() => scrollTo("quote")} className="rounded-full bg-secondary text-secondary-foreground shadow-xl shadow-secondary/20 hover:bg-secondary/90">
              Request Priority Call
            </Button>
          </div>

          <button className="lg:hidden p-2 text-foreground" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-background border-t border-border"
            >
              <div className="px-4 py-6 flex flex-col gap-3">
                {navLinks.map((link) => (
                  <button
                    key={link.name}
                    onClick={() => scrollTo(link.id)}
                    className="text-left text-lg font-semibold text-foreground py-3 border-b border-border/30"
                  >
                    {link.name}
                  </button>
                ))}
                <Button onClick={() => scrollTo("quote")} className="mt-4 w-full rounded-full bg-secondary text-secondary-foreground hover:bg-secondary/90">
                  Request Priority Call
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </>
  );
}