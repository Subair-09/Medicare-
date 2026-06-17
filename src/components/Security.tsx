import { motion } from "motion/react";
import { Lock, ShieldAlert, UserCheck, History, CloudDownload, Key, Network, ShieldCheck } from "lucide-react";
import { SECURITY_FEATURES } from "../types";

export default function Security() {
  const getIcon = (name: string) => {
    const className = "w-5.5 h-5.5 text-teal-700 dark:text-teal-400";
    switch (name) {
      case "Lock":
        return <Lock className={className} />;
      case "ShieldAlert":
        return <ShieldAlert className={className} />;
      case "UserCheck":
        return <UserCheck className={className} />;
      case "History":
        return <History className={className} />;
      case "CloudDownload":
        return <CloudDownload className={className} />;
      case "Key":
        return <Key className={className} />;
      case "Network":
        return <Network className={className} />;
      default:
        return <ShieldCheck className={className} />;
    }
  };

  return (
    <section id="security" className="py-20 bg-white dark:bg-[#0B1120] transition-colors relative overflow-hidden select-none">
      
      {/* Decorative Blur Backgrounds */}
      <div className="absolute top-12 left-1/3 w-[300px] h-[300px] bg-teal-500/5 rounded-full blur-[80px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-xs uppercase font-mono tracking-widest font-extrabold text-[#2563EB] bg-blue-50 dark:bg-blue-950/40 px-3 py-1 rounded-full">
            Security & Trust Vault
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-950 dark:text-white font-display tracking-tight">
            Military-Grade Safeguards for Protected Health Information
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-sm sm:text-base">
            Your patient records are fully guarded. MediCore HMS meets and exceeds all global electronic data privacy and clinical storage compliance audits.
          </p>
        </div>

        {/* Security badges row */}
        <div className="flex flex-wrap items-center justify-center gap-6 lg:gap-10 pb-6 border-b border-gray-100 dark:border-gray-800">
          {[
            { tag: "HIPAA COMPLIANT", desc: "Meets Title II Security Rule standards" },
            { tag: "GDPR READY", desc: "Full European health custody audits" },
            { tag: "SOC 2 TYPE II Certified", desc: "Annual rigorous operational audits" },
            { tag: "HL7/FHIR Secure", desc: "Authorized encrypted integrations" }
          ].map((b, idx) => (
            <div key={idx} className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-teal-50 dark:bg-teal-950/30 flex items-center justify-center text-teal-600">
                <ShieldCheck className="w-4.5 h-4.5" />
              </div>
              <div>
                <p className="text-xs font-black tracking-wider text-gray-955 dark:text-gray-250 uppercase font-mono">{b.tag}</p>
                <p className="text-[10px] text-gray-400">{b.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Grid features */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 pt-2">
          {SECURITY_FEATURES.map((feat, index) => (
            <div
              key={index}
              className="p-6 rounded-2.5xl bg-neutral-50 hover:bg-neutral-50/50 dark:bg-gray-900/30 border border-gray-100 dark:border-teal-950/15 flex flex-col justify-between hover:border-teal-500/10 transition-colors"
              id={`security-card-${index}`}
            >
              <div className="space-y-4">
                {/* Icon Container */}
                <div className="w-10 h-10 rounded-xl bg-white dark:bg-gray-800 flex items-center justify-center shadow-sm">
                  {getIcon(feat.iconName)}
                </div>
                
                <div className="space-y-1.5">
                  <h3 className="text-base font-bold text-gray-955 dark:text-white">{feat.title}</h3>
                  <p className="text-xs text-gray-650 dark:text-gray-400 leading-relaxed">{feat.description}</p>
                </div>
              </div>

              <div className="mt-5 pt-3 border-t border-gray-100 dark:border-gray-800 flex items-center justify-between text-[10px] uppercase font-mono font-bold tracking-wider">
                <span className="text-emerald-500">Security Assured</span>
                <span className="text-gray-400">Node S-{index + 201}</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
