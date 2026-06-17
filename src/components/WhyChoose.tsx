import { motion } from "motion/react";
import { Cloud, ShieldCheck, BrainCircuit, Sparkles, Zap, Headphones, ArrowUpRight } from "lucide-react";
import { WHY_CHOOSE_ITEMS } from "../types";

export default function WhyChoose() {
  // Map string icon name loaded from static types to actual Lucide component
  const getIcon = (name: string) => {
    switch (name) {
      case "Cloud":
        return <Cloud className="w-6 h-6 text-teal-600 dark:text-teal-400 font-bold" />;
      case "ShieldCheck":
        return <ShieldCheck className="w-6 h-6 text-[#2563EB] dark:text-blue-400" />;
      case "BrainCircuit":
        return <BrainCircuit className="w-6 h-6 text-teal-500" />;
      case "Sparkles":
        return <Sparkles className="w-6 h-6 text-[#14B8A6]" />;
      case "Zap":
        return <Zap className="w-6 h-6 text-amber-500" />;
      case "Headphones":
        return <Headphones className="w-6 h-6 text-teal-700 dark:text-teal-400" />;
      default:
        return <Sparkles className="w-6 h-6" />;
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { type: "spring", stiffness: 260, damping: 25 }
    }
  };

  return (
    <section id="features" className="py-20 bg-white dark:bg-[#0B1120] transition-colors overflow-hidden select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs uppercase font-mono tracking-widest font-extrabold text-teal-700 dark:text-teal-400 bg-teal-50 dark:bg-teal-950/40 px-3 py-1 rounded-full">
            The MediCore Advantage
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-950 dark:text-white font-display tracking-tight">
            Built from the Ground Up to Empower Clinical Operational Brilliance
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-sm sm:text-base">
            Engineered with modern cloud paradigms and healthcare workflows, MediCore HMS replaces legacy friction with immediate, beautiful automation.
          </p>
        </div>

        {/* 6 Grid Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {WHY_CHOOSE_ITEMS.map((item, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover={{ y: -6, scale: 1.01 }}
              className="group relative p-6.5 rounded-3xl bg-neutral-50 hover:bg-white dark:bg-gray-900/40 dark:hover:bg-gray-900/90 border border-gray-100 dark:border-teal-950/20 hover:border-teal-200/55 dark:hover:border-teal-500/20 hover:shadow-2xl hover:shadow-teal-950/5 dark:hover:shadow-[#14B8A6]/2 cursor-pointer transition-all duration-300 flex flex-col justify-between"
              id={`why-card-${index}`}
            >
              <div>
                {/* Icon Container with glowing background */}
                <div className="w-12 h-12 rounded-2xl bg-white dark:bg-gray-800/80 shadow-md shadow-gray-200/50 dark:shadow-none flex items-center justify-center transition-transform group-hover:scale-105">
                  {getIcon(item.iconName)}
                </div>

                <div className="mt-5 space-y-2">
                  <h3 className="text-lg font-bold text-gray-950 dark:text-white group-hover:text-teal-800 dark:group-hover:text-teal-300 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>

              {/* Action/Detail footer hidden/revealed beautifully */}
              <div className="mt-6 pt-4 border-t border-gray-200/40 dark:border-gray-800/20 flex flex-col gap-2">
                <p className="text-[12px] text-gray-400 dark:text-gray-500 leading-normal invisible group-hover:visible h-0 group-hover:h-auto opacity-0 group-hover:opacity-100 transition-all duration-300 font-sans">
                  {item.detail}
                </p>
                <div className="flex items-center justify-between text-xs font-bold text-teal-800 dark:text-teal-400">
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity">Learn architecture</span>
                  <ArrowUpRight className="w-4 h-4 opacity-50 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </div>
              </div>

              {/* Gradient border glows */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-teal-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10 pointer-events-none" />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
