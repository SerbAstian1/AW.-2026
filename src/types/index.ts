export interface Project {
  id: string;
  title: string;
  category: 'Branding' | 'Album Cover' | 'Editorial';
  image: string;
  description?: string;
}

export interface ServiceTier {
  id: string;
  name: string;
  price: number;
  usdPrice: string;
  description: string;
  features: string[];
}

export interface Service {
  id: string;
  name: string;
  description: string;
  tiers: ServiceTier[];
}

export interface ContactFormData {
  name: string;
  email: string;
  service: 'branding' | 'album-cover' | '';
  tier: string;
  message: string;
}

export interface NavItem {
  id: string;
  label: string;
  href: string;
}
