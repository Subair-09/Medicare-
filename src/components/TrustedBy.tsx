import { motion } from "motion/react";
import { Building2, Landmark, ShieldAlert, HeartHandshake, GitBranch, Cross, Activity, Plus } from "lucide-react";

export default function TrustedBy() {
  const logos = [
    { icon: Landmark, name: "City Public Health", type: "Government Hospital" },
    { icon: Building2, name: "St. Jude Clinic", type: "Private Hospital" },
    { icon: Cross, name: "Aegis Labs Inc.", type: "Laboratory Network" },
    { icon: HeartHandshake, name: "Apex Trauma Care", type: "Medical Centre" },
    { icon: Activity, name: "Summit Pediatrics", type: "Private Clinic Consortium" },
    { icon: GitBranch, name: "North-West Health", type: "Regional Health Authority" }
  ];

  return (
    <section className="py-12 bg-gray-50/50 dark:bg-[#070b13] border-y border-gray-100 dark:border-teal-950/20 select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
          
          {/* Badge & Stat Indicator */}
          <div className="flex items-center gap-4 shrink-0">
            <div className="relative flex items-center justify-center">
              <div className="w-16 h-16 rounded-2xl bg-teal-50 dark:bg-teal-950/30 flex flex-col items-center justify-center text-teal-800 dark:text-teal-300 border border-teal-100 dark:border-teal-900/30">
                <span className="text-xl font-extrabold font-display leading-none">1k</span>
                <span className="text-[14px] font-extrabold text-teal-500 absolute -top-1 -right-1 bg-white dark:bg-slate-900 w-5 h-5 rounded-full border border-teal-200 dark:border-teal-950/40 flex items-center justify-center">
                  <Plus className="w-3 h-3" />
                </span>
                <span className="text-[9px] uppercase font-mono mt-0.5 font-bold">Clients</span>
              </div>
            </div>
            <div>
              <h4 className="text-base font-bold text-gray-900 dark:text-white leading-tight">
                Trusted by Healthcare Experts
              </h4>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                Active in government facilities, private groups & care points.
              </p>
            </div>
          </div>

          {/* Scrolling logo showcase container */}
          <div className="w-full overflow-hidden relative">
            {/* Soft edge blur shadows */}
            <div className="absolute top-0 bottom-0 left-0 w-8 bg-gradient-to-r from-gray-55/100 to-transparent z-10 pointer-events-none" />
            <div className="absolute top-0 bottom-0 right-0 w-8 bg-gradient-to-l from-gray-55/100 to-transparent z-10 pointer-events-none" />
            
            <div className="flex items-center gap-12 animate-scroll group w-max">
              {/* Render twice for continuous scroll */}
              {[...logos, ...logos].map((logo, index) => {
                const IconComponent = logo.icon;
                return (
                  <div
                    key={index}
                    className="flex items-center gap-2.5 text-gray-400 hover:text-teal-600 dark:text-gray-500 dark:hover:text-teal-400 transition-colors py-1 cursor-default shrink-0"
                  >
                    <IconComponent className="w-5 h-5 opacity-80" />
                    <div className="leading-tight">
                      <p className="text-sm font-semibold tracking-tight text-gray-700 dark:text-gray-300">
                        {logo.name}
                      </p>
                      <p className="text-[9px] uppercase font-mono text-gray-400 dark:text-gray-500">
                        {logo.type}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </div>

      {/* Embedded scrolling marquee stylesheet animation inside code to be self-reliant */}
      <style>{`
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-scroll {
          animation: scroll 32s linear infinite;
        }
        .animate-scroll:hover {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
}
