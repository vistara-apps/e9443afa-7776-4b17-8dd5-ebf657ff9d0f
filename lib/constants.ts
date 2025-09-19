export const SUBSCRIPTION_TIERS = {
  FREE: 'free',
  PRO: 'pro',
  PREMIUM: 'premium',
} as const;

export const SUBSCRIPTION_PRICES = {
  [SUBSCRIPTION_TIERS.FREE]: 0,
  [SUBSCRIPTION_TIERS.PRO]: 29,
  [SUBSCRIPTION_TIERS.PREMIUM]: 49,
} as const;

export const STARTUP_STAGES = [
  'idea',
  'mvp',
  'early',
  'growth',
  'scale',
] as const;

export const INDUSTRIES = [
  'Technology',
  'Healthcare',
  'Finance',
  'Education',
  'E-commerce',
  'SaaS',
  'AI/ML',
  'Blockchain',
  'Gaming',
  'Media',
  'Real Estate',
  'Food & Beverage',
  'Transportation',
  'Energy',
  'Other',
] as const;

export const INVESTMENT_STAGES = [
  'Pre-seed',
  'Seed',
  'Series A',
  'Series B',
  'Series C+',
  'Growth',
] as const;

export const GEOGRAPHIC_REGIONS = [
  'North America',
  'Europe',
  'Asia Pacific',
  'Latin America',
  'Middle East & Africa',
  'Global',
] as const;

export const MENTOR_EXPERTISE = [
  'Product Development',
  'Go-to-Market',
  'Fundraising',
  'Team Building',
  'Operations',
  'Marketing',
  'Sales',
  'Technology',
  'Legal',
  'Finance',
] as const;

export const FEEDBACK_CATEGORIES = [
  'Clarity',
  'Market Size',
  'Business Model',
  'Team',
  'Traction',
  'Competition',
  'Financial Projections',
  'Go-to-Market Strategy',
] as const;
