'use client';

import Link from 'next/link';
import { cn } from '@/lib/utils';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  const navItems = [
    { href: '/', label: 'Home' },
    { href: '/profile', label: 'Profile' },
    { href: '/feedback', label: 'Get Feedback' },
    { href: '/investors', label: 'Find Investors' },
  ];

  return (
    <div
      className={cn(
        'fixed inset-0 z-40 md:hidden transition-all duration-300',
        isOpen ? 'visible opacity-100' : 'invisible opacity-0'
      )}
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50"
        onClick={onClose}
      />
      
      {/* Menu */}
      <div
        className={cn(
          'absolute top-16 left-0 right-0 bg-surface border-b border-gray-200 shadow-lg transition-transform duration-300',
          isOpen ? 'translate-y-0' : '-translate-y-full'
        )}
      >
        <div className="px-6 py-4 space-y-4">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={onClose}
              className="block text-text-primary hover:text-primary transition-colors duration-200 py-2"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
