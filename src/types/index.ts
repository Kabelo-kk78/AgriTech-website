export interface Slide {
  id: number;
  image: string;
  badge: string;
  badgeIcon: string;
  title: string;
  subtitle: string;
  description: string;
  primaryBtn: { text: string; icon: string; href: string };
  secondaryBtn: { text: string; icon: string; href: string };
}

export interface Service {
  slug: string;
  icon: string;
  title: string;
  shortDesc: string;
  description: string[];
  benefits: string[];
  image: string;
}

export interface TeamMember {
  id: number;
  name: string;
  role: string;
  bio: string;
  image: string;
}

export interface Stat {
  id: number;
  value: string;
  label: string;
  icon: string;
}

export interface UtilityPage {
  slug: string;
  title: string;
  content: string[];
  updatedAt: string;
}

export interface PricingPlan {
  slug: string;
  title: string;
  price: number;
  currency: string;
  period: string;
  description: string;
  features: string[];
  icon: string;
  popular?: boolean;
  color: string;
}

export interface PaymentRecord {
  id: string;
  amount: number;
  currency: string;
  service: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  status: 'pending' | 'completed' | 'failed';
  createdAt: string;
}
