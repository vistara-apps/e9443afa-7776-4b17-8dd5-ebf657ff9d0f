'use client';

import { useState } from 'react';
import { Brain, TrendingUp, AlertTriangle, CheckCircle, Lightbulb } from 'lucide-react';
import { AIFeedback } from '@/lib/types';

interface AIReviewPanelProps {
  variant?: 'suggestions' | 'analysis';
}

export function AIReviewPanel({ variant = 'suggestions' }: AIReviewPanelProps) {
  const [feedback] = useState<AIFeedback>({
    clarity: 85,
    persuasiveness: 72,
    completeness: 90,
    suggestions: [
      'Consider adding more specific market size data with credible sources',
      'Strengthen your competitive analysis by highlighting unique differentiators',
      'Include more detailed financial projections for the next 3 years',
      'Add customer testimonials or case studies to demonstrate traction',
    ],
    concerns: [
      'Revenue model could be explained more clearly',
      'Team section lacks relevant experience details',
      'Go-to-market strategy seems too broad',
    ],
    strengths: [
      'Clear problem statement with strong market validation',
      'Impressive early traction metrics',
      'Strong technical team with relevant expertise',
      'Realistic funding ask and use of funds',
    ],
  });

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getScoreBg = (score: number) => {
    if (score >= 80) return 'bg-green-100';
    if (score >= 60) return 'bg-yellow-100';
    return 'bg-red-100';
  };

  return (
    <div className="card">
      <div className="flex items-center mb-6">
        <Brain className="w-6 h-6 text-primary mr-2" />
        <h2 className="text-h2 text-text-primary">AI Feedback</h2>
      </div>

      {/* Overall Scores */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        {[
          { label: 'Clarity', score: feedback.clarity },
          { label: 'Persuasiveness', score: feedback.persuasiveness },
          { label: 'Completeness', score: feedback.completeness },
        ].map((metric) => (
          <div key={metric.label} className="text-center">
            <div className={`w-16 h-16 rounded-full ${getScoreBg(metric.score)} flex items-center justify-center mx-auto mb-2`}>
              <span className={`text-xl font-bold ${getScoreColor(metric.score)}`}>
                {metric.score}
              </span>
            </div>
            <p className="text-sm font-medium text-text-primary">{metric.label}</p>
          </div>
        ))}
      </div>

      {/* Feedback Sections */}
      <div className="space-y-6">
        {/* Strengths */}
        <div>
          <div className="flex items-center mb-3">
            <CheckCircle className="w-5 h-5 text-green-600 mr-2" />
            <h3 className="font-semibold text-text-primary">Strengths</h3>
          </div>
          <ul className="space-y-2">
            {feedback.strengths.map((strength, index) => (
              <li key={index} className="flex items-start">
                <div className="w-2 h-2 bg-green-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                <span className="text-text-secondary text-sm">{strength}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Areas for Improvement */}
        <div>
          <div className="flex items-center mb-3">
            <Lightbulb className="w-5 h-5 text-yellow-600 mr-2" />
            <h3 className="font-semibold text-text-primary">Suggestions</h3>
          </div>
          <ul className="space-y-2">
            {feedback.suggestions.map((suggestion, index) => (
              <li key={index} className="flex items-start">
                <div className="w-2 h-2 bg-yellow-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                <span className="text-text-secondary text-sm">{suggestion}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Concerns */}
        <div>
          <div className="flex items-center mb-3">
            <AlertTriangle className="w-5 h-5 text-red-600 mr-2" />
            <h3 className="font-semibold text-text-primary">Potential Concerns</h3>
          </div>
          <ul className="space-y-2">
            {feedback.concerns.map((concern, index) => (
              <li key={index} className="flex items-start">
                <div className="w-2 h-2 bg-red-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                <span className="text-text-secondary text-sm">{concern}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-3 mt-8 pt-6 border-t border-gray-200">
        <button className="btn-primary flex-1">
          <TrendingUp className="w-4 h-4 mr-2" />
          Get Detailed Report
        </button>
        <button className="btn-outline flex-1">
          Schedule Mentor Review
        </button>
      </div>
    </div>
  );
}
