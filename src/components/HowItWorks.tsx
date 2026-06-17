import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Hospital, Sliders, HeartPulse, Sparkles, Shield, ChevronRight, Check } from "lucide-react";

interface HowItWorksProps {
  onToast?: (message: string, type?: "success" | "info" | "warning") => void;
}

export default function HowItWorks({ onToast }: HowItWorksProps) {
  const [activeStep, setActiveStep] = useState(1);

  const steps = [
    {
      id: 1,
      title: "Register Hospital",
      shortDesc: "Submit your institutional profile and claim your dedicated subdomain",
      detailedDesc: "Create your healthcare group or private practice portal in minutes. Input hospital facilities information, add branches, and secure your clinical SSL subdomains (e.g., mercy.medicore-hms.com).",
      cta: "Create practice space",
      visualTitle: "Hospital Profile Workspace"
    },
    {
      id: 2,
      title: "Configure Modules",
      shortDesc: "Turn on required clinical rooms, pharmacy desks, or billing vaults",
      detailedDesc: "Customize your MediCore subscription workspace. Pick and pair required clinical suites from our folder of 24 modules (e.g., enable EMR + Pharmacy + Billing and disable unused modules for zero visual clutter).",
      cta: "Enable clinical modules",
      visualTitle: "Department Config Matrix"
    },
    {
      id: 3,
      title: "Start Managing Patients",
      shortDesc: "Invite clinicians, nurses, and open digital patient intake queues",
      detailedDesc: "Generate magic links to safely onboard doctors, nurses, and assistants under secure role-based keys. Open self-booking client interfaces, sync HL7 PACS, and start running inpatient bed flows instantly.",
      cta: "Open clinic queue",
      visualTitle: "Live Patient Companion Portal"
    }
  ];

  return (
    <section id="how-it-works" className="py-20 bg-white dark:bg-[#0B1120] transition-colors relative overflow-hidden select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs uppercase font-mono tracking-widest font-extrabold text-[#2563EB] bg-blue-50 dark:bg-blue-950/40 px-3 py-1 rounded-full">
            Deployment Roadmap
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-950 dark:text-white font-display tracking-tight">
            Deploy MediCore in Three Simple Phases
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-sm sm:text-base">
            No local databases to provision. No clunky server installations. Re-engineer your hospital workflow instantly in days instead of months.
          </p>
        </div>

        {/* Timeline body columns */}
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* Left: Interactive Timeline checklist */}
          <div className="lg:col-span-5 space-y-4 relative">
            
            {/* Background line binding the steps */}
            <div className="absolute left-[26px] top-6 bottom-6 w-0.5 bg-gray-100 dark:bg-gray-800 -z-0" />

            {steps.map((st) => {
              const isActive = activeStep === st.id;
              const isPassed = activeStep > st.id;

              return (
                <div
                  key={st.id}
                  onClick={() => setActiveStep(st.id)}
                  className={`relative p-5 rounded-2xl flex items-start gap-4 transition-all duration-300 cursor-pointer border ${
                    isActive
                      ? "bg-teal-50/50 dark:bg-teal-950/15 border-teal-200 dark:border-teal-900/60 shadow-sm"
                      : "bg-white dark:bg-transparent border-transparent hover:bg-neutral-50 dark:hover:bg-gray-900/40"
                  }`}
                  id={`how-step-link-${st.id}`}
                >
                  {/* Step bubble */}
                  <div
                    className={`relative z-10 w-9.5 h-9.5 rounded-full flex items-center justify-center text-sm font-black transition-all ${
                      isActive
                        ? "bg-teal-700 text-white ring-4 ring-teal-100 dark:ring-teal-950"
                        : isPassed
                        ? "bg-teal-500 text-white"
                        : "bg-gray-150 text-gray-500 dark:bg-gray-800"
                    }`}
                  >
                    {isPassed ? <Check className="w-5 h-5 shrink-0" /> : <span>0{st.id}</span>}
                  </div>

                  {/* Contents */}
                  <div className="flex-1 space-y-1">
                    <h4 className={`text-base font-bold transition-colors ${isActive ? "text-teal-900 dark:text-teal-300" : "text-gray-800 dark:text-gray-300"}`}>
                      {st.title}
                    </h4>
                    <p className="text-xs text-gray-500 dark:text-gray-450 leading-relaxed">
                      {st.shortDesc}
                    </p>

                    {/* Expand detail */}
                    <AnimatePresence initial={false}>
                      {isActive && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          className="pt-2 text-xs text-gray-650 dark:text-gray-400 leading-normal"
                        >
                          <p>{st.detailedDesc}</p>
                          <button
                            onClick={() => {
                              if (onToast) {
                                onToast(`Redirecting to wizard for step ${st.id}: ${st.title}...`, "info");
                              } else {
                                alert(`Redirecting to wizard for step ${st.id}...`);
                              }
                            }}
                            className="mt-3.5 px-4 py-1.5 rounded-lg bg-teal-700 text-white font-extrabold flex items-center gap-1 hover:bg-teal-600 shadow-md text-[11px]"
                            id={`btn-how-cta-${st.id}`}
                          >
                            <span>{st.cta}</span>
                            <ChevronRight className="w-3.5 h-3.5" />
                          </button>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right: Custom visual workspace frame corresponding to activeStep */}
          <div className="lg:col-span-7 relative flex justify-center">
            
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStep}
                initial={{ opacity: 0, scale: 0.95, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: -10 }}
                transition={{ duration: 0.3 }}
                className="w-full aspect-[4/3] rounded-3xl bg-neutral-50 dark:bg-[#0c1222] border border-gray-150 dark:border-teal-950/20 p-5 shadow-2xl flex flex-col justify-between"
              >
                <div>
                  {/* Visual Header */}
                  <div className="flex items-center justify-between pb-3.5 border-b border-gray-150 dark:border-gray-800/20 mb-4">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-teal-500 animate-ping" />
                      <h4 className="text-xs font-mono font-extrabold uppercase text-teal-800 dark:text-teal-400">
                        {steps[activeStep - 1].visualTitle}
                      </h4>
                    </div>
                    <span className="text-[10px] font-mono text-gray-500">Workspace Sandbox active</span>
                  </div>

                  {/* Rendering step-specific visuals panels */}
                  {activeStep === 1 && (
                    <div className="space-y-4">
                      {/* Fake registration inputs */}
                      <div className="space-y-2 text-xs">
                        <label className="block text-gray-500 font-bold">ORGANIZATION NAME</label>
                        <input
                          type="text"
                          disabled
                          value="Saint Luke Clinical Centre"
                          className="w-full p-2.5 rounded-lg bg-white dark:bg-slate-950 border border-gray-150/60 dark:border-gray-850 text-gray-900 dark:text-white text-xs font-semibold"
                        />
                      </div>
                      
                      <div className="grid grid-cols-2 gap-3 text-xs">
                        <div className="space-y-1">
                          <label className="block text-gray-500 font-bold">SUBDOMAIN URL</label>
                          <div className="flex items-center p-2.5 rounded-lg bg-white dark:bg-slate-950 border border-gray-150/60 dark:border-gray-850">
                            <span className="text-[#14B8A6] font-extrabold mr-1">st-luke</span>
                            <span className="text-gray-400">.medicore.com</span>
                          </div>
                        </div>
                        <div className="space-y-1">
                          <label className="block text-gray-500 font-bold">GEOGRAPHY</label>
                          <input
                            type="text"
                            disabled
                            value="London, UK (Multi-Region EU)"
                            className="w-full p-2.5 rounded-lg bg-white dark:bg-[#060a12] border border-gray-155 text-gray-900 dark:text-white"
                          />
                        </div>
                      </div>

                      <div className="p-3 rounded-lg bg-blue-500/15 border-l-4 border-blue-500 flex items-center gap-2 text-[#2563EB] dark:text-blue-400 text-xs">
                        <Shield className="w-4 h-4 shrink-0" />
                        <span className="font-semibold">SSL Certificate provisioning completes under secure client key files.</span>
                      </div>
                    </div>
                  )}

                  {activeStep === 2 && (
                    <div className="space-y-3">
                      <p className="text-[10.5px] font-medium text-gray-500">Pick required hospital suites to render on doctor dashboards:</p>
                      
                      <div className="grid grid-cols-2 gap-2 text-xs">
                        {[
                          { name: "Electronic Medical Records", selected: true },
                          { name: "Smart Appointments", selected: true },
                          { name: "Unified Billing Engine", selected: true },
                          { name: "General Payroll ledger", selected: true },
                          { name: "Laboratory Pathology", selected: false },
                          { name: "Radiology DICOM Pacs", selected: false }
                        ].map((item, idx) => (
                          <div
                            key={idx}
                            className={`p-2.5 rounded-lg border flex items-center justify-between font-bold ${
                              item.selected
                                ? "bg-teal-500/10 border-teal-500/40 text-teal-800 dark:text-teal-300"
                                : "bg-white dark:bg-[#070b13] border-gray-150 text-gray-400"
                            }`}
                          >
                            <span>{item.name}</span>
                            <div className={`w-4.5 h-4.5 rounded-full flex items-center justify-center border ${
                              item.selected ? "bg-teal-500 border-teal-500 text-white" : "border-gray-200"
                            }`}>
                              {item.selected && <Check className="w-3 h-3 stroke-[3]" />}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {activeStep === 3 && (
                    <div className="space-y-3.5">
                      {/* Intake visual preview */}
                      <div className="p-3 bg-[#14B8A6]/10 border-l-4 border-[#14B8A6] rounded-xl flex items-center justify-between">
                        <div>
                          <p className="text-[11px] font-extrabold text-teal-850 dark:text-teal-300 uppercase font-mono tracking-wider">Live Intake Stream</p>
                          <h5 className="text-[13px] font-extrabold text-gray-900 dark:text-white mt-0.5">Sloane Fitzpatrick Registered Successfully</h5>
                          <p className="text-[10.5px] text-gray-500">Reason: Acute Abdomen Pain • Allocated ICU Room A Bed 4</p>
                        </div>
                        <span className="text-[10px] bg-teal-500 text-white px-2 py-0.5 rounded-full font-bold">ACTIVE</span>
                      </div>

                      {/* Clinician Onboard magic list */}
                      <div className="p-3 bg-white dark:bg-[#060a12] border border-gray-150/60 rounded-xl space-y-1.5 text-xs">
                        <p className="text-gray-400 font-extrabold text-[10px] uppercase font-mono tracking-wider">Invited Clinicians roster</p>
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-gray-800 dark:text-gray-200">Dr. Sarah Jenkins (Cardiology Specialist)</span>
                          <span className="text-emerald-500 text-[10px] font-mono font-bold">Active</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-gray-800 dark:text-gray-200">Nurse Clara Oswald (Emergency Lead)</span>
                          <span className="text-emerald-500 text-[10px] font-mono font-bold">Active</span>
                        </div>
                      </div>
                    </div>
                  )}

                </div>

                {/* Card footer metrics */}
                <div className="pt-4 border-t border-gray-155 dark:border-gray-850 flex items-center justify-between text-xs text-gray-500">
                  <span className="font-mono text-gray-400">Step {activeStep} of 3 completed</span>
                  <div className="flex gap-1.5">
                    <button
                      onClick={() => setActiveStep(prev => prev > 1 ? prev - 1 : 1)}
                      className="px-2 py-1 rounded bg-gray-200 dark:bg-gray-800 hover:bg-gray-300 disabled:opacity-40 transition-colors text-[10.5px] font-bold"
                      disabled={activeStep === 1}
                    >
                      Previous
                    </button>
                    <button
                      onClick={() => setActiveStep(prev => prev < 3 ? prev + 1 : 1)}
                      className="px-2.5 py-1 rounded bg-teal-700 text-white hover:bg-teal-600 transition-colors text-[10.5px] font-bold"
                    >
                      {activeStep === 3 ? "Restart" : "Next Phase"}
                    </button>
                  </div>
                </div>

              </motion.div>
            </AnimatePresence>

          </div>

        </div>
      </div>
    </section>
  );
}
