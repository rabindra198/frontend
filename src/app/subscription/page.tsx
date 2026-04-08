'use client';
// src/app/subscription/page.tsx

import Navbar from '@/components/Navbar';
import { Check, Zap, Star, Shield, Brain, BarChart2, PieChart, Lock } from 'lucide-react';
import Link from 'next/link';
import { useSession } from 'next-auth/react';

const FREE_FEATURES = [
  { icon: BarChart2, text: 'Live NEPSE market data' },
  { icon: BarChart2, text: 'Full stock table & search' },
  { icon: BarChart2, text: 'Sector filter & sorting' },
  { icon: BarChart2, text: 'Basic market summary' },
  { icon: BarChart2, text: '5 AI predictions / month' },
];

const PREMIUM_FEATURES = [
  { icon: Brain, text: 'Unlimited AI predictions' },
  { icon: BarChart2, text: 'Full prediction charts' },
  { icon: BarChart2, text: '30 & 90-day forecasts' },
  { icon: PieChart, text: 'Advanced analytics dashboard' },
  { icon: PieChart, text: 'Portfolio insights & tracking' },
  { icon: Star, text: 'Priority data updates' },
  { icon: Shield, text: 'Export data (CSV/PDF)' },
  { icon: Zap, text: 'Email price alerts' },
];

const FAQ = [
  {
    q: 'How accurate are the AI predictions?',
    a: 'Our models achieve 85–90% directional accuracy on average, trained on years of NEPSE data. Confidence scores are shown for each prediction.'
  },
  {
    q: 'Can I cancel anytime?',
    a: 'Yes. Cancel your premium subscription at any time from your profile. You keep premium access until the end of your billing period.'
  },
  {
    q: 'Is there a free trial?',
    a: 'The free plan includes 5 AI predictions per month. No credit card required to sign up.'
  },
  {
    q: 'What payment methods are accepted?',
    a: 'We accept eSewa, Khalti, and international credit/debit cards.'
  },
];

