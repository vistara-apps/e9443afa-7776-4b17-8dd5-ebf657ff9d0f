// Core data model types based on specifications

export interface User {
  userId: string;
  email: string;
  name: string;
  bio?: string;
  linkedinProfileUrl?: string;
  twitterProfileUrl?: string;
  websiteUrl?: string;
  founderProfileData?: FounderProfile;
  pitchDeckUrl?: string;
  elevatorPitchText?: string;
  mentorId?: string;
  subscriptionTier: 'free' | 'pro' | 'premium';
}

export interface FounderProfile {
  traction?: string;
  teamSize?: number;
  marketValidation?: string;
  keyMetrics?: Record<string, any>;
  pastProjects?: string[];
}

export interface Startup {
  startupId: string;
  founderId: string;
  name: string;
  description: string;
  industry: string;
  stage: 'idea' | 'mvp' | 'early' | 'growth' | 'scale';
  fundingRaised?: number;
  teamSize?: number;
}

export interface Mentor {
  mentorId: string;
  name: string;
  expertise: string[];
  availability: 'available' | 'busy' | 'unavailable';
  bio?: string;
  imageUrl?: string;
}

export interface Investor {
  investorId: string;
  name: string;
  firm: string;
  investmentFocus: string[];
  stageFocus: string[];
  geographicFocus: string[];
  bio?: string;
  imageUrl?: string;
}

export interface PitchSession {
  sessionId: string;
  founderId: string;
  mentorId: string;
  feedback: string;
  timestamp: Date;
  rating?: number;
}

export interface InvestorMatch {
  matchId: string;
  founderId: string;
  investorId: string;
  status: 'pending' | 'connected' | 'declined';
  timestamp: Date;
  matchScore?: number;
}

export interface AIFeedback {
  clarity: number;
  persuasiveness: number;
  completeness: number;
  suggestions: string[];
  concerns: string[];
  strengths: string[];
}

export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
  error?: string;
}
