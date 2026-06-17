import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronLeft, ChevronRight, Star, Quote } from "lucide-react";
import { TESTIMONIALS } from "../types";

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  return (
    <section id="testimonials" className="py-20 bg-white dark:bg-[#0B1120] transition-colors relative overflow-hidden select-none">
      
      {/* Decorative Blur Backgrounds */}
      <div className="absolute top-12 left-12 w-[350px] h-[350px] bg-teal-500/5 rounded-full blur-[90px]" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center space-y-4 max-w-2xl mx-auto">
          <span className="text-xs uppercase font-mono tracking-widest font-extrabold text-teal-700 dark:text-teal-400 bg-teal-50 dark:bg-teal-950/40 px-3 py-1 rounded-full">
            Clinical Success Stories
          </span>
          <h2 className="text-3xl font-extrabold text-gray-955 dark:text-white font-display tracking-tight">
            Approved by Active Chief Medical Officers and Operations Directors
          </h2>
        </div>

        {/* Slidable carousel card wrapper */}
        <div className="relative rounded-3xl bg-neutral-50 dark:bg-gray-900/30 p-8 md:p-12 border border-gray-100 dark:border-teal-950/20 shadow-xl overflow-hidden min-h-[300px]">
          
          {/* Aesthetic Big Quote background element */}
          <div className="absolute top-6 right-8 text-teal-500/10 pointer-events-none">
            <Quote className="w-24 h-24 stroke-[1.5]" />
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
              id={`testimonial-slide-${activeIndex}`}
            >
              
              {/* Star checklist */}
              <div className="flex gap-1">
                {[...Array(TESTIMONIALS[activeIndex].rating)].map((_, idx) => (
                  <Star key={idx} className="w-4 h-4 fill-[#14B8A6] text-[#14B8A6]" />
                ))}
              </div>

              {/* Quote text body */}
              <p className="text-base sm:text-lg text-gray-800 dark:text-gray-200 font-medium italic leading-relaxed">
                "{TESTIMONIALS[activeIndex].quote}"
              </p>

              {/* Author profiles details */}
              <div className="flex items-center gap-4.5 pt-4 border-t border-gray-150/60 dark:border-gray-850">
                <img
                  src={TESTIMONIALS[activeIndex].image}
                  alt={TESTIMONIALS[activeIndex].author}
                  className="w-12 h-12 rounded-full object-cover border border-teal-500"
                />
                <div>
                  <h4 className="text-sm font-black text-gray-955 dark:text-white font-sans">
                    {TESTIMONIALS[activeIndex].author}
                  </h4>
                  <p className="text-[11.5px] text-teal-700 dark:text-teal-400 font-bold">
                    {TESTIMONIALS[activeIndex].role} • <span className="text-gray-500 font-medium">{TESTIMONIALS[activeIndex].facility}</span>
                  </p>
                </div>
              </div>

            </motion.div>
          </AnimatePresence>

          {/* Steer Control Buttons */}
          <div className="absolute right-8 bottom-8 flex gap-2">
            <button
              onClick={handlePrev}
              className="w-10 h-10 rounded-full bg-white dark:bg-gray-800 border border-gray-150 dark:border-teal-950/20 text-gray-600 hover:text-teal-700 dark:text-gray-300 dark:hover:text-white flex items-center justify-center shadow hover:scale-105 transition"
              aria-label="Previous Slide"
              id="btn-testimonial-prev"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            
            <button
              onClick={handleNext}
              className="w-10 h-10 rounded-full bg-white dark:bg-gray-800 border border-gray-150 dark:border-teal-950/20 text-gray-600 hover:text-teal-700 dark:text-gray-300 dark:hover:text-white flex items-center justify-center shadow hover:scale-105 transition"
              aria-label="Next Slide"
              id="btn-testimonial-next"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

        </div>

        {/* Bullet indicators */}
        <div className="flex items-center justify-center gap-1.5 pt-2">
          {TESTIMONIALS.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setActiveIndex(idx)}
              className={`h-2 rounded-full transition-all ${
                activeIndex === idx ? "w-6 bg-[#14B8A6]" : "w-2 bg-gray-250 dark:bg-gray-800"
              }`}
              aria-label={`Go to slide ${idx + 1}`}
              id={`btn-testimonial-b-${idx}`}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
