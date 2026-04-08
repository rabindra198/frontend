'use client';
// src/app/dashboard/page.tsx

import { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import StockTable from '@/components/StockTable';
import StockChart from '@/components/StockChart';
import { getAllStocks, getMarketSummary } from '@/services/api';
import { Stock, MarketSummary } from '@/types/stock';
import {
  TrendingUp, TrendingDown, Activity, DollarSign,
  Users, BarChart2, RefreshCw, ArrowUpRight, ArrowDownRight
} from 'lucide-react';

// Generate simple sparkline-style historical data for the index chart
function generateIndexHistory() {
  const data: { date: string; price: number }[] = [];
  let price = 2100;
  for (let i = 30; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    price += (Math.random() - 0.48) * 20;
    data.push({ date: d.toISOString().split('T')[0], price: parseFloat(price.toFixed(2)) });
  }
  return data;
}

function StatCard({
  title, value, sub, icon: Icon, positive, prefix = ''
}: {
  title: string; value: string; sub?: string; icon: React.ElementType;
  positive?: boolean; prefix?: string;
}) {
  return (
    <div className="card-glass rounded-xl p-5 flex items-start justify-between">
      <div>
        <p className="text-xs text-slate-500 font-mono tracking-wider mb-2">{title}</p>
        <p className="font-display text-2xl font-bold text-white">{prefix}{value}</p>
        {sub && (
          <p className={`text-xs font-mono mt-1 flex items-center gap-1
            ${positive === true ? 'text-accent-green' : positive === false ? 'text-accent-red' : 'text-slate-400'}`}>
            {positive === true && <ArrowUpRight size={12} />}
            {positive === false && <ArrowDownRight size={12} />}
            {sub}
          </p>
        )}
      </div>
      <div className="w-10 h-10 rounded-lg bg-accent-cyan/10 border border-accent-cyan/20 flex items-center justify-center">
        <Icon size={18} className="text-accent-cyan" />
      </div>
    </div>
  );
}

export default function DashboardPage() {
  const [stocks, setStocks] = useState<Stock[]>([]);
  const [summary, setSummary] = useState<MarketSummary | null>(null);
  const [loading, setLoading] = useState(true);
  const [indexHistory] = useState(generateIndexHistory());
  const [lastUpdated, setLastUpdated] = useState(new Date());

  const fetchData = async () => {
    setLoading(true);
    try {
      const [stockData, summaryData] = await Promise.all([getAllStocks(), getMarketSummary()]);
      setStocks(stockData);
      setSummary(summaryData);
      setLastUpdated(new Date());
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchData(); }, []);

  const topGainers = [...stocks].sort((a, b) => b.changePercent - a.changePercent).slice(0, 5);
  const topLosers = [...stocks].sort((a, b) => a.changePercent - b.changePercent).slice(0, 5);

  const formatCrore = (n: number) => (n / 10_000_000).toFixed(2) + ' Cr';

  return (
    <div className="min-h-screen grid-bg">
      <Navbar />
      <div className="pt-24 pb-12 px-4 max-w-7xl mx-auto page-enter">

        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="font-display text-4xl font-bold text-white">
              MARKET <span className="gradient-text-cyan">DASHBOARD</span>
            </h1>
            <p className="text-slate-400 text-sm mt-1 font-mono">
              Last updated: {lastUpdated.toLocaleTimeString()}
            </p>
          </div>
          <button
            onClick={fetchData}
            disabled={loading}
            className="flex items-center gap-2 px-4 py-2 rounded-lg border border-border-dim
                       hover:border-accent-cyan/40 text-slate-300 hover:text-white text-sm transition-all">
            <RefreshCw size={14} className={loading ? 'animate-spin text-accent-cyan' : ''} />
            Refresh
          </button>
        </div>

        {/* Stat cards */}
        {summary && (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <StatCard
              title="NEPSE INDEX"
              value={summary.nepseIndex.toFixed(2)}
              sub={`${summary.indexChange >= 0 ? '+' : ''}${summary.indexChange.toFixed(2)} (${summary.indexChangePercent.toFixed(2)}%)`}
              icon={Activity}
              positive={summary.indexChange >= 0}
            />
            <StatCard
              title="TOTAL TURNOVER"
              value={formatCrore(summary.totalTurnover)}
              icon={DollarSign}
            />
            <StatCard
              title="ADVANCERS / DECLINERS"
              value={`${summary.advancers} / ${summary.decliners}`}
              sub={`Unchanged: ${summary.unchanged}`}
              icon={BarChart2}
              positive={summary.advancers > summary.decliners}
            />
            <StatCard
              title="TOTAL VOLUME"
              value={(summary.totalVolume / 1_000_000).toFixed(2) + 'M'}
              icon={Users}
            />
          </div>
        )}

        {/* Index chart */}
        <div className="card-glass rounded-xl p-6 mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display text-xl font-bold text-white">NEPSE INDEX — 30 DAY TREND</h2>
            <span className="text-xs font-mono text-accent-cyan bg-accent-cyan/10 px-2 py-1 rounded border border-accent-cyan/20">
              LIVE
            </span>
          </div>
          <StockChart historicalData={indexHistory} symbol="NEPSE" height={260} />
        </div>

        {/* Gainers / Losers */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {/* Top Gainers */}
          <div className="card-glass rounded-xl p-5">
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp size={16} className="text-accent-green" />
              <h2 className="font-display text-lg font-bold text-white">TOP GAINERS</h2>
            </div>
            <div className="space-y-2">
              {topGainers.map((s) => (
                <div key={s.symbol} className="flex items-center justify-between py-2 border-b border-border-dim/40">
                  <div>
                    <p className="font-mono text-white text-sm">{s.symbol}</p>
                    <p className="text-xs text-slate-500">{s.sector}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-mono text-white text-sm">Rs. {s.ltp.toFixed(2)}</p>
                    <p className="text-accent-green text-xs font-mono">+{s.changePercent.toFixed(2)}%</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Top Losers */}
          <div className="card-glass rounded-xl p-5">
            <div className="flex items-center gap-2 mb-4">
              <TrendingDown size={16} className="text-accent-red" />
              <h2 className="font-display text-lg font-bold text-white">TOP LOSERS</h2>
            </div>
            <div className="space-y-2">
              {topLosers.map((s) => (
                <div key={s.symbol} className="flex items-center justify-between py-2 border-b border-border-dim/40">
                  <div>
                    <p className="font-mono font-bold text-white text-sm">{s.symbol}</p>
                    <p className="text-xs text-slate-500">{s.sector}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-mono text-white text-sm">Rs. {s.ltp.toFixed(2)}</p>
                    <p className="text-accent-red text-xs font-mono">{s.changePercent.toFixed(2)}%</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Live stock table */}
        <div className="card-glass rounded-xl p-6">
          <div className="flex items-center gap-2 mb-5">
            <div className="w-2 h-2 rounded-full bg-accent-green pulse-dot" />
            <h2 className="font-display text-xl font-bold text-white">LIVE MARKET DATA</h2>
          </div>
          {loading ? (
            <div className="flex items-center justify-center py-20 text-slate-500 font-mono text-sm">
              <RefreshCw size={16} className="animate-spin mr-2 text-accent-cyan" />
              Loading market data...
            </div>
          ) : (
            <StockTable stocks={stocks} />
          )}
        </div>
      </div>
    </div>
  );
}
