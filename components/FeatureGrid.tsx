'use client';

import { User, Brain, Target, Users } from 'lucide-react';

export function FeatureGrid() {
  const features = [
    {
      icon: User,
      title: 'Founder Profile & Credibility Builder',
      description: 'Showcase your traction, team, and market validation with a comprehensive profile that reduces perceived risk for investors.',
      color: 'text-primary',
      bgColor: 'bg-primary/10',
    },
    {
      icon: Brain,
      title: 'AI-Powered Pitch Feedback',
      description: 'Get actionable feedback on your pitch deck and elevator pitch, identifying common investor concerns and improvement areas.',
      color: 'text-accent',
      bgColor: 'bg-accent/10',
    },
    {
      icon: Target,
      title: 'Curated Investor Matching',
      description: 'Connect with investors who align with your sector, stage, and geographic focus through our smart matching engine.',
      color: 'text-purple-600',
      bgColor: 'bg-purple-100',
    },
    {
      icon: Users,
      title: 'Mentor Network & Guidance',
      description: 'Access experienced mentors for guidance on product development, strategy, and investor relations through 1:1 sessions.',
      color: 'text-orange-600',
      bgColor: 'bg-orange-100',
    },
  ];

  return (
    <section className="py-20 bg-surface">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-h1 text-text-primary mb-6">
            Everything you need to bridge the credibility gap
          </h2>
          <p className="text-body text-text-secondary">
            Our comprehensive platform provides the tools and connections early-stage founders need 
            to build credibility and attract the right investors.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="card hover:shadow-lg transition-all duration-300 animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className={`w-12 h-12 ${feature.bgColor} rounded-lg flex items-center justify-center mb-4`}>
                <feature.icon className={`w-6 h-6 ${feature.color}`} />
              </div>
              <h3 className="text-xl font-semibold text-text-primary mb-3">
                {feature.title}
              </h3>
              <p className="text-body text-text-secondary">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
