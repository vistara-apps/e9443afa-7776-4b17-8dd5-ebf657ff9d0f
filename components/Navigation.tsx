'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Menu, X, Bridge } from 'lucide-react';
import { ConnectButton } from './ConnectButton';

interface NavigationProps {
  onMobileMenuToggle: () => void;
  isMobileMenuOpen: boolean;
}

export function Navigation({ onMobileMenuToggle, isMobileMenuOpen }: NavigationProps) {
  const navItems = [
    { href: '/', label: 'Home' },
    { href: '/profile', label: 'Profile' },
    { href: '/feedback', label: 'Get Feedback' },
    { href: '/investors', label: 'Find Investors' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-surface/95 backdrop-blur-sm border-b border-gray-200">
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <Bridge className="w-8 h-8 text-primary" />
            <span className="text-xl font-bold text-text-primary">PitchBridge</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-text-secondary hover:text-text-primary transition-colors duration-200"
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* Right side */}
          <div className="flex items-center space-x-4">
            <ConnectButton />
            
            {/* Mobile menu button */}
            <button
              onClick={onMobileMenuToggle}
              className="md:hidden p-2 text-text-secondary hover:text-text-primary"
              aria-label="Toggle mobile menu"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
