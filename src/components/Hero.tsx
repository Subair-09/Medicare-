import { motion } from "motion/react";
import { ArrowRight, Play, Calendar, Heart, ShieldAlert, LineChart, Activity, Users, Flame, Stethoscope, FileText, CheckCircle2 } from "lucide-react";

interface HeroProps {
  onBookDemoClick: () => void;
  onGetStartedClick: () => void;
}

export default function Hero({ onBookDemoClick, onGetStartedClick }: HeroProps) {
  // Mini animations for floating container cards
  const floatAnimation1 = {
    animate: {
      y: [0, -10, 0],
      transition: { duration: 6, repeat: Infinity, ease: "easeInOut" }
    }
  };

  const floatAnimation2 = {
    animate: {
      y: [0, 8, 0],
      transition: { duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }
    }
  };

  const floatAnimation3 = {
    animate: {
      x: [0, -6, 0],
      transition: { duration: 7, repeat: Infinity, ease: "easeInOut", delay: 0.5 }
    }
  };

  return (
    <section id="home" className="relative pt-24 pb-20 md:pt-32 md:pb-28 overflow-hidden grid-bg dark:grid-bg-dark bg-white dark:bg-[#0B1120] transition-colors">
      
      {/* Decorative Gradients */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-teal-500/10 dark:bg-teal-500/5 rounded-full blur-[120px] -z-10" />
      <div className="absolute bottom-12 right-0 w-[400px] h-[400px] bg-blue-500/10 dark:bg-blue-500/5 rounded-full blur-[100px] -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Hero Content */}
          <div className="lg:col-span-6 space-y-8 select-none">
            
            {/* Tagline / Indicator */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-50 dark:bg-teal-950/40 border border-teal-100/70 dark:border-teal-900/40 text-teal-800 dark:text-teal-300 text-xs font-semibold"
            >
              <span className="w-2 h-2 rounded-full bg-teal-500 animate-pulse" />
              <span>HL7 Compliance • HIPAA Ready • v3.8 Launch</span>
            </motion.div>

            {/* Headline */}
            <div className="space-y-4">
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.1 }}
                className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight text-gray-950 dark:text-white leading-[1.08] font-display"
              >
                Smart Hospital Management Software Built for <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-700 via-teal-500 to-teal-600 dark:from-teal-400 dark:via-teal-300 dark:to-teal-500">Modern Healthcare</span>
              </motion.h1>

              {/* Subtitle */}
              <motion.p
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="text-gray-600 dark:text-gray-400 text-base sm:text-lg leading-relaxed max-w-xl"
              >
                Manage patients, appointments, billing, pharmacy, laboratories, doctors, nurses, inventory, and reports from one intelligent, secure cloud platform.
              </motion.p>
            </div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-1"
            >
              <button
                onClick={onGetStartedClick}
                className="px-8 py-4 rounded-xl bg-teal-700 hover:bg-teal-600 dark:bg-teal-600 dark:hover:bg-teal-500 text-white font-bold shadow-lg shadow-teal-700/20 hover:shadow-teal-600/30 hover:-translate-y-0.5 transition flex items-center justify-center gap-2"
                id="hero-cta-get-started"
              >
                Get Started Free
                <ArrowRight className="w-5 h-5" />
              </button>
              
              <button
                onClick={onBookDemoClick}
                className="px-8 py-4 rounded-xl bg-white dark:bg-[#0B1120] hover:bg-gray-50 dark:hover:bg-gray-900 border border-gray-200 dark:border-gray-800 text-gray-900 dark:text-white font-bold hover:shadow-md transition flex items-center justify-center gap-2.5"
                id="hero-cta-book-demo"
              >
                <div className="w-6 h-6 rounded-full bg-teal-50 dark:bg-teal-950/40 text-teal-700 dark:text-teal-400 flex items-center justify-center">
                  <Play className="w-3 h-3 fill-current ml-0.5" />
                </div>
                Book a Demo
              </button>
            </motion.div>

            {/* Quick trust metrics */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="pt-6 grid grid-cols-3 gap-6 border-t border-gray-100 dark:border-teal-980/20 max-w-lg"
            >
              <div>
                <h4 className="text-2xl font-extrabold text-teal-800 dark:text-teal-400 font-display">99.9%</h4>
                <p className="text-xs text-gray-500 dark:text-gray-400 uppercase font-mono tracking-wider font-semibold">Uptime Record</p>
              </div>
              <div>
                <h4 className="text-2xl font-extrabold text-[#2563EB] dark:text-blue-400 font-display">100%</h4>
                <p className="text-xs text-gray-500 dark:text-gray-400 uppercase font-mono tracking-wider font-semibold">HIPAA Audited</p>
              </div>
              <div>
                <h4 className="text-2xl font-extrabold text-teal-600 dark:text-teal-300 font-display">15 Min</h4>
                <p className="text-xs text-gray-500 dark:text-gray-400 uppercase font-mono tracking-wider font-semibold">Support SLA</p>
              </div>
            </motion.div>
          </div>

          {/* Right Hero Interactive 3D Mockup */}
          <div className="lg:col-span-6 relative flex items-center justify-center">
            
            {/* Interactive Workspace Base Container */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative w-full aspect-[4/3] rounded-3xl bg-gray-50 dark:bg-gray-900/60 p-4 border border-gray-200/50 dark:border-teal-950/30 shadow-2xl overflow-hidden glass-card dark:glass-panel-dark"
            >
              <div className="absolute top-0 left-0 right-0 h-10 border-b border-gray-200/40 dark:border-gray-800/20 bg-gray-100/50 dark:bg-[#0B1120]/45 px-4 flex items-center justify-between">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-400/80" />
                  <div className="w-3 h-3 rounded-full bg-yellow-400/80" />
                  <div className="w-3 h-3 rounded-full bg-green-400/80" />
                </div>
                <div className="px-6 py-0.5 rounded bg-white/60 dark:bg-gray-800/60 text-[10px] text-gray-400 dark:text-gray-500 font-mono tracking-wider text-center">
                  medicore-hms.com/dashboard/live
                </div>
                <div className="w-10" />
              </div>

              {/* Fake dashboard layout */}
              <div className="mt-8 grid grid-cols-12 gap-3 h-full pb-4">
                
                {/* Left Mini Sidebar */}
                <div className="col-span-3 border-r border-gray-200/40 dark:border-gray-800/10 pr-2 space-y-1.5">
                  <div className="h-6 w-full rounded bg-teal-700/10 dark:bg-teal-400/10 flex items-center gap-1.5 px-2">
                    <Activity className="w-3.5 h-3.5 text-teal-700 dark:text-teal-400" />
                    <div className="w-12 h-2 rounded bg-teal-700/25 dark:bg-teal-400/25" />
                  </div>
                  {[1, 2, 3, 4, 5].map((i) => (
                    <div key={i} className="h-5 w-full rounded hover:bg-gray-100 dark:hover:bg-gray-800 flex items-center gap-1.5 px-2 transition-colors">
                      <div className="w-3 h-3 rounded-full bg-gray-300 dark:bg-gray-700" />
                      <div className="w-10 h-1.5 rounded bg-gray-200 dark:bg-gray-850" />
                    </div>
                  ))}
                </div>

                {/* Main mini-dashboard grid */}
                <div className="col-span-9 pl-1 space-y-3">
                  
                  {/* Top Stats bar */}
                  <div className="grid grid-cols-3 gap-2">
                    <div className="p-2 rounded bg-white dark:bg-gray-800/40 border border-gray-100 dark:border-teal-900/30 shadow-sm flex items-center gap-2">
                      <div className="w-6 h-6 rounded-lg bg-teal-500/10 flex items-center justify-center text-teal-600 dark:text-teal-400">
                        <Users className="w-3.5 h-3.5" />
                      </div>
                      <div>
                        <p className="text-[9px] text-gray-400 font-semibold">REG Patients</p>
                        <p className="text-xs font-bold text-gray-800 dark:text-white">1,418</p>
                      </div>
                    </div>

                    <div className="p-2 rounded bg-white dark:bg-gray-800/40 border border-gray-100 dark:border-teal-900/30 shadow-sm flex items-center gap-2">
                      <div className="w-6 h-6 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-600 dark:text-blue-400">
                        <LineChart className="w-3.5 h-3.5" />
                      </div>
                      <div>
                        <p className="text-[9px] text-gray-400 font-semibold">Total Revenue</p>
                        <p className="text-xs font-bold text-gray-800 dark:text-white">$482.5K</p>
                      </div>
                    </div>

                    <div className="p-2 rounded bg-white dark:bg-gray-800/40 border border-gray-100 dark:border-teal-900/30 shadow-sm flex items-center gap-2">
                      <div className="w-6 h-6 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
                        <Calendar className="w-3.5 h-3.5" />
                      </div>
                      <div>
                        <p className="text-[9px] text-gray-400 font-semibold">Appointments</p>
                        <p className="text-xs font-bold text-gray-800 dark:text-white">142</p>
                      </div>
                    </div>
                  </div>

                  {/* Large mini plot */}
                  <div className="p-3.5 rounded-xl bg-white dark:bg-[#0E1726]/80 border border-gray-100 dark:border-teal-950/20 shadow-sm space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-teal-500" />
                        <span className="text-[10px] font-bold text-gray-700 dark:text-gray-300">Live Hospital Admissions Analytics</span>
                      </div>
                      <div className="text-[9px] font-mono text-gray-400">Updates Real-time</div>
                    </div>
                    {/* SVG mini chart lines */}
                    <div className="w-full h-20 flex items-end">
                      <svg viewBox="0 0 300 80" className="w-full h-full overflow-visible">
                        <defs>
                          <linearGradient id="gradient-area" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#14B8A6" stopOpacity="0.4" />
                            <stop offset="100%" stopColor="#14B8A6" stopOpacity="0.0" />
                          </linearGradient>
                          <linearGradient id="gradient-area-blue" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#2563EB" stopOpacity="0.3" />
                            <stop offset="100%" stopColor="#2563EB" stopOpacity="0.0" />
                          </linearGradient>
                        </defs>
                        <path d="M0,70 L25,55 L50,65 L75,40 L100,20 L125,45 L150,30 L175,10 L200,35 L225,15 C250,5 275,25 300,5 L300,80 L0,80 Z" fill="url(#gradient-area)" />
                        <path d="M0,75 L25,60 L50,55 L75,45 L100,50 L125,35 L150,42 L175,22 L200,45 L225,30 C250,25 275,35 300,15 L300,80 L0,80 Z" fill="url(#gradient-area-blue)" />
                        <path d="M0,70 L25,55 L50,65 L75,40 L100,20 L125,45 L150,30 L175,10 L200,35 L225,15 C250,5 275,25 300,5" fill="none" stroke="#14B8A6" strokeWidth="2.5" strokeLinecap="round" />
                        <path d="M0,75 L25,60 L50,55 L75,45 L100,50 L125,35 L150,42 L175,22 L200,45 L225,30 C250,25 275,35 300,15" fill="none" stroke="#2563EB" strokeWidth="1.5" strokeDasharray="3 3" />
                      </svg>
                    </div>
                  </div>

                  {/* Bed Allocation or live queue list */}
                  <div className="grid grid-cols-2 gap-3 pb-6">
                    <div className="p-2.5 rounded bg-white dark:bg-gray-800/10 border border-gray-100 dark:border-teal-980/20 shadow-sm flex flex-col justify-between">
                      <div className="flex items-center justify-between text-[9px] text-gray-400 font-semibold mb-1">
                        <span>EMERGENCY RED TRIAGE</span>
                        <span className="text-red-500 animate-pulse font-extrabold uppercase">ETA 12 Min</span>
                      </div>
                      <div className="space-y-1">
                        <p className="text-[11px] font-bold text-gray-800 dark:text-gray-200 leading-none">Ambulance #A-2081</p>
                        <p className="text-[10px] text-gray-500">Trauma scale: ESI-1 • Cardiac</p>
                      </div>
                    </div>
                    <div className="p-2.5 rounded bg-white dark:bg-gray-800/10 border border-gray-100 dark:border-teal-980/20 shadow-sm flex flex-col justify-between">
                      <div className="flex items-center justify-between text-[9px] text-gray-400 font-semibold mb-1">
                        <span>ICU BED VACANCY MATRIX</span>
                        <span className="text-teal-500 font-extrabold">95% FILL</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <div className="h-1.5 flex-1 rounded bg-gray-200 dark:bg-teal-950 overflow-hidden">
                          <div className="h-full bg-teal-600 rounded" style={{ width: "95%" }} />
                        </div>
                        <span className="text-[10px] font-bold text-teal-700 dark:text-teal-400">1 Available</span>
                      </div>
                    </div>
                  </div>

                </div>
              </div>

            </motion.div>

            {/* FLOATING CARD 1: Doctor Card (Left Bottom) */}
            <motion.div
              variants={floatAnimation1}
              animate="animate"
              className="absolute -bottom-6 -left-8 md:-left-12 p-3 bg-white dark:bg-[#121B2F] border border-gray-200 dark:border-teal-900/30 rounded-2xl shadow-xl max-w-[200px] flex items-center gap-3 glass-card"
            >
              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=100"
                  alt="Doctor on Duty"
                  className="w-10 h-10 rounded-xl object-cover object-center"
                />
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-500 border-2 border-white dark:border-slate-900" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-bold text-gray-900 dark:text-white truncate">Dr. S. Jenkins</p>
                <p className="text-[10px] text-teal-700 dark:text-teal-400 font-medium">On Duty • ICU Lead</p>
              </div>
            </motion.div>

            {/* FLOATING CARD 2: Active Appointment (Right Top) */}
            <motion.div
              variants={floatAnimation2}
              animate="animate"
              className="absolute -top-8 -right-4 p-3 bg-white dark:bg-[#121B2F] border border-gray-200 dark:border-teal-900/40 rounded-2.5xl shadow-xl max-w-[210px] space-y-2 glass-card"
            >
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-teal-100 dark:bg-teal-950/50 text-teal-700 dark:text-teal-400 flex items-center justify-center">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                </div>
                <span className="text-[10px] font-mono tracking-wider font-extrabold uppercase text-teal-700 dark:text-teal-400">Appointment Set</span>
              </div>
              <div className="space-y-0.5">
                <p className="text-xs font-bold text-gray-900 dark:text-white">Alex Mercer (Patient)</p>
                <div className="flex items-center gap-1.5 text-[9px] text-gray-500">
                  <Calendar className="w-3 h-3 text-gray-400" />
                  <span>Today, 10:30 AM (Rm 104)</span>
                </div>
              </div>
            </motion.div>

            {/* FLOATING CARD 3: Vitals Monitor (Left Top) */}
            <motion.div
              variants={floatAnimation3}
              animate="animate"
              className="absolute -top-4 -left-6 p-2.5 bg-gradient-to-br from-teal-800 to-teal-950 dark:from-teal-900 dark:to-slate-950 text-white rounded-2xl shadow-xl max-w-[130px] flex flex-col gap-1 drop-shadow-lg"
            >
              <div className="flex items-center gap-1.5 text-teal-300">
                <Heart className="w-3.5 h-3.5 animate-pulse text-red-400 fill-red-400" />
                <span className="text-[9px] font-mono font-bold tracking-widest uppercase">Live Vitals</span>
              </div>
              <div>
                <span className="text-2xl font-extrabold font-display leading-tight">98</span>
                <span className="text-[10px] text-teal-300 ml-1 font-mono">BPM</span>
              </div>
              <div className="text-[9px] text-teal-100/75 flex items-center justify-between">
                <span>SpO2: 99%</span>
              </div>
            </motion.div>

            {/* Background elements to anchor the visual depth */}
            <div className="absolute -z-20 w-[110%] h-[110%] border border-dashed border-teal-500/10 dark:border-teal-500/5 rounded-[40px] pointer-events-none scale-105" />
          </div>

        </div>
      </div>
    </section>
  );
}
