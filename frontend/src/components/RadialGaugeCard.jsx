import React from 'react';
import {
  ResponsiveContainer,
  RadialBarChart,
  RadialBar,
  PolarAngleAxis,
  Tooltip
} from 'recharts';
import { Gauge, AlertTriangle, ShieldAlert, ArrowUpRight, ArrowDownRight } from 'lucide-react';

export const RadialGaugeCard = ({
  totalIncome = 0,
  totalExpense = 0,
  savings = 0,
  savingsRate = 0,
  comparison = {}
}) => {
  const isNegative = savings < 0;
  const expenseRatio = totalIncome > 0 ? Math.min(100, Math.round((totalExpense / totalIncome) * 100)) : (totalExpense > 0 ? 100 : 0);
  const clampedSavingsRate = Math.max(0, Math.min(100, savingsRate));

  // Data for Recharts Radial Bar Chart: Purple and White
  const gaugeData = [
    { name: 'Expense Ratio', value: expenseRatio, fill: '#9333ea' },
    { name: 'Savings Rate', value: clampedSavingsRate, fill: isNegative ? '#fb7185' : '#ffffff' },
  ];

  const formatCurrency = (val) =>
    new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(val || 0);

  return (
    <div className={`glass-card rounded-2xl p-6 border transition-all relative overflow-hidden ${
      isNegative ? 'border-rose-500/50 bg-[#280e22]/50 shadow-lg shadow-purple-950/40' : 'border-purple-500/30'
    }`}>
      {/* Background Glow */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-[90px] pointer-events-none" />

      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-purple-500/20 border border-purple-400/40 text-white">
            <Gauge className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-white">Financial Health Pulse</h4>
            <p className="text-xs text-purple-200/80">Dynamic Recharts gauge analytics</p>
          </div>
        </div>

        {/* Negative Savings Badge */}
        {isNegative ? (
          <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-500/20 text-rose-200 border border-rose-400/40 text-xs font-mono font-bold animate-pulse">
            <AlertTriangle className="w-3.5 h-3.5 text-rose-400" />
            <span>CRITICAL DEFICIT</span>
          </div>
        ) : (
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/15 text-white border border-white/30 text-xs font-mono font-bold">
            <span>Status: Healthy Surplus</span>
          </div>
        )}
      </div>

      {/* Negative Savings Banner */}
      {isNegative && (
        <div className="mb-5 p-3.5 rounded-xl bg-rose-500/20 border border-rose-400/40 text-white text-xs flex items-start gap-3 shadow-inner">
          <ShieldAlert className="w-5 h-5 text-rose-300 shrink-0 mt-0.5" />
          <div>
            <span className="font-bold text-rose-200 block mb-0.5">Negative Savings Detected!</span>
            You spent <span className="font-mono font-bold text-white">{formatCurrency(totalExpense)}</span> which exceeds your income of <span className="font-mono font-bold text-white">{formatCurrency(totalIncome)}</span> by <span className="font-mono font-bold text-rose-300">{formatCurrency(Math.abs(savings))}</span>. Consider trimming non-essential expenses.
          </div>
        </div>
      )}

      {/* Main Recharts Visualizer Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
        {/* Radial Bar Gauge */}
        <div className="h-48 relative flex items-center justify-center">
          <ResponsiveContainer width="100%" height="100%">
            <RadialBarChart
              cx="50%"
              cy="50%"
              innerRadius="55%"
              outerRadius="95%"
              barSize={12}
              data={gaugeData}
              startAngle={180}
              endAngle={0}
            >
              <PolarAngleAxis type="number" domain={[0, 100]} angleAxisId={0} tick={false} />
              <RadialBar
                background={{ fill: '#1b0d36' }}
                clockWise
                dataKey="value"
                cornerRadius={10}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#160a2e',
                  borderColor: '#a855f7',
                  borderRadius: '12px',
                  color: '#ffffff',
                  fontSize: '12px',
                  fontFamily: 'monospace',
                }}
              />
            </RadialBarChart>
          </ResponsiveContainer>

          {/* Center Overlay Metric */}
          <div className="absolute bottom-6 text-center">
            <span className="text-3xl font-black font-mono text-white">
              {savingsRate}%
            </span>
            <p className="text-[11px] text-purple-200 font-mono">Retained Savings</p>
          </div>
        </div>

        {/* Period-Over-Period Comparison Cards */}
        <div className="space-y-3">
          <div className="p-3 rounded-xl bg-[#160a2e]/90 border border-purple-500/30 flex items-center justify-between">
            <div>
              <span className="text-[11px] text-purple-300 block font-mono">Expense Ratio</span>
              <span className="text-sm font-bold text-purple-200 font-mono">{expenseRatio}% of income</span>
            </div>
            <div className="flex items-center gap-1 text-xs font-mono font-bold px-2 py-1 rounded-lg bg-purple-500/20 text-white border border-purple-400/30">
              {comparison.expenseGrowth >= 0 ? (
                <>
                  <ArrowUpRight className="w-3.5 h-3.5 text-purple-300" /> +{comparison.expenseGrowth}% MoM
                </>
              ) : (
                <>
                  <ArrowDownRight className="w-3.5 h-3.5 text-white" /> {comparison.expenseGrowth}% MoM
                </>
              )}
            </div>
          </div>

          <div className="p-3 rounded-xl bg-[#160a2e]/90 border border-purple-500/30 flex items-center justify-between">
            <div>
              <span className="text-[11px] text-purple-300 block font-mono">Income Growth</span>
              <span className="text-sm font-black text-white font-mono">{formatCurrency(totalIncome)}</span>
            </div>
            <div className="flex items-center gap-1 text-xs font-mono font-bold px-2 py-1 rounded-lg border bg-white/15 text-white border-white/30">
              {(comparison.incomeGrowth || 0) >= 0 ? (
                <>
                  <ArrowUpRight className="w-3.5 h-3.5 text-white" /> +{comparison.incomeGrowth || 0}% MoM
                </>
              ) : (
                <>
                  <ArrowDownRight className="w-3.5 h-3.5 text-purple-300" /> {comparison.incomeGrowth || 0}% MoM
                </>
              )}
            </div>
          </div>

          <div className="p-3 rounded-xl bg-[#160a2e]/90 border border-purple-500/30 flex items-center justify-between">
            <div>
              <span className="text-[11px] text-purple-300 block font-mono">Net Surplus / Deficit</span>
              <span className="text-sm font-black text-white font-mono">
                {formatCurrency(savings)}
              </span>
            </div>
            <div className="flex items-center gap-1 text-xs font-mono font-bold px-2 py-1 rounded-lg border bg-purple-500/20 text-white border-purple-400/40">
              {(comparison.savingsGrowth || 0) >= 0 ? '+' : ''}{comparison.savingsGrowth || 0}% MoM
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RadialGaugeCard;
