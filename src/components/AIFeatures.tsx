import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Brain,
  Cpu,
  FileCheck2,
  AlertTriangle,
  ShieldAlert,
  Search,
  Mic,
  Bot,
  BarChart3,
  Sparkles,
  Send,
  UserCheck,
  Zap,
  Bookmark
} from "lucide-react";
import { AI_FEATURES, AIDemoFeature } from "../types";

export default function AIFeatures() {
  const [selectedAI, setSelectedAI] = useState<string>("chatbot");
  const [chatInput, setChatInput] = useState("");
  const [chatHistory, setChatHistory] = useState([
    {
      sender: "system",
      text: "Howdy Clinician! I am the MediCore Clinical copilot. Choose an AI feature on the left or type a medical logic query below. I can calculate pediatric dosages, review drug interactions, or draft SOAP diagnostic notes."
    }
  ]);

  const [isLoading, setIsLoading] = useState(false);

  const getIcon = (name: string, isSelected: boolean) => {
    const className = `w-5 h-5 ${isSelected ? "text-white" : "text-teal-600 dark:text-teal-400"}`;
    switch (name) {
      case "Cpu":
        return <Cpu className={className} />;
      case "FileCheck2":
        return <FileCheck2 className={className} />;
      case "AlertTriangle":
        return <AlertTriangle className={className} />;
      case "ShieldAlert":
        return <ShieldAlert className={className} />;
      case "Search":
        return <Search className={className} />;
      case "Mic":
        return <Mic className={className} />;
      case "Bot":
        return <Bot className={className} />;
      case "BarChart3":
        return <BarChart3 className={className} />;
      default:
        return <Brain className={className} />;
    }
  };

  const handleAISlotSelect = (item: AIDemoFeature) => {
    setSelectedAI(item.id);
    setIsLoading(true);
    
    // Simulate thinking wheels
    setTimeout(() => {
      setIsLoading(false);
      setChatHistory([
        ...chatHistory,
        { sender: "user", text: `Execute clinical script: ${item.interactiveLabel}` },
        { sender: "assistant", text: item.demoOutput }
      ]);
    }, 600);
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const userInput = chatInput;
    setChatHistory((prev) => [...prev, { sender: "user", text: userInput }]);
    setChatInput("");
    setIsLoading(true);

    // AI thinking simulator
    setTimeout(() => {
      setIsLoading(false);
      let replyText = "";
      
      const queryLower = userInput.toLowerCase();
      if (queryLower.includes("dose") || queryLower.includes("calc") || queryLower.includes("amoxicillin")) {
        replyText = "Pediatric Amoxicillin dosage: Standard rate is 80-90 mg/kg/day split into two doses. For a child weighing 15 kg, that corresponds to 600 mg twice daily. Please verify clinical renal functions and penicillin allergy records.";
      } else if (queryLower.includes("warfarin") || queryLower.includes("ibuprofen") || queryLower.includes("interact")) {
        replyText = "⚠️ CRITICAL HAZARD COMPLIANCE: Ibuprofen taken concurrently with Warfarin increases gastrointestinal hemorrhage hazards. Recommendation: Intercept prescription and replace with Acetaminophen (Paracetamol) if analgesic is required.";
      } else if (queryLower.includes("sepsis") || queryLower.includes("risk")) {
        replyText = "Early Sepsis Predictor (MEWS): Analyzing patient PT-4201 telemetry vitals... Temp: 38.5C, HR: 102 bpm, Resp: 22/m. MEWS Score: 4 (MODERATE RISK). Recommend vitals review every 60 minutes and clinical culture dispatch.";
      } else if (queryLower.includes("hi") || queryLower.includes("hello")) {
        replyText = "Hello! I am your clinical sandbox assistant. Type your diagnosis query, check a pediatric dosage rate, or consult about drug-drug interactions. How can I facilitate your round today?";
      } else {
        replyText = `Processed query: "${userInput}". Diagnostic recommendation: Secure immediate EMR files for patient demographics tracker, schedule diagnostic labs panel to verify liver indicators (AST/ALT), and safeguard against existing medication allergies.`;
      }

      setChatHistory((prev) => [...prev, { sender: "assistant", text: replyText }]);
    }, 850);
  };

  return (
    <section id="ai-features" className="py-20 bg-gray-50 dark:bg-[#070b13] transition-colors relative overflow-hidden select-none">
      
      {/* Dynamic corner gradient glow */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-bl from-teal-500/10 to-transparent blur-[120px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs uppercase font-mono tracking-widest font-extrabold text-[#14B8A6] bg-teal-500/10 px-3.5 py-1.5 rounded-full inline-flex items-center gap-1">
            <Sparkles className="w-4.5 h-4.5 animate-pulse" />
            MediCore Intel Autopilot
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-950 dark:text-white font-display tracking-tight">
            Intelligent AI Diagnostics & Clinical Assistance
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-sm sm:text-base">
            Empower busy physicians with real-time risk predictions, voice-to-SOAP translation, drug-drug interaction alerts, and instant guidelines summaries.
          </p>
        </div>

        {/* AI Workspace Columns */}
        <div className="grid lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Grid: 8 AI features selectors */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-3">
            <p className="text-xs font-mono font-extrabold uppercase text-gray-400 tracking-wider mb-1">
              Select or check AI operational node:
            </p>
            <div className="grid grid-cols-1 gap-2.5">
              {AI_FEATURES.map((item) => {
                const isSelected = selectedAI === item.id;
                return (
                  <div
                    key={item.id}
                    onClick={() => handleAISlotSelect(item)}
                    className={`p-3.5 rounded-xl border transition-all cursor-pointer flex items-center justify-between ${
                      isSelected
                        ? "bg-teal-700 hover:bg-teal-700 border-teal-600 text-white shadow-md shadow-teal-700/15"
                        : "bg-white dark:bg-[#0c1222] hover:bg-gray-50 dark:hover:bg-gray-900 border-gray-150/70"
                    }`}
                    id={`btn-ai-node-${item.id}`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                        isSelected ? "bg-white/10" : "bg-teal-50 dark:bg-teal-950/40"
                      }`}>
                        {getIcon(item.iconName, isSelected)}
                      </div>
                      <div className="min-w-0 text-left">
                        <p className={`text-xs font-bold truncate ${isSelected ? "text-white" : "text-gray-950 dark:text-white"}`}>
                          {item.title}
                        </p>
                        <p className={`text-[10px] truncate ${isSelected ? "text-teal-200" : "text-gray-400 dark:text-teal-500"}`}>
                          {item.description}
                        </p>
                      </div>
                    </div>
                    <span className="text-[9px] font-mono font-bold bg-emerald-500/10 text-emerald-550 shrink-0 px-1.5 py-0.5 rounded">
                      Active
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Panel: Simulated Interactive AI Copilot Terminal */}
          <div className="lg:col-span-7 flex flex-col justify-between rounded-3xl bg-[#090f1d] border border-gray-100/10 text-white min-h-[480px] overflow-hidden p-5 shadow-2xl relative">
            
            {/* Terminal Top bar */}
            <div className="flex items-center justify-between pb-3 border-b border-gray-800">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-teal-500 animate-pulse shrink-0" />
                <span className="text-xs font-mono font-bold tracking-widest text-[#14B8A6]">MEDICORE CLINICAL COPILOT</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold text-gray-400 font-mono">HIPAA Secured</span>
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              </div>
            </div>

            {/* Chat Conversation Stream */}
            <div className="flex-1 overflow-y-auto py-4 space-y-3.5 max-h-[380px] min-h-[250px] pr-2 scrollbar-style">
              {chatHistory.map((chat, idx) => {
                const isUser = chat.sender === "user";
                const isSystem = chat.sender === "system";

                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2 }}
                    className={`flex ${isUser ? "justify-end" : "justify-start"}`}
                  >
                    <div className={`p-3 rounded-2xl text-xs max-w-[85%] leading-relaxed ${
                      isUser
                        ? "bg-[#2563EB] text-white rounded-br-none"
                        : isSystem
                        ? "bg-[#21262d] border border-gray-700/50 text-gray-200 rounded-bl-none"
                        : "bg-teal-950/60 border border-teal-850 text-teal-100 rounded-bl-none shadow-sm"
                    }`}
                  >
                      {/* Avatar name indicator */}
                      <p className="text-[9px] font-mono text-gray-405 mb-0.5 tracking-wider uppercase font-extrabold text-[#14B8A6]">
                        {isUser ? "You (Clinician)" : "MediCore Clinical AI"}
                      </p>
                      <p className="font-sans leading-relaxed text-gray-100">{chat.text}</p>
                    </div>
                  </motion.div>
                );
              })}

              {isLoading && (
                <div className="flex justify-start">
                  <div className="p-3 rounded-2xl bg-[#21262d] text-gray-400 text-xs rounded-bl-none flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-teal-500 animate-bounce" />
                    <span className="w-1.5 h-1.5 rounded-full bg-teal-500 animate-bounce [animation-delay:0.2s]" />
                    <span className="w-1.5 h-1.5 rounded-full bg-teal-500 animate-bounce [animation-delay:0.4s]" />
                    <span className="text-[10px] font-mono tracking-wider">Assistant calculations compiling...</span>
                  </div>
                </div>
              )}
            </div>

            {/* Quick suggested prompt blocks */}
            <div className="py-2.5 border-t border-gray-800 space-y-1.5">
              <p className="text-[10px] font-mono text-gray-500 font-extrabold uppercase">Clinician Action Suggestions:</p>
              <div className="flex flex-wrap gap-1.5">
                {[
                  "Calculate pediatric dosage Amoxicillin",
                  "Verify Ibuprofen safety vs Warfarin",
                  "Assess readmission sepsis risk PT-4201"
                ].map((sPrompt, i) => (
                  <button
                    key={i}
                    onClick={() => {
                      setChatInput(sPrompt);
                    }}
                    className="px-2.5 py-1.5 rounded-lg bg-gray-800/60 text-[10.5px] text-gray-300 border border-gray-750 font-semibold hover:border-teal-500 hover:text-white transition-colors"
                  >
                    💡 {sPrompt}
                  </button>
                ))}
              </div>
            </div>

            {/* Chat input box */}
            <form onSubmit={handleSendMessage} className="flex gap-2.5 items-center mt-2 pt-3 border-t border-gray-850">
              <input
                type="text"
                placeholder="Ask clinical copilot (dosage, interactions, sepsis risks)..."
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                className="flex-1 bg-gray-900 border border-gray-850 text-white rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:border-teal-500 placeholder-gray-500"
                id="input-ai-chat"
              />
              <button
                type="submit"
                className="w-10 h-10 rounded-xl bg-teal-600 hover:bg-teal-500 text-white flex items-center justify-center shrink-0 transition"
                aria-label="Send query"
                id="btn-ai-send"
              >
                <Send className="w-4.5 h-4.5" />
              </button>
            </form>

          </div>

        </div>
      </div>
    </section>
  );
}
