'use client';

import { useState } from 'react';
import { Navigation } from './Navigation';
import { MobileMenu } from './MobileMenu';

interface AppShellProps {
  children: React.ReactNode;
  variant?: 'default' | 'glass';
}

export function AppShell({ children, variant = 'default' }: AppShellProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const shellClasses = variant === 'glass'
    ? 'min-h-screen bg-white/80 backdrop-blur-sm'
    : 'min-h-screen bg-white';

  return (
    <div className={shellClasses}>
      <Navigation 
        onMobileMenuToggle={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        isMobileMenuOpen={isMobileMenuOpen}
      />
      
      <MobileMenu 
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
      />
      
      <main className="pt-16">
        {children}
      </main>
    </div>
  );
}
