'use client';

import { useState } from 'react';

const faqs = [
  {
    question: 'How does Ctrl Tower reduce hallucinations?',
    answer: 'We use RAG (Retrieval-Augmented Generation) grounded in real SOC 2 documentation and verified control databases. The model never answers ungrounded — all outputs cite supporting sources.',
  },
  {
    question: 'Does it actually modify my cloud setup?',
    answer: 'Only with explicit human approval. Our default "read-only" mode or "interactive" mode only suggests fixes and awaits manual confirmation.',
  },
  {
    question: 'Is my data safe?',
    answer: 'Yes — the entire agent runs within your internal environment. No customer data is sent to our servers.',
  },
  {
    question: 'Can it generate full audit evidence?',
    answer: 'Yes — it collects screenshots, logs, or config files as evidence and packages them into auditor-ready reports.',
  },
  {
    question: 'How is this different from Vanta or Drata?',
    answer: 'They identify what\'s wrong. Ctrl Tower identifies, recommends, and helps fix it — while maintaining traceability and human oversight.',
  },
  {
    question: 'Do I still need an auditor?',
    answer: 'Yes — Ctrl Tower helps prepare everything for auditor sign-off, but does not replace third-party certification.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-blue-950 via-purple-900 to-blue-950">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl sm:text-5xl font-bold text-center text-white mb-12">
          Frequently asked questions
        </h2>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-gray-900/80 backdrop-blur-sm border border-gray-700/50 rounded-lg overflow-hidden hover:shadow-lg transition"
            >
              <button
                className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-blue-950/20 transition"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <span className="font-semibold text-white">
                  {faq.question}
                </span>
                <svg
                  className={`w-5 h-5 text-blue-400 transition-transform ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {openIndex === index && (
                <div className="px-6 py-4 bg-gradient-to-br from-blue-950/20 to-gray-900 text-gray-400">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

