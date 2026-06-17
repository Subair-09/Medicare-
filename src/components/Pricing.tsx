import { useState } from "react";
import { motion } from "motion/react";
import { Check, ArrowRight, ShieldAlert, Sparkles, AlertCircle } from "lucide-react";

interface PricingProps {
  onBookDemoClick: () => void;
  onGetStartedClick: () => void;
}

export default function Pricing({ onBookDemoClick, onGetStartedClick }: PricingProps) {
  const [billingCycle, setBillingCycle] = useState<"monthly" | "annual">("monthly");

  const plans = [
    {
      name: "Starter",
      description: "Best for sole practitioners, independent private clinics, and local dental/medical points.",
      monthlyPrice: 149,
      annualPrice: 119,
      badge: "Clinic Core",
      features: [
        "Single branch facility space",
        "Up to 5 active Doctor profiles",
        "Unlimited patients database record",
        "Interactive Electronic Charts (EMR)",
        "Unified billing receipts maker",
        "Standard HL7 transmission queues",
        "Standard Email & live chat support"
      ]
    },
    {
      name: "Professional",
      description: "Best for mid-sized multi-specialty clinical centers and regional public/private hospital wings.",
      monthlyPrice: 399,
      annualPrice: 319,
      badge: "Best Seller • Hospital Choice",
      isPopular: true,
      features: [
        "Up to 3 distinct physical buildings",
        "Up to 45 active Doctor profiles",
        "AI Appointment slots auto-scheduler",
        "Pharmacy barcode dispensing integration",
        "DICOM Radiology PACS viewer (In-Browser)",
        "Direct clearinghouse co-pay claims syncing",
        "24/7 Priority Support (under 30 mins SMS)"
      ]
    },
    {
      name: "Enterprise",
      description: "Best for nationwide hospital chains, regional health boards, and massive university medical branches.",
      monthlyPrice: "Custom",
      annualPrice: "Custom",
      badge: "Unlimited Network",
      features: [
        "Unlimited branches & medical nodes",
        "Unlimited doctor & nurse licenses",
        "All 24 MediCore HMS modules enabled",
        "Secure Developer API & full webhooks",
        "Dedicated Clinical Implementation Engineer",
        "Offline-mesh local database sync hardware",
        "15 min phone Hotline SLA guarantee"
      ]
    }
  ];

  return (
    <section id="pricing" className="py-20 bg-gray-50 dark:bg-[#070b13] transition-colors relative overflow-hidden select-none">
      
      {/* Background Gradients */}
      <div className="absolute top-1/4 right-1/4 w-[400px] h-[400px] bg-teal-500/5 rounded-full blur-[100px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-xs uppercase font-mono tracking-widest font-extrabold text-[#2563EB] bg-blue-50 dark:bg-blue-950/40 px-3 py-1 rounded-full">
            Transparent Pricing plans
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-950 dark:text-white font-display tracking-tight">
            Flexible Scales to Fit Any Institutional Budget
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-sm sm:text-base">
            Choose a tier and configure modules on-demand. Switch cycles or tiers anytime. No lock-ins or hidden hardware transaction fees.
          </p>
        </div>

        {/* Monthly vs Annual Toggle */}
        <div className="flex items-center justify-center gap-3.5 pb-2">
          <span className={`text-xs sm:text-sm font-bold ${billingCycle === "monthly" ? "text-teal-900 dark:text-teal-350" : "text-gray-400"}`}>
            Billed Monthly
          </span>
          
          <button
            onClick={() => setBillingCycle(prev => prev === "monthly" ? "annual" : "monthly")}
            className="w-13 h-7.5 rounded-full bg-teal-800 dark:bg-teal-950/80 p-1 flex items-center relative transition-colors focus:outline-none"
            aria-label="Toggle Billing Cycle"
            id="btn-pricing-cycle-toggle"
          >
            <motion.div
              layout
              className="w-5.5 h-5.5 rounded-full bg-white shadow-sm"
              animate={{ x: billingCycle === "annual" ? "24px" : "0px" }}
              transition={{ type: "spring", stiffness: 450, damping: 30 }}
            />
          </button>

          <div className="flex items-center gap-1.5">
            <span className={`text-xs sm:text-sm font-bold ${billingCycle === "annual" ? "text-teal-950 dark:text-teal-300" : "text-gray-400"}`}>
              Billed Annually
            </span>
            <span className="bg-[#14B8A6] text-teal-980 text-[10px] font-black px-2 py-0.5 rounded-full uppercase tracking-wider animate-pulse">
              Save 20%
            </span>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid md:grid-cols-3 gap-6.5 max-w-6xl mx-auto pt-4 items-stretch">
          {plans.map((p, index) => {
            const isProfessional = p.isPopular;
            const isEnterprise = p.name === "Enterprise";

            let displayPrice: string | number = "";
            if (billingCycle === "monthly") {
              displayPrice = p.monthlyPrice === "Custom" ? "Custom" : `$${p.monthlyPrice}`;
            } else {
              displayPrice = p.annualPrice === "Custom" ? "Custom" : `$${p.annualPrice}`;
            }

            return (
              <div
                key={index}
                className={`relative rounded-3.5xl p-6.5 flex flex-col justify-between border transition-all duration-300 ${
                  isProfessional
                    ? "bg-white dark:bg-[#0B1120] border-teal-500 shadow-2xl scale-[1.02] z-10 md:-translate-y-2 dark:shadow-teal-950/20"
                    : "bg-white dark:bg-[#0c1222] border-gray-100 hover:border-teal-400/30 dark:border-teal-950/15"
                }`}
                id={`price-card-${p.name.toLowerCase()}`}
              >
                
                {/* Popular Badge indicator header */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className={`text-[10px] font-extrabold uppercase font-mono px-3 py-1 rounded-full ${
                      isProfessional
                        ? "bg-[#14B8A6] text-teal-980 shadow-sm"
                        : "bg-gray-100 dark:bg-gray-800 text-gray-500"
                    }`}>
                      {p.badge}
                    </span>
                    {isProfessional && (
                      <span className="text-[9px] font-bold text-teal-555 flex items-center gap-1">
                        <Sparkles className="w-3.5 h-3.5 animate-spin" />
                        POPULAR
                      </span>
                    )}
                  </div>

                  <div className="space-y-1.5 text-left">
                    <h3 className="text-xl font-bold text-gray-990 dark:text-white font-display uppercase tracking-wider">
                      {p.name}
                    </h3>
                    <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
                      {p.description}
                    </p>
                  </div>

                  {/* Pricing displays */}
                  <div className="py-4 border-b border-gray-150/50 dark:border-gray-800/20 text-left">
                    {p.monthlyPrice === "Custom" ? (
                      <div>
                        <span className="text-3xl font-black font-display text-gray-955 dark:text-white">Custom Invoice</span>
                        <p className="text-[11px] text-gray-400 font-mono mt-1">SLA Contract customized</p>
                      </div>
                    ) : (
                      <div className="flex items-baseline gap-1">
                        <span className="text-4xl font-extrabold font-display text-gray-955 dark:text-white">{displayPrice}</span>
                        <span className="text-xs text-gray-400 font-mono font-medium">/ month</span>
                      </div>
                    )}
                    {!isEnterprise && (
                      <p className="text-[10px] text-gray-400 dark:text-gray-500 mt-1 font-mono">
                        {billingCycle === "annual" && typeof p.annualPrice === "number" ? `Billed $${p.annualPrice * 12} per year` : "Cancel any time"}
                      </p>
                    )}
                  </div>

                  {/* Features list */}
                  <ul className="space-y-3 pt-2 text-left">
                    {p.features.map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-xs">
                        <div className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                          isProfessional ? "bg-teal-500 text-white" : "bg-teal-50/70 text-teal-700 dark:bg-teal-950/30"
                        }`}>
                          <Check className="w-3 h-3 stroke-[3]" />
                        </div>
                        <span className="text-gray-600 dark:text-gray-300 font-semibold leading-tight">{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Call to action card actions */}
                <div className="pt-6 mt-6 border-t border-gray-150/40 dark:border-gray-800/15">
                  <button
                    onClick={isEnterprise ? onBookDemoClick : onGetStartedClick}
                    className={`w-full py-3.5 rounded-xl font-bold font-display text-xs transition-transform hover:-translate-y-0.5 shadow-sm outline-none ${
                      isProfessional
                        ? "bg-teal-700 text-white hover:bg-teal-600 shadow-md shadow-teal-700/20"
                        : "bg-white dark:bg-transparent border border-gray-200 dark:border-gray-800 text-gray-800 dark:text-white hover:bg-gray-50 dark:hover:bg-gray-900"
                    }`}
                    id={`btn-pricing-cta-${p.name.toLowerCase()}`}
                  >
                    {isEnterprise ? "Get Enterprise Quote" : `Deploy ${p.name} Suite`}
                  </button>
                  <p className="text-[9.5px] text-gray-400 dark:text-gray-500 font-mono text-center mt-2.5">
                    {isEnterprise ? "Deployment in under 14 days" : "Risk Free 30-day sandbox trial"}
                  </p>
                </div>

              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
