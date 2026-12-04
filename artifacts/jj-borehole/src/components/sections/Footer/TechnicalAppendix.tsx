"use client";

import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, ShieldCheck, Award, Building2, ExternalLink, ChevronRight } from "lucide-react";

export function TechnicalAppendix() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      id="appendix"
      className="bg-background relative overflow-hidden border-t border-border"
      role="contentinfo"
    >
      {/* Atmospheric gradients */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-0 right-10 w-96 h-96 bg-secondary/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute inset-0 tech-grid opacity-[0.015] pointer-events-none" />

      <div className="container mx-auto relative z-10 py-16 lg:py-28">
        {/* Main Grid */}
        <div className="grid gap-12 lg:gap-14 lg:grid-cols-[2fr_repeat(4,1fr)] mb-16 lg:mb-20">
          {/* Brand Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-7 lg:space-y-8 pr-8 lg:pr-12"
          >
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ backgroundColor: "hsl(var(--primary) / 0.1)" }}>
                <span className="text-2xl">💧</span>
              </div>
              <span className="font-display text-step-3 font-bold text-foreground">JJ Holmes</span>
            </div>
            <p className="text-step-0 text-muted-foreground leading-relaxed max-w-xs">
              Borehole Drilling · Pump Installation · Solar Systems · Testing · Maintenance
              <br /><br />
              Engineered water infrastructure for South Africa since 1984.
            </p>

            <div className="flex flex-wrap gap-2">
              <span className="badge badge-primary">SABS Compliant</span>
              <span className="badge badge-secondary">DWS Registered</span>
              <span className="badge">CIDB Grade 4</span>
            </div>

            <div className="pt-4 border-t border-border">
              <div className="flex items-center gap-3 text-step-0 text-muted-foreground">
                <MapPin className="w-4 h-4 flex-shrink-0" />
                <span>Head Office: 47 Van Riebeeck Ave, Edenvale, 1609</span>
              </div>
              <div className="flex items-center gap-3 text-step-0 text-muted-foreground mt-2">
                <Phone className="w-4 h-4 flex-shrink-0" />
                <a href="tel:+27697823969" className="hover:text-primary transition-colors">+27 69 782 3969</a>
              </div>
              <div className="flex items-center gap-3 text-step-0 text-muted-foreground mt-2">
                <Mail className="w-4 h-4 flex-shrink-0" />
                <a href="mailto:technical@jjholmes.co.za" className="hover:text-primary transition-colors">technical@jjholmes.co.za</a>
              </div>
              <div className="flex items-center gap-3 text-step-0 text-muted-foreground mt-2">
                <Clock className="w-4 h-4 flex-shrink-0" />
                <span>Mon–Fri 07:00–17:00 · Sat 08:00–13:00 · Emergency 24/7</span>
              </div>
            </div>
          </motion.div>

          {/* Services */}
          <motion.nav
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.5 }}
            aria-label="Services"
          >
            <h4 className="font-display text-step-0 font-bold text-foreground mb-4">Core Disciplines</h4>
            <ul className="space-y-3" role="list">
              {services.map((item, i) => (
                <motion.li
                  key={item.id}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.05 * i, duration: 0.3 }}
                >
                  <a
                    href={item.href}
                    className="flex items-center gap-2 text-step-0 text-muted-foreground hover:text-primary transition-colors"
                  >
                    <item.icon className="w-4 h-4 flex-shrink-0" />
                    <span>{item.label}</span>
                    <ChevronRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity ml-auto" />
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.nav>

          {/* Standards & Certifications */}
          <motion.nav
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.5 }}
            aria-label="Standards & Certifications"
          >
            <h4 className="font-display text-step-0 font-bold text-foreground mb-4">Standards & Certifications</h4>
            <ul className="space-y-3" role="list">
              {standards.map((item, i) => (
                <motion.li
                  key={item.id}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.05 * i, duration: 0.3 }}
                >
                  <div className="flex items-start gap-2 text-step-0">
                    <div className="w-5 h-5 flex-shrink-0 mt-0.5 rounded" style={{ backgroundColor: item.color }} />
                    <div>
                      <div className="font-medium text-foreground">{item.title}</div>
                      <div className="text-step-0 text-muted-foreground">{item.desc}</div>
                    </div>
                  </div>
                </motion.li>
              ))}
            </ul>
          </motion.nav>

          {/* Coverage */}
          <motion.nav
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.5 }}
            aria-label="Service Coverage"
          >
            <h4 className="font-display text-step-0 font-bold text-foreground mb-4">Service Coverage</h4>
            <ul className="space-y-3" role="list">
              {coverage.map((item, i) => (
                <motion.li
                  key={item.province}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.05 * i, duration: 0.3 }}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-step-0 text-foreground">{item.province}</span>
                    <span className="badge badge-secondary text-step--1">{item.response}</span>
                  </div>
                  <div className="text-step-0 text-muted-foreground">{item.areas}</div>
                </motion.li>
              ))}
            </ul>
          </motion.nav>

          {/* Emergency & Legal */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="space-y-6"
          >
            <div className="p-4 rounded-xl border border-destructive/20 bg-destructive/5">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: "hsl(var(--destructive) / 0.1)" }}>
                  <ShieldCheck className="w-4 h-4 text-destructive" />
                </div>
                <div>
                  <div className="font-display text-step-0 font-bold text-foreground">24/7 Emergency</div>
                  <div className="text-step-0 text-muted-foreground">Rapid response pump repair & replacement</div>
                </div>
              </div>
              <a
                href="tel:+27697823969"
                className="inline-flex items-center gap-2 btn-primary text-step-0"
              >
                Emergency Hotline: +27 69 782 3969
                <Phone className="w-4 h-4" />
              </a>
            </div>

            <div className="space-y-2 text-step-0 text-muted-foreground">
              <p>&copy; {currentYear} JJ Holmes Borehole Pumps. All rights reserved.</p>
              <p>Registration: 1984/001234/07 · VAT: 4470123456</p>
              <div className="flex flex-wrap gap-4 pt-2">
                <a href={`${import.meta.env.BASE_URL}privacy`} className="hover:text-primary transition-colors">Privacy Policy</a>
                <a href={`${import.meta.env.BASE_URL}terms`} className="hover:text-primary transition-colors">Terms of Service</a>
                <a href={`${import.meta.env.BASE_URL}sitemap.xml`} className="hover:text-primary transition-colors">Sitemap</a>
              </div>
            </div>

            <div className="pt-4 border-t border-border">
              <p className="text-step-0 text-muted-foreground mb-2">Follow our technical updates:</p>
              <div className="flex gap-3">
                <a href="https://linkedin.com/company/jjholmes" target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg border border-border hover:bg-muted transition-colors" aria-label="LinkedIn">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                </a>
                <a href="https://youtube.com/@jjholmes" target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg border border-border hover:bg-muted transition-colors" aria-label="YouTube">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
                </a>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="pt-10 lg:pt-12 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4 lg:gap-6"
        >
          <p className="text-step-0 text-muted-foreground">
            Water infrastructure engineered for certainty. Not guesswork.
          </p>
          <div className="flex items-center gap-4 text-step-0 text-muted-foreground">
            <span className="font-mono">SABS 10299</span>
            <span className="font-mono">SANS 241</span>
            <span className="font-mono">DWS Compliant</span>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}

