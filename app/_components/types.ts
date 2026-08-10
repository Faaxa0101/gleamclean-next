export interface NavItem {
  href: string;
  label: string;
  children?: { href: string; label: string }[];
}

export interface ServiceItem {
  icon: string;
  title: string;
  description: string;
  href: string;
  image: string;
}

export interface PricingPlan {
  name: string;
  price: number;
  period: string;
  description: string;
  features: string[];
  featured?: boolean;
  href: string;
}

export interface Testimonial {
  stars: number;
  quote: string;
  initials: string;
  name: string;
  location: string;
}

export interface WhyItem {
  title: string;
  description: string;
}

export interface ValueItem {
  icon: string;
  title: string;
  description: string;
}

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
}

export interface BlogPost {
  category: string;
  title: string;
  excerpt: string;
  date: string;
  slug: string;
}
