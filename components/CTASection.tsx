'use client';

import { CTAButton } from './CTAButton';
import { ArrowRight, Check } from 'lucide-react';

export function CTASection() {
  const plans = [
    {
      name: 'Free',
      price: '$0',
      period: 'forever',
      features: ['Basic profile', 'Limited AI feedback', 'Community access'],
      cta: 'Get Started',
      variant: 'outline' as const,
    },
    {
      name: 'Pro',
      price: '$29',
      period: 'month',
      features: ['Advanced analytics', 'Direct mentor access', 'Priority support', 'Unlimited AI feedback'],
      cta: 'Start Pro Trial',
      variant: 'primary' as const,
      popular: true,
    },
    {
      name: 'Premium',
      price: '$49',
      period: 'month',
      features: ['Guaranteed investor intros', 'Premium pitch deck review', 'Personal success manager', 'All Pro features'],
      cta: 'Go Premium',
      variant: 'secondary' as const,
    },
  ];

  return (
    <section className="py-20 bg-bg">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-h1 text-text-primary mb-6">
            Choose your path to investor readiness
          </h2>
          <p className="text-body text-text-secondary">
            Start free and upgrade as you grow. All plans include access to our founder community 
            and basic pitch feedback tools.
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`card relative ${plan.popular ? 'ring-2 ring-primary shadow-lg scale-105' : ''}`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <span className="bg-primary text-white px-4 py-1 rounded-full text-sm font-medium">
                    Most Popular
                  </span>
                </div>
              )}
              
              <div className="text-center mb-6">
                <h3 className="text-xl font-semibold text-text-primary mb-2">{plan.name}</h3>
                <div className="flex items-baseline justify-center">
                  <span className="text-3xl font-bold text-text-primary">{plan.price}</span>
                  <span className="text-text-secondary ml-1">/{plan.period}</span>
                </div>
              </div>
              
              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center">
                    <Check className="w-5 h-5 text-accent mr-3 flex-shrink-0" />
                    <span className="text-text-secondary">{feature}</span>
                  </li>
                ))}
              </ul>
              
              <CTAButton variant={plan.variant} className="w-full">
                {plan.cta}
                <ArrowRight className="w-4 h-4 ml-2" />
              </CTAButton>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <p className="text-text-secondary mb-4">
            Need a custom solution for your accelerator or investment firm?
          </p>
          <CTAButton variant="outline">
            Contact Sales
          </CTAButton>
        </div>
      </div>
    </section>
  );
}
