import { motion } from "motion/react";
import {
  FileText,
  CalendarCheck,
  Shield,
  Activity,
  Boxes,
  Database,
  Users,
  CreditCard,
  Pill,
  BarChart,
  Network,
  Cpu,
  ChevronRight,
  ClipboardList
} from "lucide-react";

export default function KeyFeatures() {
  const featuresList = [
    {
      title: "Electronic Medical Records (EMR)",
      badge: "Clinical Core",
      subtitle: "A complete, longitudinal view of patient health history",
      description: "Replaces unorganized paper charts and folders with a chronological master timeline. Tracks vitals, allergies, diagnostic scans, and physician notes compiled securely.",
      icon: FileText,
      points: ["Structured clinical templates", "HL7/FHIR health interoperability", "Allergy alert triggers", "Interactive vital graphing"]
    },
    {
      title: "Pharmacy & Medication Automation",
      badge: "Supply & Care",
      subtitle: "Eliminate dispensing errors and secure medication refills",
      description: "Directly bridges physicians writing prescriptions and the pharmacy counter. Runs real-time drug interaction checks against patient files to safeguard administration.",
      icon: Pill,
      points: ["Barcoded vial scanner verification", "Dynamic inventory deduction", "Interactions safeguard check", "Auto-approve refills queue"]
    },
    {
      title: "AI Clinical Decision Analytics",
      badge: "Model Support",
      subtitle: "Uncover operational and diagnostic bottlenecks before they occur",
      description: "Processes large sets of clinical operational metrics to predict patient readmissions risk, forecast ICU bed capacities, and track doctor turnaround timelines.",
      icon: Cpu,
      points: ["Sepsis early warning signals", "Seasonal admissions forecast", "ICD-10 clinical coding helper", "Doctor consultation scorecards"]
    },
    {
      title: "Multi-Hospital Multi-Branch Network",
      badge: "Enterprise",
      subtitle: "Consolidate health operations across distinct regional clinics",
      description: "Manage billing accounts, inventories, staff rosters, and patient archives across different physical buildings from a single super-admin browser tab.",
      icon: Network,
      points: ["Federated master patient indexes", "Cross-branch supply dispatch", "Consolidated group ledgers", "Regional role-based policies"]
    }
  ];

  return (
    <section id="features-list" className="py-20 bg-gray-50/50 dark:bg-[#070b13] transition-colors overflow-hidden select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-xs uppercase font-mono tracking-widest font-extrabold text-teal-700 dark:text-teal-400 bg-teal-50 dark:bg-teal-950/40 px-3 py-1 rounded-full">
            Key Features Deep-dive
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-950 dark:text-white font-display tracking-tight">
            Comprehensive Hospital Capabilities Designed for Modern Care
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-sm sm:text-base">
            MediCore HMS bridges the communication gap between clinical rooms, laboratories, and billing departments to provide unified institutional velocity.
          </p>
        </div>

        {/* Alternating layouts */}
        <div className="space-y-20">
          {featuresList.map((feat, index) => {
            const isAlternate = index % 2 !== 0;
            const IconComponent = feat.icon;

            return (
              <div
                key={index}
                className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center"
              >
                
                {/* Text Block */}
                <motion.div
                  initial={{ opacity: 0, x: isAlternate ? 30 : -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6 }}
                  className={`lg:col-span-6 space-y-6 ${isAlternate ? "lg:order-last" : ""}`}
                >
                  <div className="space-y-2">
                    <span className="text-xs uppercase font-mono font-extrabold tracking-widest text-[#2563EB] dark:text-blue-400">
                      {feat.badge}
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-extrabold text-gray-950 dark:text-white leading-tight font-display">
                      {feat.title}
                    </h3>
                    <p className="text-sm font-semibold text-teal-650 dark:text-teal-400 font-sans">
                      {feat.subtitle}
                    </p>
                  </div>

                  <p className="text-sm text-gray-650 dark:text-gray-450 leading-relaxed">
                    {feat.description}
                  </p>

                  <div className="grid grid-cols-2 gap-3.5 pt-2">
                    {feat.points.map((pt, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <div className="w-5 h-5 rounded-full bg-teal-50 dark:bg-teal-900/30 flex items-center justify-center text-teal-600 dark:text-teal-400 shrink-0">
                          <span className="text-[10px] font-black">✓</span>
                        </div>
                        <span className="text-xs font-bold text-gray-700 dark:text-gray-300">
                          {pt}
                        </span>
                      </div>
                    ))}
                  </div>
                </motion.div>

                {/* Aesthetic Visual Side Illustration Card representing the feature */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.95, x: isAlternate ? -30 : 30 }}
                  whileInView={{ opacity: 1, scale: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  className="lg:col-span-6 relative aspect-[4/3] rounded-3xl bg-white dark:bg-gray-900 border border-gray-100 dark:border-teal-950/20 shadow-xl p-6 overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    {/* Header bar icon detail */}
                    <div className="flex items-center justify-between pb-4 border-b border-gray-100 dark:border-gray-800">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl bg-teal-50 dark:bg-teal-950/30 flex items-center justify-center text-teal-700 dark:text-teal-400">
                          <IconComponent className="w-5 h-5" />
                        </div>
                        <div>
                          <p className="text-xs font-bold text-gray-950 dark:text-white">{feat.title}</p>
                          <p className="text-[9px] text-gray-400 font-mono">SUB-SYSTEM ACTIVE</p>
                        </div>
                      </div>
                      <span className="text-[9px] font-bold font-mono bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 px-1.5 py-0.5 rounded uppercase">
                        HL7 Guarded
                      </span>
                    </div>

                    {/* Dummy visual graphics based on index */}
                    {index === 0 && (
                      <div className="py-4 space-y-2.5">
                        <div className="p-3 bg-gray-50 dark:bg-slate-950/10 rounded-xl space-y-1.5">
                          <p className="text-[11px] font-bold text-gray-800 dark:text-gray-200">Patient Allergy Manifest</p>
                          <div className="flex flex-wrap gap-1.5">
                            <span className="text-[9px] font-extrabold bg-red-100 text-red-800 px-2 py-0.5 rounded-full uppercase">Penicillin (Severe)</span>
                            <span className="text-[9px] font-extrabold bg-amber-100 text-amber-800 px-2 py-0.5 rounded-full uppercase">Lactose (Mild)</span>
                            <span className="text-[9px] font-extrabold bg-gray-100 text-gray-700 px-2 py-0.5 rounded-full uppercase">Latex Gloves</span>
                          </div>
                        </div>
                        <div className="p-3 bg-gray-50 dark:bg-slate-950/10 rounded-xl space-y-1.5">
                          <p className="text-[11px] font-bold text-gray-800 dark:text-gray-200">Latest Vital Recording (10:30 AM)</p>
                          <div className="grid grid-cols-3 gap-2 text-[10px] font-mono text-gray-500 dark:text-gray-400">
                            <div>BP: <strong className="text-gray-800 dark:text-white">120/80</strong></div>
                            <div>SpO2: <strong className="text-gray-800 dark:text-white">99%</strong></div>
                            <div>Pulse: <strong className="text-[#14B8A6]">72 bpm</strong></div>
                          </div>
                        </div>
                      </div>
                    )}

                    {index === 1 && (
                      <div className="py-4 space-y-2.5">
                        <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-slate-950/10 rounded-xl">
                          <div>
                            <p className="text-[11px] font-bold text-gray-900 dark:text-white">Amoxicillin 500mg (Refill #2)</p>
                            <p className="text-[9px] text-[#2563EB] font-serif">Issued by Dr. Sarah Jenkins</p>
                          </div>
                          <span className="text-[9px] font-bold bg-teal-100 text-teal-800 dark:bg-teal-950/50 dark:text-teal-400 px-2 py-0.5 rounded font-mono uppercase">BARCODE READY</span>
                        </div>
                        <div className="p-2.5 bg-red-500/10 border-l-4 border-red-500 rounded text-[10px] text-red-800 dark:text-red-400 font-semibold">
                          ⚠️ Safeguard warning: Patient allergy PENICILLIN overlaps with Beta-lactam molecules. Check alternative.
                        </div>
                      </div>
                    )}

                    {index === 2 && (
                      <div className="py-4 space-y-3">
                        <p className="text-[10px] font-mono text-gray-400 uppercase tracking-widest">Live Predictive Facility capacity analysis</p>
                        <div className="space-y-1.5 text-xs text-gray-700 dark:text-gray-300">
                          <div className="flex justify-between font-semibold">
                            <span>Predicted Flu admissions (Next 14 Days)</span>
                            <span className="text-red-550">+150 admissions (+82%)</span>
                          </div>
                          <div className="w-full h-1.5 rounded-full bg-gray-100 overflow-hidden">
                            <div className="h-full bg-red-500" style={{ width: "82%" }} />
                          </div>
                        </div>
                        <div className="p-2 bg-blue-500/10 rounded text-[10px] text-[#2563EB] dark:text-blue-400 font-bold leading-tight">
                          💡 Suggestion: Deploy 3 secondary floating nurses and prepare +12 extra Emergency triage blocks.
                        </div>
                      </div>
                    )}

                    {index === 3 && (
                      <div className="py-4 space-y-2.5">
                        <div className="grid grid-cols-3 gap-2 text-center">
                          {[
                            { name: "Wing Central", active: "148 registered" },
                            { name: "Wing North", active: "92 registered" },
                            { name: "Wing Pediatric", active: "42 registered" }
                          ].map((b, i) => (
                            <div key={i} className="p-2 rounded bg-gray-50 dark:bg-slate-950/40 border border-gray-100">
                              <p className="text-[10px] font-extrabold text-gray-900 dark:text-white">{b.name}</p>
                              <span className="text-[9px] font-light text-teal-700 dark:text-teal-400 font-mono uppercase">{b.active}</span>
                            </div>
                          ))}
                        </div>
                        <p className="text-[10px] text-gray-400 text-center italic mt-1 pb-1">All database servers replicated across 3 geographical nodes.</p>
                      </div>
                    )}
                  </div>

                  {/* Aesthetic visual graphics container footer */}
                  <div className="pt-3 border-t border-gray-150 dark:border-gray-800 flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
                    <span className="text-[10px] font-mono uppercase">Reference File: HMS-C{index + 10}</span>
                    <a href="#demo" className="text-teal-600 dark:text-teal-400 font-extrabold inline-flex items-center gap-0.5 hover:underline">
                      Review dashboard
                      <ChevronRight className="w-3.5 h-3.5" />
                    </a>
                  </div>

                  <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-teal-700 via-[#14B8A6] to-[#2563EB]" />
                </motion.div>

              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