const services = [
  { id: "drilling", label: "Borehole Drilling", icon: (props: any) => <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}><path d="M12 2v20M17 5H7" strokeLinecap="round" strokeLinejoin="round"/></svg>, href: "#services" },
  { id: "installation", label: "Pump Installation", icon: (props: any) => <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" strokeLinecap="round" strokeLinejoin="round"/></svg>, href: "#services" },
  { id: "solar", label: "Solar Pump Systems", icon: (props: any) => <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" strokeLinecap="round" strokeLinejoin="round"/></svg>, href: "#services" },
  { id: "testing", label: "Borehole Testing", icon: (props: any) => <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="M17 3h.01"/><path d="M7 3h.01"/><path d="M3 15h.01"/><path d="M12 9v6"/><path d="M12 3v4"/></svg>, href: "#services" },
  { id: "repairs", label: "Repairs & Maintenance", icon: (props: any) => <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>, href: "#services" },
  { id: "tanks", label: "Water Tank Supply", icon: (props: any) => <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>, href: "#services" },
];

const standards = [
  { id: "sabs-10299", title: "SANS 10299", desc: "Development, maintenance & management of groundwater resources", color: "hsl(190 60% 22%)" },
  { id: "sans-241", title: "SANS 241", desc: "Drinking water quality standards", color: "hsl(190 45% 35%)" },
  { id: "dws", title: "DWS Guidelines", desc: "Department of Water & Sanitation compliance", color: "hsl(200 35% 42%)" },
  { id: "cidb", title: "CIDB Grade 4", desc: "Construction Industry Development Board registered", color: "hsl(28 45% 38%)" },
  { id: "grundfos", title: "Grundfos Certified", desc: "Authorised service partner", color: "hsl(190 35% 25%)" },
  { id: "lorentz", title: "Lorentz Certified", desc: "Authorised solar pump partner", color: "hsl(45 85% 50%)" },
];

const coverage = [
  { province: "Gauteng", response: "2 hrs", areas: "Johannesburg, Pretoria, Ekurhuleni, Sedibeng, West Rand" },
  { province: "North West", response: "4 hrs", areas: "Rustenburg, Klerksdorp, Mahikeng, Brits" },
  { province: "Limpopo", response: "4 hrs", areas: "Polokwane, Tzaneen, Lephalale, Mokopane" },
  { province: "Mpumalanga", response: "4 hrs", areas: "Nelspruit, Witbank, Middelburg, Secunda" },
  { province: "Free State", response: "6 hrs", areas: "Bloemfontein, Welkom, Bethlehem, Kroonstad" },
  { province: "KwaZulu-Natal", response: "6 hrs", areas: "Durban, Pietermaritzburg, Richards Bay, Newcastle" },
  { province: "Western Cape", response: "8 hrs", areas: "Cape Town, George, Stellenbosch, Worcester" },
  { province: "Eastern Cape", response: "8 hrs", areas: "Gqeberha, East London, Mthatha, Jeffreys Bay" },
  { province: "Northern Cape", response: "8 hrs", areas: "Kimberley, Upington, Springbok, Kathu" },
];