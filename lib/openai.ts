// OpenAI integration for PitchBridge AI feedback

import OpenAI from 'openai';
import { AIFeedback } from './types';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || '',
});

export interface PitchAnalysisRequest {
  pitchText?: string;
  pitchDeckUrl?: string;
  industry?: string;
  stage?: string;
}

export class AIAnalysisService {
  static async analyzePitch(request: PitchAnalysisRequest): Promise<AIFeedback> {
    try {
      const { pitchText, pitchDeckUrl, industry, stage } = request;

      if (!pitchText && !pitchDeckUrl) {
        throw new Error('Either pitch text or pitch deck URL is required');
      }

      const prompt = this.buildAnalysisPrompt(request);

      const completion = await openai.chat.completions.create({
        model: 'gpt-4',
        messages: [
          {
            role: 'system',
            content: 'You are an expert investor and startup mentor analyzing pitch materials. Provide constructive, actionable feedback focused on what matters most to investors. Be specific, data-driven, and prioritize the biggest opportunities for improvement.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        temperature: 0.7,
        max_tokens: 2000,
      });

      const analysis = completion.choices[0]?.message?.content;
      if (!analysis) {
        throw new Error('Failed to generate analysis');
      }

      return this.parseAnalysisResponse(analysis);
    } catch (error) {
      console.error('AI analysis error:', error);
      // Return fallback feedback if AI fails
      return this.getFallbackFeedback();
    }
  }

  private static buildAnalysisPrompt(request: PitchAnalysisRequest): string {
    const { pitchText, pitchDeckUrl, industry, stage } = request;

    let prompt = 'Please analyze the following startup pitch and provide detailed feedback:\n\n';

    if (pitchText) {
      prompt += `PITCH TEXT:\n${pitchText}\n\n`;
    }

    if (pitchDeckUrl) {
      prompt += `PITCH DECK URL: ${pitchDeckUrl}\n\n`;
      prompt += 'Note: This is a pitch deck URL. Please consider typical pitch deck structure and content.\n\n';
    }

    if (industry) {
      prompt += `INDUSTRY: ${industry}\n\n`;
    }

    if (stage) {
      prompt += `STARTUP STAGE: ${stage}\n\n`;
    }

    prompt += `
Please provide feedback in the following structured format:

CLARITY SCORE: [1-10]
PERSUASIVENESS SCORE: [1-10]
COMPLETENESS SCORE: [1-10]

STRENGTHS:
- [List 2-3 key strengths]

CONCERNS:
- [List 2-3 major concerns or red flags]

SUGGESTIONS:
- [List 3-5 specific, actionable improvements]

FEEDBACK SUMMARY:
[2-3 paragraph summary of overall assessment and next steps]
`;

    return prompt;
  }

  private static parseAnalysisResponse(analysis: string): AIFeedback {
    try {
      // Parse the structured response
      const clarityMatch = analysis.match(/CLARITY SCORE:\s*(\d+)/i);
      const persuasivenessMatch = analysis.match(/PERSUASIVENESS SCORE:\s*(\d+)/i);
      const completenessMatch = analysis.match(/COMPLETENESS SCORE:\s*(\d+)/i);

      const clarity = clarityMatch ? parseInt(clarityMatch[1]) : 7;
      const persuasiveness = persuasivenessMatch ? parseInt(persuasivenessMatch[1]) : 7;
      const completeness = completenessMatch ? parseInt(completenessMatch[1]) : 7;

      // Extract sections
      const strengths = this.extractSection(analysis, 'STRENGTHS:');
      const concerns = this.extractSection(analysis, 'CONCERNS:');
      const suggestions = this.extractSection(analysis, 'SUGGESTIONS:');
      const summary = this.extractSection(analysis, 'FEEDBACK SUMMARY:');

      return {
        clarity: Math.min(Math.max(clarity, 1), 10),
        persuasiveness: Math.min(Math.max(persuasiveness, 1), 10),
        completeness: Math.min(Math.max(completeness, 1), 10),
        strengths: strengths.length > 0 ? strengths : ['Clear value proposition', 'Strong market potential'],
        concerns: concerns.length > 0 ? concerns : ['Consider adding more specific metrics', 'Validate key assumptions'],
        suggestions: suggestions.length > 0 ? suggestions : [
          'Add specific customer acquisition metrics',
          'Include competitive analysis',
          'Strengthen team background section'
        ],
      };
    } catch (error) {
      console.error('Error parsing AI response:', error);
      return this.getFallbackFeedback();
    }
  }

  private static extractSection(text: string, sectionHeader: string): string[] {
    const regex = new RegExp(`${sectionHeader}\\s*([\\s\\S]*?)(?=\\n\\n[A-Z]|$)`, 'i');
    const match = text.match(regex);

    if (!match || !match[1]) return [];

    return match[1]
      .split('\n')
      .map(line => line.trim())
      .filter(line => line.startsWith('-') || line.match(/^\d+\./))
      .map(line => line.replace(/^[-•]\s*/, '').replace(/^\d+\.\s*/, '').trim())
      .filter(line => line.length > 0);
  }

  private static getFallbackFeedback(): AIFeedback {
    return {
      clarity: 7,
      persuasiveness: 7,
      completeness: 7,
      strengths: [
        'Clear problem statement',
        'Well-defined target market',
        'Compelling solution approach'
      ],
      concerns: [
        'Consider adding more specific metrics',
        'Validate key market assumptions',
        'Strengthen competitive differentiation'
      ],
      suggestions: [
        'Include customer acquisition cost data',
        'Add market size validation',
        'Expand on go-to-market strategy',
        'Consider adding team background details'
      ],
    };
  }
}

