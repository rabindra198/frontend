'use client';
// src/app/market/page.tsx

import { useState, useEffect, useMemo } from 'react';
import Navbar from '@/components/Navbar';
import StockTable from '@/components/StockTable';
import { getAllStocks } from '@/services/api';
import { Stock, Sector } from '@/types/stock';
import { Search, Filter, RefreshCw, TrendingUp, TrendingDown } from 'lucide-react';

const SECTORS: Sector[] = [
  'All', 'Banking', 'Development Bank', 'Finance',
  'Insurance', 'Microfinance', 'Hydropower', 'Manufacturing', 'Hotels', 'Others'
];

export default function MarketPage() {
  const [stocks, setStocks] = useState<Stock[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [sector, setSector] = useState<Sector>('All');
  const [sortBy, setSortBy] = useState<'default' | 'gainers' | 'losers' | 'volume'>('default');

  useEffect(() => {
    getAllStocks().then(data => { setStocks(data); setLoading(false); });
  }, []);

  const filtered = useMemo(() => {
    let list = [...stocks];
    if (search) list = list.filter(s =>
      s.symbol.toLowerCase().includes(search.toLowerCase()) ||
      s.name.toLowerCase().includes(search.toLowerCase())
    );
    if (sector !== 'All') list = list.filter(s => s.sector === sector);
    if (sortBy === 'gainers') list.sort((a, b) => b.changePercent - a.changePercent);
    if (sortBy === 'losers') list.sort((a, b) => a.changePercent - b.changePercent);
    if (sortBy === 'volume') list.sort((a, b) => b.volume - a.volume);
    return list;
  }, [stocks, search, sector, sortBy]);

  const totalAdvancers = stocks.filter(s => s.change > 0).length;
  const totalDecliners = stocks.filter(s => s.change < 0).length;

  return (
    <div className="min-h-screen grid-bg">
      <Navbar />
      <div className="pt-24 pb-12 px-4 max-w-7xl mx-auto page-enter">

        {/* Header */}
        <div className="mb-8">
          <h1 className="font-display text-4xl font-bold text-white">
            NEPSE <span className="gradient-text-cyan">MARKET</span>
          </h1>
          <p className="text-slate-400 text-sm mt-1">All listed stocks on Nepal Stock Exchange</p>
        </div>

        {/* Quick stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          {[
            { label: 'Total Listed', value: stocks.length, color: 'text-white' },
            { label: 'Advancers', value: totalAdvancers, color: 'text-accent-green' },
            { label: 'Decliners', value: totalDecliners, color: 'text-accent-red' },
            { label: 'Showing', value: filtered.length, color: 'text-accent-cyan' },
          ].map(({ label, value, color }) => (
            <div key={label} className="card-glass rounded-xl p-4 text-center">
              <p className="text-xs text-slate-500 font-mono mb-1">{label}</p>
              <p className={`font-display text-2xl font-bold ${color}`}>{value}</p>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className="card-glass rounded-xl p-5 mb-6">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search */}
            <div className="relative flex-1">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
              <input
                type="text"
                placeholder="Search symbol or company..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="w-full bg-bg-elevated border border-border-dim rounded-lg pl-10 pr-4 py-2.5
                           text-sm text-white placeholder-slate-600 focus:border-accent-cyan/50 transition-all font-mono"
              />
            </div>

            {/* Sort buttons */}
            <div className="flex gap-2">
              {([
                { key: 'default', label: 'Default' },
                { key: 'gainers', label: '↑ Gainers', icon: TrendingUp },
                { key: 'losers', label: '↓ Losers', icon: TrendingDown },
                { key: 'volume', label: 'Volume' },
              ] as const).map(({ key, label }) => (
                <button
                  key={key}
                  onClick={() => setSortBy(key)}
                  className={`px-3 py-2 rounded-lg text-xs font-mono transition-all whitespace-nowrap
                    ${sortBy === key
                      ? 'bg-accent-cyan/20 text-accent-cyan border border-accent-cyan/40'
                      : 'border border-border-dim text-slate-400 hover:text-white hover:border-slate-500'}`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Sector filter */}
          <div className="flex gap-2 mt-4 flex-wrap">
            <Filter size={14} className="text-slate-500 mt-1.5 shrink-0" />
            {SECTORS.map(s => (
              <button
                key={s}
                onClick={() => setSector(s)}
                className={`px-3 py-1 rounded-full text-xs font-mono transition-all
                  ${sector === s
                    ? 'bg-accent-cyan text-bg-primary font-bold'
                    : 'border border-border-dim text-slate-400 hover:text-white hover:border-slate-500'}`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        {/* Table */}
        <div className="card-glass rounded-xl p-0 overflow-hidden">
          {loading ? (
            <div className="flex items-center justify-center py-20 text-slate-500 font-mono text-sm">
              <RefreshCw size={16} className="animate-spin mr-2 text-accent-cyan" />
              Loading all NEPSE stocks...
            </div>
          ) : (
            <StockTable stocks={filtered} />
          )}
        </div>
      </div>
    </div>
  );
}
