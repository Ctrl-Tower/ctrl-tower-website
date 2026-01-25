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
    <nav className="fixed top-0 w-full bg-transparent z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-12 md:h-20">
          {/* Logo - hidden on mobile when scrolled, always visible on desktop */}
          <div className={`flex items-center gap-3 transition-opacity duration-300 md:opacity-100 ${
            isScrolled ? 'opacity-0 md:opacity-100' : 'opacity-100'
          }`}>
            <div className="relative w-10 h-10 rounded-full bg-gradient-to-b from-sky-300 to-sky-500 flex items-end justify-center overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-b from-sky-200 to-sky-400"></div>
              <div className="absolute top-1 left-2 w-3 h-2 bg-white/80 rounded-full"></div>
              <div className="absolute top-1 right-2 w-2 h-2 bg-white/80 rounded-full"></div>
              <div className="absolute bottom-0 left-0 right-0 h-4 bg-gradient-to-b from-green-500 to-green-600 rounded-t-full"></div>
            </div>
            <a href="/" className="text-xl font-semibold text-white">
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

          {/* Mobile Navigation - always visible at top */}
          <div className="flex md:hidden items-center space-x-3 text-sm">
            <Link href="/#features" className="text-white hover:text-blue-300 transition whitespace-nowrap">
              Features
            </Link>
            <Link href="/#solutions" className="text-white hover:text-blue-300 transition whitespace-nowrap">
              Solutions
            </Link>
            <Link href="/#pricing" className="text-white hover:text-blue-300 transition whitespace-nowrap">
              Pricing
            </Link>
            <Link href="/#about" className="text-white hover:text-blue-300 transition whitespace-nowrap">
              About
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}

