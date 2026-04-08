'use client';
// src/components/StockChart.tsx

import {
  Chart as ChartJS,
  CategoryScale, LinearScale, PointElement,
  LineElement, Title, Tooltip, Legend, Filler
} from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler);

interface DataPoint { date: string; price: number }

interface StockChartProps {
  historicalData: DataPoint[];
  predictedData?: DataPoint[];
  symbol: string;
  height?: number;
}

export default function StockChart({ historicalData, predictedData, symbol, height = 300 }: StockChartProps) {
  const allHistoricalLabels = historicalData.map(d => d.date);
  const predictedLabels = predictedData?.map(d => d.date) ?? [];
  const allLabels = [...allHistoricalLabels, ...predictedLabels];

  const historicalPrices = historicalData.map(d => d.price);
  const predictedPrices = predictedData?.map(d => d.price) ?? [];

  // For the predicted dataset, pad with null for historical portion
  const predictedWithNull = predictedData
    ? [...Array(historicalData.length).fill(null), ...predictedPrices]
    : [];

  const data = {
    labels: allLabels,
    datasets: [
      {
        label: `${symbol} Historical`,
        data: historicalPrices,
        borderColor: '#00d4ff',
        backgroundColor: 'rgba(0,212,255,0.08)',
        borderWidth: 2,
        pointRadius: 0,
        pointHoverRadius: 4,
        fill: true,
        tension: 0.4,
      },
      ...(predictedData ? [{
        label: `${symbol} Predicted`,
        data: predictedWithNull,
        borderColor: '#00ff88',
        backgroundColor: 'rgba(0,255,136,0.05)',
        borderWidth: 2,
        borderDash: [6, 3],
        pointRadius: 0,
        pointHoverRadius: 4,
        fill: true,
        tension: 0.4,
      }] : []),
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    interaction: { mode: 'index' as const, intersect: false },
    plugins: {
      legend: {
        display: true,
        labels: {
          color: '#94a3b8',
          font: { family: "'Share Tech Mono'", size: 11 },
          boxWidth: 20,
          usePointStyle: true,
        },
      },
      tooltip: {
        backgroundColor: 'rgba(13,18,36,0.95)',
        borderColor: 'rgba(0,212,255,0.3)',
        borderWidth: 1,
        titleColor: '#00d4ff',
        bodyColor: '#e2e8f0',
        titleFont: { family: "'Share Tech Mono'", size: 11 },
        bodyFont: { family: "'Share Tech Mono'", size: 12 },
        padding: 12,
        callbacks: {
          label: (ctx: { dataset: { label: string }; parsed: { y: number } }) =>
            `${ctx.dataset.label}: Rs. ${ctx.parsed.y?.toFixed(2) ?? '--'}`,
        },
      },
    },
    scales: {
      x: {
        grid: { color: 'rgba(30,45,69,0.5)', drawTicks: false },
        ticks: {
          color: '#475569',
          font: { family: "'Share Tech Mono'", size: 10 },
          maxTicksLimit: 8,
          maxRotation: 0,
        },
        border: { color: 'rgba(30,45,69,0.5)' },
      },
      y: {
        grid: { color: 'rgba(30,45,69,0.5)', drawTicks: false },
        ticks: {
          color: '#475569',
          font: { family: "'Share Tech Mono'", size: 10 },
          callback: (v: string | number) => `Rs.${Number(v).toFixed(0)}`,
        },
        border: { color: 'rgba(30,45,69,0.5)' },
      },
    },
  };

  return (
    <div style={{ height }}>
      <Line data={data} options={options} />
    </div>
  );
}
