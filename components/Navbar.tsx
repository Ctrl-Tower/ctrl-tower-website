'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className="fixed top-0 left-0 right-0 w-full bg-transparent z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-12 md:h-20">
          {/* Logo and text */}
          <div className="flex items-center gap-3" style={{ marginLeft: 0 }}>
            {/* Logo - always visible on iPhone and desktop, clickable on iPhone to scroll to top */}
            <a 
              href="#"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="md:pointer-events-auto cursor-pointer"
            >
              <div className="relative w-10 h-10 rounded-full bg-gradient-to-b from-sky-300 to-sky-500 flex items-end justify-center overflow-hidden flex-shrink-0 aspect-square">
                <div className="absolute inset-0 bg-gradient-to-b from-sky-200 to-sky-400"></div>
                <div className="absolute top-1 left-2 w-3 h-2 bg-white/80 rounded-full"></div>
                <div className="absolute top-1 right-2 w-2 h-2 bg-white/80 rounded-full"></div>
                <div className="absolute bottom-0 left-0 right-0 h-4 bg-gradient-to-b from-green-500 to-green-600 rounded-t-full"></div>
              </div>
            </a>
            {/* Text - hidden on iPhone when scrolled, always visible on desktop */}
            <a href="/" className={`text-xl font-semibold text-white transition-opacity duration-300 ${
              isScrolled ? 'opacity-0 md:opacity-100' : 'opacity-100'
            }`}>
              Control Tower
            </a>
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/#features" className="text-white hover:text-blue-300 transition">
              Features
            </Link>
            <Link href="/#solutions" className="text-white hover:text-blue-300 transition">
              Solutions
            </Link>
            <Link href="/#pricing" className="text-white hover:text-blue-300 transition">
              Pricing
            </Link>
            <Link href="/#about" className="text-white hover:text-blue-300 transition">
              About Us
            </Link>
            <Link href="/contact" className="bg-gradient-to-r from-cyan-400 to-blue-500 text-white px-6 py-2.5 rounded-lg font-medium hover:from-cyan-500 hover:to-blue-600 transition shadow-lg">
              Take a platform tour
            </Link>
          </div>

          {/* Mobile Navigation - Hamburger Menu */}
          <button
            className="md:hidden text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
        
        {/* Mobile Menu - positioned at very top */}
        {isMenuOpen && (
          <div className="md:hidden fixed top-0 left-0 right-0 w-full bg-gray-900/95 backdrop-blur-md border-b border-gray-800 z-50">
            <div className="relative px-4 py-4 space-y-4">
              {/* Close button (X) - iPhone only */}
              <button
                className="absolute top-4 right-4 text-white hover:text-blue-300 transition md:hidden"
                onClick={() => setIsMenuOpen(false)}
                aria-label="Close menu"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
              
              <Link href="/#features" className="block text-white" onClick={() => setIsMenuOpen(false)}>Features</Link>
              <Link href="/#solutions" className="block text-white" onClick={() => setIsMenuOpen(false)}>Solutions</Link>
              <Link href="/#pricing" className="block text-white" onClick={() => setIsMenuOpen(false)}>Pricing</Link>
              <Link href="/#about" className="block text-white" onClick={() => setIsMenuOpen(false)}>About Us</Link>
              <Link href="/contact" className="block w-full bg-gradient-to-r from-cyan-400 to-blue-500 text-white px-6 py-2.5 rounded-lg font-medium hover:from-cyan-500 hover:to-blue-600 transition text-center" onClick={() => setIsMenuOpen(false)}>
                Take a platform tour
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}