export default function SubscriptionPage() {
  const { data: session } = useSession();
  const plan = (session?.user as { subscriptionPlan?: string })?.subscriptionPlan ?? 'free';

  return (
    <div className="min-h-screen grid-bg">
      <Navbar />
      <div className="pt-24 pb-16 px-4 max-w-6xl mx-auto page-enter">

        {/* Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-accent-gold/30
                          bg-accent-gold/10 text-accent-gold text-xs font-mono mb-4">
            <Star size={12} />
            UPGRADE YOUR ANALYSIS
          </div>
          <h1 className="font-display text-5xl font-bold text-white">
            SIMPLE <span className="gradient-text-cyan">PRICING</span>
          </h1>
          <p className="text-slate-400 mt-3 max-w-xl mx-auto">
            Start free. Upgrade when you need the power of AI-driven insights.
          </p>
        </div>

        {/* Pricing cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto mb-16">

          {/* Free plan */}
          <div className={`card-glass rounded-2xl p-8 flex flex-col border transition-all
            ${plan === 'free' ? 'border-accent-cyan/40' : 'border-border-dim'}`}>
            <div className="mb-6">
              <div className="flex items-center justify-between mb-3">
                <span className="font-display text-xl font-bold text-white">FREE</span>
                {plan === 'free' && (
                  <span className="text-xs font-mono bg-accent-cyan/10 text-accent-cyan px-2 py-0.5 rounded border border-accent-cyan/30">
                    CURRENT PLAN
                  </span>
                )}
              </div>
              <div className="flex items-end gap-1 mb-2">
                <span className="font-display text-5xl font-bold text-white">Rs. 0</span>
                <span className="text-slate-400 text-sm mb-2">/month</span>
              </div>
              <p className="text-slate-400 text-sm">Perfect for getting started with NEPSE tracking.</p>
            </div>

            <ul className="space-y-3 mb-8 flex-1">
              {FREE_FEATURES.map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-center gap-3 text-sm text-slate-300">
                  <div className="w-5 h-5 rounded-full bg-accent-cyan/10 border border-accent-cyan/30
                                  flex items-center justify-center shrink-0">
                    <Check size={10} className="text-accent-cyan" />
                  </div>
                  {text}
                </li>
              ))}
              <li className="flex items-center gap-3 text-sm text-slate-600">
                <div className="w-5 h-5 rounded-full bg-slate-800 border border-slate-700
                                flex items-center justify-center shrink-0">
                  <Lock size={10} className="text-slate-600" />
                </div>
                Advanced analytics (locked)
              </li>
              <li className="flex items-center gap-3 text-sm text-slate-600">
                <div className="w-5 h-5 rounded-full bg-slate-800 border border-slate-700
                                flex items-center justify-center shrink-0">
                  <Lock size={10} className="text-slate-600" />
                </div>
                Portfolio tracking (locked)
              </li>
            </ul>

            <Link href={session ? '/dashboard' : '/signup'}
              className="w-full py-3 rounded-xl border border-border-dim text-slate-300 hover:text-white
                         hover:border-slate-500 text-center font-display font-bold tracking-wider
                         text-sm transition-all">
              {plan === 'free' ? 'CURRENT PLAN' : 'GET STARTED FREE'}
            </Link>
          </div>

          {/* Premium plan */}
          <div className={`relative rounded-2xl p-8 flex flex-col border transition-all overflow-hidden
            ${plan === 'premium'
              ? 'border-accent-gold/50 bg-gradient-to-b from-accent-gold/10 to-bg-card'
              : 'border-accent-cyan/40 bg-gradient-to-b from-accent-cyan/5 to-bg-card'}`}>

            {/* Glow */}
            <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-accent-cyan/10 blur-3xl pointer-events-none" />

            <div className="mb-6 relative">
              <div className="flex items-center justify-between mb-3">
                <span className="font-display text-xl font-bold text-white flex items-center gap-2">
                  <Zap size={18} className="text-accent-cyan" /> PREMIUM
                </span>
                {plan === 'premium' ? (
                  <span className="text-xs font-mono bg-accent-gold/20 text-accent-gold px-2 py-0.5 rounded border border-accent-gold/40">
                    ACTIVE
                  </span>
                ) : (
                  <span className="text-xs font-mono bg-accent-cyan/20 text-accent-cyan px-2 py-0.5 rounded border border-accent-cyan/40">
                    RECOMMENDED
                  </span>
                )}
              </div>
              <div className="flex items-end gap-1 mb-2">
                <span className="font-display text-5xl font-bold text-white">Rs. 499</span>
                <span className="text-slate-400 text-sm mb-2">/month</span>
              </div>
              <p className="text-slate-400 text-sm">Full AI-powered NEPSE analysis suite.</p>
            </div>

            <ul className="space-y-3 mb-8 flex-1">
              {PREMIUM_FEATURES.map(({ text }) => (
                <li key={text} className="flex items-center gap-3 text-sm text-slate-300">
                  <div className="w-5 h-5 rounded-full bg-accent-cyan/20 border border-accent-cyan/40
                                  flex items-center justify-center shrink-0">
                    <Check size={10} className="text-accent-cyan" />
                  </div>
                  {text}
                </li>
              ))}
            </ul>

            <button
              disabled={plan === 'premium'}
              className={`w-full py-3 rounded-xl font-display font-bold tracking-wider text-sm
                transition-all shadow-lg
                ${plan === 'premium'
                  ? 'bg-accent-gold/20 text-accent-gold border border-accent-gold/40 cursor-default'
                  : 'bg-accent-cyan text-bg-primary hover:bg-accent-cyan/90 shadow-accent-cyan/20'}`}>
              {plan === 'premium' ? 'ACTIVE SUBSCRIPTION' : 'UPGRADE NOW — Rs. 499/mo'}
            </button>
          </div>
        </div>

        {/* FAQ */}
        <div className="max-w-2xl mx-auto">
          <h2 className="font-display text-2xl font-bold text-white text-center mb-8">
            FREQUENTLY ASKED <span className="gradient-text-cyan">QUESTIONS</span>
          </h2>
          <div className="space-y-4">
            {FAQ.map(({ q, a }) => (
              <div key={q} className="card-glass rounded-xl p-5 border border-border-dim">
                <h3 className="font-display font-bold text-white mb-2">{q}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
