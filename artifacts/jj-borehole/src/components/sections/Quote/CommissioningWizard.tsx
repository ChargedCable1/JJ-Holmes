"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, CheckCircle2, MapPin, Droplets, Sun, Wrench, Building2, Home, Factory, ExternalLink, AlertCircle, ShieldCheck } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useSectionScroll } from "@/hooks/useScrollNarrative";
import { useRef, useEffect } from "react";

const commissioningSchema = z.object({
  // Step 1: Site
  province: z.string().min(1, "Select a province"),
  area: z.string().min(2, "Enter suburb / farm name"),
  coordinates: z.string().optional(),
  siteType: z.enum(["residential", "agricultural", "commercial", "industrial"]),
  access: z.enum(["excellent", "good", "limited", "difficult"]),
  existingBorehole: z.boolean(),
  existingDepth: z.string().optional(),

  // Step 2: Requirements
  primaryUse: z.enum(["domestic", "irrigation", "livestock", "process", "fire", "municipal"]),
  dailyVolume: z.string().min(1, "Estimate daily water need"),
  peakDemand: z.string().optional(),
  pressureRequired: z.string().min(1, "Required discharge pressure"),
  storageRequired: z.boolean(),
  storageVolume: z.string().optional(),
  solarRequired: z.boolean(),
  backupRequired: z.boolean(),
  monitoringRequired: z.boolean(),

  // Step 3: Contact
  name: z.string().min(2, "Full name required"),
  email: z.string().email("Valid email required"),
  phone: z.string().min(10, "Valid phone required"),
  company: z.string().optional(),
  preferredContact: z.enum(["phone", "email", "whatsapp"]),
  notes: z.string().optional(),
});

type CommissioningForm = z.infer<typeof commissioningSchema>;

const provinces = [
  "Gauteng", "Western Cape", "Eastern Cape", "KwaZulu-Natal",
  "Free State", "Limpopo", "Mpumalanga", "North West", "Northern Cape"
];

const siteTypes = [
  { value: "residential", label: "Residential / Estate", icon: Home, description: "Homes, complexes, luxury estates" },
  { value: "agricultural", label: "Agricultural / Farm", icon: Factory, description: "Irrigation, livestock, processing" },
  { value: "commercial", label: "Commercial / Office", icon: Building2, description: "Office parks, retail, hospitality" },
  { value: "industrial", label: "Industrial / Mining", icon: Factory, description: "Process water, dewatering, cooling" },
];

const steps = [
  { id: 1, title: "Site Details", subtitle: "Location, access & existing infrastructure", icon: MapPin },
  { id: 2, title: "Requirements", subtitle: "Water demand, pressure, power & monitoring", icon: Droplets },
  { id: 3, title: "Contact Info", subtitle: "Your details for the technical proposal", icon: Wrench },
];

