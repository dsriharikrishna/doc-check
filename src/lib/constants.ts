import { NavLink, FeatureCard, Module, CounterData, Benefit, SiteConfig, Brand } from '@/types';

export const SITE_CONFIG: SiteConfig = {
    name: "DocChoice",
    companyName: "Moka Softwares Pvt Ltd",
    tagline: "Handcrafted for Healthcare Excellence",
    description: "The industry-leading digital healthcare platform by Moka Softwares Pvt Ltd. Empowering hospitals through technology.",
    contact: {
        email: "hello@mokasoftwares.com",
        phone: "+91 98765 43210",
        address: "123 Tech Park, Electronic City, Bangalore, India",
        social: {
            twitter: "https://twitter.com/mokasoft",
            linkedin: "https://linkedin.com/company/mokasoft",
            instagram: "https://instagram.com/mokasoft",
        },
    },
};

export const NAV_LINKS: NavLink[] = [
    { label: 'Platform', href: '#platform' },
    { label: 'Modules', href: '#modules' },
    { label: 'About', href: '#about' },
    { label: 'Benefits', href: '#benefits' },
    { label: 'Contact', href: '#contact' },
];

export const HERO_CONTENT = {
    badge: "All-in-One Digital Healthcare Platform",
    headline: "Smart Healthcare Starts With Better Software",
    subheadline: "Run your hospital faster, smarter, and paper-free.",
    highlights: [
        "Cloud-based HMS",
        "EMR",
        "Tele-consultation",
        "Lab & Pharmacy",
        "Patient Portal",
    ],
    cta: "Book a Free Demo",
    videoCta: "Watch Demo",
};

export const COUNTERS: CounterData[] = [
    { value: 500, label: "Hospitals", suffix: "+" },
    { value: 2500, label: "Doctors" },
    { value: 1, label: "Patients Managed", suffix: "M+" },
];

export const FEATURES: FeatureCard[] = [
    {
        title: "Patient Registration",
        description: "Seamless and fast digital onboarding for patients with zero paperwork.",
        icon: "UserPlus",
        gradient: "from-blue-500 to-cyan-400",
    },
    {
        title: "Smart Billing",
        description: "Automated insurance claims and transparent financial management.",
        icon: "CreditCard",
        gradient: "from-teal-500 to-emerald-400",
    },
    {
        title: "Digital Prescription",
        description: "Cloud-sync EMR that lets doctors prescribe with just a few clicks.",
        icon: "FileText",
        gradient: "from-indigo-500 to-blue-400",
    },
    {
        title: "Inventory Control",
        description: "Real-time tracking of pharmacy and lab supplies to prevent stockouts.",
        icon: "Package",
        gradient: "from-blue-600 to-indigo-500",
    },
];

export const MODULES: Module[] = [
    {
        id: "patient-mgmt",
        name: "Patient Management",
        description: "Centrally manage patient records, history, and appointments.",
        features: ["Digital Onboarding", "History Tracking", "Appointment Scheduling"],
        icon: "Users",
        gradient: "from-blue-600 to-teal-500",
    },
    {
        id: "doctor-module",
        name: "Doctor Module",
        description: "A specialized workspace for doctors to manage consultations.",
        features: ["EMR Access", "Prescription Builder", "Schedule Overview"],
        icon: "Stethoscope",
        gradient: "from-teal-600 to-cyan-500",
    },
    {
        id: "billing-module",
        name: "Financials & Billing",
        description: "End-to-end financial management and insurance processing.",
        features: ["Invoice Generation", "Insurance Integration", "Revenue Analytics"],
        icon: "Wallet",
        gradient: "from-indigo-600 to-blue-500",
    },
    {
        id: "lab-pharmacy",
        name: "Lab & Pharmacy",
        description: "Integrated inventory and report management system.",
        features: ["Inventory Tracking", "Report Auto-generation", "Barcode Scanning"],
        icon: "FlaskConical",
        gradient: "from-cyan-600 to-teal-500",
    },
];

export const BRANDS: Brand[] = [
    { name: "Apollo Hospitals", logo: "🏥" },
    { name: "Fortis Healthcare", logo: "🏨" },
    { name: "Max Healthcare", logo: "🏢" },
    { name: "Manipal Hospitals", logo: "🏤" },
    { name: "Narayana Health", logo: "🏥" },
    { name: "Medanta", logo: "🏨" },
    { name: "Aster DM", logo: "🏢" },
    { name: "Cloudnine", logo: "🏤" },
];

export const BENEFITS: Benefit[] = [
    {
        target: "Doctors",
        items: ["Reduce diagnosis time", "Easy EMR access", "Manage shifts easily"],
        stat: "40%",
        statLabel: "Time Saved on Documentation",
    },
    {
        target: "Hospitals",
        items: ["Paperless operations", "Revenue optimization", "Better audit control"],
        stat: "25%",
        statLabel: "Operational Efficiency Increase",
    },
    {
        target: "Patients",
        items: ["Online booking", "Digital health records", "Instant prescriptions"],
        stat: "99%",
        statLabel: "Patient Satisfaction Rate",
    },
];

export const CTA_CONTENT = {
    title: "Ready to Digitize Your Hospital?",
    description: "Join 500+ healthcare facilities that trust DocChoice to manage their operations efficiently and securely.",
    primaryCta: "Get Started Now",
    secondaryCta: "Contact Sales",
};

export const PATIENT_PORTAL_CONTENT = {
    badge: "Interactive Experience",
    title: "Patient engagement,",
    titleAccent: "reimagined for mobile.",
    description: "DocChoice's patient portal isn't just a website; it's a companion. Patients can book appointments, view diagnostic reports, chat with doctors, and pay bills with one-click functionality.",
    features: [
        "Real-time laboratory report notifications",
        "Biometric-secured prescription access",
        "Integrated UPI & Card payment gateway",
        "Family health record management"
    ],
    welcomePrefix: "Welcome Back,",
    demoUser: "John Doe",
    demoDoctor: "Dr. Sarah Smith",
    demoApptLabel: "Upcoming Appointment",
};

export const CONTACT_CONTENT = {
    title: "Get in Touch",
    subtitle: "Have questions? Our experts are here to help you choose the right digital path for your facility.",
    infoTitle: "Contact Information",
    followUs: "Follow Us",
    successMessage: "Message sent successfully! We will get back to you soon.",
};

export const WHY_CHOOSE_US = [
    { title: "Security First", description: "VPC-isolated cloud with HIPAA compliance equivalents." },
    { title: "All-in-One", description: "Everything from billing to clinical data in one place." },
    { title: "Paperless", description: "Eco-friendly, fast, and organized digital workflows." },
    { title: "Time Saving", description: "Automated tasks that give back hours to the day." },
    { title: "Scalable", description: "Grows with your facility, from clinics to multi-specialties." },
];
