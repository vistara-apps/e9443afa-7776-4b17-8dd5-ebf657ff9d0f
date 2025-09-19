'use client';

import { Bridge, ArrowRight } from 'lucide-react';
import { CTAButton } from './CTAButton';

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary to-primary/80 text-white">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%23ffffff" fill-opacity="0.05"%3E%3Ccircle cx="30" cy="30" r="2"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-20"></div>
      
      <div className="relative container mx-auto px-6 py-20 lg:py-32">
        <div className="max-w-4xl mx-auto text-center">
          {/* Logo and Brand */}
          <div className="flex items-center justify-center space-x-3 mb-8">
            <Bridge className="w-12 h-12" />
            <h1 className="text-display">pitchbridge</h1>
          </div>
          
          {/* Tagline */}
          <p className="text-xl lg:text-2xl font-medium mb-8 opacity-90">
            bridging the credibility gap for early-stage founders
          </p>
          
          {/* Description */}
          <p className="text-lg lg:text-xl mb-12 opacity-80 max-w-3xl mx-auto leading-relaxed">
            Empowers early-stage founders by providing tailored mentorship, feedback, and investor connections, 
            enhancing founder readiness and investor confidence.
          </p>
          
          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <CTAButton variant="secondary" size="lg">
              Get Started Free
              <ArrowRight className="w-5 h-5 ml-2" />
            </CTAButton>
            <CTAButton variant="outline" size="lg">
              Watch Demo
            </CTAButton>
          </div>
          
          {/* Trust Indicators */}
          <div className="mt-16 pt-8 border-t border-white/20">
            <p className="text-sm opacity-70 mb-4">Trusted by founders from</p>
            <div className="flex flex-wrap justify-center items-center gap-8 opacity-60">
              <div className="text-sm font-medium">Y Combinator</div>
              <div className="text-sm font-medium">Techstars</div>
              <div className="text-sm font-medium">500 Startups</div>
              <div className="text-sm font-medium">Plug and Play</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
