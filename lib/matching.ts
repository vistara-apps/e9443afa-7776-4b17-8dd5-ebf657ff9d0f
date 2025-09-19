// Matching algorithm for PitchBridge

import { Database } from './db';
import { User, Startup, Investor, Mentor, InvestorMatch } from './types';

export interface MatchCriteria {
  userId: string;
  industry?: string;
  stage?: string;
  region?: string;
  investmentRange?: {
    min: number;
    max: number;
  };
}

export interface MatchResult {
  investor: Investor;
  score: number;
  reasons: string[];
}

export class MatchingService {
  static async findInvestorMatches(criteria: MatchCriteria): Promise<MatchResult[]> {
    try {
      const { userId, industry, stage, region } = criteria;

      // Get user and their startup
      const user = await Database.get<User>('users', userId);
      if (!user) {
        throw new Error('User not found');
      }

      const startups = await Database.query<Startup>('startups',
        (startup) => startup.founderId === userId
      );

      const startup = startups[0]; // Use first startup for now

      // Get all investors
      const investors = await Database.getAll<Investor>('investors');

      // Calculate matches
      const matches: MatchResult[] = investors.map(investor => {
        const score = this.calculateMatchScore(investor, startup, criteria);
        const reasons = this.generateMatchReasons(investor, startup, criteria);

        return {
          investor,
          score,
          reasons,
        };
      });

      // Sort by score (highest first) and return top matches
      return matches
        .sort((a, b) => b.score - a.score)
        .slice(0, 10); // Return top 10 matches

    } catch (error) {
      console.error('Error finding investor matches:', error);
      return [];
    }
  }

  static async findMentorMatches(criteria: MatchCriteria): Promise<Mentor[]> {
    try {
      const { userId } = criteria;

      // Get user and their startup
      const user = await Database.get<User>('users', userId);
      if (!user) {
        throw new Error('User not found');
      }

      const startups = await Database.query<Startup>('startups',
        (startup) => startup.founderId === userId
      );

      const startup = startups[0]; // Use first startup for now

      // Get all available mentors
      const mentors = await Database.query<Mentor>('mentors',
        (mentor) => mentor.availability === 'available'
      );

      // For now, return all available mentors
      // In a more sophisticated implementation, we could match by expertise
      return mentors;

    } catch (error) {
      console.error('Error finding mentor matches:', error);
      return [];
    }
  }

  static async createInvestorMatch(founderId: string, investorId: string): Promise<InvestorMatch | null> {
    try {
      // Check if match already exists
      const existingMatch = await Database.findOne<InvestorMatch>('investorMatches',
        (match) => match.founderId === founderId && match.investorId === investorId
      );

      if (existingMatch) {
        return existingMatch;
      }

      // Calculate match score
      const user = await Database.get<User>('users', founderId);
      const investor = await Database.get<Investor>('investors', investorId);

      if (!user || !investor) {
        return null;
      }

      const startups = await Database.query<Startup>('startups',
        (startup) => startup.founderId === founderId
      );

      const startup = startups[0];
      const score = this.calculateMatchScore(investor, startup, { userId: founderId });

      const matchData = {
        matchId: `match-${Date.now()}`,
        founderId,
        investorId,
        status: 'pending',
        timestamp: new Date(),
        matchScore: score,
      };

      return await Database.create<InvestorMatch>('investorMatches', matchData);
    } catch (error) {
      console.error('Error creating investor match:', error);
      return null;
    }
  }

  private static calculateMatchScore(
    investor: Investor,
    startup: Startup | undefined,
    criteria: MatchCriteria
  ): number {
    let score = 50; // Base score

    if (!startup) return score;

    // Industry match (30 points)
    if (investor.investmentFocus.includes(startup.industry)) {
      score += 30;
    } else if (investor.investmentFocus.includes('General') || investor.investmentFocus.includes('Other')) {
      score += 10;
    }

    // Stage match (25 points)
    if (investor.stageFocus.includes(startup.stage)) {
      score += 25;
    } else if (investor.stageFocus.includes('Growth') && ['early', 'growth'].includes(startup.stage)) {
      score += 15;
    }

    // Funding raised consideration (15 points)
    if (startup.fundingRaised !== undefined) {
      if (startup.fundingRaised < 100000 && investor.stageFocus.includes('Pre-seed')) {
        score += 15;
      } else if (startup.fundingRaised < 500000 && investor.stageFocus.includes('Seed')) {
        score += 15;
      } else if (startup.fundingRaised >= 500000 && investor.stageFocus.includes('Series A')) {
        score += 15;
      }
    }

    // Geographic focus (10 points)
    if (criteria.region && investor.geographicFocus.includes(criteria.region)) {
      score += 10;
    } else if (investor.geographicFocus.includes('Global')) {
      score += 5;
    }

    // Team size consideration (5 points)
    if (startup.teamSize && startup.teamSize >= 3) {
      score += 5;
    }

    return Math.min(score, 100);
  }

  private static generateMatchReasons(
    investor: Investor,
    startup: Startup | undefined,
    criteria: MatchCriteria
  ): string[] {
    const reasons: string[] = [];

    if (!startup) {
      reasons.push('General investor interest');
      return reasons;
    }

    if (investor.investmentFocus.includes(startup.industry)) {
      reasons.push(`Invests in ${startup.industry}`);
    }

    if (investor.stageFocus.includes(startup.stage)) {
      reasons.push(`Focuses on ${startup.stage} stage companies`);
    }

    if (criteria.region && investor.geographicFocus.includes(criteria.region)) {
      reasons.push(`Active in ${criteria.region}`);
    }

    if (investor.geographicFocus.includes('Global')) {
      reasons.push('Global investment focus');
    }

    if (startup.fundingRaised !== undefined && startup.fundingRaised < 500000) {
      reasons.push('Experience with early-stage funding rounds');
    }

    return reasons.length > 0 ? reasons : ['General alignment with investment criteria'];
  }
}