export function CommissioningWizard() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { registerSection, unregisterSection } = useSectionScroll("quote");
  const { progress: sectionProgress, isActive } = useSectionScroll("quote");
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");
  const [waFallbackUrl, setWaFallbackUrl] = useState<string | null>(null);
  const [scrollProgressValue, setScrollProgressValue] = useState(0);

  useEffect(() => {
    if (sectionRef.current) {
      registerSection("quote", sectionRef.current);
    }
    return () => unregisterSection("quote");
  }, [registerSection, unregisterSection]);

  // Sync scroll progress to state for calculations
  useEffect(() => {
    const unsubscribe = sectionProgress.on("change", (v) => {
      setScrollProgressValue(v);
    });
    return unsubscribe;
  }, [sectionProgress]);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
    control,
  } = useForm<CommissioningForm>({
    resolver: zodResolver(commissioningSchema),
    defaultValues: {
      province: "",
      area: "",
      coordinates: "",
      siteType: "residential",
      access: "good",
      existingBorehole: false,
      existingDepth: "",
      primaryUse: "domestic",
      dailyVolume: "",
      peakDemand: "",
      pressureRequired: "",
      storageRequired: false,
      storageVolume: "",
      solarRequired: false,
      backupRequired: false,
      monitoringRequired: false,
      name: "",
      email: "",
      phone: "",
      company: "",
      preferredContact: "phone",
      notes: "",
    },
    mode: "onChange",
  });

  const existingBorehole = watch("existingBorehole");
  const storageRequired = watch("storageRequired");

  const nextStep = () => {
    if (currentStep < 3) setCurrentStep(currentStep + 1);
  };

  const prevStep = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  // In dev/proxied setups the API sits next to the site; in production set
  // VITE_API_URL to the hosted api-server (e.g. https://api.jjholmes.co.za/api/quote)
  const apiUrl = (import.meta.env.VITE_API_URL as string | undefined) ?? "/api/quote";

  const buildWhatsAppFallback = (data: CommissioningForm) => {
    const lines = [
      "Commissioning request via website:",
      `Name: ${data.name || "-"}`,
      `Phone: ${data.phone || "-"}`,
      `Email: ${data.email || "-"}`,
      `Province: ${data.province || "-"}`,
      data.area ? `Area: ${data.area}` : null,
      `Primary use: ${data.primaryUse || "-"}`,
      data.notes ? `Notes: ${data.notes}` : null,
    ].filter(Boolean);
    return `https://wa.me/27697823969?text=${encodeURIComponent(lines.join("\n"))}`;
  };

  const onSubmit = async (data: CommissioningForm) => {
    setIsSubmitting(true);
    setWaFallbackUrl(null);
    try {
      const response = await fetch(apiUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (response.ok) {
        setSubmitStatus("success");
      } else {
        setSubmitStatus("error");
        setWaFallbackUrl(buildWhatsAppFallback(data));
      }
    } catch {
      setSubmitStatus("error");
      setWaFallbackUrl(buildWhatsAppFallback(data));
    } finally {
      setIsSubmitting(false);
    }
  };

  const progress = (currentStep / 3) * 100;

  // Field focus sequence progress - fields focus in sequence as section progresses
  const fieldFocusProgress = (fieldIndex: number, stepFields: number) => {
    const stepStart = (currentStep - 1) / 3;
    const fieldStart = stepStart + (fieldIndex / stepFields) * 0.3;
    const fieldEnd = fieldStart + 0.1;
    return Math.max(0, Math.min(1, (scrollProgressValue - fieldStart) / (fieldEnd - fieldStart)));
  };

  return (
    <section
      ref={sectionRef}
      id="quote"
      className="section-py bg-background relative overflow-hidden"
      aria-labelledby="quote-heading"
      data-section="quote"
    >
      {/* Atmospheric gradients */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-10 w-96 h-96 bg-secondary/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute inset-0 tech-grid opacity-[0.015] pointer-events-none" />

      <div className="container mx-auto relative z-10">
        {/* Progress Bar */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mx-auto mb-10"
        >
          <div className="flex items-center justify-between mb-3">
            {steps.map((step, index) => (
              <div key={step.id} className="flex flex-col items-center flex-1 relative">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-mono font-bold text-step-0 transition-all duration-300 ${
                    index + 1 < currentStep
                      ? "bg-primary text-primary-foreground"
                      : index + 1 === currentStep
                      ? "bg-primary text-primary-foreground ring-4 ring-primary/20"
                      : "bg-muted text-muted-foreground"
                  }`}
                >
                  {index + 1 < currentStep ? <CheckCircle2 className="w-5 h-5" /> : step.id}
                </div>
                <span className="text-step--2 font-mono font-medium mt-1 text-center max-w-[80px]">
                  {step.title}
                </span>
                {index < steps.length - 1 && (
                  <div
                    className="absolute top-5 left-[50%] w-full h-1 -translate-x-[50%] z-[-1]"
                    style={{
                      background: index + 1 < currentStep
                        ? "hsl(var(--primary))"
                        : "hsl(var(--border))",
                    }}
                  />
                )}
              </div>
            ))}
          </div>
          <div className="h-1 bg-muted rounded-full overflow-hidden">
            <motion.div
              className="h-full rounded-full"
              style={{ background: "linear-gradient(90deg, hsl(var(--primary)), hsl(var(--secondary)))" }}
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>
        </motion.div>

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-3xl mx-auto mb-10"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-step--1 font-semibold tracking-[0.15em] uppercase mb-5">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
            </span>
            Commissioning Wizard
          </span>
          <h2 id="quote-heading" className="font-display text-step-6 lg:text-step-7 font-bold tracking-tightest mb-6 text-foreground leading-[1.02] text-balance">
            Configure your water system —{" "}
            <span className="gradient-text">technical specification in 3 steps</span>
          </h2>
          <p className="text-step-1 text-muted-foreground leading-relaxed">
            Answer 15 targeted questions. Receive a detailed technical proposal with pump sizing, solar array specs, and budget estimate within 24 hours.
          </p>
        </motion.div>

        {/* Wizard Form */}
        <AnimatePresence mode="wait">
          <motion.form
            key={currentStep}
            onSubmit={handleSubmit(onSubmit)}
            initial={{ opacity: 0, x: currentStep > 1 ? -30 : 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: currentStep > 1 ? 30 : -30 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-2xl mx-auto"
          >
            {/* Step 1: Site Details */}
            {currentStep === 1 && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1, duration: 0.4 }}
                className="space-y-6 lg:space-y-7"
              >
                <h3 className="font-display text-step-2 font-bold text-foreground">Site Details</h3>
                <p className="text-step-0 text-muted-foreground">Where is the installation? Help us understand the geology and logistics.</p>

                <div className="grid gap-5 lg:gap-6 md:grid-cols-2">
                  <motion.div
                    key="province-field"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: 0.1 + fieldFocusProgress(0, 8) * 0.3 }}
                    className="md:col-span-2 lg:col-span-2"
                  >
                    <label htmlFor="province" className="input-label">Province</label>
                    <select {...register("province")} id="province" className="input-field">
                      <option value="">Select province</option>
                      {provinces.map((p) => <option key={p} value={p}>{p}</option>)}
                    </select>
                    {errors.province && <p className="input-error">{errors.province.message}</p>}
                  </motion.div>

                  <motion.div
                    key="area-field"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: 0.1 + fieldFocusProgress(1, 8) * 0.3 }}
                  >
                    <label htmlFor="area" className="input-label">Suburb / Farm Name</label>
                    <input
                      {...register("area")}
                      id="area"
                      type="text"
                      placeholder="e.g. Bryanston, Beaufort West"
                      className="input-field"
                    />
                    {errors.area && <p className="input-error">{errors.area.message}</p>}
                  </motion.div>

                  <motion.div
                    key="coordinates-field"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: 0.1 + fieldFocusProgress(2, 8) * 0.3 }}
                  >
                    <label htmlFor="coordinates" className="input-label">GPS Coordinates (optional)</label>
                    <input
                      {...register("coordinates")}
                      id="coordinates"
                      type="text"
                      placeholder="e.g. 26°03'S 28°01'E"
                      className="input-field"
                    />
                  </motion.div>
                </div>

                <motion.div
                  key="siteType-field"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.1 + fieldFocusProgress(3, 8) * 0.3 }}
                >
                  <label className="input-label">Site Type</label>
                  <div className="grid gap-4 sm:grid-cols-2">
                    {siteTypes.map((type) => (
                      <label
                        key={type.value}
                        className={`relative p-4 rounded-xl border-2 cursor-pointer transition-all ${
                          watch("siteType") === type.value
                            ? "border-primary bg-primary/5"
                            : "border-border hover:border-primary/30"
                        }`}
                      >
                        <input
                          type="radio"
                          {...register("siteType")}
                          value={type.value}
                          className="sr-only"
                        />
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: "hsl(var(--primary) / 0.1)" }}>
                            <type.icon className="w-5 h-5 text-primary" />
                          </div>
                          <div>
                            <div className="font-medium text-foreground">{type.label}</div>
                            <div className="text-step--1 text-muted-foreground">{type.description}</div>
                          </div>
                        </div>
                      </label>
                    ))}
                  </div>
                </motion.div>

                <div className="grid gap-5 lg:gap-6 md:grid-cols-2">
                  <motion.div
                    key="access-field"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: 0.1 + fieldFocusProgress(4, 8) * 0.3 }}
                  >
                    <label htmlFor="access" className="input-label">Site Access</label>
                    <select {...register("access")} id="access" className="input-field">
                      <option value="excellent">Excellent — tarred to site</option>
                      <option value="good">Good — gravel road accessible</option>
                      <option value="limited">Limited — 4x4 required</option>
                      <option value="difficult">Difficult — crane/heavy lift needed</option>
                    </select>
                  </motion.div>

                  <motion.div
                    key="existingBorehole-field"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: 0.1 + fieldFocusProgress(5, 8) * 0.3 }}
                  >
                    <label className="input-label flex items-center gap-2">
                      Existing Borehole?
                      <input
                        type="checkbox"
                        {...register("existingBorehole")}
                        className="w-4 h-4 rounded border-border text-primary focus:ring-primary"
                      />
                    </label>
                  </motion.div>
                </div>

                <motion.div
                  key="existingDepth-field"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: existingBorehole ? 1 : 0, x: existingBorehole ? 0 : -20 }}
                  transition={{ duration: 0.4, delay: 0.1 + fieldFocusProgress(6, 8) * 0.3 }}
                >
                  {existingBorehole && (
                    <div>
                      <label htmlFor="existingDepth" className="input-label">Existing Depth (m)</label>
                      <input
                        {...register("existingDepth")}
                        id="existingDepth"
                        type="number"
                        placeholder="e.g. 120"
                        className="input-field"
                      />
                    </div>
                  )}
                </motion.div>
              </motion.div>
            )}

            {/* Step 2: Requirements */}
            {currentStep === 2 && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1, duration: 0.4 }}
                className="space-y-6 lg:space-y-7"
              >
                <h3 className="font-display text-step-2 font-bold text-foreground">Water Requirements</h3>
                <p className="text-step-0 text-muted-foreground">What does the system need to deliver? Be precise — this drives pump & solar sizing.</p>

                <div className="grid gap-5 lg:gap-6 md:grid-cols-2">
                  <motion.div
                    key="primaryUse-field"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: 0.1 + fieldFocusProgress(0, 10) * 0.3 }}
                  >
                    <label htmlFor="primaryUse" className="input-label">Primary Use</label>
                    <select {...register("primaryUse")} id="primaryUse" className="input-field">
                      <option value="domestic">Domestic / Household</option>
                      <option value="irrigation">Irrigation / Landscaping</option>
                      <option value="livestock">Livestock Watering</option>
                      <option value="process">Industrial Process</option>
                      <option value="fire">Fire Protection</option>
                      <option value="municipal">Municipal Supply</option>
                    </select>
                  </motion.div>

                  <motion.div
                    key="dailyVolume-field"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: 0.1 + fieldFocusProgress(1, 10) * 0.3 }}
                  >
                    <label htmlFor="dailyVolume" className="input-label">Daily Volume (litres)</label>
                    <input
                      {...register("dailyVolume")}
                      id="dailyVolume"
                      type="number"
                      placeholder="e.g. 5000"
                      className="input-field"
                    />
                    {errors.dailyVolume && <p className="input-error">{errors.dailyVolume.message}</p>}
                  </motion.div>

                  <motion.div
                    key="peakDemand-field"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: 0.1 + fieldFocusProgress(2, 10) * 0.3 }}
                  >
                    <label htmlFor="peakDemand" className="input-label">Peak Hourly Demand (m³/hr)</label>
                    <input
                      {...register("peakDemand")}
                      id="peakDemand"
                      type="number"
                      step="0.1"
                      placeholder="e.g. 3.5"
                      className="input-field"
                    />
                  </motion.div>

                  <motion.div
                    key="pressureRequired-field"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: 0.1 + fieldFocusProgress(3, 10) * 0.3 }}
                  >
                    <label htmlFor="pressureRequired" className="input-label">Required Pressure (bar)</label>
                    <input
                      {...register("pressureRequired")}
                      id="pressureRequired"
                      type="number"
                      step="0.1"
                      placeholder="e.g. 3.5"
                      className="input-field"
                    />
                    {errors.pressureRequired && <p className="input-error">{errors.pressureRequired.message}</p>}
                  </motion.div>
                </div>

                <motion.div
                  key="storageRequired-field"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.1 + fieldFocusProgress(4, 10) * 0.3 }}
                >
                  <label className="flex items-center gap-3 p-4 lg:p-5 rounded-xl border border-border hover:bg-muted/50 cursor-pointer transition-colors">
                    <input
                      type="checkbox"
                      {...register("storageRequired")}
                      className="w-5 h-5 rounded border-border text-primary focus:ring-primary"
                    />
                    <div>
                      <div className="font-medium text-foreground">Storage Tank Required</div>
                      <div className="text-step-0 text-muted-foreground">JoJo / SBS tank with booster pump</div>
                    </div>
                  </label>
                </motion.div>

                <motion.div
                  key="storageVolume-field"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: storageRequired ? 1 : 0, x: storageRequired ? 0 : -20 }}
                  transition={{ duration: 0.4, delay: 0.1 + fieldFocusProgress(5, 10) * 0.3 }}
                >
                  {storageRequired && (
                    <div className="ml-12 lg:ml-14 mt-2">
                      <label htmlFor="storageVolume" className="input-label">Storage Volume (litres)</label>
                      <input
                        {...register("storageVolume")}
                        id="storageVolume"
                        type="number"
                        placeholder="e.g. 20000"
                        className="input-field"
                      />
                    </div>
                  )}
                </motion.div>

                <motion.div
                  key="solarRequired-field"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.1 + fieldFocusProgress(6, 10) * 0.3 }}
                >
                  <label className="flex items-center gap-3 p-4 lg:p-5 rounded-xl border border-border hover:bg-muted/50 cursor-pointer transition-colors">
                    <input
                      type="checkbox"
                      {...register("solarRequired")}
                      className="w-5 h-5 rounded border-border text-primary focus:ring-primary"
                    />
                    <div>
                      <div className="font-medium text-foreground">Solar Power System</div>
                      <div className="text-step-0 text-muted-foreground">PV array + MPPT controller (off-grid or hybrid)</div>
                    </div>
                  </label>
                </motion.div>

                <motion.div
                  key="backupRequired-field"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.1 + fieldFocusProgress(7, 10) * 0.3 }}
                >
                  <label className="flex items-center gap-3 p-4 lg:p-5 rounded-xl border border-border hover:bg-muted/50 cursor-pointer transition-colors">
                    <input
                      type="checkbox"
                      {...register("backupRequired")}
                      className="w-5 h-5 rounded border-border text-primary focus:ring-primary"
                    />
                    <div>
                      <div className="font-medium text-foreground">Backup Power (Battery / Generator)</div>
                      <div className="text-step-0 text-muted-foreground">For 24/7 operation during load-shedding</div>
                    </div>
                  </label>
                </motion.div>

                <motion.div
                  key="monitoringRequired-field"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.1 + fieldFocusProgress(8, 10) * 0.3 }}
                >
                  <label className="flex items-center gap-3 p-4 lg:p-5 rounded-xl border border-border hover:bg-muted/50 cursor-pointer transition-colors">
                    <input
                      type="checkbox"
                      {...register("monitoringRequired")}
                      className="w-5 h-5 rounded border-border text-primary focus:ring-primary"
                    />
                    <div>
                      <div className="font-medium text-foreground">Remote Monitoring & Telemetry</div>
                      <div className="text-step-0 text-muted-foreground">GSM/LTE pressure, flow, level + mobile dashboard</div>
                    </div>
                  </label>
                </motion.div>
              </motion.div>
            )}

            {/* Step 3: Contact */}
            {currentStep === 3 && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1, duration: 0.4 }}
                className="space-y-6 lg:space-y-7"
              >
                <h3 className="font-display text-step-2 font-bold text-foreground">Your Details</h3>
                <p className="text-step-0 text-muted-foreground">We'll send a detailed technical proposal with specifications and budget estimate.</p>

                <div className="grid gap-5 lg:gap-6 md:grid-cols-2">
                  <motion.div
                    key="name-field"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: 0.1 + fieldFocusProgress(0, 7) * 0.3 }}
                  >
                    <label htmlFor="name" className="input-label">Full Name</label>
                    <input
                      {...register("name")}
                      id="name"
                      type="text"
                      placeholder="John Smith"
                      className="input-field"
                    />
                    {errors.name && <p className="input-error">{errors.name.message}</p>}
                  </motion.div>

                  <motion.div
                    key="email-field"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: 0.1 + fieldFocusProgress(1, 7) * 0.3 }}
                  >
                    <label htmlFor="email" className="input-label">Email Address</label>
                    <input
                      {...register("email")}
                      id="email"
                      type="email"
                      placeholder="john@company.co.za"
                      className="input-field"
                    />
                    {errors.email && <p className="input-error">{errors.email.message}</p>}
                  </motion.div>

                  <motion.div
                    key="phone-field"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: 0.1 + fieldFocusProgress(2, 7) * 0.3 }}
                  >
                    <label htmlFor="phone" className="input-label">Phone Number</label>
                    <input
                      {...register("phone")}
                      id="phone"
                      type="tel"
                      placeholder="+27 82 123 4567"
                      className="input-field"
                    />
                    {errors.phone && <p className="input-error">{errors.phone.message}</p>}
                  </motion.div>

                  <motion.div
                    key="company-field"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: 0.1 + fieldFocusProgress(3, 7) * 0.3 }}
                  >
                    <label htmlFor="company" className="input-label">Company (optional)</label>
                    <input
                      {...register("company")}
                      id="company"
                      type="text"
                      placeholder="Company / Trust name"
                      className="input-field"
                    />
                  </motion.div>
                </div>

                <motion.div
                  key="preferredContact-field"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.1 + fieldFocusProgress(4, 7) * 0.3 }}
                >
                  <label htmlFor="preferredContact" className="input-label">Preferred Contact Method</label>
                  <select {...register("preferredContact")} id="preferredContact" className="input-field">
                    <option value="phone">Phone Call</option>
                    <option value="email">Email</option>
                    <option value="whatsapp">WhatsApp</option>
                  </select>
                </motion.div>

                <motion.div
                  key="notes-field"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.1 + fieldFocusProgress(5, 7) * 0.3 }}
                >
                  <label htmlFor="notes" className="input-label">Additional Notes</label>
                  <textarea
                    {...register("notes")}
                    id="notes"
                    rows={4}
                    placeholder="Any specific requirements, constraints, or questions..."
                    className="input-field resize-none"
                  />
                </motion.div>

                {submitStatus === "error" && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-600 flex flex-col gap-3"
                  >
                    <div className="flex items-center gap-3">
                      <AlertCircle className="w-5 h-5 flex-shrink-0" />
                      <p>Failed to submit. Please try again, call us on <a href="tel:+27697823969" className="underline font-medium">+27 69 782 3969</a>, or send via WhatsApp:</p>
                    </div>
                    {waFallbackUrl && (
                      <a
                        href={waFallbackUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-primary gap-2 self-start"
                      >
                        Send via WhatsApp instead
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                  </motion.div>
                )}

                {submitStatus === "success" && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="p-6 rounded-xl bg-green-500/10 border border-green-500/20 text-green-700 text-center"
                  >
                    <CheckCircle2 className="w-10 h-10 mx-auto mb-3 text-green-600" />
                    <h4 className="font-display text-step-2 font-bold mb-2">Commissioning Request Submitted</h4>
                    <p className="text-step-0 mb-4">Our engineering team will review your requirements and send a detailed technical proposal within 24 hours.</p>
                    <p className="text-step-0 font-mono">Reference: JJH-{Date.now().toString(36).toUpperCase()}</p>
                  </motion.div>
                )}
              </motion.div>
            )}
          </motion.form>
        </AnimatePresence>

        {/* Navigation */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.4 }}
          className="flex justify-between mt-10 pt-6 border-t border-border"
        >
          <motion.button
            type="button"
            onClick={prevStep}
            disabled={currentStep === 1}
            whileHover={{ x: -2 }}
            whileTap={{ scale: 0.98 }}
            className="btn-outline gap-2"
          >
            <ChevronLeft className="w-4 h-4" />
            Back
          </motion.button>

          {currentStep < 3 ? (
            <motion.button
              type="submit"
              whileHover={{ x: 2 }}
              whileTap={{ scale: 0.98 }}
              disabled={isSubmitting || submitStatus === "success"}
              className="btn-primary gap-2"
            >
              Next
              <ChevronRight className="w-4 h-4" />
            </motion.button>
          ) : (
            <motion.button
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              disabled={isSubmitting || submitStatus === "success"}
              className="btn-primary gap-2"
            >
              {isSubmitting ? "Submitting..." : "Submit Commissioning Request"}
              <ExternalLink className="w-4 h-4" />
            </motion.button>
          )}
        </motion.div>

        {/* Trust Indicators */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="mt-16 grid gap-4 md:grid-cols-3 max-w-3xl mx-auto text-center"
        >
          {[
            { icon: ShieldCheck, title: "24hr Response", desc: "Technical proposal within 24 hours" },
            { icon: CheckCircle2, title: "No Obligation", desc: "Free site assessment & quotation" },
            { icon: Wrench, title: "Engineered", desc: "Every spec reviewed by Pr.Eng" },
          ].map((item, i) => (
            <div key={i} className="p-4 rounded-xl bg-card border border-border">
              <div className="w-10 h-10 mx-auto mb-3 rounded-lg flex items-center justify-center bg-primary/10">
                <item.icon className="w-5 h-5 text-primary" />
              </div>
              <div className="font-display text-step-0 font-bold text-foreground">{item.title}</div>
              <div className="text-step--1 text-muted-foreground mt-1">{item.desc}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}