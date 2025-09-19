'use client';

import { useState } from 'react';
import { Brain, TrendingUp, AlertTriangle, CheckCircle, Lightbulb, Send, FileText } from 'lucide-react';
import { AIFeedback } from '@/lib/types';

interface AIReviewPanelProps {
  variant?: 'suggestions' | 'analysis';
  userId?: string;
}

export function AIReviewPanel({ variant = 'suggestions', userId }: AIReviewPanelProps) {
  const [feedback, setFeedback] = useState<AIFeedback | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [pitchText, setPitchText] = useState('');
  const [pitchDeckUrl, setPitchDeckUrl] = useState('');
  const [industry, setIndustry] = useState('');
  const [stage, setStage] = useState('');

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

  const handleAnalyzePitch = async () => {
    if (!pitchText && !pitchDeckUrl) {
      alert('Please provide either pitch text or a pitch deck URL');
      return;
    }

    if (!userId) {
      alert('User not authenticated');
      return;
    }

    setIsAnalyzing(true);
    try {
      const response = await fetch('/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          pitchText,
          pitchDeckUrl,
          industry,
          stage,
          userId,
        }),
      });

      if (response.ok) {
        const data = await response.json();
        setFeedback(data.data.feedback);
      } else {
        const error = await response.json();
        alert(`Analysis failed: ${error.error}`);
      }
    } catch (error) {
      console.error('Analysis error:', error);
      alert('Failed to analyze pitch. Please try again.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="card">
      <div className="flex items-center mb-6">
        <Brain className="w-6 h-6 text-primary mr-2" />
        <h2 className="text-h2 text-text-primary">AI Pitch Analysis</h2>
      </div>

      {/* Input Form */}
      {!feedback && (
        <div className="space-y-6 mb-8">
          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Pitch Text
            </label>
            <textarea
              value={pitchText}
              onChange={(e) => setPitchText(e.target.value)}
              rows={6}
              className="input-field"
              placeholder="Paste your elevator pitch or pitch deck content here..."
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Or Pitch Deck URL
            </label>
            <input
              type="url"
              value={pitchDeckUrl}
              onChange={(e) => setPitchDeckUrl(e.target.value)}
              className="input-field"
              placeholder="https://docs.google.com/presentation/..."
            />
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Industry
              </label>
              <input
                type="text"
                value={industry}
                onChange={(e) => setIndustry(e.target.value)}
                className="input-field"
                placeholder="e.g., Fintech, Healthcare"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Startup Stage
              </label>
              <select
                value={stage}
                onChange={(e) => setStage(e.target.value)}
                className="input-field"
              >
                <option value="">Select stage</option>
                <option value="idea">Idea</option>
                <option value="mvp">MVP</option>
                <option value="early">Early Stage</option>
                <option value="growth">Growth</option>
                <option value="scale">Scale</option>
              </select>
            </div>
          </div>

          <button
            onClick={handleAnalyzePitch}
            disabled={isAnalyzing}
            className="btn-primary w-full flex items-center justify-center"
          >
            {isAnalyzing ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                Analyzing...
              </>
            ) : (
              <>
                <Send className="w-4 h-4 mr-2" />
                Analyze My Pitch
              </>
            )}
          </button>
        </div>
      )}

      {/* Feedback Display */}
      {feedback && (
        <>
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-text-primary">Analysis Results</h3>
            <button
              onClick={() => setFeedback(null)}
              className="btn-outline text-sm"
            >
              Analyze Another Pitch
            </button>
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
