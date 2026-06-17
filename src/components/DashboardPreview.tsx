import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  LayoutDashboard,
  Users,
  Calendar,
  Receipt,
  FileBarChart,
  Plus,
  Search,
  Filter,
  CheckCircle,
  FileText,
  HeartPulse,
  Trash2,
  Bookmark,
  Share2,
  CalendarHeart,
  Stethoscope,
  Info
} from "lucide-react";

type TabType = "Dashboard" | "Patients" | "Appointments" | "Billing" | "Reports";

interface DashboardPreviewProps {
  onToast?: (message: string, type?: "success" | "info" | "warning") => void;
}

export default function DashboardPreview({ onToast }: DashboardPreviewProps) {
  const [activeTab, setActiveTab2] = useState<TabType>("Dashboard");
  const [patientSearch, setPatientSearch] = useState("");
  const [patientFilter, setPatientFilter] = useState("All");

  // State for Billing Simulator
  const [billingItems, setBillingItems] = useState([
    { name: "Clinical Consultation (Cardiologist)", price: 150 },
    { name: "Full Blood Count Pathology Panel", price: 45 },
    { name: "Portable Electrocardiogram (ECG)", price: 85 }
  ]);
  const [insuranceCover, setInsuranceCover] = useState(80); // 80% coverage
  const [newBillingName, setNewBillingName] = useState("");
  const [newBillingPrice, setNewBillingPrice] = useState("");

  const handleAddBillItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newBillingName || !newBillingPrice) return;
    const priceNum = parseFloat(newBillingPrice);
    if (isNaN(priceNum)) return;
    setBillingItems([...billingItems, { name: newBillingName, price: priceNum }]);
    setNewBillingName("");
    setNewBillingPrice("");
  };

  const handleRemoveBillItem = (index: number) => {
    setBillingItems(billingItems.filter((_, i) => i !== index));
  };

  const subTotal = billingItems.reduce((acc, curr) => acc + curr.price, 0);
  const insurancePaymentValue = parseFloat(((subTotal * insuranceCover) / 100).toFixed(2));
  const patientDueValue = parseFloat((subTotal - insurancePaymentValue).toFixed(2));

  // Switch Active Tab Helper
  const selectTab = (tab: TabType) => {
    setActiveTab2(tab);
  };

  return (
    <section id="demo" className="py-20 bg-white dark:bg-[#0B1120] transition-colors relative overflow-hidden select-none">
      
      {/* Background aesthetics */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-teal-500/5 dark:bg-teal-500/2 rounded-full blur-[140px] -z-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <span className="text-xs uppercase font-mono tracking-widest font-extrabold text-[#2563EB] bg-blue-50 dark:bg-blue-950/40 px-3 py-1 rounded-full">
            Live Software Simulator
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-950 dark:text-white font-display tracking-tight">
            Experience the High-Fidelity Interactive Dashboard
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-sm sm:text-base">
            Click through our realistic clinical workspace panels below. Experience the interface exactly how Doctors, Nurses, and Administrators manage hospital workflows worldwide.
          </p>
        </div>

        {/* Tab Selector Links */}
        <div className="flex flex-wrap items-center justify-center gap-1.5 md:gap-2 mb-8 max-w-3xl mx-auto">
          {(["Dashboard", "Patients", "Appointments", "Billing", "Reports"] as TabType[]).map((tab) => {
            const iconsMap = {
              Dashboard: LayoutDashboard,
              Patients: Users,
              Appointments: Calendar,
              Billing: Receipt,
              Reports: FileBarChart
            };
            const Icon = iconsMap[tab];
            const isActive = activeTab === tab;

            return (
              <button
                key={tab}
                onClick={() => selectTab(tab)}
                className={`flex items-center gap-2 px-5 py-3 rounded-full text-sm font-semibold transition-all ${
                  isActive
                    ? "bg-teal-700 text-white shadow-md shadow-teal-700/15"
                    : "bg-gray-100 hover:bg-gray-200 text-gray-500 hover:text-gray-900 dark:bg-gray-900 dark:text-gray-400 dark:hover:text-white"
                }`}
                id={`btn-demo-tab-${tab.toLowerCase()}`}
              >
                <Icon className="w-4.5 h-4.5" />
                <span>{tab}</span>
                {isActive && (
                  <span className="w-1.5 h-1.5 rounded-full bg-teal-300 animate-ping shrink-0" />
                )}
              </button>
            );
          })}
        </div>

        {/* Browser Mockup Canvas wrapper */}
        <div className="relative rounded-3xl bg-neutral-900 dark:bg-black p-3.5 shadow-2xl border border-gray-100/10 hover:shadow-[#0F766E]/5 transition-shadow">
          
          {/* Header browser points */}
          <div className="flex items-center justify-between pb-3 px-4">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-[#EF4444]" />
              <div className="w-3 h-3 rounded-full bg-[#F59E0B]" />
              <div className="w-3 h-3 rounded-full bg-[#10B981]" />
            </div>
            
            <div className="px-16 py-1 rounded-lg bg-neutral-800 text-[10px] text-gray-400 font-mono tracking-wider w-80 truncate text-center hidden md:block">
              https://clinics.medicore-hms.com/dashboard/{activeTab.toLowerCase()}
            </div>
            
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-[10px] text-gray-400 font-mono">STAFF ENGL</span>
            </div>
          </div>

          {/* Browser Workspace Dashboard container */}
          <div className="rounded-2xl bg-neutral-50 dark:bg-[#0B1120] p-4 md:p-6 min-h-[500px] text-gray-950 dark:text-white overflow-hidden transition-colors relative">
            
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.25 }}
                className="h-full space-y-6"
                id={`demo-panel-view-${activeTab.toLowerCase()}`}
              >
                
                {/* TABS 1: MAIN DASHBOARD */}
                {activeTab === "Dashboard" && (
                  <div className="space-y-6">
                    {/* Header welcome banner */}
                    <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="text-xl font-bold font-display tracking-tight text-gray-900 dark:text-white">Hospital Control Room Dashboard</h4>
                          <span className="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider animate-pulse">Live</span>
                        </div>
                        <p className="text-xs text-gray-500 dark:text-gray-400">Welcome back, Dr. Jenkins. St. Jude Regional wing operates securely.</p>
                      </div>
                      <div className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-teal-50 dark:bg-teal-950/40 text-teal-800 dark:text-teal-300 border border-teal-100/50">
                        Shift: 08:00 AM - 08:00 PM • Room 204
                      </div>
                    </div>

                    {/* Dashboard Metric boxes */}
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                      <div className="p-4 rounded-xl bg-white dark:bg-gray-900 border border-gray-100 dark:border-teal-950/20 shadow-sm flex flex-col justify-between">
                        <span className="text-[10px] text-gray-400 font-extrabold uppercase font-mono tracking-wider">Patients Registered</span>
                        <div className="flex items-baseline justify-between mt-1">
                          <span className="text-2xl font-extrabold font-display">12,418</span>
                          <span className="text-[10px] text-green-500 font-bold">+18% wk</span>
                        </div>
                      </div>

                      <div className="p-4 rounded-xl bg-white dark:bg-gray-900 border border-gray-100 dark:border-teal-950/20 shadow-sm flex flex-col justify-between">
                        <span className="text-[10px] text-gray-400 font-extrabold uppercase font-mono tracking-wider">ICU Bed Occupancy</span>
                        <div className="flex items-baseline justify-between mt-1">
                          <span className="text-2xl font-extrabold font-display">29/30</span>
                          <span className="text-[10px] text-red-500 font-bold">CRITICAL</span>
                        </div>
                      </div>

                      <div className="p-4 rounded-xl bg-white dark:bg-gray-900 border border-gray-100 dark:border-teal-950/20 shadow-sm flex flex-col justify-between">
                        <span className="text-[10px] text-gray-400 font-extrabold uppercase font-mono tracking-wider">Pending Diagnostics</span>
                        <div className="flex items-baseline justify-between mt-1">
                          <span className="text-2xl font-extrabold font-display">42</span>
                          <span className="text-[10px] text-teal-500 font-bold">14 critical</span>
                        </div>
                      </div>

                      <div className="p-4 rounded-xl bg-white dark:bg-gray-900 border border-gray-100 dark:border-teal-950/20 shadow-sm flex flex-col justify-between">
                        <span className="text-[10px] text-gray-400 font-extrabold uppercase font-mono tracking-wider">On Shift Specialists</span>
                        <div className="flex items-baseline justify-between mt-1">
                          <span className="text-2xl font-extrabold font-display">18</span>
                          <span className="text-[10px] text-teal-500 font-bold">3 Surgeons</span>
                        </div>
                      </div>
                    </div>

                    {/* Sub-grid: Real Admissions trend & Recent emergency alerts */}
                    <div className="grid lg:grid-cols-3 gap-6">
                      
                      {/* Left: Admissions chart */}
                      <div className="lg:col-span-2 p-5 rounded-2xl bg-white dark:bg-gray-900 border border-gray-100 dark:border-teal-950/20 shadow-sm space-y-4">
                        <div className="flex items-center justify-between">
                          <h5 className="text-xs font-extrabold uppercase tracking-widest font-mono text-gray-400">Weekly Patient Admissions</h5>
                          {/* legend indicator */}
                          <div className="flex gap-4 text-[10px]">
                            <div className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-teal-500" /><span>Clinical</span></div>
                            <div className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-blue-500" /><span>Emergency</span></div>
                          </div>
                        </div>
                        
                        <div className="h-44 flex items-end justify-between gap-2 border-b border-gray-100 dark:border-gray-800 pb-1">
                          {[
                            { day: "Mon", cl: 40, er: 20 },
                            { day: "Tue", cl: 55, er: 15 },
                            { day: "Wed", cl: 65, er: 30 },
                            { day: "Thu", cl: 50, er: 25 },
                            { day: "Fri", cl: 70, er: 40 },
                            { day: "Sat", cl: 35, er: 50 },
                            { day: "Sun", cl: 20, er: 55 }
                          ].map((bar, i) => (
                            <div key={i} className="flex-1 flex flex-col items-center gap-2">
                              {/* Stacked bar visual representation */}
                              <div className="w-full h-32 flex flex-col justify-end rounded-lg overflow-hidden bg-gray-150">
                                <div className="w-full bg-[#2563EB]" style={{ height: `${bar.er}%` }} />
                                <div className="w-full bg-teal-600 border-t border-teal-500/10" style={{ height: `${bar.cl}%` }} />
                              </div>
                              <span className="text-[10px] font-mono text-gray-400 font-bold">{bar.day}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Right: Emergency queues */}
                      <div className="p-4 rounded-2xl bg-white dark:bg-gray-900 border border-gray-100 dark:border-teal-950/20 shadow-sm space-y-3.5">
                        <div className="flex items-center justify-between">
                          <h5 className="text-xs font-extrabold uppercase tracking-widest font-mono text-gray-400">Active ER Triage Log</h5>
                          <span className="text-[9px] font-bold text-red-500">Live feeds</span>
                        </div>
                        
                        <div className="space-y-2.5">
                          {[
                            { name: "Johnathan Doe", age: 52, triage: "ESI-1 Cardiac", eta: "Active", color: "bg-red-500" },
                            { name: "Siddharth Nair", age: 34, triage: "ESI-2 Fracture", eta: "12 min", color: "bg-orange-500" },
                            { name: "Beatriz Gomez", age: 28, triage: "ESI-3 Asthma", eta: "24 min", color: "bg-yellow-500" },
                            { name: "Aria Sterling", age: 4, triage: "ESI-4 Mild fever", eta: "Wait list", color: "bg-green-500" }
                          ].map((t, idx) => (
                            <div key={idx} className="p-2.5 rounded-lg border border-gray-150 dark:border-gray-800/20 bg-gray-50/50 dark:bg-slate-950/40 flex items-center justify-between hover:scale-[1.01] transition-transform">
                              <div className="flex items-center gap-2">
                                <div className={`w-2.5 h-2.5 rounded-full ${t.color}`} />
                                <div>
                                  <p className="text-[11.5px] font-bold tracking-tight leading-tight">{t.name} ({t.age}y)</p>
                                  <p className="text-[9px] text-gray-400 font-mono leading-none">{t.triage}</p>
                                </div>
                              </div>
                              <div className="text-right">
                                <span className="text-[10px] font-mono font-bold uppercase text-teal-700 dark:text-teal-400 bg-teal-50 dark:bg-teal-950/30 px-1.5 py-0.5 rounded">
                                  {t.eta}
                                </span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                    </div>
                  </div>
                )}


                {/* TABS 2: PATIENTS DIRECTORY */}
                {activeTab === "Patients" && (
                  <div className="space-y-6">
                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 border-b border-gray-150 dark:border-gray-850 pb-4">
                      <div>
                        <h4 className="text-xl font-bold font-display text-gray-900 dark:text-white">Electronic Medical Records (EMR)</h4>
                        <p className="text-xs text-gray-500 dark:text-gray-400">Search and review comprehensive patient profiles, clinical notes, and drug history.</p>
                      </div>
                      
                      {/* Quick Filter Tag Buttons */}
                      <div className="flex gap-1 bg-white dark:bg-gray-900 p-1 border rounded-xl self-start sm:self-auto">
                        {["All", "In-Patient", "Out-Patient", "Critical"].map((tag) => (
                          <button
                            key={tag}
                            onClick={() => setPatientFilter(tag)}
                            className={`px-3 py-1 rounded-lg text-[11px] font-bold uppercase tracking-wider transition-colors ${
                              patientFilter === tag
                                ? "bg-teal-700 text-white shadow-sm"
                                : "text-gray-500 hover:text-gray-900 dark:hover:text-white"
                            }`}
                          >
                            {tag}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Search Field */}
                    <div className="relative">
                      <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-gray-400" />
                      <input
                        type="text"
                        placeholder="Search patient by Name, ID, or Symptom (e.g., Alex, Severe headache, Hypertension)..."
                        value={patientSearch}
                        onChange={(e) => setPatientSearch(e.target.value)}
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white dark:bg-gray-900 border border-gray-150 dark:border-teal-950/15 text-sm font-medium focus:outline-none"
                        id="input-demo-patient-search"
                      />
                    </div>

                    {/* Patient directory records */}
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className="border-b border-gray-200/60 dark:border-gray-800 text-[10px] text-gray-400 uppercase font-mono tracking-wider">
                            <th className="pb-2.5">Patient ID</th>
                            <th className="pb-2.5">Full Name</th>
                            <th className="pb-2.5">Age/Sec</th>
                            <th className="pb-2.5">Primary Diagnostic</th>
                            <th className="pb-2.5">Treatment State</th>
                            <th className="pb-2.5 text-right">Records Room</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100 dark:divide-slate-800 text-xs text-gray-700 dark:text-gray-200">
                          {[
                            { id: "PT-4201", name: "Alexander Mercer", age: "29 / Male", diagnosis: "Chronic Diabetic Neuropathy", state: "In-Patient", room: "Ward 3B • Bed 12", color: "bg-teal-500/10 text-teal-800 dark:text-teal-300" },
                            { id: "PT-4202", name: "Sloane Fitzpatrick", age: "41 / Female", diagnosis: "Acute Appendicitis Post-op", state: "In-Patient", room: "ICU A • Bed 04", color: "bg-red-500/10 text-red-800 dark:text-red-300" },
                            { id: "PT-4203", name: "Hassan Al-Saeed", age: "64 / Male", diagnosis: "Essential Stage II Hypertension", state: "Out-Patient", room: "Discharged OP", color: "bg-blue-500/10 text-blue-800 dark:text-blue-300" },
                            { id: "PT-4204", name: "Aria Sterling", age: "4 / Female", diagnosis: "Acute Pharyngitis", state: "Out-Patient", room: "Discharged OP", color: "bg-blue-500/10 text-blue-800 dark:text-blue-300" },
                            { id: "PT-4205", name: "Raymond Vance", age: "72 / Male", diagnosis: "Congestive Heart Failure", state: "Critical", room: "ICU B • Bed 02", color: "bg-purple-500/10 text-purple-800 dark:text-purple-300" }
                          ]
                            .filter((item) => {
                              const matchesSearch = item.name.toLowerCase().includes(patientSearch.toLowerCase()) || item.diagnosis.toLowerCase().includes(patientSearch.toLowerCase());
                              const matchesFilter = patientFilter === "All" || (patientFilter === "In-Patient" && item.state === "In-Patient") || (patientFilter === "Out-Patient" && item.state === "Out-Patient") || (patientFilter === "Critical" && item.state === "Critical");
                              return matchesSearch && matchesFilter;
                            })
                            .map((p, idx) => (
                              <tr key={idx} className="hover:bg-gray-50 dark:hover:bg-gray-900/30 transition-colors group">
                                <td className="py-3 font-mono font-extrabold text-teal-700 dark:text-teal-400">{p.id}</td>
                                <td className="py-3 font-bold text-gray-900 dark:text-white group-hover:text-teal-700 dark:group-hover:text-teal-300 transition-colors">{p.name}</td>
                                <td className="py-3">{p.age}</td>
                                <td className="py-3 font-medium text-gray-600 dark:text-gray-300">{p.diagnosis}</td>
                                <td className="py-3">
                                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${p.color}`}>
                                    {p.state}
                                  </span>
                                </td>
                                <td className="py-3 text-right font-mono font-semibold text-gray-400 group-hover:text-gray-600 dark:group-hover:text-gray-300 transition-colors">{p.room}</td>
                              </tr>
                            ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}


                {/* TABS 3: APPOINTMENT SCHEDULER */}
                {activeTab === "Appointments" && (
                  <div className="space-y-6">
                    <div>
                      <h4 className="text-xl font-bold font-display text-gray-900 dark:text-white">Smart Clinic Slots Scheduler</h4>
                      <p className="text-xs text-gray-500 dark:text-gray-400">Avoid appointment overlaps. Automates roster coordination for in-clinic, emergency interventions, and telemedicine consults.</p>
                    </div>

                    {/* Visual Week Matrix Mockup */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      
                      {/* Col 1: Dr. Jenkins (Cardiologist) */}
                      <div className="p-4 rounded-xl bg-white dark:bg-gray-900 border border-gray-100 dark:border-teal-950/20 shadow-sm space-y-3">
                        <div className="flex items-center gap-2 pb-2 border-b border-gray-100 dark:border-gray-800">
                          <img src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=60" className="w-8 h-8 rounded-full object-cover" alt="Dr. Jenkins" />
                          <div>
                            <p className="text-xs font-extrabold text-gray-950 dark:text-white">Dr. Sarah Jenkins</p>
                            <p className="text-[10px] text-teal-600 dark:text-teal-400 font-mono font-medium">Cardiology • On Shift</p>
                          </div>
                        </div>
                        
                        <div className="space-y-2">
                          <div className="p-2 rounded bg-teal-500/10 border-l-4 border-teal-500 text-teal-800 dark:text-teal-300 flex justify-between">
                            <div>
                              <p className="text-[11px] font-bold leading-none">Alex Mercer (Follow-up)</p>
                              <p className="text-[9px] font-medium opacity-80 mt-0.5">ECG Review • 09:30 AM</p>
                            </div>
                            <span className="text-[9px] font-bold uppercase">Rm 104</span>
                          </div>
                          
                          <div className="p-2 rounded bg-teal-500/10 border-l-4 border-teal-500 text-teal-800 dark:text-teal-300 flex justify-between">
                            <div>
                              <p className="text-[11px] font-bold leading-none font-sans">Helena Rost (In-take)</p>
                              <p className="text-[9px] font-medium opacity-80 mt-0.5">Aortic Check • 11:00 AM</p>
                            </div>
                            <span className="text-[9px] font-bold uppercase">Rm 104</span>
                          </div>
                          
                          <div className="p-2.5 rounded border border-dashed border-gray-150 dark:border-teal-950/40 text-[10px] text-center text-gray-400 font-semibold cursor-pointer hover:bg-teal-50/10 transition-colors">
                            + ADD CLINIC SLOT (01:00 PM)
                          </div>
                        </div>
                      </div>

                      {/* Col 2: Dr. Patel (Neurologist) */}
                      <div className="p-4 rounded-xl bg-white dark:bg-gray-900 border border-gray-100 dark:border-teal-950/20 shadow-sm space-y-3">
                        <div className="flex items-center gap-2 pb-2 border-b border-gray-100 dark:border-gray-800">
                          <img src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=60" className="w-8 h-8 rounded-full object-cover" alt="Dr. Patel" />
                          <div>
                            <p className="text-xs font-extrabold text-gray-950 dark:text-white">Dr. Raj Patel</p>
                            <p className="text-[10px] text-teal-600 dark:text-teal-400 font-mono font-medium">Neurology • On Shift</p>
                          </div>
                        </div>

                        <div className="space-y-2">
                          <div className="p-2 rounded bg-blue-500/10 border-l-4 border-blue-500 text-blue-800 dark:text-blue-300 flex justify-between">
                            <div>
                              <p className="text-[11px] font-bold leading-none">James Vance (Checkup)</p>
                              <p className="text-[9px] font-medium opacity-80 mt-0.5">EMG Test • 10:00 AM</p>
                            </div>
                            <span className="text-[9px] font-bold uppercase">Rm 201</span>
                          </div>
                          
                          <div className="p-2.5 rounded border border-dashed border-gray-150 dark:border-teal-950/40 text-[10px] text-center text-gray-400 font-semibold cursor-pointer hover:bg-teal-50/10 transition-colors">
                            + ADD CLINIC SLOT (11:30 AM)
                          </div>

                          <div className="p-2 rounded bg-[#2563EB]/10 border-l-4 border-[#2563EB] text-blue-800 dark:text-blue-300 flex justify-between">
                            <div>
                              <p className="text-[11px] font-bold leading-none">Lisa Kudrow (Consult)</p>
                              <p className="text-[9px] font-medium opacity-80 mt-0.5">Paresthesia • 02:00 PM</p>
                            </div>
                            <span className="text-[9px] font-bold uppercase">Rm 201</span>
                          </div>
                        </div>
                      </div>

                      {/* Col 3: Dr. Vance (General Medicine) */}
                      <div className="p-4 rounded-xl bg-white dark:bg-gray-900 border border-gray-100 dark:border-teal-950/20 shadow-sm space-y-3">
                        <div className="flex items-center gap-2 pb-2 border-b border-gray-100 dark:border-gray-800">
                          <img src="https://images.unsplash.com/photo-1594824813573-246434e33963?auto=format&fit=crop&q=80&w=60" className="w-8 h-8 rounded-full object-cover" alt="Dr. Al-Saeed" />
                          <div>
                            <p className="text-xs font-extrabold text-gray-950 dark:text-white">Dr. Maria Vance</p>
                            <p className="text-[10px] text-[#2563EB] dark:text-blue-400 font-mono font-medium">Internal Care • Shift Ends</p>
                          </div>
                        </div>

                        <div className="space-y-2">
                          <p className="text-[11px] text-gray-400 text-center py-4 italic">No clinic sessions scheduled for Dr. Vance today.</p>
                          <div className="p-2.5 rounded border border-dashed border-gray-155 text-[10px] text-gray-400 text-center cursor-pointer hover:bg-teal-50/10 transition-colors font-semibold">
                            SCHEDULE EMERGENCY BLOCK COVER
                          </div>
                        </div>
                      </div>

                    </div>
                  </div>
                )}


                {/* TABS 4: UNIFIED BILLING ENGINE SIMULATOR */}
                {activeTab === "Billing" && (
                  <div className="space-y-6">
                    <div>
                      <h4 className="text-xl font-bold font-display text-gray-900 dark:text-white">Real-Time Insurance & Bill Calculator</h4>
                      <p className="text-xs text-gray-500 dark:text-gray-400">Simulate rapid itemized hospital checkouts. Enter medical costs to see automatic calculations for insurance co-payments.</p>
                    </div>

                    <div className="grid lg:grid-cols-2 gap-6">
                      
                      {/* Left side: Build invoice items list */}
                      <div className="space-y-4">
                        <div className="p-4 rounded-xl bg-white dark:bg-gray-900 border border-gray-150 dark:border-teal-950/20 shadow-sm space-y-4">
                          <span className="text-[10px] text-gray-400 font-extrabold uppercase font-mono tracking-wider">Itemized Medical Invoice Calculator</span>
                          
                          <form onSubmit={handleAddBillItem} className="grid grid-cols-12 gap-2">
                            <input
                              type="text"
                              placeholder="Clinical item (e.g. MRI scan, syringe code)"
                              value={newBillingName}
                              onChange={(e) => setNewBillingName(e.target.value)}
                              className="col-span-8 p-2 rounded-lg bg-gray-50 dark:bg-slate-950/40 border border-gray-200 dark:border-teal-950/30 text-xs text-gray-950 dark:text-white focus:outline-none"
                              id="billing-simulator-item-name"
                            />
                            <input
                              type="number"
                              placeholder="Price"
                              value={newBillingPrice}
                              onChange={(e) => setNewBillingPrice(e.target.value)}
                              className="col-span-3 p-2 rounded-lg bg-gray-50 dark:bg-slate-950/40 border border-gray-200 dark:border-teal-950/30 text-xs text-gray-950 dark:text-white focus:outline-none"
                              id="billing-simulator-item-price"
                            />
                            <button
                              type="submit"
                              className="col-span-1 bg-teal-700 hover:bg-teal-600 text-white rounded-lg flex items-center justify-center font-bold"
                              aria-label="Add item"
                              id="btn-demo-add-bill"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </form>

                          {/* List of bill items */}
                          <div className="space-y-1.5 max-h-48 overflow-y-auto">
                            {billingItems.map((item, index) => (
                              <div key={index} className="flex items-center justify-between p-2 rounded bg-gray-50 dark:bg-slate-950/20 text-[11px] font-semibold">
                                <span className="text-gray-600 dark:text-gray-300">{item.name}</span>
                                <div className="flex items-center gap-3">
                                  <span className="text-gray-900 dark:text-white">${item.price.toFixed(2)}</span>
                                  <button
                                    onClick={() => handleRemoveBillItem(index)}
                                    className="text-red-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 p-1 rounded"
                                    id={`btn-demo-remove-bill-${index}`}
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </button>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Co-pay tracker scale */}
                        <div className="p-4 rounded-xl bg-white dark:bg-gray-900 border border-gray-150 dark:border-teal-950/20 shadow-sm space-y-3">
                          <div className="flex items-center justify-between text-[10px] text-gray-400 font-extrabold uppercase font-mono">
                            <span>Insurance / TPA Coverage Ratio</span>
                            <span className="text-teal-600 dark:text-teal-400 font-black">{insuranceCover}% COVERAGE</span>
                          </div>
                          
                          <input
                            type="range"
                            min="0"
                            max="100"
                            value={insuranceCover}
                            onChange={(e) => setInsuranceCover(parseInt(e.target.value))}
                            className="w-full accent-teal-700 cursor-pointer"
                            id="slider-billing-insurance"
                          />
                          <div className="flex justify-between text-[10px] text-gray-400 font-mono">
                            <span>0% (Cash Only)</span>
                            <span>50% (Standard Co-pay)</span>
                            <span>100% (Fully Covered)</span>
                          </div>
                        </div>
                      </div>

                      {/* Right side: Real-time sum checkout mock ticket */}
                      <div className="p-5 rounded-2xl bg-teal-950 text-white shadow-lg space-y-4 border border-teal-800 flex flex-col justify-between">
                        <div>
                          <div className="flex items-center justify-between pb-3 border-b border-teal-800">
                            <div>
                              <p className="text-xs font-bold font-mono text-teal-400 uppercase tracking-widest">MediCore EHR Payment Console</p>
                              <h5 className="text-sm font-extrabold mt-0.5">St. Jude Regional Hospital</h5>
                            </div>
                            <span className="text-xs bg-white/10 text-teal-300 font-bold px-2 py-0.5 rounded font-mono uppercase">POS: 14A</span>
                          </div>

                          <div className="pt-4 space-y-2 text-xs font-mono">
                            <div className="flex justify-between">
                              <span className="text-teal-300">Total Count:</span>
                              <span>{billingItems.length} items logged</span>
                            </div>
                            <div className="flex justify-between text-base font-bold text-white font-sans mt-2">
                              <span>Total Sub-Invoice:</span>
                              <span>${subTotal.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
                            </div>
                            
                            <hr className="border-teal-850 my-1" />

                            <div className="flex justify-between text-teal-300">
                              <span>Insurance Coverage ({insuranceCover}%):</span>
                              <span className="text-xs text-blue-300">-${insurancePaymentValue.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
                            </div>
                            
                            <div className="flex justify-between font-bold text-white text-lg font-sans pt-2 border-t border-dashed border-teal-800 mt-2">
                              <span>Patient Out-Of-Pocket:</span>
                              <span className="text-teal-400">${patientDueValue.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
                            </div>
                          </div>
                        </div>

                        <button
                          onClick={() => {
                            if (onToast) {
                              onToast(`Receipt cleared for payment of $${patientDueValue}`, "success");
                            } else {
                              alert(`Receipt cleared for payment of $${patientDueValue}`);
                            }
                          }}
                          className="w-full bg-[#14B8A6] hover:bg-[#14B8A6]/90 text-teal-980 py-3 rounded-xl font-bold font-display shadow-md flex items-center justify-center gap-2"
                          id="btn-demo-process-payment"
                        >
                          <CheckCircle className="w-5 h-5 text-teal-950" />
                          Process Unified Discharge Payment
                        </button>
                      </div>

                    </div>
                  </div>
                )}


                {/* TABS 5: CLINICAL REGULATORY REPORTS */}
                {activeTab === "Reports" && (
                  <div className="space-y-6">
                    <div className="flex items-center justify-between border-b pb-4 border-gray-150 dark:border-gray-850">
                      <div>
                        <h4 className="text-xl font-bold font-display text-gray-900 dark:text-white">Regulatory Filings & Outbreak Warnings</h4>
                        <p className="text-xs text-gray-500 dark:text-gray-400">Export regulatory compliant clinical forms, birth filings, disease maps, and audit trail logs.</p>
                      </div>
                      <button
                        onClick={() => {
                          if (onToast) {
                            onToast("Regulatory report ZIP packaging under signature...", "info");
                          } else {
                            alert("Regulatory report zip packing under signature...");
                          }
                        }}
                        className="px-4 py-2 bg-teal-700/10 dark:bg-teal-400/10 hover:bg-teal-700/20 dark:hover:bg-teal-400/20 border border-teal-150 text-teal-800 dark:text-teal-400 rounded-xl text-xs font-bold"
                        id="btn-demo-export-zip"
                      >
                        Sign & Package All (ZIP)
                      </button>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      
                      {/* Box 1: Birth filings */}
                      <div className="p-4 rounded-xl bg-white dark:bg-gray-900 border border-gray-150 dark:border-teal-950/20 shadow-sm flex items-start gap-4 hover:scale-[1.01] transition-transform">
                        <div className="w-9 h-9 rounded-lg bg-teal-50 dark:bg-teal-950/30 flex items-center justify-center text-teal-700 dark:text-teal-400 shrink-0">
                          <CheckCircle className="w-5 h-5" />
                        </div>
                        <div className="space-y-1">
                          <p className="text-sm font-bold text-gray-900 dark:text-white">CDC-Compliance Transmission (Weekly)</p>
                          <p className="text-xs text-gray-500">Transferred 4 infectious disease reports to the state registry automatically with Zero hand-written forms.</p>
                          <span className="text-[10px] font-mono bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 px-1.5 py-0.5 rounded font-extrabold uppercase">Uploaded & Confirmed</span>
                        </div>
                      </div>

                      {/* Box 2: HIPAA Logs */}
                      <div className="p-4 rounded-xl bg-white dark:bg-gray-900 border border-gray-150 dark:border-teal-950/20 shadow-sm flex items-start gap-4 hover:scale-[1.01] transition-transform">
                        <div className="w-9 h-9 rounded-lg bg-blue-50 dark:bg-blue-950/30 flex items-center justify-center text-[#2563EB] dark:text-blue-400 shrink-0">
                          <FileText className="w-5 h-5" />
                        </div>
                        <div className="space-y-1">
                          <p className="text-sm font-bold text-gray-900 dark:text-white">Immutable HIPAA Audit Ledger Files</p>
                          <p className="text-xs text-gray-500">Append-only storage lines tracking 412 clinic record opens, 2 authorization adjustments, and 1 billing print audit today.</p>
                          <span className="text-[10px] font-mono bg-blue-500/10 text-[#2563EB] dark:text-blue-400 px-1.5 py-0.5 rounded font-extrabold uppercase">Logs Sealed</span>
                        </div>
                      </div>

                    </div>
                  </div>
                )}

              </motion.div>
            </AnimatePresence>

          </div>
        </div>

      </div>
    </section>
  );
}
