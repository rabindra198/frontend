'use client';
// src/components/StockTable.tsx

import { Stock } from '@/types/stock';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface StockTableProps {
  stocks: Stock[];
  compact?: boolean;
  onRowClick?: (stock: Stock) => void;
}

export default function StockTable({ stocks, compact = false, onRowClick }: StockTableProps) {
  const formatNum = (n: number) =>
    n >= 1_000_000
      ? (n / 1_000_000).toFixed(2) + 'M'
      : n >= 1_000
      ? (n / 1_000).toFixed(1) + 'K'
      : n.toFixed(0);

  return (
    <div className="overflow-x-auto rounded-xl border border-border-dim">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-border-dim bg-bg-secondary">
            <th className="text-left px-4 py-3 text-slate-400 font-medium font-mono text-xs tracking-wider">SYMBOL</th>
            {!compact && <th className="text-left px-4 py-3 text-slate-400 font-medium font-mono text-xs tracking-wider hidden md:table-cell">NAME</th>}
            <th className="text-right px-4 py-3 text-slate-400 font-medium font-mono text-xs tracking-wider">LTP</th>
            <th className="text-right px-4 py-3 text-slate-400 font-medium font-mono text-xs tracking-wider">CHANGE</th>
            <th className="text-right px-4 py-3 text-slate-400 font-medium font-mono text-xs tracking-wider hidden sm:table-cell">VOLUME</th>
            {!compact && <th className="text-left px-4 py-3 text-slate-400 font-medium font-mono text-xs tracking-wider hidden lg:table-cell">SECTOR</th>}
          </tr>
        </thead>
        <tbody>
          {stocks.map((stock, i) => {
            const isPositive = stock.change > 0;
            const isNegative = stock.change < 0;
            return (
              <tr
                key={stock.symbol}
                onClick={() => onRowClick?.(stock)}
                className={`border-b border-border-dim/50 transition-all
                  ${onRowClick ? 'cursor-pointer hover:bg-accent-cyan/5' : ''}
                  ${i % 2 === 0 ? 'bg-transparent' : 'bg-white/[0.01]'}`}
              >
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <div className={`w-1 h-6 rounded-full ${isPositive ? 'bg-accent-green' : isNegative ? 'bg-accent-red' : 'bg-slate-600'}`} />
                    <span className="font-mono font-bold text-white">{stock.symbol}</span>
                  </div>
                </td>
                {!compact && (
                  <td className="px-4 py-3 text-slate-400 hidden md:table-cell max-w-32 truncate">
                    {stock.name}
                  </td>
                )}
                <td className="px-4 py-3 text-right font-mono font-semibold text-white">
                  Rs. {stock.ltp.toFixed(2)}
                </td>
                <td className="px-4 py-3 text-right">
                  <div className={`flex items-center justify-end gap-1 font-mono text-xs
                    ${isPositive ? 'text-accent-green' : isNegative ? 'text-accent-red' : 'text-slate-400'}`}>
                    {isPositive ? <TrendingUp size={12} /> : isNegative ? <TrendingDown size={12} /> : <Minus size={12} />}
                    <span>{isPositive ? '+' : ''}{stock.change.toFixed(2)}</span>
                    <span className="opacity-70">({isPositive ? '+' : ''}{stock.changePercent.toFixed(2)}%)</span>
                  </div>
                </td>
                <td className="px-4 py-3 text-right font-mono text-slate-400 hidden sm:table-cell">
                  {formatNum(stock.volume)}
                </td>
                {!compact && (
                  <td className="px-4 py-3 hidden lg:table-cell">
                    <span className="px-2 py-0.5 rounded text-xs bg-accent-cyan/10 text-accent-cyan border border-accent-cyan/20">
                      {stock.sector}
                    </span>
                  </td>
                )}
              </tr>
            );
          })}
        </tbody>
      </table>
      {stocks.length === 0 && (
        <div className="text-center py-16 text-slate-500">
          <p className="font-mono text-sm">No stocks found</p>
        </div>
      )}
    </div>
  );
}
