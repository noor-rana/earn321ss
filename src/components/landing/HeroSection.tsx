'use client';

import Link from 'next/link';
import { ArrowRight, Shield, TrendingUp, Zap } from 'lucide-react';
import Button from '@/components/ui/Button';

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-green-500/8 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center space-x-2 glass-card rounded-full px-4 py-1.5 text-sm">
              <Zap className="w-4 h-4 text-green-400" />
              <span className="text-gray-400">Trusted by <span className="text-white font-semibold">10,000+</span> investors worldwide</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
              <span className="text-white">Invest Smart.</span>
              <br />
              <span className="text-gradient">Earn Daily.</span>
            </h1>

            <p className="text-lg text-gray-400 max-w-lg">
              Experience the future of automated investing with guaranteed daily returns.
              Start earning from just $10 with our premium investment plans.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link href="/register">
                <Button size="lg" className="group">
                  Start Investing
                  <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link href="#plans">
                <Button variant="outline" size="lg">
                  View Plans
                </Button>
              </Link>
            </div>

            <div className="flex items-center space-x-8 pt-4">
              <div className="flex items-center space-x-2">
                <Shield className="w-5 h-5 text-green-400" />
                <span className="text-sm text-gray-500">Secure Platform</span>
              </div>
              <div className="flex items-center space-x-2">
                <TrendingUp className="w-5 h-5 text-green-400" />
                <span className="text-sm text-gray-500">Daily Returns</span>
              </div>
            </div>
          </div>

          <div className="hidden lg:flex justify-center">
            <div className="relative">
              <div className="w-80 h-80 bg-gradient-to-br from-purple-500/20 to-green-500/20 rounded-full blur-3xl absolute -top-10 -left-10" />
              <div className="glass-card rounded-3xl p-8 relative">
                <div className="text-center space-y-4">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-purple-500 to-green-400 rounded-2xl">
                    <TrendingUp className="w-8 h-8 text-white" />
                  </div>
                  <p className="text-gray-400">Today&apos;s Earnings</p>
                  <p className="text-4xl font-bold text-white">$12,458</p>
                  <div className="flex items-center justify-center space-x-2 text-green-400">
                    <TrendingUp className="w-4 h-4" />
                    <span className="text-sm">+15.3% from yesterday</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
