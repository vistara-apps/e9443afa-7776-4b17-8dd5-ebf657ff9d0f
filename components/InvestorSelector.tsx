'use client';

import { useState, useEffect } from 'react';
import { Search, Filter, MapPin, DollarSign, Building, RefreshCw } from 'lucide-react';
import { MatchCard } from './MatchCard';
import { Investor, MatchResult } from '@/lib/types';

interface InvestorSelectorProps {
  variant?: 'list' | 'filterable';
  userId?: string;
}

export function InvestorSelector({ variant = 'filterable', userId }: InvestorSelectorProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStage, setSelectedStage] = useState('');
  const [selectedIndustry, setSelectedIndustry] = useState('');
  const [selectedRegion, setSelectedRegion] = useState('');
  const [matches, setMatches] = useState<MatchResult[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  const fetchMatches = async () => {
    if (!userId) return;

    setIsLoading(true);
    try {
      const response = await fetch('/api/matching', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId,
          type: 'investors',
          criteria: {
            industry: selectedIndustry || undefined,
            stage: selectedStage || undefined,
            region: selectedRegion || undefined,
          },
        }),
      });

      if (response.ok) {
        const data = await response.json();
        setMatches(data.data || []);
        setHasSearched(true);
      } else {
        console.error('Failed to fetch matches');
      }
    } catch (error) {
      console.error('Error fetching matches:', error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (userId && !hasSearched) {
      fetchMatches();
    }
  }, [userId]);

  // Filter matches based on search term
  const filteredMatches = matches.filter((match) => {
    const investor = match.investor;
    const matchesSearch = investor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         investor.firm.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesSearch;
  });

  return (
    <div className="space-y-6">
      {/* Search and Filters */}
      <div className="card">
        <div className="flex flex-col lg:flex-row gap-4">
          {/* Search */}
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search investors or firms..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input-field pl-10"
              />
            </div>
          </div>

          {/* Filters */}
          <div className="flex flex-col sm:flex-row gap-3">
            <select
              value={selectedStage}
              onChange={(e) => setSelectedStage(e.target.value)}
              className="input-field min-w-[140px]"
            >
              <option value="">All Stages</option>
              <option value="Pre-seed">Pre-seed</option>
              <option value="Seed">Seed</option>
              <option value="Series A">Series A</option>
              <option value="Series B">Series B</option>
              <option value="Series C+">Series C+</option>
            </select>

            <select
              value={selectedIndustry}
              onChange={(e) => setSelectedIndustry(e.target.value)}
              className="input-field min-w-[140px]"
            >
              <option value="">All Industries</option>
              <option value="SaaS">SaaS</option>
              <option value="Fintech">Fintech</option>
              <option value="Healthcare">Healthcare</option>
              <option value="AI/ML">AI/ML</option>
              <option value="Consumer">Consumer</option>
              <option value="E-commerce">E-commerce</option>
            </select>

            <select
              value={selectedRegion}
              onChange={(e) => setSelectedRegion(e.target.value)}
              className="input-field min-w-[140px]"
            >
              <option value="">All Regions</option>
              <option value="North America">North America</option>
              <option value="Europe">Europe</option>
              <option value="Asia Pacific">Asia Pacific</option>
              <option value="Global">Global</option>
            </select>
          </div>
        </div>

        {/* Active Filters */}
        {(selectedStage || selectedIndustry || selectedRegion) && (
          <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-gray-200">
            {selectedStage && (
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-primary/10 text-primary">
                Stage: {selectedStage}
                <button
                  onClick={() => setSelectedStage('')}
                  className="ml-2 text-primary/60 hover:text-primary"
                >
                  ×
                </button>
              </span>
            )}
            {selectedIndustry && (
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-accent/10 text-accent">
                Industry: {selectedIndustry}
                <button
                  onClick={() => setSelectedIndustry('')}
                  className="ml-2 text-accent/60 hover:text-accent"
                >
                  ×
                </button>
              </span>
            )}
            {selectedRegion && (
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-purple-100 text-purple-600">
                Region: {selectedRegion}
                <button
                  onClick={() => setSelectedRegion('')}
                  className="ml-2 text-purple-400 hover:text-purple-600"
                >
                  ×
                </button>
              </span>
            )}
          </div>
        )}
      </div>

      {/* Search Button */}
      <div className="flex justify-end">
        <button
          onClick={fetchMatches}
          disabled={isLoading}
          className="btn-primary flex items-center"
        >
          {isLoading ? (
            <>
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
              Finding Matches...
            </>
          ) : (
            <>
              <RefreshCw className="w-4 h-4 mr-2" />
              Find Matches
            </>
          )}
        </button>
      </div>

      {/* Results */}
      <div className="flex items-center justify-between">
        <h2 className="text-h2 text-text-primary">
          {filteredMatches.length} Matching Investors
        </h2>
        <button className="btn-outline flex items-center">
          <Filter className="w-4 h-4 mr-2" />
          More Filters
        </button>
      </div>

      {/* Match Score Legend */}
      {filteredMatches.length > 0 && (
        <div className="flex items-center space-x-6 text-sm text-text-secondary">
          <span>Match Score:</span>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-green-500 rounded"></div>
            <span>High (80-100)</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-yellow-500 rounded"></div>
            <span>Medium (60-79)</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-red-500 rounded"></div>
            <span>Low (0-59)</span>
          </div>
        </div>
      )}

      {/* Investor Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredMatches.map((match) => (
          <div key={match.investor.investorId} className="relative">
            {/* Match Score Badge */}
            <div className={`absolute -top-2 -right-2 z-10 px-2 py-1 rounded-full text-xs font-semibold text-white ${
              match.score >= 80 ? 'bg-green-500' :
              match.score >= 60 ? 'bg-yellow-500' : 'bg-red-500'
            }`}>
              {match.score}%
            </div>
            <MatchCard
              variant="investor"
              data={match.investor}
              matchScore={match.score}
              matchReasons={match.reasons}
            />
          </div>
        ))}
      </div>

      {/* Empty State */}
      {hasSearched && filteredMatches.length === 0 && (
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Search className="w-8 h-8 text-gray-400" />
          </div>
          <h3 className="text-lg font-semibold text-text-primary mb-2">No investors found</h3>
          <p className="text-text-secondary mb-4">
            Try adjusting your search criteria or filters to find more matches.
          </p>
          <button
            onClick={() => {
              setSearchTerm('');
              setSelectedStage('');
              setSelectedIndustry('');
              setSelectedRegion('');
            }}
            className="btn-primary"
          >
            Clear All Filters
          </button>
        </div>
      )}

      {/* Initial State */}
      {!hasSearched && !isLoading && (
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <Building className="w-8 h-8 text-primary" />
          </div>
          <h3 className="text-lg font-semibold text-text-primary mb-2">Find Your Perfect Investor Match</h3>
          <p className="text-text-secondary mb-4">
            Set your preferences above and click "Find Matches" to discover investors who align with your startup.
          </p>
        </div>
      )}
    </div>
  );
}
