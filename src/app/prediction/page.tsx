'use client';
// src/app/prediction/page.tsx

import { useState } from 'react';
import Navbar from '@/components/Navbar';
import StockChart from '@/components/StockChart';
import { getPrediction } from '@/services/api';
import { PredictionResult } from '@/types/stock';
import {
  Brain, Search, TrendingUp, TrendingDown, AlertCircle,
  Loader2, Target, Calendar, BarChart2, Zap
} from 'lucide-react';

const POPULAR_SYMBOLS = ['NABIL', 'NICA', 'UPPER', 'NLG', 'GBIME', 'CHCL', 'SANIMA', 'SCB'];

function ConfidenceMeter({ value }: { value: number }) {
  const color = value >= 80 ? '#00ff88' : value >= 65 ? '#f5c518' : '#ff3b6e';
  return (
    <div>
      <div className="flex justify-between text-xs font-mono mb-1.5">
        <span className="text-slate-400">AI Confidence</span>
        <span style={{ color }}>{value.toFixed(1)}%</span>
      </div>
      <div className="h-2 bg-bg-elevated rounded-full overflow-hidden border border-border-dim">
        <div
          className="h-full rounded-full transition-all duration-1000"
          style={{ width: `${value}%`, backgroundColor: color, boxShadow: `0 0 8px ${color}40` }}
        />
      </div>
    </div>
  );
}

