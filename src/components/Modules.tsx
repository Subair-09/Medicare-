import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Search,
  User,
  HeartPulse,
  Calendar,
  Receipt,
  FileSpreadsheet,
  FlaskConical,
  ScanSearch,
  Pill,
  Boxes,
  Droplet,
  Scissors,
  BedDouble,
  Activity,
  AlertOctagon,
  Coins,
  SmartphoneNfc,
  UsersRound,
  Fingerprint,
  FileText,
  TrendingUp,
  Video,
  Smartphone,
  BriefcaseMedical,
  Check,
  ChevronRight,
  Sparkles
} from "lucide-react";
import { HMS_MODULES, ModuleItem } from "../types";

export default function Modules() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [hoveredIndex, setHoveredIndex] = useState<string | null>(null);

  const categories = ["All", "Clinical", "Administrative", "Operations", "Financial"];

  // Mapping strings to Lucide elements
  const renderIcon = (name: string, isHovered: boolean) => {
    const className = `w-5.5 h-5.5 transition-colors ${
      isHovered ? "text-white" : "text-teal-700 dark:text-teal-400"
    }`;

    switch (name) {
      case "User":
        return <User className={className} />;
      case "BriefcaseMedical":
        return <BriefcaseMedical className={className} />;
      case "HeartPulse":
        return <HeartPulse className={className} />;
      case "Calendar":
        return <Calendar className={className} />;
      case "Receipt":
        return <Receipt className={className} />;
      case "FileSpreadsheet":
        return <FileSpreadsheet className={className} />;
      case "FlaskConical":
        return <FlaskConical className={className} />;
      case "ScanSearch":
        return <ScanSearch className={className} />;
      case "Pill":
        return <Pill className={className} />;
      case "Boxes":
        return <Boxes className={className} />;
      case "Droplet":
        return <Droplet className={className} />;
      case "Scissors":
        return <Scissors className={className} />;
      case "BedDouble":
        return <BedDouble className={className} />;
      case "Activity":
        return <Activity className={className} />;
      case "AlertOctagon":
        return <AlertOctagon className={className} />;
      case "Coins":
        return <Coins className={className} />;
      case "SmartphoneNfc":
        return <SmartphoneNfc className={className} />;
      case "UsersRound":
        return <UsersRound className={className} />;
      case "Fingerprint":
        return <Fingerprint className={className} />;
      case "FileText":
        return <FileText className={className} />;
      case "TrendingUp":
        return <TrendingUp className={className} />;
      case "Video":
        return <Video className={className} />;
      case "Smartphone":
        return <Smartphone className={className} />;
      default:
        return <HeartPulse className={className} />;
    }
  };

  const filteredModules = HMS_MODULES.filter((mod) => {
    const matchesSearch =
      mod.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      mod.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCat = selectedCategory === "All" || mod.category === selectedCategory;
    return matchesSearch && matchesCat;
  });

  return (
    <section id="modules" className="py-20 bg-gray-50 dark:bg-[#070b13] transition-colors overflow-hidden select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <span className="text-xs uppercase font-mono tracking-widest font-extrabold text-[#2563EB] bg-blue-50 dark:bg-blue-950/40 px-3 py-1 rounded-full">
            Modular Hospital Architecture
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-950 dark:text-white font-display tracking-tight">
            24 Connected HMS Modules, Integrated Seamlessly
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-sm sm:text-base">
            Configure exactly the modules your facility needs. Turn them on or off instantly from your central admin panel. Everything runs from a single unified database.
          </p>
        </div>

        {/* Filters and Searching Station */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 mb-8">
          
          {/* Tab buttons */}
          <div className="flex flex-wrap gap-1.5 p-1 bg-white dark:bg-gray-900 border border-gray-100 dark:border-teal-950/20 rounded-2xl md:w-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`relative px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                  selectedCategory === cat
                    ? "bg-teal-700 text-white shadow-sm"
                    : "text-gray-500 hover:text-gray-800 dark:text-gray-400 dark:hover:text-white"
                }`}
                id={`btn-module-filter-${cat.toLowerCase()}`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search box */}
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search or filter 24 clinical modules..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-3 rounded-2xl bg-white dark:bg-gray-900 border border-gray-100 dark:border-teal-950/20 text-gray-950 dark:text-white placeholder-gray-400 dark:placeholder-gray-550 text-sm focus:outline-none focus:border-teal-500 transition-colors"
              id="input-module-search"
            />
          </div>
        </div>

        {/* Modules Grid */}
        <motion.div
          layout
          className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
          id="modules-grid-container"
        >
          <AnimatePresence mode="popLayout">
            {filteredModules.map((mod) => {
              const isHovered = hoveredIndex === mod.id;

              return (
                <motion.div
                  key={mod.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.2 }}
                  onMouseEnter={() => setHoveredIndex(mod.id)}
                  onMouseLeave={() => setHoveredIndex(null)}
                  className={`p-5 rounded-2xl relative bg-white dark:bg-[#0c1222] border transition-all duration-300 flex flex-col justify-between overflow-hidden cursor-default group ${
                    isHovered
                      ? "border-teal-400 shadow-lg dark:bg-[#0e1629]"
                      : "border-gray-100 dark:border-teal-950/15"
                  }`}
                  id={`module-card-${mod.id}`}
                >
                  <div className="space-y-4">
                    {/* Header: Icon & Category Indicator */}
                    <div className="flex items-center justify-between">
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${
                          isHovered
                            ? "bg-teal-700 text-white"
                            : "bg-teal-50 dark:bg-teal-950/30"
                        }`}
                      >
                        {renderIcon(mod.iconName, isHovered)}
                      </div>
                      <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded-md bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400 font-bold">
                        {mod.category}
                      </span>
                    </div>

                    {/* Content */}
                    <div className="space-y-1.5">
                      <h3 className="text-sm font-bold text-gray-950 dark:text-white group-hover:text-teal-700 dark:group-hover:text-teal-400 transition-colors">
                        {mod.name}
                      </h3>
                      <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed line-clamp-3">
                        {mod.description}
                      </p>
                    </div>
                  </div>

                  {/* Feature Checklist - shown on hover */}
                  <div className="mt-4 pt-3 border-t border-gray-100/40 dark:border-gray-800/20">
                    {isHovered ? (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="space-y-1"
                      >
                        {mod.features.slice(0, 3).map((feat, i) => (
                          <div key={i} className="flex items-center gap-1.5">
                            <Check className="w-3.5 h-3.5 text-teal-500 shrink-0" />
                            <span className="text-[11px] font-medium text-gray-700 dark:text-gray-300 truncate">
                              {feat}
                            </span>
                          </div>
                        ))}
                      </motion.div>
                    ) : (
                      <div className="flex items-center justify-between text-[11px] text-gray-400 dark:text-[#a1a1aa] font-medium">
                        <span>{mod.features.length} sub-features</span>
                        <ChevronRight className="w-3.5 h-3.5 opacity-50 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
                      </div>
                    )}
                  </div>

                  {/* Gradient corner accent */}
                  <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-teal-500/5 to-transparent rounded-bl-full pointer-events-none" />
                </motion.div>
              );
            })}
          </AnimatePresence>

          {filteredModules.length === 0 && (
            <div className="col-span-full py-16 text-center text-gray-400 dark:text-gray-500">
              <Sparkles className="w-8 h-8 mx-auto text-gray-300 dark:text-gray-700 mb-2.5" />
              <p className="text-base font-bold">No modules match your query</p>
              <p className="text-sm mt-0.5">Try searching for other medical words like 'vital', 'bill', or 'blood'.</p>
            </div>
          )}
        </motion.div>

      </div>
    </section>
  );
}
