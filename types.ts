
export interface Host {
  id: string;
  name: string;
  rank: number;
  logo: string;
  badge?: {
    text: string;
    color: string;
    icon?: string;
  };
  score: number;
  price: string;
  features: {
    simplicity: number; // 1-5
    performance: number; // 1-5
    support: number; // 1-5
  };
  datacenters: string;
  idealFor: string;
  verdict: string;
  ctaText: string;
  ctaLink: string;
  reviewLink: string;
  isRecommended: boolean;
}

export interface PageContent {
  slug: string;
  title: string; // SEO Title
  metaDesc: string;
  h1: string;
  intro?: string;
  verdictShort?: string;
  advantages?: string[];
  disadvantages?: string[];
  conclusion?: string;
  ctaMain?: string;
  ctaLink?: string; // Optional override for the main CTA link
  fullContent?: string; // New field for the 2500-word HTML content
}
