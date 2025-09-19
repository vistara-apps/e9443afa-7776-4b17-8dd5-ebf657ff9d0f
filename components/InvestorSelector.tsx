'use client';

import { useState } from 'react';
import { Search, Filter, MapPin, DollarSign, Building } from 'lucide-react';
import { MatchCard } from './MatchCard';
import { Investor } from '@/lib/types';

interface InvestorSelectorProps {
  variant?: 'list' | 'filterable';
}

export function InvestorSelector({ variant = 'filterable' }: InvestorSelectorProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStage, setSelectedStage] = useState('');
  const [selectedIndustry, setSelectedIndustry] = useState('');
  const [selectedRegion, setSelectedRegion] = useState('');

  // Mock investor data
  const [investors] = useState<Investor[]>([
    {
      investorId: '1',
      name: 'Sarah Chen',
      firm: 'Accel Partners',
      investmentFocus: ['SaaS', 'Fintech', 'AI/ML'],
      stageFocus: ['Seed', 'Series A'],
      geographicFocus: ['North America', 'Europe'],
      bio: 'Partner at Accel with 10+ years investing in early-stage B2B software companies.',
      imageUrl: '/investors/sarah-chen.jpg',
    },
    {
      investorId: '2',
      name: 'Michael Rodriguez',
      firm: 'Sequoia Capital',
      investmentFocus: ['Healthcare', 'Biotech', 'Digital Health'],
      stageFocus: ['Series A', 'Series B'],
      geographicFocus: ['North America'],
      bio: 'Healthcare-focused investor with deep expertise in digital therapeutics and medical devices.',
      imageUrl: '/investors/michael-rodriguez.jpg',
    },
    {
      investorId: '3',
      name: 'Emily Watson',
      firm: 'Andreessen Horowitz',
      investmentFocus: ['Consumer', 'E-commerce', 'Social'],
      stageFocus: ['Pre-seed', 'Seed'],
      geographicFocus: ['Global'],
      bio: 'Early-stage investor passionate about consumer products that create meaningful connections.',
      imageUrl: '/investors/emily-watson.jpg',
    },
    {
      investorId: '4',
      name: 'David Kim',
      firm: 'GV (Google Ventures)',
      investmentFocus: ['AI/ML', 'Enterprise Software', 'Developer Tools'],
      stageFocus: ['Seed', 'Series A', 'Series B'],
      geographicFocus: ['North America', 'Asia Pacific'],
      bio: 'Technical investor with background in machine learning and enterprise software.',
      imageUrl: '/investors/david-kim.jpg',
    },
  ]);

  const filteredInvestors = investors.filter((investor) => {
    const matchesSearch = investor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         investor.firm.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStage = !selectedStage || investor.stageFocus.includes(selectedStage);
    const matchesIndustry = !selectedIndustry || investor.investmentFocus.includes(selectedIndustry);
    const matchesRegion = !selectedRegion || investor.geographicFocus.includes(selectedRegion);
    
    return matchesSearch && matchesStage && matchesIndustry && matchesRegion;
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

      {/* Results */}
      <div className="flex items-center justify-between">
        <h2 className="text-h2 text-text-primary">
          {filteredInvestors.length} Matching Investors
        </h2>
        <button className="btn-outline flex items-center">
          <Filter className="w-4 h-4 mr-2" />
          More Filters
        </button>
      </div>

      {/* Investor Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredInvestors.map((investor) => (
          <MatchCard
            key={investor.investorId}
            variant="investor"
            data={investor}
          />
        ))}
      </div>

      {/* Empty State */}
      {filteredInvestors.length === 0 && (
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
    </div>
  );
}
