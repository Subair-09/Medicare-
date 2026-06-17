import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Plus, Minus, HelpCircle } from "lucide-react";
import { FAQ_ITEMS } from "../types";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const handleToggle = (index: number) => {
    setOpenIndex(prev => prev === index ? null : index);
  };

  return (
    <section id="faq" className="py-20 bg-gray-50/50 dark:bg-[#070b13] transition-colors relative overflow-hidden select-none">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Section Header */}
        <div className="text-center space-y-4 max-w-2xl mx-auto">
          <span className="text-xs uppercase font-mono tracking-widest font-extrabold text-[#2563EB] bg-blue-50 dark:bg-blue-950/40 px-3 py-1 rounded-full">
            Technical FAQs Vault
          </span>
          <h2 className="text-3xl font-extrabold text-gray-955 dark:text-white font-display tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-sm">
            Everything you need to know about the onboarding timelines, HIPAA regulations, database structures, offline safety synchronizers, and operational contracts.
          </p>
        </div>

        {/* 10 Accordion Blocks */}
        <div className="space-y-3">
          {FAQ_ITEMS.map((item, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={index}
                className={`rounded-2xl border transition-all duration-300 overflow-hidden bg-white dark:bg-[#0c1222] ${
                  isOpen
                    ? "border-teal-350 shadow-md ring-1 ring-teal-200"
                    : "border-gray-150/70 dark:border-teal-950/15"
                }`}
                id={`faq-item-container-${index}`}
              >
                {/* Accordion header button */}
                <button
                  onClick={() => handleToggle(index)}
                  className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left font-sans focus:outline-none"
                  aria-expanded={isOpen}
                  id={`btn-faq-trigger-${index}`}
                >
                  <div className="flex items-start gap-3">
                    <HelpCircle className="w-5 h-5 text-teal-600 dark:text-teal-400 mt-0.5 shrink-0" />
                    <span className="text-sm font-bold text-gray-990 dark:text-white">
                      {item.question}
                    </span>
                  </div>
                  
                  {/* Plus/Minus toggle */}
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 border border-gray-150 bg-gray-50/50 dark:bg-gray-800 transition-colors ${isOpen ? "bg-teal-50 text-teal-700" : ""}`}>
                    {isOpen ? (
                      <Minus className="w-3.5 h-3.5 text-teal-600 stroke-[3]" />
                    ) : (
                      <Plus className="w-3.5 h-3.5 text-gray-500 hover:text-gray-950 stroke-[3]" />
                    )}
                  </div>
                </button>

                {/* Animated Accordion body panel */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.25 }}
                    >
                      <div className="px-6 pb-6 pt-1 border-t border-gray-50/60 dark:border-gray-850">
                        <p className="text-xs sm:text-xs text-gray-650 dark:text-gray-400 leading-relaxed font-medium">
                          {item.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
