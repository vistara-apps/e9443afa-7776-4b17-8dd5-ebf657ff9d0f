'use client';

import { MapPin, Building, DollarSign, User, MessageCircle, ExternalLink } from 'lucide-react';
import { Investor, Mentor } from '@/lib/types';

interface MatchCardProps {
  variant: 'investor' | 'mentor';
  data: Investor | Mentor;
  matchScore?: number;
  matchReasons?: string[];
}

export function MatchCard({ variant, data, matchScore, matchReasons }: MatchCardProps) {
  const isInvestor = variant === 'investor';
  const investor = isInvestor ? (data as Investor) : null;
  const mentor = !isInvestor ? (data as Mentor) : null;

  const handleConnect = () => {
    // TODO: Implement connection logic
    console.log(`Connecting with ${data.name}`);
  };

  const handleViewProfile = () => {
    // TODO: Implement profile view
    console.log(`Viewing profile of ${data.name}`);
  };

  return (
    <div className="card hover:shadow-lg transition-all duration-300 group">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center">
          <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center mr-3">
            <User className="w-6 h-6 text-gray-400" />
          </div>
          <div>
            <h3 className="font-semibold text-text-primary group-hover:text-primary transition-colors duration-200">
              {data.name}
            </h3>
            {isInvestor && investor && (
              <p className="text-sm text-text-secondary flex items-center">
                <Building className="w-3 h-3 mr-1" />
                {investor.firm}
              </p>
            )}
          </div>
        </div>
        
        {/* Match Score */}
        <div className="text-right">
          {matchScore !== undefined ? (
            <>
              <div className={`text-sm font-medium ${
                matchScore >= 80 ? 'text-green-600' :
                matchScore >= 60 ? 'text-yellow-600' : 'text-red-600'
              }`}>
                {matchScore}% Match
              </div>
              <div className="text-xs text-text-secondary">
                {matchScore >= 80 ? 'High compatibility' :
                 matchScore >= 60 ? 'Good fit' : 'Potential match'}
              </div>
            </>
          ) : (
            <>
              <div className="text-sm font-medium text-accent">New Match</div>
              <div className="text-xs text-text-secondary">Ready to connect</div>
            </>
          )}
        </div>
      </div>

      {/* Bio */}
      <p className="text-sm text-text-secondary mb-4 line-clamp-3">
        {data.bio || 'No bio available'}
      </p>

      {/* Match Reasons */}
      {matchReasons && matchReasons.length > 0 && (
        <div className="mb-4">
          <div className="text-xs text-text-secondary mb-2 font-medium">Why this match:</div>
          <ul className="space-y-1">
            {matchReasons.slice(0, 2).map((reason, index) => (
              <li key={index} className="text-xs text-text-secondary flex items-start">
                <div className="w-1 h-1 bg-primary rounded-full mt-2 mr-2 flex-shrink-0"></div>
                {reason}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Focus Areas */}
      <div className="mb-4">
        {isInvestor && investor ? (
          <>
            <div className="mb-2">
              <div className="flex items-center text-xs text-text-secondary mb-1">
                <DollarSign className="w-3 h-3 mr-1" />
                Investment Focus
              </div>
              <div className="flex flex-wrap gap-1">
                {investor.investmentFocus.slice(0, 3).map((focus, index) => (
                  <span
                    key={index}
                    className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-full"
                  >
                    {focus}
                  </span>
                ))}
                {investor.investmentFocus.length > 3 && (
                  <span className="px-2 py-1 bg-gray-100 text-text-secondary text-xs rounded-full">
                    +{investor.investmentFocus.length - 3}
                  </span>
                )}
              </div>
            </div>
            
            <div className="mb-2">
              <div className="flex items-center text-xs text-text-secondary mb-1">
                <MapPin className="w-3 h-3 mr-1" />
                Stage & Region
              </div>
              <div className="flex flex-wrap gap-1">
                {investor.stageFocus.slice(0, 2).map((stage, index) => (
                  <span
                    key={index}
                    className="px-2 py-1 bg-accent/10 text-accent text-xs rounded-full"
                  >
                    {stage}
                  </span>
                ))}
                {investor.geographicFocus.slice(0, 1).map((region, index) => (
                  <span
                    key={index}
                    className="px-2 py-1 bg-purple-100 text-purple-600 text-xs rounded-full"
                  >
                    {region}
                  </span>
                ))}
              </div>
            </div>
          </>
        ) : (
          mentor && (
            <div className="mb-2">
              <div className="flex items-center text-xs text-text-secondary mb-1">
                <User className="w-3 h-3 mr-1" />
                Expertise
              </div>
              <div className="flex flex-wrap gap-1">
                {mentor.expertise.slice(0, 3).map((skill, index) => (
                  <span
                    key={index}
                    className="px-2 py-1 bg-accent/10 text-accent text-xs rounded-full"
                  >
                    {skill}
                  </span>
                ))}
                {mentor.expertise.length > 3 && (
                  <span className="px-2 py-1 bg-gray-100 text-text-secondary text-xs rounded-full">
                    +{mentor.expertise.length - 3}
                  </span>
                )}
              </div>
            </div>
          )
        )}
      </div>

      {/* Actions */}
      <div className="flex gap-2 pt-4 border-t border-gray-200">
        <button
          onClick={handleConnect}
          className="btn-primary flex-1 text-sm py-2"
        >
          <MessageCircle className="w-4 h-4 mr-1" />
          Connect
        </button>
        <button
          onClick={handleViewProfile}
          className="btn-outline flex-1 text-sm py-2"
        >
          <ExternalLink className="w-4 h-4 mr-1" />
          View Profile
        </button>
      </div>
    </div>
  );
}
