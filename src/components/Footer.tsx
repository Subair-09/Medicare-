import React, { useState } from "react";
import { Hospital, ArrowRight, Github, Twitter, Linkedin, CheckCircle2 } from "lucide-react";

export default function Footer() {
  const [emailInput, setEmailInput] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailInput) return;
    setIsSubscribed(true);
    setEmailInput("");
  };

  const footerLinks = [
    {
      title: "Core Platform",
      links: [
        { label: "Home Base", href: "#home" },
        { label: "SaaS Features", href: "#features" },
        { label: "24 HMS Modules", href: "#modules" },
        { label: "Pricing Matrix", href: "#pricing" }
      ]
    },
    {
      title: "Technical Assets",
      links: [
        { label: "API Documentation", href: "#" },
        { label: "HL7/FHIR Sandbox", href: "#" },
        { label: "DICOM PACS Guides", href: "#" },
        { label: "System Status logs", href: "#" }
      ]
    },
    {
      title: "Trust & Legal",
      links: [
        { label: "HIPAA Security Audits", href: "#" },
        { label: "Terms of Compliance", href: "#" },
        { label: "Privacy Policy PHI", href: "#" },
        { label: "SOC2 Compliance Reports", href: "#" }
      ]
    }
  ];

  return (
    <footer className="bg-[#070b13] text-gray-400 pt-20 pb-10 border-t border-teal-950/20 select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Main Columns Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 items-start">
          
          {/* Logo & description column */}
          <div className="col-span-1 md:col-span-2 lg:col-span-4 space-y-5">
            <a href="#home" className="flex items-center gap-2.5 group">
              <div className="w-9 h-9 rounded-xl bg-teal-600 flex items-center justify-center text-white">
                <Hospital className="w-5 h-5 animate-pulse" />
              </div>
              <div>
                <span className="font-display font-black text-lg tracking-tight text-white flex items-center">
                  MediCore<span className="text-teal-400 font-normal ml-0.5">HMS</span>
                </span>
                <p className="text-[9px] text-[#14B8A6] font-mono tracking-widest uppercase -mt-1 font-extrabold">Smart Cloud</p>
              </div>
            </a>
            
            <p className="text-xs text-gray-500 leading-relaxed max-w-sm">
              One Platform. Every Hospital Operation. Simplified. MediCore HMS provides high-availability HIPAA-safe databases to power hospitals, laboratories, pharmacies, and clinics globally.
            </p>

            {/* Social networks icon triggers */}
            <div className="flex gap-3">
              {[
                { icon: Twitter, label: "Twitter profile" },
                { icon: Linkedin, label: "LinkedIn corporate page" },
                { icon: Github, label: "Github repository" }
              ].map((s, idx) => {
                const IconComp = s.icon;
                return (
                  <button
                    key={idx}
                    aria-label={s.label}
                    className="w-8.5 h-8.5 rounded-lg bg-gray-900 border border-gray-800 flex items-center justify-center text-gray-500 hover:text-[#14B8A6] hover:border-teal-500/40 transition-all cursor-pointer shadow-sm"
                  >
                    <IconComp className="w-4 h-4" />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Directory columns */}
          {footerLinks.map((group, idx) => (
            <div key={idx} className="col-span-1 md:col-span-1 lg:col-span-2 text-left space-y-4">
              <h4 className="text-xs font-mono font-extrabold text-[#14B8A6] tracking-widest uppercase">
                {group.title}
              </h4>
              <ul className="space-y-2.5">
                {group.links.map((link, i) => (
                  <li key={i}>
                    <a
                      href={link.href}
                      className="text-xs text-gray-400 hover:text-white transition-colors font-medium"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Newsletter Column */}
          <div className="col-span-1 md:col-span-2 lg:col-span-2 space-y-4 text-left">
            <h4 className="text-xs font-mono font-extrabold text-[#14B8A6] tracking-widest uppercase">
              Clinical Newsletter
            </h4>
            <p className="text-[11.5px] text-gray-500 leading-normal">
              Subscribe to stay updated with monthly health-tech releases and HL7 policy briefs.
            </p>

            <form onSubmit={handleSubscribe} className="space-y-2">
              <div className="relative">
                <input
                  type="email"
                  required
                  placeholder="doctor@hospital.com"
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  className="w-full bg-[#0c1222]/80 border border-gray-800 text-white rounded-xl py-2.5 pl-3.5 pr-10 text-xs focus:outline-none focus:border-teal-500"
                  id="input-footer-newsletter-email"
                />
                
                <button
                  type="submit"
                  className="absolute right-1.5 top-1.5 w-7 h-7 rounded-lg bg-teal-600 hover:bg-teal-500 text-white flex items-center justify-center transition cursor-pointer"
                  aria-label="Subscribe email"
                  id="btn-footer-newsletter-send"
                >
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              {isSubscribed && (
                <div className="flex items-center gap-1.5 text-xs text-emerald-450 animate-pulse font-bold mt-1">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                  <span>Subscribed successfully!</span>
                </div>
              )}
            </form>
          </div>

        </div>

        {/* Bottom bar copyrights */}
        <div className="pt-8 border-t border-gray-850 flex flex-col md:flex-row justify-between items-center gap-4 text-[10.5px] text-gray-550 font-mono">
          <p>© {new Date().getFullYear()} MediCore HMS. All proprietary rights secured.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-white">Uptime: 99.99% stable</a>
            <span>•</span>
            <a href="#" className="hover:text-white">HIPAA Title II Protected</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
