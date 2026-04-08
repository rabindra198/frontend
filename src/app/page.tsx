// src/app/page.tsx

import Link from 'next/link';
import Navbar from '@/components/Navbar';
import { TrendingUp, Brain, Shield, Zap, BarChart2, Globe } from 'lucide-react';

const features = [
  { icon: TrendingUp, title: 'Live NEPSE Data', desc: 'Real-time stock prices, volume, and market indices updated continuously.' },
  { icon: Brain, title: 'AI Predictions', desc: 'Advanced ML models trained on NEPSE data to forecast 30 & 90-day price trends.' },
  { icon: BarChart2, title: 'Interactive Charts', desc: 'Beautiful, interactive charts with historical and predicted data visualization.' },
  { icon: Shield, title: 'Sector Analysis', desc: 'Deep-dive into banking, hydropower, insurance and more with sector filters.' },
  { icon: Globe, title: 'Market Overview', desc: 'Full NEPSE market summary with gainers, losers, and turnover metrics.' },
  { icon: Zap, title: 'Portfolio Insights', desc: 'Premium analytics to track your portfolio performance against the market.' },
];

export default function HomePage() {
  return (
    <div className="min-h-screen gradient-bg">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-white opacity-20 pointer-events-none" />
        <div className="max-w-4xl mx-auto text-center relative">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-accent-cyan/30
                          bg-accent-cyan/10 text-accent-cyan text-xs font-mono mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-accent-cyan pulse-dot" />
            NEPSE LIVE · {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
          </div>

          <h1 className="font-display text-6xl md:text-7xl font-bold mb-6 leading-none">
            <span className="gradient-text-cyan text-glow-cyan">AI-POWERED</span>
            <br />
            <span className="text-white">NEPSE ANALYSIS</span>
          </h1>

          <p className="text-slate-400 text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
            Harness machine learning to predict Nepal Stock Exchange movements.
            Get 30 and 90-day forecasts, live market data, and professional-grade analytics.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/dashboard"
              className="px-8 py-4 rounded-lg bg-accent-cyan text-bg-primary font-display font-bold
                         text-lg tracking-wider hover:bg-accent-cyan/90 transition-all shadow-lg shadow-accent-cyan/20">
              OPEN DASHBOARD
            </Link>
            <Link href="/prediction"
              className="px-8 py-4 rounded-lg border border-accent-cyan/30 text-accent-cyan font-display
                         font-bold text-lg tracking-wider hover:bg-accent-cyan/10 transition-all">
              TRY AI PREDICTION
            </Link>
          </div>
        </div>
      </section>

      {/* Stats strip */}
      <section className="border-y border-border-dim bg-bg-secondary/50 py-8">
        <div className="max-w-5xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            { label: 'NEPSE Index', value: '2,284.31', change: '+12.4' },
            { label: 'Stocks Tracked', value: '220+', change: null },
            { label: 'AI Accuracy', value: '87.3%', change: null },
            { label: 'Predictions Today', value: '1,240', change: null },
          ].map(({ label, value, change }) => (
            <div key={label}>
              <p className="text-xs text-slate-500 font-mono mb-1">{label}</p>
              <p className="font-display text-2xl font-bold text-white">{value}</p>
              {change && <p className="text-accent-green text-xs font-mono">{change}</p>}
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-display text-4xl font-bold text-white mb-3">
              EVERYTHING YOU NEED TO <span className="gradient-text-cyan">TRADE SMARTER</span>
            </h2>
            <p className="text-slate-400">Built for Nepal's investors. Powered by AI.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {features.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="card-glass rounded-xl p-6 hover:border-accent-cyan/30 transition-all group">
                <div className="w-10 h-10 rounded-lg bg-accent-cyan/10 border border-accent-cyan/20
                                flex items-center justify-center mb-4 group-hover:bg-accent-cyan/20 transition-all">
                  <Icon size={20} className="text-accent-cyan" />
                </div>
                <h3 className="font-display text-lg text-white mb-2">{title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4">
        <div className="max-w-2xl mx-auto text-center card-glass rounded-2xl p-12 border-glow-cyan">
          <h2 className="font-display text-4xl font-bold text-white mb-4">
            START PREDICTING <span className="gradient-text-cyan">TODAY</span>
          </h2>
          <p className="text-slate-400 mb-8">Free account. No credit card required.</p>
          <Link href="/signup"
            className="inline-block px-10 py-4 rounded-lg bg-accent-cyan text-bg-primary font-display
                       font-bold text-lg tracking-wider hover:bg-accent-cyan/90 transition-all">
            GET STARTED FREE
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border-dim py-8 text-center text-slate-600 text-xs font-mono">
        © {new Date().getFullYear()} NEPSE VISION · AI-Powered Nepal Stock Analysis · Not financial advice
      </footer>
    </div>
  );
}
