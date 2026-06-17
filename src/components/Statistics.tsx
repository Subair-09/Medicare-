import { useEffect, useState, useRef } from "react";
import { motion, useInView } from "motion/react";
import { Building2, UserRound, UsersRound, CalendarHeart, Sparkles } from "lucide-react";
import { STATS } from "../types";

export default function Statistics() {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  const [hospitals, setHospitals] = useState(0);
  const [doctors, setDoctors] = useState(0);
  const [patients, setPatients] = useState(0);
  const [appointments, setAppointments] = useState(0);
  const [uptime, setUptime] = useState(90.0);

  useEffect(() => {
    if (!isInView) return;

    // Fast tickers
    const timerHospitals = setInterval(() => {
      setHospitals((prev) => {
        if (prev >= 50) {
          clearInterval(timerHospitals);
          return 50;
        }
        return prev + 1;
      });
    }, 30);

    const timerDoctors = setInterval(() => {
      setDoctors((prev) => {
        if (prev >= 500) {
          clearInterval(timerDoctors);
          return 500;
        }
        return prev + 10;
      });
    }, 20);

    const timerPatients = setInterval(() => {
      setPatients((prev) => {
        if (prev >= 100) {
          clearInterval(timerPatients);
          return 100;
        }
        return prev + 2;
      });
    }, 25);

    const timerAppointments = setInterval(() => {
      setAppointments((prev) => {
        if (prev >= 1000) {
          clearInterval(timerAppointments);
          return 1000;
        }
        return prev + 25;
      });
    }, 25);

    const timerUptime = setInterval(() => {
      setUptime((prev) => {
        if (prev >= 99.99) {
          clearInterval(timerUptime);
          return 99.99;
        }
        return parseFloat((prev + 0.15).toFixed(2));
      });
    }, 15);

    return () => {
      clearInterval(timerHospitals);
      clearInterval(timerDoctors);
      clearInterval(timerPatients);
      clearInterval(timerAppointments);
      clearInterval(timerUptime);
    };
  }, [isInView]);

  return (
    <section
      ref={containerRef}
      className="py-16 bg-neutral-950 text-white relative overflow-hidden select-none"
    >
      {/* Decorative grids */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#14b8a6_1px,transparent_1px),linear-gradient(to_bottom,#14b8a6_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-5 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Statistics Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-8 text-center items-center">
          
          {/* Card 1: Hospitals */}
          <div className="space-y-2">
            <div className="w-10 h-10 rounded-xl bg-teal-500/10 flex items-center justify-center text-teal-400 mx-auto">
              <Building2 className="w-5 h-5" />
            </div>
            <div>
              <p className="text-3xl sm:text-4xl font-extrabold font-display text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-emerald-400">
                {hospitals}+
              </p>
              <p className="text-xs text-gray-400 uppercase font-mono tracking-wider font-semibold">Hospitals Onboarded</p>
            </div>
          </div>

          {/* Card 2: Doctors */}
          <div className="space-y-2">
            <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-400 mx-auto">
              <UserRound className="w-5 h-5" />
            </div>
            <div>
              <p className="text-3xl sm:text-4xl font-extrabold font-display text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400">
                {doctors}+
              </p>
              <p className="text-xs text-gray-400 uppercase font-mono tracking-wider font-semibold">Active Specialists</p>
            </div>
          </div>

          {/* Card 3: Patients */}
          <div className="space-y-2">
            <div className="w-10 h-10 rounded-xl bg-teal-500/10 flex items-center justify-center text-teal-300 mx-auto">
              <UsersRound className="w-5 h-5" />
            </div>
            <div>
              <p className="text-3xl sm:text-4xl font-extrabold font-display text-transparent bg-clip-text bg-gradient-to-r from-teal-350 to-emerald-300">
                {patients}k+
              </p>
              <p className="text-xs text-gray-400 uppercase font-mono tracking-wider font-semibold">Healed Patients</p>
            </div>
          </div>

          {/* Card 4: Appointments */}
          <div className="space-y-2">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-400 mx-auto">
              <CalendarHeart className="w-5 h-5" />
            </div>
            <div>
              <p className="text-3xl sm:text-4xl font-extrabold font-display text-[#14B8A6]">
                {(appointments / 1000).toFixed(1)}M+
              </p>
              <p className="text-xs text-gray-400 uppercase font-mono tracking-wider font-semibold">E-Prescripts / Visits</p>
            </div>
          </div>

          {/* Card 5: Uptime */}
          <div className="col-span-2 lg:col-span-1 space-y-2 border-t lg:border-t-0 lg:border-l border-gray-800/80 pt-6 lg:pt-0 lg:pl-6">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-500 mx-auto">
              <Sparkles className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <p className="text-3xl sm:text-4xl font-extrabold font-display text-emerald-400">
                {uptime}%
              </p>
              <p className="text-xs text-gray-450 uppercase font-mono tracking-widest font-bold">Guaranteed SLA</p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
