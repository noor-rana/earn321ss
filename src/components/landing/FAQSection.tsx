'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';

const faqs = [
  {
    question: 'What is EarnPK?',
    answer: 'EarnPK is a premium automated investment platform that provides guaranteed daily returns on your cryptocurrency investments. We offer multiple investment plans with fixed daily profits.',
  },
  {
    question: 'How do I start investing?',
    answer: 'Simply create an account, make a deposit using USDT or BNB, choose your preferred investment plan, and start earning daily profits immediately.',
  },
  {
    question: 'What cryptocurrencies do you accept?',
    answer: 'We accept USDT (TRC20), USDT (BEP20), and BNB. Our wallet addresses are provided after you create a deposit request.',
  },
  {
    question: 'How are daily profits calculated?',
    answer: 'Daily profits are calculated based on your investment plan. Each plan has a fixed daily profit percentage that is credited to your account every 24 hours.',
  },
  {
    question: 'When can I withdraw my earnings?',
    answer: 'You can withdraw your earnings at any time. Withdrawals are processed within 24 hours after admin approval.',
  },
  {
    question: 'Is my investment secure?',
    answer: 'Yes, we use industry-standard security measures including encrypted data storage, secure authentication, and regular security audits to protect your investments.',
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="py-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Frequently Asked <span className="text-gradient">Questions</span>
          </h2>
          <p className="text-gray-400">
            Got questions? We have answers. If you can&apos;t find what you&apos;re looking for, feel free to contact our support team.
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="glass-card rounded-2xl overflow-hidden transition-all duration-300"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between p-5 text-left"
              >
                <span className="text-white font-medium pr-4">{faq.question}</span>
                <ChevronDown
                  className={cn(
                    'w-5 h-5 text-gray-500 transition-transform duration-300 flex-shrink-0',
                    openIndex === index && 'rotate-180'
                  )}
                />
              </button>
              <div
                className={cn(
                  'overflow-hidden transition-all duration-300',
                  openIndex === index ? 'max-h-48 pb-5 px-5' : 'max-h-0'
                )}
              >
                <p className="text-gray-400 text-sm leading-relaxed">{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
