/**
 * Shared types for Fmttr - Markdown to Everywhere Engine
 */

export type PublishChannel = "ghost" | "twitter_thread" | "linkedin" | "newsletter";

export interface ChannelInfo {
  id: PublishChannel;
  name: string;
  icon: string;
  color: string;
  borderColor: string;
  hoverColor: string;
  bgColor: string;
  badgeBg: string;
  placeholder: string;
  sampleInput: string;
  limitDesc: string;
}

export interface PricingPlan {
  id: "basic" | "starter" | "pro" | "team";
  name: string;
  price: number;
  period: string;
  description: string;
  features: string[];
  ctaText: string;
  bestFor: string;
  badge?: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  title: string;
  company: string;
  rating: number;
  avatarSeed: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: "product" | "security" | "pricing" | "integrations";
}
