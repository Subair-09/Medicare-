import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Mail, Phone, MapPin, Building2, Send, CheckCircle2, Hospital, Hourglass } from "lucide-react";

interface ContactProps {
  onToast?: (message: string, type?: "success" | "info" | "warning") => void;
}

export default function Contact({ onToast }: ContactProps) {
  const [formData, setFormData] = useState({
    hospitalName: "",
    email: "",
    phone: "",
    message: ""
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDone, setIsDone] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.hospitalName || !formData.email || !formData.message) {
      if (onToast) {
        onToast("Please enter all required clinical workspace variables.", "warning");
      } else {
        alert("Please enter all required clinical workspace variables.");
      }
      return;
    }

    setIsSubmitting(true);
    
    // Simulate real database insertion
    setTimeout(() => {
      setIsSubmitting(false);
      setIsDone(true);
      if (onToast) {
        onToast("Thank you! Staging environment installation triggered successfully.", "success");
      }
      setFormData({ hospitalName: "", email: "", phone: "", message: "" });
    }, 1200);
  };

  return (
    <section id="contact" className="py-20 bg-white dark:bg-[#0B1120] transition-colors relative overflow-hidden select-none">
      
      {/* Decorative gradients */}
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-teal-500/5 rounded-full blur-[120px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-xs uppercase font-mono tracking-widest font-extrabold text-teal-700 dark:text-teal-400 bg-teal-50 dark:bg-teal-950/40 px-3 py-1 rounded-full">
            Institutional Consultation
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-955 dark:text-white font-display tracking-tight">
            Initiate Your Staging Environment Setup
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-sm sm:text-base">
            Reach out to schedule an interactive 1-on-1 operational audit with our IT consultants. We will deploy a free custom sandbox pre-populated with mock health records.
          </p>
        </div>

        {/* Form and Map Double Columns */}
        <div className="grid lg:grid-cols-12 gap-12 items-stretch max-w-6xl mx-auto">
          
          {/* Left Block: Contact Form card */}
          <div className="lg:col-span-6 p-6.5 rounded-3.5xl bg-neutral-50 dark:bg-[#0c1222] border border-gray-150/80 dark:border-teal-950/25 shadow-xl relative overflow-hidden flex flex-col justify-between">
            <AnimatePresence mode="wait">
              {!isDone ? (
                <motion.form
                  key="contact-form"
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="space-y-4 text-left"
                  id="form-contact-demographics"
                >
                  <p className="text-xs font-mono font-extrabold text-[#2563EB] dark:text-blue-400 uppercase tracking-widest">
                    Clinical Demo Intake Form
                  </p>

                  <div className="space-y-3.5">
                    {/* Hospital Name */}
                    <div className="space-y-1">
                      <label className="block text-[11px] font-extrabold tracking-wider text-gray-550 uppercase">
                        Hospital / Clinic Name (Required)
                      </label>
                      <div className="relative">
                        <Building2 className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-450" />
                        <input
                          type="text"
                          required
                          placeholder="e.g., St. Jude Regional Wing"
                          value={formData.hospitalName}
                          onChange={(e) => setFormData({ ...formData, hospitalName: e.target.value })}
                          className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white dark:bg-[#060a12] border border-gray-250 text-xs font-medium text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none"
                          id="contact-form-hospital-name"
                        />
                      </div>
                    </div>

                    {/* Email and Phone */}
                    <div className="grid sm:grid-cols-2 gap-3">
                      <div className="space-y-1">
                        <label className="block text-[11px] font-extrabold tracking-wider text-gray-550 uppercase">
                          Contact Person Email (Required)
                        </label>
                        <div className="relative">
                          <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-450" />
                          <input
                            type="email"
                            required
                            placeholder="e.g., chief@stjude.com"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white dark:bg-[#060a12] border border-gray-250 text-xs font-medium text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none"
                            id="contact-form-email"
                          />
                        </div>
                      </div>

                      <div className="space-y-1">
                        <label className="block text-[11px] font-extrabold tracking-wider text-gray-550 uppercase">
                          Callback Phone (Optional)
                        </label>
                        <div className="relative">
                          <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-450" />
                          <input
                            type="text"
                            placeholder="e.g., +44 207 946 0192"
                            value={formData.phone}
                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white dark:bg-[#060a12] border border-gray-250 text-xs font-medium text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none"
                            id="contact-form-phone"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Message */}
                    <div className="space-y-1">
                      <label className="block text-[11px] font-extrabold tracking-wider text-gray-550 uppercase">
                        Tell us about your facility (Bed count, legacy software, target modules)
                      </label>
                      <textarea
                        required
                        rows={4}
                        placeholder="e.g., We operate 2 clinics with 30 total doctors. We currently use ancient file backups on excel spreadsheets."
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="w-full p-3 rounded-xl bg-white dark:bg-[#060a12] border border-gray-250 text-xs font-medium text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none"
                        id="contact-form-message"
                      />
                    </div>
                  </div>

                  {/* Submission triggers */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-teal-700 hover:bg-teal-600 dark:bg-teal-600 dark:hover:bg-teal-500 text-white font-bold py-3.5 rounded-xl flex items-center justify-center gap-2 shadow-md shadow-teal-700/10 hover:shadow-teal-600/20 hover:-translate-y-0.5 transition"
                    id="btn-contact-submit"
                  >
                    {isSubmitting ? (
                      <>
                        <Hourglass className="w-4.5 h-4.5 animate-spin" />
                        <span>Submitting credentials...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Book Demo & Setup Custom Sandbox</span>
                      </>
                    )}
                  </button>
                </motion.form>
              ) : (
                <motion.div
                  key="success-screen"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-12 text-center space-y-6 flex flex-col items-center justify-center"
                  id="contact-success-panel"
                >
                  <div className="w-16 h-16 rounded-2xl bg-teal-100 dark:bg-teal-950 flex items-center justify-center text-teal-600 animate-bounce">
                    <CheckCircle2 className="w-8 h-8 font-bold" />
                  </div>
                  
                  <div className="space-y-2">
                    <h4 className="text-xl font-bold font-display text-gray-905 dark:text-white">Demographics Submitted Successfully!</h4>
                    <p className="text-xs text-gray-500 dark:text-gray-400 max-w-sm mx-auto leading-relaxed">
                      Your configuration variables are sealed. A dedicated clinical deployment expert will email you within 15 minutes to configure your staging sandbox.
                    </p>
                  </div>

                  <button
                    onClick={() => setIsDone(false)}
                    className="px-6 py-2.5 bg-gray-200 dark:bg-gray-800 hover:bg-gray-300 rounded-xl text-xs font-bold transition-colors"
                    id="btn-contact-done-reset"
                  >
                    Submit another ticket
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Right Block: Offices, address profiles & Map Placeholder */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-6">
            
            {/* Map Placeholder Canvas */}
            <div className="relative rounded-3xl bg-neutral-900 border border-gray-150/10 shadow-xl p-5 overflow-hidden flex-1 min-h-[220px] flex flex-col justify-between">
              
              {/* Fake UI locator coordinates */}
              <div className="flex items-center justify-between text-[9px] text-gray-400 font-mono tracking-widest z-10 relative">
                <span>MEDICORE GLOBE STATUS</span>
                <span className="text-teal-400 animate-pulse">● 3 REGIONAL OFFICES ACTIVE</span>
              </div>

              {/* Centered stylized grid visual of Map */}
              <div className="absolute inset-x-0 top-12 bottom-12 opacity-15 pointer-events-none">
                <svg viewBox="0 0 100 50" className="w-full h-full text-teal-400 fill-current opacity-70">
                  <path d="M12,40 C14,35 18,30 22,28 C25,26 30,32 35,35 C42,38 48,25 55,20 C60,16 68,22 75,25 C82,28 90,15 95,12 C98,10 99,8 100,5 C100,20 100,40 100,50 L0,50 L0,45 Z" />
                </svg>
              </div>

              {/* Map Floating Pointer cards */}
              <div className="relative flex justify-center gap-6 py-6 z-10">
                <div className="p-2.5 rounded-xl bg-black/85 text-left border border-teal-500/25 flex flex-col justify-between min-w-[130px] hover:scale-105 transition-transform cursor-pointer">
                  <span className="text-[9px] text-[#14B8A6] font-mono leading-none">PRIMARY HQ</span>
                  <p className="text-xs font-bold text-white mt-1">London, United Kingdom</p>
                  <p className="text-[9px] text-gray-400 font-mono mt-0.5 font-semibold">City Wing • Rm 14B</p>
                </div>

                <div className="p-2.5 rounded-xl bg-black/85 text-left border border-gray-800 flex flex-col justify-between min-w-[130px] hover:scale-105 transition-transform cursor-pointer">
                  <span className="text-[9px] text-blue-400 font-mono leading-none">REGIONAL HUB</span>
                  <p className="text-xs font-bold text-white mt-1">New York, USA</p>
                  <p className="text-[9px] text-gray-400 font-mono mt-0.5 font-semibold">Times Tower • Floor 42</p>
                </div>
              </div>

              {/* Bottom tag coordinates */}
              <div className="flex justify-between items-center text-[10px] text-gray-400 font-mono tracking-wider z-10 relative">
                <span>Lat: 51.5074° N, Lon: 0.1278° W</span>
                <span>Active servers: London AWS cluster</span>
              </div>
            </div>

            {/* Helpline contact variables listings */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-2.5xl bg-neutral-50 dark:bg-[#0c1222] border border-gray-150/50 flex gap-4 items-start select-text">
                <div className="w-9 h-9 rounded-xl bg-teal-50 dark:bg-teal-950 flex items-center justify-center text-teal-600 shrink-0">
                  <Phone className="w-4.5 h-4.5" />
                </div>
                <div className="text-left space-y-0.5">
                  <p className="text-[10px] text-gray-400 uppercase font-mono tracking-wider font-extrabold">24/7 Helpline</p>
                  <a href="tel:+442079460192" className="text-xs font-extrabold text-gray-990 dark:text-white hover:underline">+44 207 946 0192</a>
                  <p className="text-[9px] text-gray-400">Response under 15 minutes</p>
                </div>
              </div>

              <div className="p-4 rounded-2.5xl bg-neutral-50 dark:bg-[#0c1222] border border-gray-150/50 flex gap-4 items-start select-text">
                <div className="w-9 h-9 rounded-xl bg-blue-50 dark:bg-blue-950 flex items-center justify-center text-[#2563EB] dark:text-blue-400 shrink-0">
                  <Mail className="w-4.5 h-4.5" />
                </div>
                <div className="text-left space-y-0.5">
                  <p className="text-[10px] text-gray-400 uppercase font-mono tracking-wider font-extrabold">IT Support Email</p>
                  <a href="mailto:support@medicore-hms.com" className="text-xs font-extrabold text-gray-990 dark:text-white hover:underline">support@medicore.com</a>
                  <p className="text-[9px] text-gray-400">Response under 30 minutes</p>
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
