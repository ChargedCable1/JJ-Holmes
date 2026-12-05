content = r'''"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown, Search, Filter, Droplets, Wrench, Sun, ShieldCheck, FlaskConical, MapPin } from "lucide-react";

interface FAQItem {
  id: string;
  category: string;
  question: string;
  answer: string;
  diagram?: string;
}

const categoryColors: Record<string, string> = {
  "Drilling": "hsl(190 60% 22%)",
  "Testing": "hsl(190 45% 35%)",
  "Pump Installation": "hsl(200 35% 42%)",
  "Solar Systems": "hsl(45 85% 50%)",
  "Maintenance": "hsl(28 45% 38%)",
  "Water Quality": "hsl(190 35% 25%)",
  "Warranty": "hsl(0 65% 45%)",
  "Compliance": "hsl(190 60% 22%)",
  "Emergency": "hsl(0 65% 45%)",
};

const categoryIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  "Drilling": Droplets,
  "Testing": FlaskConical,
  "Pump Installation": Wrench,
  "Solar Systems": Sun,
  "Maintenance": Wrench,
  "Water Quality": FlaskConical,
  "Warranty": ShieldCheck,
  "Compliance": MapPin,
  "Emergency": ShieldCheck,
};

function getCategoryIcon(category: string) {
  return categoryIcons[category] || Droplets;
}

const faqItems: FAQItem[] = [
  {
    id: "depth-01",
    category: "Drilling",
    question: "How deep will my borehole need to be?",
    answer: "Depth is determined by the local aquifer, not a fixed number. In Gauteng, productive zones typically sit between 60-180m. In the Karoo, we've hit yield at 30m and drilled to 250m. We conduct a geophysical survey (resistivity + magnetic) before quoting, so you know the target depth and probability of success before we mobilize.",
    diagram: "depth-profile",
  },
  {
    id: "casing-02",
    category: "Drilling",
    question: "Steel vs PVC casing - which is better?",
    answer: "PVC (Class 9/12) is standard for depths <150m in stable formations - it's corrosion-proof and cost-effective. Steel (SABS 62) is required for: depths >150m, collapsing formations, dolomitic areas with cavity risk, and when screen intervals need structural rigidity. We specify the correct material per SANS 10299 based on your geology log.",
  },
  {
    id: "yield-03",
    category: "Testing",
    question: "What is a 'safe yield' and how is it tested?",
    answer: "Safe yield is the maximum sustainable abstraction rate without depleting the aquifer. We determine it via: 1) Step-drawdown test (4-6 steps, 100min each) to establish well efficiency. 2) Constant rate test (24-72hrs) at the selected rate. 3) Recovery monitoring (95% recovery in 24hrs = sustainable). Certified to SANS 10299. Valid for 5 years.",
    diagram: "drawdown-curve",
  },
  {
    id: "pump-sizing-04",
    category: "Pump Installation",
    question: "How do you size the pump correctly?",
    answer: "We match the pump curve to your duty point: required flow (m3/hr) at required head (m). Head = static water level + drawdown at safe yield + friction losses + discharge pressure (typically 3-5 bar). We use Grundfos WebCAPS / Lorentz COMPASS software with your test data. Oversizing wastes energy and cavitates; undersizing fails to deliver. Every pump is verified on-site post-install.",
  },
  {
    id: "vsd-05",
    category: "Pump Installation",
    question: "Do I need a VSD (Variable Speed Drive)?",
    answer: "Strongly recommended for: municipal backup systems (constant pressure), irrigation with varying zones, solar systems (MPPT integration), and any installation where demand fluctuates. Benefits: 20-40% energy savings, soft start (no water hammer), dry-run protection, constant pressure, pump longevity. CU3xx for Grundfos, PSk for Lorentz.",
  },
  {
    id: "solar-06",
    category: "Solar Systems",
    question: "Can solar run my borehole pump at night?",
    answer: "Direct-drive solar (Lorentz PSk / Grundfos SQFlex) runs only during daylight. For 24/7 supply you need: battery backup (adds 30-50% cost) OR grid-tied hybrid with VSD (recommended) OR storage tanks sized for 24hr demand (most cost-effective). We model your consumption profile and recommend the optimal architecture - often tank storage + daytime solar pumping.",
  },
  {
    id: "solar-roi-07",
    category: "Solar Systems",
    question: "What's the ROI on a solar borehole system?",
    answer: "Typical payback: 18-36 months vs diesel generator. vs grid: 4-7 years depending on tariff. Factors: daily run hours, grid tariff (municipal vs Eskom), solar resource, system size. We provide a detailed financial model with IRR, NPV, and sensitivity analysis. Commercial farms often see <18 months due to high diesel displacement.",
    diagram: "roi-curve",
  },
  {
    id: "maintenance-08",
    category: "Maintenance",
    question: "What does annual maintenance include?",
    answer: "Our standard annual service (from R2,800): pump inspection (amperage, vibration, insulation), flow/pressure verification, electrical panel check, VSD parameter review, filtration service, water quality spot test, yield spot check, SCADA/telemetry health check, digital job card with photos. Contract clients get priority emergency SLA and 10% parts discount.",
  },
  {
    id: "water-quality-09",
    category: "Water Quality",
    question: "My water has iron/manganese/sediment - can you fix it?",
    answer: "Yes. We design treatment per SABS 241: Aeration + filtration for iron/manganese (typically 0.3mg/L Fe, 0.1mg/L Mn limits). Sediment: 20-50 micron pre-filter. Hardness: ion exchange if needed. pH correction: calcite filter or dosing. UV for bacteria. All sized to your flow rate. Commissioned with lab-verified results.",
  },
  {
    id: "warranty-10",
    category: "Warranty",
    question: "What does the warranty actually cover?",
    answer: "Essential: 2yr workmanship, 2yr pump. Strategic: 5yr workmanship, 5yr pump (Grundfos/Lorentz), 1yr annual service. Enterprise: 7yr workmanship, 5yr extended pump, 3yr annual service, 2hr emergency SLA. All tiers: SABS-compliant materials, certified installers, digital handover pack. Exclusions: acts of nature, unauthorized modifications, power surges without protection.",
  },
  {
    id: "permitting-11",
    category: "Compliance",
    question: "What permits do I need?",
    answer: "Domestic (<10kl/day): No licence needed (Schedule 1, NWA). Registration with DWS recommended. Commercial/Agri (>10kl/day): Water Use Licence Application (WULA) - we prepare the technical report. Municipal bylaws vary - we handle local submissions. All our tests comply with SANS 10299 / DWS guidelines. Certificates accepted by banks, insurers, municipalities.",
  },
  {
    id: "emergency-12",
    category: "Emergency",
    question: "What's your emergency response time?",
    answer: "Gauteng: 2 hours (Strategic/Enterprise), 4 hours (Essential). Regional: 4-6 hours. 24/7/365. We carry common spares (cables, splices, control boxes) on vehicles. Pump/motor replacements from local stock (Grundfos/Lorentz/DAB/Franklin). Digital job card emailed within 1hr of completion.",
  },
];

const categories = ["All", "Drilling", "Testing", "Pump Installation", "Solar Systems", "Maintenance", "Water Quality", "Warranty", "Compliance", "Emergency"];

export function TechnicalReference() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [openItems, setOpenItems] = useState<Set<string>>(new Set());

  const filteredItems = faqItems.filter((item) => {
    const matchesCategory = activeCategory === "All" || item.category === activeCategory;
    const matchesSearch = searchQuery === "" ||
      item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const toggleItem = (id: string) => {
    setOpenItems(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <section
      id="faq"
      className="section-py bg-background relative overflow-hidden"
      aria-labelledby="faq-heading"
    >
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-10 w-96 h-96 bg-secondary/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute inset-0 tech-grid opacity-[0.015] pointer-events-none" />

      <div className="container mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-step--1 font-semibold tracking-[0.15em] uppercase mb-5">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
            </span>
            Technical Reference
          </span>
          <h2 id="faq-heading" className="font-display text-step-6 lg:text-step-7 font-bold tracking-tightest mb-6 text-foreground leading-[1.02] text-balance">
            Engineering questions -{" "}
            <span className="gradient-text">answered precisely</span>
          </h2>
          <p className="text-step-1 text-muted-foreground leading-relaxed">
            Twelve technical topics covering drilling, testing, pumps, solar, maintenance, and compliance. Search or filter by category.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="max-w-4xl mx-auto mb-10 space-y-4"
        >
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              type="search"
              placeholder="Search technical reference..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="input-field pl-12 w-full"
              aria-label="Search FAQ"
            />
          </div>

          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter by category">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => { setActiveCategory(cat); setOpenItems(new Set()); }}
                role="tab"
                aria-selected={activeCategory === cat}
                className={`px-3 py-1.5 rounded-full text-step--1 font-mono font-medium transition-all duration-200 ${
                  activeCategory === cat
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </motion.div>

        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-[280px_1fr] gap-8">
            <motion.aside
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-2 sticky top-24 max-h-[calc(100vh-6rem)] overflow-y-auto pr-4"
            >
              {filteredItems.map((item, index) => (
                <motion.button
                  key={item.id}
                  onClick={() => toggleItem(item.id)}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.03 * index, duration: 0.3 }}
                  className={`w-full text-left p-4 rounded-xl transition-all duration-200 ${
                    openItems.has(item.id)
                      ? "bg-primary/5 border border-primary/20"
                      : "bg-card border border-border hover:bg-muted/50 hover:border-primary/10"
                  }`}
                  aria-expanded={openItems.has(item.id)}
                >
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 flex-shrink-0"
                      style={{ backgroundColor: categoryColors[item.category] + "15" }}>
                      {getCategoryIcon(item.category)({ className: "w-4 h-4", style: { color: categoryColors[item.category] } })}
                    </div>
                    <div className="flex-1 min-w-0">
                      <span className="text-step--2 font-mono text-muted-foreground uppercase tracking-wider mb-1 block">
                        {item.category}
                      </span>
                      <span className="text-step-0 font-medium text-foreground leading-snug">
                        {item.question}
                      </span>
                    </div>
                    <ChevronDown
                      className={`w-4 h-4 text-muted-foreground transition-transform flex-shrink-0 ${
                        openItems.has(item.id) ? "rotate-180" : ""
                      }`}
                    />
                  </div>
                </motion.button>
              ))}
              {filteredItems.length === 0 && (
                <div className="text-center py-8 text-muted-foreground">
                  <Search className="w-8 h-8 mx-auto mb-2 opacity-30" />
                  <p className="text-step-0">No matching questions found</p>
                </div>
              )}
            </motion.aside>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-4"
            >
              {openItems.size === 0 ? (
                <div className="spec-card p-8 text-center">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-xl flex items-center justify-center bg-muted">
                    <Search className="w-8 h-8 text-muted-foreground" />
                  </div>
                  <h3 className="font-display text-step-1 font-bold text-foreground mb-2">Select a question</h3>
                  <p className="text-step-0 text-muted-foreground">Click any question on the left to view the detailed technical answer</p>
                </div>
              ) : (
                Array.from(openItems).map((id) => {
                  const item = faqItems.find(f => f.id === id);
                  if (!item) return null;
                  return (
                    <motion.article
                      key={item.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3 }}
                      className="spec-card p-6"
                      style={{ borderLeft: `3px solid ${categoryColors[item.category]}` }}
                    >
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-10 h-10 rounded-xl flex items-center justify-center"
                          style={{ backgroundColor: categoryColors[item.category] + "15" }}>
                          {getCategoryIcon(item.category)({ className: "w-5 h-5", style: { color: categoryColors[item.category] } })}
                        </div>
                        <div>
                          <span className="text-step--1 font-mono text-muted-foreground uppercase tracking-wider">
                            {item.category}
                          </span>
                          <h3 className="font-display text-step-1 font-bold text-foreground mt-0.5">
                            {item.question}
                          </h3>
                        </div>
                      </div>

                      <div className="prose prose-muted max-w-none">
                        <p className="text-step-0 text-muted-foreground leading-relaxed whitespace-pre-line">{item.answer}</p>
                      </div>

                      {item.diagram && (
                        <div className="mt-5 p-4 rounded-lg bg-muted/30 border border-border">
                          <div className="flex items-center gap-2 text-step--1 font-mono text-muted-foreground mb-2">
                            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: categoryColors[item.category] }} />
                            <span>Technical Diagram: {item.diagram.replace(/-/g, " ")}</span>
                          </div>
                          <div className="aspect-video rounded bg-background border border-border flex items-center justify-center">
                            <span className="text-step--1 text-muted-foreground font-mono">
                              [Diagram: {item.diagram.replace(/-/g, " ")}]
                            </span>
                          </div>
                        </div>
                      )}
                    </motion.article>
                  );
                })
              )}
            </motion.div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="text-center mt-16"
        >
          <p className="text-muted-foreground mb-4">Can't find your question? Our engineers have the answer.</p>
          <a
            href="#quote"
            className="btn-primary gap-2"
          >
            Ask a Technical Question
            <ChevronDown className="w-5 h-5 rotate-90" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
'''

target_path = r"C:\Users\User\Desktop\Borehole-Pump-Monitor - Copy\artifacts\jj-borehole\src\components\sections\Faq\TechnicalReference.tsx"
with open(target_path, 'w', encoding='utf-8') as f:
    f.write(content)
print("File written successfully")