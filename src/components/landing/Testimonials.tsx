'use client';

import { Star, Quote } from 'lucide-react';
import GlassCard from '@/components/ui/GlassCard';

const testimonials = [
  {
    name: 'Ahmed Khan',
    role: 'VIP Investor',
    content: 'EarnPK has completely changed my financial situation. The daily returns are consistent and the platform is incredibly easy to use.',
    rating: 5,
  },
  {
    name: 'Sarah Ahmed',
    role: 'Gold Investor',
    content: 'I was skeptical at first, but after seeing consistent daily payouts for weeks, I increased my investment. The support team is amazing.',
    rating: 5,
  },
  {
    name: 'Muhammad Ali',
    role: 'Silver Investor',
    content: 'The best investment platform I have ever used. Transparent, secure, and the profits are unreal. Highly recommend to everyone.',
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            What Our <span className="text-gradient">Investors Say</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Hear from our community of successful investors who trust EarnPK with their investments.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <GlassCard key={index}>
              <Quote className="w-8 h-8 text-purple-500/30 mb-4" />
              <p className="text-gray-300 text-sm mb-6 leading-relaxed">{testimonial.content}</p>
              <div className="flex items-center space-x-1 mb-3">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-yellow-500 text-yellow-500" />
                ))}
              </div>
              <div>
                <p className="text-white font-semibold text-sm">{testimonial.name}</p>
                <p className="text-gray-500 text-xs">{testimonial.role}</p>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
