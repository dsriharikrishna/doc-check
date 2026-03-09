export interface NavLink {
  label: string;
  href: string;
}

export interface FeatureCard {
  title: string;
  description: string;
  icon: string;
  gradient?: string;
}

export interface Module {
  id: string;
  name: string;
  description: string;
  features: string[];
  icon: string;
  gradient: string;
}

export interface CounterData {
  value: number;
  label: string;
  suffix?: string;
}

export interface Benefit {
  target: 'Doctors' | 'Hospitals' | 'Patients';
  items: string[];
  stat: string;
  statLabel: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  hospitalName?: string;
  message: string;
}

export interface Brand {
  name: string;
  logo: string;
}

export interface SiteConfig {
  name: string;
  companyName: string;
  tagline: string;
  description: string;
  contact: {
    email: string;
    phone: string;
    address: string;
    social: {
      twitter?: string;
      linkedin?: string;
      instagram?: string;
    };
  };
}