function PriceCard({
  label, icon: Icon, current, predicted, days
}: {
  label: string; icon: React.ElementType;
  current: number; predicted: number; days: number;
}) {
  const change = predicted - current;
  const pct = (change / current) * 100;
  const isPositive = change >= 0;
  return (
    <div className="card-glass rounded-xl p-5 border border-border-dim hover:border-accent-cyan/30 transition-all">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-8 h-8 rounded-lg bg-accent-cyan/10 border border-accent-cyan/20 flex items-center justify-center">
          <Icon size={16} className="text-accent-cyan" />
        </div>
        <span className="font-display font-bold text-white">{label}</span>
      </div>
      <p className="text-xs text-slate-500 font-mono mb-1">Predicted price in {days} days</p>
      <p className="font-mono text-2xl font-bold text-white mb-2">Rs. {predicted.toFixed(2)}</p>
      <div className={`flex items-center gap-1 text-sm font-mono ${isPositive ? 'text-accent-green' : 'text-accent-red'}`}>
        {isPositive ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
        <span>{isPositive ? '+' : ''}{change.toFixed(2)} ({isPositive ? '+' : ''}{pct.toFixed(2)}%)</span>
      </div>
    </div>
  );
}

export default function PredictionPage() {
  const [symbol, setSymbol] = useState('');
  const [result, setResult] = useState<PredictionResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handlePredict = async (sym?: string) => {
    const target = (sym ?? symbol).trim().toUpperCase();
    if (!target) { setError('Please enter a stock symbol.'); return; }
    setLoading(true);
    setError('');
    setResult(null);
    try {
      const data = await getPrediction(target);
      setResult(data);
      setSymbol(target);
    } catch {
      setError('Failed to get prediction. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Combine historical + predicted for chart
  const allHistorical = result
    ? result.historicalData
    : [];
  const allPredicted = result ? result.predictedData : undefined;

  return (
    <div className="min-h-screen grid-bg">
      <Navbar />
      <div className="pt-24 pb-12 px-4 max-w-6xl mx-auto page-enter">

        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-accent-cyan/30
                          bg-accent-cyan/10 text-accent-cyan text-xs font-mono mb-4">
            <Brain size={12} />
            AI-POWERED PREDICTION ENGINE
          </div>
          <h1 className="font-display text-5xl font-bold text-white">
            STOCK <span className="gradient-text-cyan">PREDICTION</span>
          </h1>
          <p className="text-slate-400 mt-3 max-w-xl mx-auto">
            Enter any NEPSE stock symbol to get AI-powered 30 and 90-day price predictions.
          </p>
        </div>

        {/* Search box */}
        <div className="card-glass rounded-2xl p-6 mb-6 border-glow-cyan">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
              <input
                type="text"
                placeholder="Enter stock symbol (e.g. NABIL, UPPER, NLG)"
                value={symbol}
                onChange={e => setSymbol(e.target.value.toUpperCase())}
                onKeyDown={e => e.key === 'Enter' && handlePredict()}
                className="w-full bg-bg-elevated border border-border-dim rounded-xl pl-10 pr-4 py-3
                           text-white placeholder-slate-600 font-mono text-sm
                           focus:border-accent-cyan/50 transition-all"
              />
            </div>
            <button
              onClick={() => handlePredict()}
              disabled={loading}
              className="px-8 py-3 rounded-xl bg-accent-cyan text-bg-primary font-display font-bold
                         tracking-wider hover:bg-accent-cyan/90 disabled:opacity-50 transition-all
                         flex items-center gap-2 whitespace-nowrap">
              {loading ? <Loader2 size={16} className="animate-spin" /> : <Zap size={16} />}
              {loading ? 'PREDICTING...' : 'PREDICT'}
            </button>
          </div>

          {/* Popular symbols */}
          <div className="flex items-center gap-2 mt-4 flex-wrap">
            <span className="text-xs text-slate-500 font-mono">Popular:</span>
            {POPULAR_SYMBOLS.map(sym => (
              <button
                key={sym}
                onClick={() => { setSymbol(sym); handlePredict(sym); }}
                className="px-2.5 py-1 rounded text-xs font-mono border border-border-dim
                           text-slate-400 hover:text-accent-cyan hover:border-accent-cyan/40 transition-all">
                {sym}
              </button>
            ))}
          </div>

          {error && (
            <div className="flex items-center gap-2 mt-4 p-3 rounded-lg bg-accent-red/10
                            border border-accent-red/30 text-accent-red text-sm">
              <AlertCircle size={14} />
              {error}
            </div>
          )}
        </div>

        {/* Loading skeleton */}
        {loading && (
          <div className="card-glass rounded-2xl p-8 text-center">
            <div className="flex flex-col items-center gap-4">
              <div className="relative">
                <div className="w-16 h-16 rounded-full border-2 border-accent-cyan/20 flex items-center justify-center">
                  <Brain size={28} className="text-accent-cyan animate-pulse" />
                </div>
                <div className="absolute inset-0 rounded-full border-2 border-accent-cyan/50 border-t-transparent animate-spin" />
              </div>
              <div>
                <p className="font-display text-xl font-bold text-white">AI MODEL RUNNING</p>
                <p className="text-slate-400 text-sm font-mono mt-1">Analyzing historical patterns for {symbol}...</p>
              </div>
              <div className="flex gap-1">
                {[0, 1, 2].map(i => (
                  <div key={i} className="w-2 h-2 rounded-full bg-accent-cyan animate-bounce"
                    style={{ animationDelay: `${i * 0.15}s` }} />
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Results */}
        {result && !loading && (
          <div className="space-y-6 page-enter">
            {/* Symbol header */}
            <div className="card-glass rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-3">
                  <h2 className="font-display text-3xl font-bold text-white">{result.symbol}</h2>
                  <span className={`px-3 py-1 rounded-full text-sm font-mono font-bold border
                    ${result.trend === 'bullish'
                      ? 'bg-accent-green/10 text-accent-green border-accent-green/30'
                      : 'bg-accent-red/10 text-accent-red border-accent-red/30'}`}>
                    {result.trend === 'bullish' ? '▲ BULLISH' : '▼ BEARISH'}
                  </span>
                </div>
                <p className="text-slate-400 font-mono text-sm mt-1">
                  Current Price: <span className="text-white font-bold">Rs. {result.currentPrice.toFixed(2)}</span>
                </p>
              </div>
              <ConfidenceMeter value={result.confidence} />
            </div>

            {/* Prediction cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <PriceCard
                label="30-DAY PREDICTION"
                icon={Target}
                current={result.currentPrice}
                predicted={result.prediction30Day}
                days={30}
              />
              <PriceCard
                label="90-DAY PREDICTION"
                icon={Calendar}
                current={result.currentPrice}
                predicted={result.prediction90Day}
                days={90}
              />
            </div>

            {/* Chart */}
            <div className="card-glass rounded-xl p-6">
              <div className="flex items-center gap-2 mb-1">
                <BarChart2 size={16} className="text-accent-cyan" />
                <h3 className="font-display text-lg font-bold text-white">PRICE TREND & PREDICTION CHART</h3>
              </div>
              <p className="text-xs text-slate-500 font-mono mb-5">
                <span className="text-accent-cyan">━━</span> Historical &nbsp;
                <span className="text-accent-green">╌╌</span> Predicted
              </p>
              <StockChart
                historicalData={allHistorical}
                predictedData={allPredicted}
                symbol={result.symbol}
                height={340}
              />
            </div>

            {/* Disclaimer */}
            <div className="flex items-start gap-2 p-4 rounded-xl bg-accent-gold/5 border border-accent-gold/20">
              <AlertCircle size={14} className="text-accent-gold mt-0.5 shrink-0" />
              <p className="text-xs text-slate-400 leading-relaxed">
                <span className="text-accent-gold font-semibold">Disclaimer:</span> AI predictions are for
                informational purposes only and should not be considered financial advice. Past performance
                does not guarantee future results. Always do your own research before investing.
              </p>
            </div>
          </div>
        )}

        {/* Empty state */}
        {!result && !loading && (
          <div className="card-glass rounded-2xl p-16 text-center">
            <Brain size={48} className="text-slate-700 mx-auto mb-4" />
            <p className="font-display text-xl text-slate-500">Enter a stock symbol above to get AI predictions</p>
            <p className="text-slate-600 text-sm mt-2 font-mono">Try NABIL, UPPER, NLG, or CHCL</p>
          </div>
        )}
      </div>
    </div>
  );
}
