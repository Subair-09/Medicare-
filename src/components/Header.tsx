import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, ArrowRight, Hospital, ChevronRight, User, LogOut, ChevronDown } from "lucide-react";

interface HeaderProps {
  onBookDemoClick: () => void;
  onLoginClick: () => void;
  user: any;
  onLogout: () => void;
}

export default function Header({ onBookDemoClick, onLoginClick, user, onLogout }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  const menuItems = [
    { label: "Home", href: "#home", id: "home" },
    { label: "Features", href: "#features", id: "features" },
    { label: "Modules", href: "#modules", id: "modules" },
    { label: "Pricing", href: "#pricing", id: "pricing" },
    { label: "Testimonials", href: "#testimonials", id: "testimonials" },
    { label: "FAQ", href: "#faq", id: "faq" },
    { label: "Contact", href: "#contact", id: "contact" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      // Simple intersection observer backup
      const sections = menuItems.map(item => document.getElementById(item.id));
      const scrollPosition = window.scrollY + 120;

      for (let i = sections.length - 1; i >= 0; i--) {
        const el = sections[i];
        if (el && scrollPosition >= el.offsetTop) {
          setActiveSection(menuItems[i].id);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    const element = document.getElementById(targetId);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
      setActiveSection(targetId);
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <header
      id="header-nav"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "py-3 bg-white/85 dark:bg-[#0B1120]/85 backdrop-blur-md shadow-sm border-b border-gray-100 dark:border-teal-950/20"
          : "py-5 bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, "home")}
            className="flex items-center gap-2.5 group focus:outline-none"
            id="nav-logo"
          >
            <div className="w-10 h-10 rounded-xl bg-teal-700 flex items-center justify-center text-white shadow-md shadow-teal-700/25 group-hover:scale-105 transition-transform">
              <Hospital className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <span className="font-display font-extrabold text-lg tracking-tight text-gray-900 dark:text-white flex items-center">
                MediCore<span className="text-teal-600 dark:text-teal-400 font-normal ml-0.5">HMS</span>
              </span>
              <p className="text-[10px] text-gray-400 dark:text-gray-500 font-mono tracking-widest uppercase -mt-1 font-bold">
                Smart Cloud
              </p>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1 bg-gray-100/50 dark:bg-gray-900/50 p-1.5 rounded-full border border-gray-100/30 dark:border-gray-800/20">
            {menuItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.id)}
                  className={`relative px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
                    isActive
                      ? "text-teal-900 dark:text-white"
                      : "text-gray-500 hover:text-gray-950 dark:text-gray-400 dark:hover:text-white"
                  }`}
                  id={`nav-link-${item.id}`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 bg-white dark:bg-[#0B1120] shadow-sm rounded-full -z-10"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-4">
            {user ? (
              <div className="relative flex items-center gap-2 group">
                <div className="flex items-center gap-2.5 px-3 py-1.5 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-900 cursor-pointer transition border border-gray-150/50 dark:border-gray-800 bg-white dark:bg-[#070b13]">
                  <img
                    src={user.user_metadata?.avatar_url || `https://api.dicebear.com/7.x/adventurer/svg?seed=${encodeURIComponent(user.email)}`}
                    alt="avatar"
                    referrerPolicy="no-referrer"
                    className="w-7 h-7 rounded-full border border-teal-500/30 object-cover shrink-0"
                  />
                  <div className="text-left">
                    <p className="text-xs font-bold text-gray-900 dark:text-white leading-none truncate max-w-[100px]">
                      {user.user_metadata?.full_name || user.email?.split("@")[0]}
                    </p>
                    <p className="text-[9px] text-teal-600 dark:text-teal-405 font-mono font-bold uppercase mt-0.5">
                      Med-Staff
                    </p>
                  </div>
                  <ChevronDown className="w-3.5 h-3.5 text-gray-400" />
                </div>
                {/* Elegant Hover Dropdown */}
                <div className="absolute right-0 top-11 w-52 bg-white dark:bg-[#0c1222] border border-gray-150/80 dark:border-teal-950/40 rounded-xl shadow-xl py-1 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                  <div className="px-3 py-2 border-b border-gray-100 dark:border-gray-800">
                    <p className="text-[9px] text-gray-400 uppercase font-mono tracking-wider font-extrabold">Logged in as</p>
                    <p className="text-xs font-bold text-gray-700 dark:text-gray-300 truncate mt-0.5">{user.email}</p>
                  </div>
                  <button
                    onClick={onLogout}
                    className="w-full text-left px-3 py-2 text-xs font-bold text-rose-650 hover:bg-rose-50 dark:hover:bg-rose-950/20 flex items-center gap-2 transition cursor-pointer"
                  >
                    <LogOut className="w-4 h-4" />
                    Secure Sign Out
                  </button>
                </div>
              </div>
            ) : (
              <button
                onClick={onLoginClick}
                className="text-sm font-semibold text-gray-700 hover:text-teal-700 dark:text-gray-300 dark:hover:text-teal-400 transition cursor-pointer"
                id="btn-nav-login"
              >
                Login
              </button>
            )}
            <button
              onClick={onBookDemoClick}
              className="px-5 py-2.5 rounded-full bg-teal-700 hover:bg-teal-600 dark:bg-teal-600 dark:hover:bg-teal-500 text-white text-sm font-semibold shadow-md shadow-teal-800/10 hover:shadow-teal-700/20 hover:-translate-y-0.5 transition flex items-center gap-1.5"
              id="btn-nav-demo"
            >
              Book Demo
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex lg:hidden items-center gap-3">
            <button
              onClick={onBookDemoClick}
              className="px-3.5 py-1.5 rounded-full bg-teal-700 hover:bg-teal-600 text-white text-xs font-semibold shadow-sm flex items-center gap-1"
              id="btn-nav-demo-mobile"
            >
              Demo
            </button>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-1.5 rounded-lg text-gray-500 hover:text-gray-950 hover:bg-gray-100 dark:text-gray-400 dark:hover:text-white dark:hover:bg-gray-800 transition"
              aria-label="Toggle Menu"
              id="btn-nav-hamburger"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden bg-white dark:bg-[#0B1120] border-b border-gray-200 dark:border-teal-950/40"
            id="mobile-nav-panel"
          >
            <div className="px-4 pt-2 pb-6 space-y-2">
              {menuItems.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.id)}
                  className={`flex items-center justify-between px-3 py-2.5 rounded-xl text-base font-semibold transition-colors ${
                    activeSection === item.id
                      ? "bg-teal-50 text-teal-800 dark:bg-teal-950/20 dark:text-teal-300"
                      : "text-gray-600 hover:bg-gray-50 dark:text-gray-300 dark:hover:bg-gray-900"
                  }`}
                  id={`nav-link-mobile-${item.id}`}
                >
                  <span>{item.label}</span>
                  <ChevronRight className="w-4 h-4 opacity-70" />
                </a>
              ))}
              <div className="pt-4 border-t border-gray-100 dark:border-gray-800 grid grid-cols-2 gap-3">
                {user ? (
                  <button
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      onLogout();
                    }}
                    className="w-full py-2.5 rounded-xl border border-rose-500/20 text-sm font-bold text-rose-650 dark:text-rose-400 bg-rose-500/5 hover:bg-rose-500/10 flex items-center justify-center gap-2 cursor-pointer"
                    id="btn-nav-logout-mobile"
                  >
                    <LogOut className="w-4 h-4" />
                    Sign Out
                  </button>
                ) : (
                  <button
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      onLoginClick();
                    }}
                    className="w-full py-2.5 rounded-xl border border-gray-200 dark:border-gray-800 text-sm font-bold text-gray-700 dark:text-gray-300 flex items-center justify-center cursor-pointer"
                    id="btn-nav-login-mobile"
                  >
                    Login
                  </button>
                )}
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    onBookDemoClick();
                  }}
                  className="w-full py-2.5 rounded-xl bg-teal-700 text-white text-sm font-bold flex items-center justify-center gap-1.5 cursor-pointer"
                  id="btn-nav-demo-mobile-confirm"
                >
                  Book Demo
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
