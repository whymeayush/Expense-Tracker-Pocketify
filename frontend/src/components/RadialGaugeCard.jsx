import React from 'react';
import {
  ResponsiveContainer,
  RadialBarChart,
  RadialBar,
  PolarAngleAxis,
  PieChart,
  Pie,
  Cell,
  Tooltip
} from 'recharts';
import { Gauge, TrendingUp, TrendingDown, AlertTriangle, ShieldAlert, ArrowUpRight, ArrowDownRight } from 'lucide-react';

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

  // Data for Recharts Radial Bar Chart
  const gaugeData = [
    { name: 'Expense Ratio', value: expenseRatio, fill: '#f43f5e' },
    { name: 'Savings Rate', value: clampedSavingsRate, fill: isNegative ? '#f59e0b' : '#10b981' },
  ];

  const pieData = [
    { name: 'Expenses', value: totalExpense, color: '#f43f5e' },
    { name: 'Savings Surplus', value: Math.max(0, savings), color: '#10b981' },
  ];

  const formatCurrency = (val) =>
    new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(val || 0);

  return (
    <div className={`glass-card rounded-2xl p-6 border transition-all relative overflow-hidden ${
      isNegative ? 'border-rose-500/50 bg-rose-950/20 shadow-lg shadow-rose-500/10' : 'border-slate-800'
    }`}>
      {/* Background Warning Glow if negative savings */}
      {isNegative && (
        <div className="absolute top-0 right-0 w-64 h-64 bg-rose-500/10 rounded-full blur-[80px] pointer-events-none" />
      )}

      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className={`p-2 rounded-xl border ${
            isNegative ? 'bg-rose-500/10 border-rose-500/30 text-rose-400' : 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400'
          }`}>
            <Gauge className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-sm font-semibold text-white">Financial Health Gauge</h4>
            <p className="text-xs text-slate-400">Interactive Recharts gauge analytics</p>
          </div>
        </div>

        {/* Negative Savings Badge */}
        {isNegative ? (
          <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/40 text-xs font-mono font-bold animate-pulse">
            <AlertTriangle className="w-3.5 h-3.5 text-rose-400" />
            <span>CRITICAL DEFICIT</span>
          </div>
        ) : (
          <div className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-xs font-mono font-medium">
            <span>Health: Optimal</span>
          </div>
        )}
      </div>

      {/* Negative Savings Banner */}
      {isNegative && (
        <div className="mb-5 p-3.5 rounded-xl bg-rose-500/15 border border-rose-500/40 text-rose-200 text-xs flex items-start gap-3 shadow-inner">
          <ShieldAlert className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
          <div>
            <span className="font-bold text-rose-300 block mb-0.5">Negative Savings Detected!</span>
            You spent <span className="font-mono font-bold text-white">{formatCurrency(totalExpense)}</span> which exceeds your income of <span className="font-mono font-bold text-white">{formatCurrency(totalIncome)}</span> by <span className="font-mono font-bold text-rose-400">{formatCurrency(Math.abs(savings))}</span>. Consider trimming non-essential expenses.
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
                background={{ fill: '#1e293b' }}
                clockWise
                dataKey="value"
                cornerRadius={10}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#0f172a',
                  borderColor: '#334155',
                  borderRadius: '12px',
                  color: '#f8fafc',
                  fontSize: '12px',
                  fontFamily: 'monospace',
                }}
              />
            </RadialBarChart>
          </ResponsiveContainer>

          {/* Center Overlay Metric */}
          <div className="absolute bottom-6 text-center">
            <span className={`text-2xl font-extrabold font-mono ${isNegative ? 'text-rose-400' : 'text-emerald-400'}`}>
              {savingsRate}%
            </span>
            <p className="text-[11px] text-slate-400 font-mono">Retained Savings</p>
          </div>
        </div>

        {/* Period-Over-Period Comparison Cards */}
        <div className="space-y-3">
          <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center justify-between">
            <div>
              <span className="text-[11px] text-slate-400 block font-mono">Expense Ratio</span>
              <span className="text-sm font-bold text-rose-400 font-mono">{expenseRatio}% of income</span>
            </div>
            <div className="flex items-center gap-1 text-xs font-mono font-semibold px-2 py-1 rounded-lg bg-rose-500/10 text-rose-400 border border-rose-500/20">
              {comparison.expenseGrowth >= 0 ? (
                <>
                  <ArrowUpRight className="w-3.5 h-3.5" /> +{comparison.expenseGrowth}% MoM
                </>
              ) : (
                <>
                  <ArrowDownRight className="w-3.5 h-3.5 text-emerald-400" /> {comparison.expenseGrowth}% MoM
                </>
              )}
            </div>
          </div>

          <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center justify-between">
            <div>
              <span className="text-[11px] text-slate-400 block font-mono">Income Growth</span>
              <span className="text-sm font-bold text-emerald-400 font-mono">{formatCurrency(totalIncome)}</span>
            </div>
            <div className={`flex items-center gap-1 text-xs font-mono font-semibold px-2 py-1 rounded-lg border ${
              (comparison.incomeGrowth || 0) >= 0
                ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                : 'bg-rose-500/10 text-rose-400 border-rose-500/20'
            }`}>
              {(comparison.incomeGrowth || 0) >= 0 ? (
                <>
                  <ArrowUpRight className="w-3.5 h-3.5" /> +{comparison.incomeGrowth || 0}% MoM
                </>
              ) : (
                <>
                  <ArrowDownRight className="w-3.5 h-3.5" /> {comparison.incomeGrowth || 0}% MoM
                </>
              )}
            </div>
          </div>

          <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center justify-between">
            <div>
              <span className="text-[11px] text-slate-400 block font-mono">Net Surplus / Deficit</span>
              <span className={`text-sm font-bold font-mono ${isNegative ? 'text-rose-400' : 'text-indigo-400'}`}>
                {formatCurrency(savings)}
              </span>
            </div>
            <div className={`flex items-center gap-1 text-xs font-mono font-semibold px-2 py-1 rounded-lg border ${
              (comparison.savingsGrowth || 0) >= 0
                ? 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20'
                : 'bg-amber-500/10 text-amber-400 border-amber-500/20'
            }`}>
              {(comparison.savingsGrowth || 0) >= 0 ? '+' : ''}{comparison.savingsGrowth || 0}% MoM
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RadialGaugeCard;
