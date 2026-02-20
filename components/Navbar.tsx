'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY > 50;
      setIsScrolled(scrolled);
      if (scrolled) setIsMenuOpen(false);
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
            {/* Logo - always visible on iPhone and desktop, clickable to scroll to top */}
            <a 
              href="#"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="md:pointer-events-auto cursor-pointer flex-shrink-0"
            >
              <div className="w-10 h-10 rounded-full overflow-hidden">
                <Image
                  src="/ctrl-tower-logo.png"
                  alt="Ctrl Tower Logo"
                  width={40}
                  height={40}
                  className="w-full h-full object-cover object-top"
                  quality={100}
                  unoptimized
                  style={{ 
                    imageRendering: '-webkit-optimize-contrast'
                  } as React.CSSProperties}
                />
              </div>
            </a>
            {/* Text - hidden when scrolled on all devices */}
            <a href="/" className={`text-xl font-semibold text-white transition-opacity duration-300 ${
              isScrolled ? 'opacity-0 pointer-events-none' : 'opacity-100'
            }`}>
              Ctrl Tower
            </a>
          </div>
          
          {/* Desktop Navigation - hidden when scrolled */}
          <div className={`hidden md:flex items-center space-x-8 transition-opacity duration-300 ${
            isScrolled ? 'opacity-0 pointer-events-none' : 'opacity-100'
          }`}>
            <Link href="/#features" className="text-white hover:text-blue-300 transition">
              Features
            </Link>
            <Link href="/#about" className="text-white hover:text-blue-300 transition">
              About Us
            </Link>
            <Link href="/#solutions" className="text-white hover:text-blue-300 transition">
              Solutions
            </Link>
            <Link href="/contact" className="bg-gradient-to-r from-cyan-400 to-blue-500 text-white px-6 py-2.5 rounded-lg font-medium hover:from-cyan-500 hover:to-blue-600 transition shadow-lg">
              Take a platform tour
            </Link>
          </div>

          {/* Mobile Navigation - Hamburger Menu, hidden when scrolled */}
          <button
            className={`md:hidden text-white transition-opacity duration-300 ${
              isScrolled ? 'opacity-0 pointer-events-none' : 'opacity-100'
            }`}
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
              <Link href="/#about" className="block text-white" onClick={() => setIsMenuOpen(false)}>About Us</Link>
              <Link href="/#solutions" className="block text-white" onClick={() => setIsMenuOpen(false)}>Solutions</Link>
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

