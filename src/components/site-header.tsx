'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export function SiteHeader() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 10;
      if (isScrolled !== scrolled) {
        setScrolled(isScrolled);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [scrolled]);

  return (
    <header className={cn(
      'fixed w-full bg-gray-900/80 backdrop-blur-md z-50 border-b border-gray-800 transition-colors duration-300',
      scrolled ? 'bg-gray-900/95' : '',
      mobileMenuOpen ? 'bg-gray-900/95' : ''
    )}>
      <div className="container mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16 max-w-7xl mx-auto">
          <div className="flex-1 flex items-center justify-start">
            <Link href="/" className="flex-shrink-0">
              <img 
                src="/logo/Vector 1.png" 
                alt="Sustain+ Logo" 
                className="h-7 sm:h-8 w-auto"
              />
            </Link>
            <nav className="hidden md:flex items-center ml-6 lg:ml-10">
              <div className="flex space-x-6">
                <Link href="/features" className="text-gray-300 hover:text-white transition-colors text-sm font-medium py-2 px-1">
                  Features
                </Link>
                <Link href="#how-it-works" className="text-gray-300 hover:text-white transition-colors text-sm font-medium py-2 px-1">
                  How It Works
                </Link>
                <Link href="/pricing" className="text-gray-300 hover:text-white transition-colors text-sm font-medium py-2 px-1">
                  Pricing
                </Link>
              </div>
            </nav>
          </div>
          
          <div className="flex-1 flex items-center justify-end">
            <div className="flex items-center space-x-2 sm:space-x-3">
              <Link 
                href="/contact" 
                className="hidden sm:inline-flex items-center px-3 sm:px-4 h-9 text-sm font-medium text-white border border-emerald-500 rounded-full hover:bg-emerald-500/10 transition-colors whitespace-nowrap"
              >
                <span className="hidden md:inline">Get a Quote</span>
                <span className="md:hidden">Quote</span>
              </Link>
              <Link 
                href="/pricing" 
                className="bg-emerald-600 hover:bg-emerald-700 text-white px-3 sm:px-4 h-9 rounded-full text-sm font-medium transition-colors whitespace-nowrap flex items-center"
              >
                <span className="hidden sm:inline">Pricing</span>
                <span className="sm:hidden">Plans</span>
              </Link>
              <button 
                className="md:hidden text-gray-400 hover:text-white p-2.5 -mr-1.5 rounded-full hover:bg-gray-800/50 transition-colors"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-expanded={mobileMenuOpen}
                aria-controls="mobile-menu"
              >
                <span className="sr-only">Open main menu</span>
                {mobileMenuOpen ? (
                  <X className="h-5 w-5" />
                ) : (
                  <Menu className="h-5 w-5" />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <div 
        id="mobile-menu"
        className={`md:hidden bg-gray-900/95 backdrop-blur-lg border-t border-gray-800 transition-all duration-300 ease-in-out ${
          mobileMenuOpen ? 'max-h-screen' : 'max-h-0 overflow-hidden'
        }`}
      >
          <div className="px-2 pt-2 pb-3 space-y-1">
            <Link
              href="/features"
              className="block px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:bg-gray-800 hover:text-white"
              onClick={() => setMobileMenuOpen(false)}
            >
              Features
            </Link>
            <Link
              href="#how-it-works"
              className="block px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:bg-gray-800 hover:text-white"
              onClick={() => setMobileMenuOpen(false)}
            >
              How It Works
            </Link>
            <Link
              href="/pricing"
              className="block px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:bg-gray-800 hover:text-white"
              onClick={() => setMobileMenuOpen(false)}
            >
              Pricing
            </Link>
            <div className="pt-2 border-t border-gray-800 mt-2">
              <Link
                href="/contact"
                className="block w-full text-center px-4 py-2 border border-emerald-500 rounded-full text-sm font-medium text-white bg-emerald-600 hover:bg-emerald-700 mb-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                Get a Quote
              </Link>
              <Link
                href="/pricing"
                className="block w-full text-center px-4 py-2 border border-transparent rounded-full text-sm font-medium text-white bg-emerald-600 hover:bg-emerald-700"
                onClick={() => setMobileMenuOpen(false)}
              >
                View Pricing
              </Link>
            </div>
          </div>
        </div>
    </header>
  );
}
