export interface ModuleItem {
  id: string;
  name: string;
  category: "Clinical" | "Administrative" | "Operations" | "Financial";
  iconName: string;
  description: string;
  features: string[];
}

export interface WhyChooseItem {
  iconName: string;
  title: string;
  description: string;
  detail: string;
}

export interface AIDemoFeature {
  id: string;
  title: string;
  description: string;
  iconName: string;
  interactiveLabel: string;
  demoOutput: string;
}

export interface SecurityFeature {
  title: string;
  description: string;
  iconName: string;
  certified: boolean;
}

export interface StatsItem {
  id: string;
  value: string;
  numberVal: number;
  label: string;
  suffix: string;
}

export interface TestimonialItem {
  quote: string;
  author: string;
  role: string;
  facility: string;
  image: string;
  rating: number;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const WHY_CHOOSE_ITEMS: WhyChooseItem[] = [
  {
    iconName: "Cloud",
    title: "Cloud Based",
    description: "Access patients record and hospital operations anytime, anywhere through robust cloud infrastructure.",
    detail: "99.99% high-availability multi-region hosting with fully automatic replication, powered by enterprise-grade secure AWS/GCP servers."
  },
  {
    iconName: "ShieldCheck",
    title: "SECURE & HIPAA Ready",
    description: "End-to-end encryption with HIPAA and SOC2 compliance to protect sensitive PHI.",
    detail: "Military-grade AES-256 resting encryption, TLS 1.3 transit encryption, automatic audit logs, and granular role-based access control."
  },
  {
    iconName: "BrainCircuit",
    title: "AI Powered Autopilot",
    description: "Streamline operations with smart patient routing, automated prescription analysis, and real-time alerts.",
    detail: "Built-in LLM diagnostics support, automated voice transcription for clinical notes, predictive capacity management, and automatic drug abuse warnings."
  },
  {
    iconName: "Sparkles",
    title: "Incredibly Easy to Use",
    description: "Zero steep learning curves. Beautifully designed interface with workflows tailored to busy clinicians.",
    detail: "Designed beside active physicians and nurses. Single-click charts, zero-clutter prescription boards, and direct drag-and-drop calendars."
  },
  {
    iconName: "Zap",
    title: "Sub-Millisecond Speed",
    description: "Instantly search medical records, generate invoices, or retrieve scans with zero waiting.",
    detail: "Optimized server rendering, lightweight asset loads, instant local cache queries, and asynchronous database pipelines."
  },
  {
    iconName: "Headphones",
    title: "24/7 Clinical Support",
    description: "Our dedicated technical team and healthcare IT consultants are available around the clock.",
    detail: "Direct helpline, in-app live chat widget, response under 15 minutes, and custom implementation training on demand."
  }
];

export const HMS_MODULES: ModuleItem[] = [
  {
    id: "patient",
    name: "Patient Management",
    category: "Clinical",
    iconName: "User",
    description: "End-to-end patient lifecycles, demographic profiling, digital intake, and digital history logs.",
    features: ["Digital patient registration", "Timeline-based medical history", "Emergency profile tags", "Patient portal mobile sync"]
  },
  {
    id: "doctor",
    name: "Doctor Management",
    category: "Administrative",
    iconName: "BriefcaseMedical",
    description: "Manage physician profiles, active schedules, digital ward rounds, and instant clinical handover.",
    features: ["Doctor scheduling matrix", "Instant consultation dashboard", "Clinical handovers", "Performance metrics check"]
  },
  {
    id: "nurse",
    name: "Nurse Management",
    category: "Clinical",
    iconName: "HeartPulse",
    description: "Coordinate nursing shifts, electronic vital sheets, bed-side care notes, and duty rosters.",
    features: ["Shift handovers", "Vitals graphing & charting", "Stat-order prescription logs", "Nurse call alerts"]
  },
  {
    id: "appointments",
    name: "Smart Appointments",
    category: "Operations",
    iconName: "Calendar",
    description: "Automated schedule optimizer, self-booking client interfaces, and AI slot allocation.",
    features: ["Online booking & SMS alerts", "Automatic slot conflict resolver", "Waitlist matchmaking", "Telehealth video toggle"]
  },
  {
    id: "billing",
    name: "Unified Billing Engine",
    category: "Financial",
    iconName: "Receipt",
    description: "Automate itemized invoicing for diagnostics, prescriptions, room stay, and doctor fees.",
    features: ["Itemized billing builder", "Multi-payment method terminal", "Dynamic tax & discount rules", "Digital PDF invoice exports"]
  },
  {
    id: "insurance",
    name: "Insurance & TPA Claims",
    category: "Financial",
    iconName: "FileSpreadsheet",
    description: "Direct clearinghouse integration for rapid co-pays, instant eligibility checking, and electronic claims.",
    features: ["Real-time eligibility check", "ICD-10/11 auto assignment", "Claim denial hazard scoring", "E-Claim batch submissions"]
  },
  {
    id: "laboratory",
    name: "Laboratory Information (LIS)",
    category: "Clinical",
    iconName: "FlaskConical",
    description: "Direct pathology integration, customized lab reports, instant doctor alerts for abnormal values.",
    features: ["Barcoded vial assignment", "Abnormal value flagger", "Analyzer interface links", "Digital lab slip vault"]
  },
  {
    id: "radiology",
    name: "Radiology & PACS Viewers",
    category: "Clinical",
    iconName: "ScanSearch",
    description: "Store, transmit and view DICOM high-res scans right in the browser. Fully HIPAA compliant.",
    features: ["DICOM viewer overlay", "X-Ray, CT, MRI record stores", "Radiologist dictation voice", "Secure image sharing"]
  },
  {
    id: "pharmacy",
    name: "Pharmacy Automation",
    category: "Operations",
    iconName: "Pill",
    description: "E-Prescription delivery queue, electronic barcoding dispenser, and real-time drug interaction safeguards.",
    features: ["Interactive Rx queues", "Barcode scan verification", "Generics alternative engine", "Critical refill alerts"]
  },
  {
    id: "inventory",
    name: "Inventory & Medical Supply",
    category: "Operations",
    iconName: "Boxes",
    description: "Track syringes, masks, expensive machinery, medicine stock levels, and automatic purchase ordering.",
    features: ["Batch & expiry tracking", "FIFO stock prioritization", "Auto purchase approvals", "RFID asset integration"]
  },
  {
    id: "bloodbank",
    name: "Blood Bank Registry",
    category: "Clinical",
    iconName: "Droplet",
    description: "Monitor blood component bags (RBC, Plasma, Platelets), donor histories, and cross-matching.",
    features: ["Donor eligibility checks", "Temperature tracking alerts", "Cross-matching charts", "Instant critical alert system"]
  },
  {
    id: "theatre",
    name: "Operation Theatre (OT)",
    category: "Operations",
    iconName: "Scissors",
    description: "Schedule surgeries, allocate surgical teams, anesthesia logs, and postoperative recovery monitoring.",
    features: ["OT live whiteboard tracker", "Anesthesia record templates", "Consent document e-signatures", "Surgical safety checklists"]
  },
  {
    id: "ward",
    name: "Ward & Bed Management",
    category: "Operations",
    iconName: "BedDouble",
    description: "Live visual map of hospital wings, ward occupancy rates, automated transfer workflows, and cleaning schedules.",
    features: ["Interactive 2D floor plans", "Isolation room toggles", "Discharge cleaning dispatcher", "Daily occupancy reports"]
  },
  {
    id: "icu",
    name: "ICU Management Desk",
    category: "Clinical",
    iconName: "Activity",
    description: "Dedicated dashboard with high-frequency vitals, telemetry integration, and rapid response triggers.",
    features: ["Ventilator parameter logs", "Live syringe pump monitoring", "Modified Early Warning (MEWS) scores", "Sepsis prediction alert"]
  },
  {
    id: "emergency",
    name: "Emergency & Triage ER",
    category: "Clinical",
    iconName: "AlertOctagon",
    description: "Rapid triage intake (ESI scale), ambulance GPS links, and instant trauma team notifications.",
    features: ["Red-flag vital alerts", "ESI scale patient router", "Ambulance tracking app", "Trauma team push notices"]
  },
  {
    id: "reception",
    name: "Front Desk & Reception",
    category: "Administrative",
    iconName: "HeartHandshake",
    description: "Visitor logs, patient navigation directions, queue token system, and initial phone route consoles.",
    features: ["Token display queue screens", "Visitor gatepass generator", "Pre-admission deposits", "Omnichannel hotline dashboard"]
  },
  {
    id: "finance",
    name: "General Ledger & Accounting",
    category: "Financial",
    iconName: "Coins",
    description: "Complete general ledger keeping, profit-loss visualizations, supplier bills, and cashflows.",
    features: ["Profit/Loss state trackers", "Asset depreciation scales", "Tax calculation reports", "Multi-branch consolidations"]
  },
  {
    id: "payroll",
    name: "Staff Payroll & Claims",
    category: "Financial",
    iconName: "SmartphoneNfc",
    description: "Automate custom clinical pricing models: per-consult revenue cuts, shift premiums, or salary payouts.",
    features: ["Consultation split scales", "Overtime hour calculations", "Payslip delivery portal", "Direct bank transfers file"]
  },
  {
    id: "hr",
    name: "Human Resource & Rostering",
    category: "Administrative",
    iconName: "UsersRound",
    description: "Credential verification, onboarding workflows, nurse schedules, and performance trackers.",
    features: ["Credential expiry triggers", "Shift rotation rosters", "Appraisal tracking forms", "Onboarding checklist trails"]
  },
  {
    id: "attendance",
    name: "Attendance & Bio-metrics",
    category: "Administrative",
    iconName: "Fingerprint",
    description: "Biometric and RFID check stations integration, geo-fenced mobile checking, and leave files.",
    features: ["Biometric clock syncing", "Geo-fenced mobile punches", "Sick/Casual leave workflows", "Live staff-active map"]
  },
  {
    id: "reports",
    name: "Regulatory Reports Vault",
    category: "Operations",
    iconName: "FileText",
    description: "Automatic formatting to match government healthcare registries, birth/death filings, and disease tracking.",
    features: ["National registry links", "Disease outbreak warning logs", "Autogenerated birth templates", "Government audit packages"]
  },
  {
    id: "analytics",
    name: "Interactive BI Analytics",
    category: "Operations",
    iconName: "TrendingUp",
    description: "Identify room turnover bottlenecks, doctor clinical efficacy ratings, and predictive seasonal demands.",
    features: ["Interactive trend charting", "Doctor turnover scorecards", "Seasonal discharge forecasts", "Average length-of-stay matrix"]
  },
  {
    id: "telemedicine",
    name: "Telehealth & WebRTC Clinic",
    category: "Clinical",
    iconName: "Video",
    description: "Secure, high-definition video consultations with live chat, in-call prescription builder, and screen share.",
    features: ["End-to-end encrypted video", "In-call prescription builder", "Virtual screen diagnostics", "Aesthetic chat logs"]
  },
  {
    id: "mobile",
    name: "Patient Companion Mobile",
    category: "Operations",
    iconName: "Smartphone",
    description: "Android & iOS consumer applications for booking, virtual vitals upload, Rx refills, and remote doctor chats.",
    features: ["Lab results inbox alerts", "Medication refill reminder push", "Apple Health / Fitbit sync", "Dynamic QR entry codes"]
  }
];

export const AI_FEATURES: AIDemoFeature[] = [
  {
    id: "schedule",
    title: "AI Appointment Orchestrator",
    description: "Analyses doctor speed, patient emergency levels, and historic visit profiles to optimize slot allocations.",
    iconName: "Cpu",
    interactiveLabel: "Optimize Clinic Schedule",
    demoOutput: "Analysis Complete: Rescheduled 3 non-urgent follow-ups. Added 1 high-risk diabetic patient. Doctor idle time reduced by 34 minutes."
  },
  {
    id: "report",
    title: "Instant Report Summarizer",
    description: "Extracts clinical definitions, flags critical biomarker spikes, and explains findings in plain language.",
    iconName: "FileCheck2",
    interactiveLabel: "Analyze Blood Panel Report",
    demoOutput: "Patient A-4180 blood test: High Serum Ferritin (450 ng/mL - flag CRITICAL). Mild anemia. Suggested trigger: Iron Overload panel + Diet consult."
  },
  {
    id: "risk",
    title: "Early Patient Risk Predictor",
    description: "Uses clinical vitals history to flags secondary sepsis, readmission risk, or cardiovascular hazards with 94.2% accuracy.",
    iconName: "AlertTriangle",
    interactiveLabel: "Assess Readmission Risk",
    demoOutput: "Risk Score: 18% (Low). Suggests patient cardiac recovery is progressing well. Daily ambulatory step targets met."
  },
  {
    id: "drug",
    title: "Drug-Drug Interaction Safeguard",
    description: "Intercepts prescriptions and analyzes interactions with the patient's existing medication list and allergy files.",
    iconName: "ShieldAlert",
    interactiveLabel: "Check Ibuprofen vs Warfarin Interaction",
    demoOutput: "⚠️ CONTRAINDICATION DETECTED: Ibuprofen increases risk of bleeding if taken with Warfarin. Action: Intercept and suggest Acetaminophen."
  },
  {
    id: "search",
    title: "Intelligent Semantic Medical Search",
    description: "Search whole patient electronic records using natural language queries like 'diabetic neuropathy symptom history' or 'all scan reports showing fractures'.",
    iconName: "Search",
    interactiveLabel: "Search 'bone density reports'",
    demoOutput: "Retrieved 3 records spanning 2024-2026. Quick glance: T-score degraded from -1.2 to -1.8 in lower lumbar. Osteopenia progression."
  },
  {
    id: "voice",
    title: "Scribe Whisper Voice Dictation",
    description: "Listens to patient and doctor conversations to instantly draft highly accurate structured SOAP notes and digital prescriptions.",
    iconName: "Mic",
    interactiveLabel: "Transcribe Doctor Patient Consultation",
    demoOutput: "Drafted SOAP Note: [S] Patient complains of dry cough for 5 days. [O] Clear lungs, throat mildly erythematous. [A] Acute pharyngitis."
  },
  {
    id: "chatbot",
    title: "AI Clinician Assistant Chatbot",
    description: "An instant sandbox assistant query console to search medical guidelines, calculate drug dosages, or generate clinical summaries.",
    iconName: "Bot",
    interactiveLabel: "Query Drug Dosage Calculator",
    demoOutput: "Pediatric Amoxicillin dosage: 80 mg/kg/day split into 2 doses for child weighs 14kg: Administer 560 mg twice daily. Check allergies."
  },
  {
    id: "predictive",
    title: "Predictive Seasonal Facility Demand",
    description: "Utilizes historical trends, seasonal data, and air quality indexes to forecast flu and viral outbreak admissions to size beds and staff.",
    iconName: "BarChart3",
    interactiveLabel: "Forecast Emergency Admissions",
    demoOutput: "Flu admission spike expected in 14 days (91% probability). Emergency bed demand forecast to increase from 12 to 21. Stocking target: +150 Tamiflu packs."
  }
];

export const SECURITY_FEATURES: SecurityFeature[] = [
  {
    title: "AES-256 Rest Encryption",
    description: "All Patient Health Information (PHI) is encrypted at rest using certified AES-256 standard with keys managed via strict Enclaves.",
    iconName: "Lock",
    certified: true
  },
  {
    title: "HIPAA & GDPR Safeguards",
    description: "Engineered from the ground up to exceed all regulatory audits of HIPAA Title II Security Rule and GDPR Data Privacy regulations.",
    iconName: "ShieldAlert",
    certified: true
  },
  {
    title: "Granular RBAC Access",
    description: "Determine exact permissions. Ensure receptionists cannot view doctor notes, and billing personnel cannot unlock patient image PACS scans.",
    iconName: "UserCheck",
    certified: true
  },
  {
    title: "Immutable Digital Audit Trail",
    description: "Every file opened, screen loaded, password altered, or report exported is logged permanently onto an immutable append-only storage line.",
    iconName: "History",
    certified: true
  },
  {
    title: "Automatic Instant Backups",
    description: "State-synchronized database replicas take cold snapshot backups every hour across triple separated availability zones.",
    iconName: "CloudDownload",
    certified: true
  },
  {
    title: "2FA & Hardware Security keys",
    description: "Enforce multi-factor authentication (TOTP, SMS, Email, or WebAuthn hardware tokens like Yubikeys) for advanced surgical or HR actions.",
    iconName: "Key",
    certified: true
  },
  {
    title: "SSL/TLS 1.3 Transport Encrypted",
    description: "Every request is guarded with TLS 1.3 session bindings, high grade custom security certificates, and rigid HSTS security policies.",
    iconName: "Network",
    certified: true
  }
];

export const STATS: StatsItem[] = [
  { id: "hospitals", value: "50+", numberVal: 50, label: "Hospitals Integrated", suffix: "+" },
  { id: "doctors", value: "500+", numberVal: 500, label: "Active Doctors", suffix: "+" },
  { id: "patients", value: "100K+", numberVal: 100, label: "Healed Patients", suffix: "k+" },
  { id: "appointments", value: "1M+", numberVal: 1000, label: "Booked Consultations", suffix: "k+" },
  { id: "uptime", value: "99.99%", numberVal: 99.99, label: "System Service Uptime", suffix: "%" }
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    quote: "MediCore HMS has completely transformed our operations. We dropped typical hospital check-in queues from 45 minutes down to an incredible 4 minutes under single-sign-on automation. Vitals are synced instantly, and our billing error rate dropped by 94%.",
    author: "Dr. Sarah Jenkins",
    role: "Chief Medical Officer",
    facility: "Saint Luke Clinical Centre",
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=200",
    rating: 5
  },
  {
    quote: "The HIPAA-audit was completed in just 2 days. The auditor was highly impressed by MediCore's append-only database audit logs and strict role-based files partition. Our clinicians, nurses, and billing staff love the visual clarity, zero clutter, and instantaneous speed.",
    author: "Markus Vance",
    role: "Lead Hospital IT Director",
    facility: "Mercy General Hospital Wing",
    image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=200",
    rating: 5
  },
  {
    quote: "As a private clinic director, I searched globally for an HMS that wasn't ancient looking. MediCore feels like Stripe and Apple. Patients easily self-book via their phone, telemedicine works beautifully with one-click, and billing is incredibly transparent.",
    author: "Dr. Kenji Tanaka",
    role: "Clinic Owner & Pediatrician",
    facility: "Tanaka Family Healthcare Group",
    image: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=200",
    rating: 5
  },
  {
    quote: "We manage 12 separate medical laboratories and pharmacies. MediCore's automatic inventory barcode tracking saved us tens of thousands in expired medication waste. The drug interaction checker has intercepted multiple hazardous combinations.",
    author: "Elena Rostov",
    role: "Director of Pharmaceutical Services",
    facility: "Aegis Labs & Apothecary",
    image: "https://images.unsplash.com/photo-1594824813573-246434e33963?auto=format&fit=crop&q=80&w=200",
    rating: 5
  }
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "How long does it typically take to migrate to MediCore HMS?",
    answer: "Most clinics complete migration in 3 to 7 days, while large multi-specialty hospitals take about 2 to 4 weeks. Our dedicated Healthcare Migration Engineers handle 100% of the extraction and transition of your legacy database records (demographics, charts, billing archives) to prevent operational downtime."
  },
  {
    question: "Is MediCore HMS fully compliant with HIPAA, GDPR, and HL7 standards?",
    answer: "Absolutely. MediCore exceeds regulatory benchmarks. We employ AES-256 bit resting encryption within segregated VPC enclaves, TLS 1.3 in-transit, secure OAuth protocols, and standard HL7/FHIR compatibility pipelines for secure interoperability with health registries and insurance clearinghouses."
  },
  {
    question: "Can we configure doctor consultation fees and revenue-share metrics individually?",
    answer: "Yes. Our Payroll and Finance modules feature a granular Split Pricing Matrix. You can allocate custom percentages, fixed bonuses, premium tier overrides, or emergency dispatch rates for individual diagnostic, ward round, surgery, or clinical consultation events."
  },
  {
    question: "Do you offer offline capabilities if the hospital's internet connection gets disrupted?",
    answer: "Yes, MediCore operates with a resilient peer-to-peer offline local syncing mesh. On temporary internet signal drops, vital checks, prescription queues, and intake logs remain fully operational on local terminal browsers, automatic re-synchronizing with our cloud servers once network signals return."
  },
  {
    question: "How does the AI Scribe Voice function operate? Does it record patient discussions?",
    answer: "The AI Scribe Whisper engine processes raw conversational audio securely inside a local browser sandbox with zero permanent server-side audio recordings. It drafts formatted SOAP medical notes in real-time. Clinicians must review, adjust, and explicitly approve the draft note before it gets stored permanently."
  },
  {
    question: "What hardware setup is required for our hospital?",
    answer: "MediCore is a lightweight web application that runs on any modern browser (Chrome, Safari, Edge) via desktops, laptops, tablets, or mobiles. No bulky local database servers are required. For reception and pharmacy, standard barcode scanners, RFID tags, and receipt printers integrate plug-and-play."
  },
  {
    question: "Can we support multiple separate hospital buildings under a single subscription?",
    answer: "Yes, our Enterprise tier supports Multi-Location Cluster Management. You can easily switch between different hospitals, share inventory stock supplies, dispatch doctors between locations, and consolidate group-wide finance and operational charts in one dashboard."
  },
  {
    question: "Does MediCore offer an API for external hospital equipment integrations?",
    answer: "Yes, we expose a highly documented Developer REST & Webhook API. You can safely connect PACS imaging devices, blood panels analyzer interfaces, automated medication cabinets, and custom external CRM tools."
  },
  {
    question: "What is your support SLA response timeframe for technical difficulties?",
    answer: "Our clinical support line is online 24/7/365. For Starter/Professional subscriptions, our email/chat response SLA is under 60 minutes. Enterprise plans include an immediate 15-minute phone helpline and a dedicated Account Manager."
  },
  {
    question: "Can we trial MediCore HMS before making an institutional decision?",
    answer: "Of course! You can book an interactive 1-on-1 demo with our healthcare consultant to set up a customized 30-day sandboxed staging environment pre-populated with realistic simulation records to run trial dry-runs."
  }
];
