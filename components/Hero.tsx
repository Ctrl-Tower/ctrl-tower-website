'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';

const frameworks = ['SOC 2', 'ISO 27001', 'HIPAA', 'GDPR', 'NIST', 'PCI DSS'];

export default function Hero() {
  const [currentFramework, setCurrentFramework] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentFramework((prev) => (prev + 1) % frameworks.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-gray-900 via-blue-950/20 to-gray-900 overflow-hidden">
      <div className="max-w-7xl mx-auto text-center relative z-10">
        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-6">
        Automates compliance for 🚨LOCAL TEST 123🚨
          <br />
          
          <AnimatePresence mode="wait">
            <motion.span
              key={currentFramework}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="block bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent"
            >
              {frameworks[currentFramework]}
            </motion.span>
          </AnimatePresence>
        </h1>
        
        <p className="text-xl sm:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
          AI-powered compliance automation that keeps your business certified,<br />
          audit-ready, and secure without a full security team.
        </p>
        
        <Link href="/contact" className="inline-block bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:from-blue-700 hover:to-indigo-700 transition shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40">
          Book a demo
        </Link>
      </div>
    </section>
  );
}

