import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { supabase, isSupabaseConfigured, mockAuth } from "./lib/supabase";
import AuthModal from "./components/AuthModal";
import {
  Calendar,
  Lock,
  X,
  CheckCircle,
  HelpCircle,
  UserCheck,
  Stethoscope,
  Info,
  ArrowRight,
  ShieldAlert,
  Moon,
  Sun
} from "lucide-react";

// Section imports
import Header from "./components/Header";
import Hero from "./components/Hero";
import TrustedBy from "./components/TrustedBy";
import WhyChoose from "./components/WhyChoose";
import Modules from "./components/Modules";
import DashboardPreview from "./components/DashboardPreview";
import KeyFeatures from "./components/KeyFeatures";
import Statistics from "./components/Statistics";
import HowItWorks from "./components/HowItWorks";
import AIFeatures from "./components/AIFeatures";
import Security from "./components/Security";
import Pricing from "./components/Pricing";
import Testimonials from "./components/Testimonials";
import FAQ from "./components/FAQ";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  
  // Custom toast notification state
  const [toast, setToast] = useState<{ message: string; type: "success" | "info" | "warning" } | null>(null);

  const triggerToast = (message: string, type: "success" | "info" | "warning" = "info") => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
    }, 4000);
  };

  // Auth User States
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    // 1. If we are running inside the OAuth popup window, wait for Supabase to parse the token to state and close safely.
    if (window.opener) {
      if (isSupabaseConfigured) {
        const checkSessionInterval = setInterval(() => {
          supabase?.auth.getSession().then(({ data }) => {
            if (data.session) {
              clearInterval(checkSessionInterval);
              window.opener.postMessage({
                type: "SUPABASE_AUTH_SUCCESS",
                session: data.session
              }, "*");
              window.close();
            }
          });
        }, 250);
        return () => clearInterval(checkSessionInterval);
      }
    }

    // 2. Setup subscription based on environment configuration
    if (isSupabaseConfigured) {
      // Get initial session
      supabase?.auth.getSession().then(({ data }) => {
        if (data.session) {
          setUser(data.session.user);
        }
      });

      // Listen for auth state changes
      const { data: { subscription } } = supabase!.auth.onAuthStateChange((_event, session) => {
        setUser(session?.user ?? null);
      });

      return () => {
        subscription.unsubscribe();
      };
    } else {
      // Offline fallback state management
      const { unsubscribe } = mockAuth.onAuthStateChange((mockUserDetails) => {
        setUser(mockUserDetails);
      });
      return () => unsubscribe();
    }
  }, []);

  // Listen for message from Google Sign-In popup callbacks
  useEffect(() => {
    const handlePopupMessage = (e: MessageEvent) => {
      const isSuccessMsg = 
        e.data === "SUPABASE_AUTH_SUCCESS" || 
        (e.data && e.data.type === "SUPABASE_AUTH_SUCCESS");

      if (isSuccessMsg) {
        if (isSupabaseConfigured) {
          const session = e.data?.session;
          if (session) {
            // Apply session payload explicitly into the parent state & local storage
            supabase?.auth.setSession({
              access_token: session.access_token,
              refresh_token: session.refresh_token
            }).then(() => {
              setUser(session.user);
              setIsLoginModalOpen(false);
              triggerToast("Logged in with Google successfully!", "success");
            });
          } else {
            // Fallback: poll session
            supabase?.auth.getSession().then(({ data }) => {
              if (data.session) {
                setUser(data.session.user);
                setIsLoginModalOpen(false);
                triggerToast("Logged in with Google successfully!", "success");
              }
            });
          }
        }
      }
    };
    window.addEventListener("message", handlePopupMessage);
    return () => window.removeEventListener("message", handlePopupMessage);
  }, []);

  const handleLogout = async () => {
    if (isSupabaseConfigured) {
      const { error } = await supabase!.auth.signOut();
      if (error) {
        triggerToast(error.message, "warning");
      } else {
        triggerToast("Logged out successfully!", "success");
      }
    } else {
      mockAuth.logout();
      triggerToast("Logged out successfully (Simulated mode)!", "success");
    }
  };

  // Modal controllers
  const [isDemoModalOpen, setIsDemoModalOpen] = useState(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);

  // Demo Slot Scheduler States
  const [schedulerStep, setSchedulerStep] = useState(1);
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedSlot, setSelectedSlot] = useState("");
  const [demoName, setDemoName] = useState("");
  const [demoEmail, setDemoEmail] = useState("");

  const handleScrollToId = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elRect = el.getBoundingClientRect().top;
      const elPosition = elRect - bodyRect;
      const offsetPosition = elPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  const handleDemoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedDate || !selectedSlot || !demoName || !demoEmail) {
      triggerToast("Please fill operating clinical demographics calendar values first.", "warning");
      return;
    }
    setSchedulerStep(2);
    triggerToast("Demo slot verified!", "success");
  };
  return (
    <div className={isDarkMode ? "dark" : ""}>
      <div className="bg-white dark:bg-[#0B1120] text-gray-900 dark:text-gray-100 transition-colors duration-300 relative min-h-screen">
        
        {/* Sticky floating Theme Dark mode switcher trigger button bottom-right */}
        <div className="fixed bottom-6 left-6 z-50">
          <button
            onClick={() => setIsDarkMode(!isDarkMode)}
            className="p-3 rounded-full bg-white dark:bg-gray-900 shadow-xl border border-gray-150 dark:border-teal-950/40 text-teal-700 dark:text-teal-400 hover:scale-105 active:scale-95 transition-all outline-none"
            title="Toggle theme view"
            aria-label="Toggle dark mode preset"
            id="btn-app-theme-toggle"
          >
            {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>
        </div>

        {/* Global sticky Header */}
        <Header
          onBookDemoClick={() => setIsDemoModalOpen(true)}
          onLoginClick={() => setIsLoginModalOpen(true)}
          user={user}
          onLogout={handleLogout}
        />

        {/* 16 Sections of Clinical Operations Landing Page */}
        <main>
          {/* Section 1 & 2: Hero & Indicator */}
          <Hero
            onBookDemoClick={() => setIsDemoModalOpen(true)}
            onGetStartedClick={() => handleScrollToId("pricing")}
          />

          {/* Section 3: Trusted Marquee */}
          <TrustedBy />

          {/* Section 4: 6 Advantage Cards */}
          <WhyChoose />

          {/* Section 5: 24 Grid HMS Modules explorer */}
          <Modules />

          {/* Section 6: Browser Playground Simulator */}
          <DashboardPreview onToast={triggerToast} />

          {/* Section 7: Alternating Feature blocks */}
          <KeyFeatures />

          {/* Section 8: Count up metrics numbers */}
          <Statistics />

          {/* Section 9: Structured Onboarding timelines */}
          <HowItWorks onToast={triggerToast} />

          {/* Section 10: AI Diagnostic Showcase + Chat sandbox */}
          <AIFeatures />

          {/* Section 11: Compliance & security check row */}
          <Security />

          {/* Section 12: Price Toggles Tiers */}
          <Pricing
            onBookDemoClick={() => setIsDemoModalOpen(true)}
            onGetStartedClick={() => handleScrollToId("contact")}
          />

          {/* Section 13: Sliding customer feedback quotes */}
          <Testimonials />

          {/* Section 14: 10 Accordion questions */}
          <FAQ />

          {/* Section 15: Contact Intake form & stylized maps */}
          <Contact onToast={triggerToast} />
        </main>

        {/* Section 16: Footers */}
        <Footer />


        {/* TOAST PANEL */}
        <AnimatePresence>
          {toast && (
            <motion.div
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              className="fixed top-6 right-6 z-[100] max-w-sm w-full bg-white dark:bg-[#0c1222] border border-gray-150/80 dark:border-teal-950/40 rounded-2xl p-4 shadow-2xl flex items-center gap-3 glass-card"
            >
              <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                toast.type === "success" 
                  ? "bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-450" 
                  : toast.type === "warning"
                  ? "bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-450"
                  : "bg-blue-50 dark:bg-blue-950/40 text-[#2563EB] dark:text-blue-400"
              }`}>
                {toast.type === "success" ? (
                  <CheckCircle className="w-5 h-5" />
                ) : toast.type === "warning" ? (
                  <ShieldAlert className="w-5 h-5" />
                ) : (
                  <Info className="w-5 h-5" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-bold text-gray-900 dark:text-white leading-normal">
                  {toast.message}
                </p>
              </div>
              <button onClick={() => setToast(null)} className="text-gray-400 hover:text-gray-650 dark:hover:text-white transition">
                <X className="w-4 h-4" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>


        {/* MODAL WORKFLOWS */}
        <AnimatePresence>
          {/* MODAL 1: Book Demo E-Calendar scheduler */}
          {isDemoModalOpen && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              {/* Back backdrop overlay */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.6 }}
                exit={{ opacity: 0 }}
                onClick={() => setIsDemoModalOpen(false)}
                className="absolute inset-0 bg-neutral-950 backdrop-blur-sm"
              />

              {/* Modal Container */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 15 }}
                className="relative bg-white dark:bg-[#0c1222] border border-gray-150/80 dark:border-teal-900/60 rounded-3.5xl p-6.5 max-w-lg w-full text-left shadow-2xl z-10 space-y-4"
                id="modal-demo-container"
              >
                {/* Header coordinates */}
                <div className="flex justify-between items-start pb-3 border-b border-gray-100 dark:border-gray-800">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-teal-600 dark:text-teal-400" />
                    <div>
                      <h4 className="text-base font-bold font-display tracking-tight text-gray-905 dark:text-white">
                        Book a Live Technical Auditing Slot
                      </h4>
                      <p className="text-[10px] uppercase font-mono tracking-wider text-gray-400">
                        Response under 15 minutes guaranteed
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => {
                      setIsDemoModalOpen(false);
                      setSchedulerStep(1);
                      setSelectedDate("");
                      setSelectedSlot("");
                    }}
                    className="p-1 rounded-lg hover:bg-gray-150 text-gray-400 hover:text-gray-990 transition-colors"
                    aria-label="Close modal"
                    id="btn-close-demo-modal"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {schedulerStep === 1 ? (
                  <form onSubmit={handleDemoSubmit} className="space-y-4 text-xs">
                    {/* Select date slot */}
                    <div className="space-y-1">
                      <label className="block text-gray-500 font-extrabold uppercase tracking-wide">
                        1. SELECT DEMO DATE
                      </label>
                      <input
                        type="date"
                        required
                        value={selectedDate}
                        onChange={(e) => setSelectedDate(e.target.value)}
                        className="w-full p-2.5 rounded-xl border border-gray-250 bg-gray-50/50 dark:bg-slate-950 font-semibold"
                        id="demo-scheduler-date"
                      />
                    </div>

                    {/* Time Slot select */}
                    <div className="space-y-1">
                      <label className="block text-gray-500 font-extrabold uppercase tracking-wide">
                        2. SELECT CLINIC HOUR
                      </label>
                      <div className="grid grid-cols-3 gap-2">
                        {[
                          "09:30 AM",
                          "11:00 AM",
                          "01:30 PM",
                          "03:00 PM",
                          "04:30 PM",
                          "06:00 PM"
                        ].map((slot) => {
                          const isSelected = selectedSlot === slot;
                          return (
                            <button
                              key={slot}
                              type="button"
                              onClick={() => setSelectedSlot(slot)}
                              className={`p-2 rounded-lg border text-center font-bold font-mono transition-all ${
                                isSelected
                                  ? "bg-teal-700 text-white border-teal-750"
                                  : "bg-white hover:bg-gray-50 dark:bg-[#04060b] border-gray-200"
                              }`}
                              id={`demo-slot-${slot.replace(/[: ]/g, "")}`}
                            >
                              {slot}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Personal inputs */}
                    <div className="grid sm:grid-cols-2 gap-3 pt-1">
                      <div className="space-y-1">
                        <label className="block text-gray-500 font-extrabold uppercase">
                          YOUR FULL NAME
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="Dr. Alexander Mercer"
                          value={demoName}
                          onChange={(e) => setDemoName(e.target.value)}
                          className="w-full p-2.5 rounded-xl border border-gray-255 bg-gray-50/50 dark:bg-[#060a12]"
                          id="demo-scheduler-name"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="block text-gray-500 font-extrabold uppercase">
                          TEAM CLINICAL EMAIL
                        </label>
                        <input
                          type="email"
                          required
                          placeholder="doctor@health.com"
                          value={demoEmail}
                          onChange={(e) => setDemoEmail(e.target.value)}
                          className="w-full p-2.5 rounded-xl border border-gray-255 bg-gray-50/50 dark:bg-[#060a12]"
                          id="demo-scheduler-email"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3 bg-teal-700 hover:bg-teal-600 text-white font-bold rounded-xl shadow-md transition"
                      id="btn-demo-schedule-submit"
                    >
                      Lock In Consultation Slot
                    </button>
                  </form>
                ) : (
                  <div className="py-6 text-center space-y-4 flex flex-col items-center justify-center">
                    <div className="w-12 h-12 rounded-full bg-teal-100 dark:bg-teal-950/60 text-teal-600 flex items-center justify-center animate-pulse">
                      <CheckCircle className="w-7 h-7" />
                    </div>
                    <div className="space-y-1.5">
                      <h5 className="text-base font-bold text-gray-905 dark:text-white">
                        Appointment Confirmed Successfully!
                      </h5>
                      <p className="text-xs text-gray-500 max-w-sm">
                        Welcome, <strong>{demoName}</strong>. Your setup presentation slot is booked on <strong>{selectedDate}</strong> at <strong>{selectedSlot}</strong>. A HIPAA-compliant Google Meet invite is sent to <strong>{demoEmail}</strong>.
                      </p>
                    </div>
                    <button
                      onClick={() => {
                        setIsDemoModalOpen(false);
                        setSchedulerStep(1);
                        setSelectedDate("");
                        setSelectedSlot("");
                      }}
                      className="px-6 py-2 rounded-xl bg-gray-200 dark:bg-gray-800 text-xs font-bold font-sans"
                      id="btn-demo-scheduler-close-confirm"
                    >
                      Clear & Return
                    </button>
                  </div>
                )}
              </motion.div>
            </div>
          )}

          {/* MODAL 2: Secure Clinician Gate Login & Sign Up (Supabase) */}
          <AuthModal
            isOpen={isLoginModalOpen}
            onClose={() => setIsLoginModalOpen(false)}
            onAuthSuccess={(u) => {
              setUser(u);
              setIsLoginModalOpen(false);
            }}
            onToast={triggerToast}
          />
        </AnimatePresence>

      </div>
    </div>
  );
}
