import React, { useState } from "react";
import { motion } from "motion/react";
import { 
  X, Mail, Lock, User, CheckCircle2, 
  Database, AlertCircle, Sparkles, LogIn 
} from "lucide-react";
import { supabase, isSupabaseConfigured, mockAuth } from "../lib/supabase";

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAuthSuccess: (user: any) => void;
  onToast: (message: string, type?: "success" | "info" | "warning") => void;
}

export default function AuthModal({ isOpen, onClose, onAuthSuccess, onToast }: AuthModalProps) {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showConfigHelp, setShowConfigHelp] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    if (isSignUp) {
      // Sign Up validation
      if (password !== confirmPassword) {
        onToast("Passwords do not match.", "warning");
        setIsLoading(false);
        return;
      }
      if (password.length < 6) {
        onToast("Password must be at least 6 characters.", "warning");
        setIsLoading(false);
        return;
      }

      // Action
      if (isSupabaseConfigured) {
        try {
          const { data, error } = await supabase!.auth.signUp({
            email,
            password,
            options: {
              data: {
                full_name: fullName,
                avatar_url: `https://api.dicebear.com/7.x/adventurer/svg?seed=${encodeURIComponent(email)}`,
              },
            },
          });
          if (error) throw error;
          
          if (data.user) {
            onToast("Account created successfully! Check email or sign in directly.", "success");
            // If email verification is off by default in Supabase, we can sign them in directly:
            onAuthSuccess(data.user);
            onClose();
          }
        } catch (err: any) {
          onToast(err.message || "Failed to sign up in Supabase.", "warning");
        }
      } else {
        // Fallback simulation
        setTimeout(() => {
          const res = mockAuth.signup(email, fullName || email.split("@")[0]);
          onToast("Account created & simulated successfully!", "success");
          onAuthSuccess(res.user);
          onClose();
        }, 1000);
      }
    } else {
      // Sign In Action
      if (isSupabaseConfigured) {
        try {
          const { data, error } = await supabase!.auth.signInWithPassword({
            email,
            password,
          });
          if (error) throw error;
          
          if (data.user) {
            onToast("Signed in successfully!", "success");
            onAuthSuccess(data.user);
            onClose();
          }
        } catch (err: any) {
          onToast(err.message || "Invalid login credentials.", "warning");
        }
      } else {
        // Fallback simulation
        setTimeout(() => {
          const res = mockAuth.login(email);
          onToast("Signed in successfully (Simulated mode)!", "success");
          onAuthSuccess(res.user);
          onClose();
        }, 850);
      }
    }
    setIsLoading(false);
  };

  const handleGoogleSignIn = async () => {
    setIsLoading(true);
    try {
      if (!isSupabaseConfigured) {
        // Simulated Google Provider
        setTimeout(() => {
          const res = mockAuth.login("dr.jenkins@medicore-hms.com");
          onToast("Simulated Google Authentication completed!", "success");
          onAuthSuccess(res.user);
          onClose();
          setIsLoading(false);
        }, 1000);
        return;
      }

      // Real Supabase OAuth2 with popup-based session monitoring for iframe contexts
      const { data, error } = await supabase!.auth.signInWithOAuth({
        provider: "google",
        options: {
          redirectTo: window.location.origin,
          skipBrowserRedirect: true,
        },
      });

      if (error) throw error;

      if (data?.url) {
        const authWindow = window.open(data.url, "google_auth_vault", "width=600,height=700");
        if (!authWindow) {
          onToast("Popup blocked! Click lock/shield icon or enable popups manually.", "warning");
          setIsLoading(false);
          return;
        }

        // Poll session state dynamically & wait for success message
        const authCheckInterval = setInterval(async () => {
          try {
            const { data: sessionData } = await supabase!.auth.getSession();
            if (sessionData?.session) {
              clearInterval(authCheckInterval);
              onAuthSuccess(sessionData.session.user);
              onToast("Signed in with Google successfully!", "success");
              setIsLoading(false);
              onClose();
              if (authWindow && !authWindow.closed) {
                authWindow.close();
              }
            } else if (authWindow.closed) {
              clearInterval(authCheckInterval);
              setIsLoading(false);
            }
          } catch (e) {
            // Ignore temporary cross-origin issues during social redirects
          }
        }, 1000);
      }
    } catch (err: any) {
      onToast(err.message || "Failed to trigger Google Authentication", "warning");
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.6 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-neutral-950 backdrop-blur-sm"
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 15 }}
        className="relative bg-white dark:bg-[#0c1222] border border-gray-150/85 dark:border-teal-900/60 rounded-3.5xl p-6 max-w-md w-full text-left shadow-2xl z-10 overflow-hidden"
        id="modal-auth-container"
      >
        {/* Subtle Background Glow */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-teal-500/10 dark:bg-teal-500/5 rounded-full blur-2xl -z-10 pointer-events-none" />

        {/* Header Title with X Close Button */}
        <div className="flex justify-between items-start pb-2 border-b border-gray-100 dark:border-gray-800">
          <div>
            <h4 className="text-lg font-bold font-display text-gray-900 dark:text-white flex items-center gap-2">
              <LogIn className="w-5 h-5 text-teal-650 dark:text-teal-400" />
              {isSignUp ? "Create Clinician Account" : "MediCore Secure Gate"}
            </h4>
            <p className="text-[10px] uppercase font-mono tracking-wider text-gray-400 dark:text-gray-500 font-bold">
              HMS SECURE CENTRAL WORKSPACE
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-400 hover:text-gray-700 dark:hover:text-white transition"
            aria-label="Close modal"
            id="btn-close-auth-modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Database Mode Notification Banner */}
        {!isSupabaseConfigured && (
          <div className="mt-3 p-3 rounded-2xl flex items-start gap-2 text-[11px] bg-amber-50/50 dark:bg-amber-950/10 border border-amber-100/40 dark:border-amber-900/10 text-amber-800 dark:text-amber-400">
            <div className="shrink-0 mt-0.5">
              <AlertCircle className="w-4 h-4 text-amber-500" />
            </div>
            <div className="flex-1 min-w-0">
              <span className="font-bold">
                Local Sandbox Environment Mode:
              </span>
              <p className="text-gray-500 dark:text-gray-400 mt-0.5 leading-relaxed">
                Credentials not added yet in Settings. Simulating instant access securely via developer storage.
              </p>
            </div>
          </div>
        )}

        {/* Auth form tab selectors */}
        <div className="grid grid-cols-2 p-1 bg-gray-50 dark:bg-[#070b13] rounded-xl my-4 border border-gray-100 dark:border-gray-800">
          <button
            onClick={() => { setIsSignUp(false); setEmail(""); setPassword(""); }}
            className={`py-2 text-xs font-bold rounded-lg transition-all ${
              !isSignUp 
                ? "bg-white dark:bg-[#0c1222] shadow-sm text-teal-750 dark:text-teal-400" 
                : "text-gray-500 dark:text-gray-400 hover:text-gray-700"
            }`}
            id="btn-tab-signin"
          >
            Sign In
          </button>
          <button
            onClick={() => { setIsSignUp(true); setEmail(""); setPassword(""); }}
            className={`py-2 text-xs font-bold rounded-lg transition-all ${
              isSignUp 
                ? "bg-white dark:bg-[#0c1222] shadow-sm text-teal-750 dark:text-teal-400" 
                : "text-gray-500 dark:text-gray-400 hover:text-gray-700"
            }`}
            id="btn-tab-signup"
          >
            Create Account
          </button>
        </div>

        {/* Google OAuth Login Button - PRIMARY USER GOAL */}
        <button
          onClick={handleGoogleSignIn}
          type="button"
          className="w-full py-2.5 px-4 rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-[#070b13] hover:bg-gray-50 dark:hover:bg-gray-900 text-gray-700 dark:text-gray-100 font-semibold text-xs transition duration-200 flex items-center justify-center gap-2 shadow-sm"
          id="btn-google-oauth-login"
        >
          <svg className="w-4 h-4 mr-1 shrink-0" viewBox="0 0 24 24" fill="none">
            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l3.66-2.85z" fill="#FBBC05"/>
            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.85c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
          </svg>
          Continue with Google
        </button>

        {/* Divider */}
        <div className="flex items-center my-4">
          <div className="flex-1 border-t border-gray-100 dark:border-gray-800" />
          <span className="px-3 text-[10px] font-mono text-gray-400">OR REGISTER WITH EMAIL</span>
          <div className="flex-1 border-t border-gray-100 dark:border-gray-800" />
        </div>

        {/* Authentication Form */}
        <form onSubmit={handleSubmit} className="space-y-3.5 text-xs">
          {isSignUp && (
            <div className="space-y-1">
              <label className="block text-gray-400 font-extrabold uppercase text-[10px] tracking-wider">
                Full Clinical Name
              </label>
              <div className="relative">
                <span className="absolute left-3 top-2.5 text-gray-400">
                  <User className="w-4 h-4" />
                </span>
                <input
                  type="text"
                  placeholder="Dr. Abigail Jenkins, MD"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full p-2.5 pl-10 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50/50 dark:bg-[#070b13] font-semibold text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-550"
                  id="auth-field-fullname"
                />
              </div>
            </div>
          )}

          <div className="space-y-1">
            <label className="block text-gray-400 font-extrabold uppercase text-[10px] tracking-wider">
              Work Email Address
            </label>
            <div className="relative">
              <span className="absolute left-3 top-2.5 text-gray-400">
                <Mail className="w-4 h-4" />
              </span>
              <input
                type="email"
                required
                placeholder="jenkins-md@medicore-hms.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full p-2.5 pl-10 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50/50 dark:bg-[#070b13] font-semibold text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-555"
                id="auth-field-email"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="block text-gray-400 font-extrabold uppercase text-[10px] tracking-wider">
              PIN / Password
            </label>
            <div className="relative">
              <span className="absolute left-3 top-2.5 text-gray-400">
                <Lock className="w-4 h-4" />
              </span>
              <input
                type="password"
                required
                placeholder="••••••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full p-2.5 pl-10 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50/50 dark:bg-[#070b13] font-semibold text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-555"
                id="auth-field-password"
              />
            </div>
          </div>

          {isSignUp && (
            <div className="space-y-1">
              <label className="block text-gray-400 font-extrabold uppercase text-[10px] tracking-wider">
                Confirm Password
              </label>
              <div className="relative">
                <span className="absolute left-3 top-2.5 text-gray-400">
                  <Lock className="w-4 h-4" />
                </span>
                <input
                  type="password"
                  required
                  placeholder="••••••••••••"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full p-2.5 pl-10 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50/50 dark:bg-[#070b13] font-semibold text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-555"
                  id="auth-field-confirmpassword"
                />
              </div>
            </div>
          )}

          {!isSignUp && (
            <div className="flex items-center justify-between text-[10px] py-1">
              <label className="flex items-center gap-1.5 cursor-pointer font-bold text-gray-400">
                <input type="checkbox" className="accent-teal-700 dark:accent-teal-550" defaultChecked />
                <span>Remember me</span>
              </label>
              <a href="#" className="hover:underline text-teal-650 dark:text-teal-400 font-bold">Lost signature key?</a>
            </div>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3 bg-teal-700 hover:bg-teal-600 dark:bg-teal-600 dark:hover:bg-teal-500 text-white font-bold rounded-xl shadow-md transition disabled:opacity-50 flex items-center justify-center gap-2 text-xs"
            id="btn-auth-submit"
          >
            {isLoading ? (
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : isSignUp ? (
              <>
                <CheckCircle2 className="w-4 h-4" />
                Register Clinician
              </>
            ) : (
              <>
                <LogIn className="w-4 h-4" />
                Authenticate SSO Key
              </>
            )}
          </button>
        </form>
      </motion.div>
    </div>
  );
}
