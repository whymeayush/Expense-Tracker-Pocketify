import React, { useState, useMemo } from 'react';
import {
  Sparkles,
  TrendingUp,
  TrendingDown,
  ShieldCheck,
  AlertTriangle,
  ArrowRight,
  Sliders,
  DollarSign,
  PieChart,
  Zap,
  CheckCircle2
} from 'lucide-react';

export const InteractiveSimulator = ({ onOpenAuth }) => {
  const [income, setIncome] = useState(75000);
  const [housing, setHousing] = useState(22000);
  const [food, setFood] = useState(12000);
  const [lifestyle, setLifestyle] = useState(8000);
  const [savingsTarget, setSavingsTarget] = useState(15000);

  const simulation = useMemo(() => {
    const totalExpenses = housing + food + lifestyle;
    const netSavings = income - totalExpenses;
    const savingsRate = income > 0 ? Math.round((netSavings / income) * 100) : 0;
    const isDeficit = netSavings < 0;

    let grade = 'A+';
    let statusText = 'Optimal Wealth Accumulation';
    let statusColor = 'text-emerald-400';
    let badgeBg = 'bg-emerald-500/15 border-emerald-500/30 text-emerald-300';

    if (savingsRate >= 35) {
      grade = 'A+';
      statusText = 'Elite Financial Fortress';
      statusColor = 'text-purple-400';
      badgeBg = 'bg-purple-500/20 border-purple-500/40 text-purple-200';
    } else if (savingsRate >= 20) {
      grade = 'A';
      statusText = 'Healthy Growth & Balance';
      statusColor = 'text-emerald-400';
      badgeBg = 'bg-emerald-500/20 border-emerald-500/40 text-emerald-200';
    } else if (savingsRate >= 5) {
      grade = 'B-';
      statusText = 'Moderate Margin for Safety';
      statusColor = 'text-amber-400';
      badgeBg = 'bg-amber-500/20 border-amber-500/40 text-amber-200';
    } else {
      grade = 'D-';
      statusText = 'Deficit / High Risk Exposure';
      statusColor = 'text-rose-400';
      badgeBg = 'bg-rose-500/20 border-rose-500/40 text-rose-200';
    }

    const housingPct = totalExpenses > 0 ? Math.round((housing / income) * 100) : 0;
    const foodPct = totalExpenses > 0 ? Math.round((food / income) * 100) : 0;
    const lifestylePct = totalExpenses > 0 ? Math.round((lifestyle / income) * 100) : 0;
    const retainedPct = Math.max(0, savingsRate);

    return {
      totalExpenses,
      netSavings,
      savingsRate,
      isDeficit,
      grade,
      statusText,
      statusColor,
      badgeBg,
      housingPct,
      foodPct,
      lifestylePct,
      retainedPct,
    };
  }, [income, housing, food, lifestyle]);

  const formatINR = (val) =>
    new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(val || 0);

  return (
    <div className="w-full max-w-5xl mx-auto rounded-3xl p-6 sm:p-8 lg:p-10 glass-card relative overflow-hidden border border-purple-500/25 shadow-2xl">
      {/* Ambient background glows */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-rose-500/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-purple-600/15 rounded-full blur-[100px] pointer-events-none" />

      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-purple-500/20">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/15 border border-purple-500/30 text-xs font-semibold text-purple-300 mb-2">
            <Sliders className="w-3.5 h-3.5 text-rose-400" />
            Live Financial Health Simulator
          </div>
          <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
            Simulate Your Real-World Cashflow
          </h3>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Drag the interactive sliders below to test how dynamic spending habits impact your savings power.
          </p>
        </div>

        <div className={`px-4 py-2.5 rounded-2xl border ${simulation.badgeBg} flex items-center gap-3 shrink-0`}>
          <div className="text-right">
            <span className="text-[10px] uppercase font-mono tracking-wider opacity-80 block">Health Rating</span>
            <span className="text-xs font-bold">{simulation.statusText}</span>
          </div>
          <div className="text-2xl font-black font-mono px-2.5 py-0.5 rounded-xl bg-slate-950/60 border border-white/10">
            {simulation.grade}
          </div>
        </div>
      </div>

      {/* Main Grid: Sliders & Live Results */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-8 items-center">
        {/* Sliders Area (7 cols) */}
        <div className="lg:col-span-7 space-y-5">
          {/* Monthly Income */}
          <div className="space-y-2 bg-[#120a22]/70 p-4 rounded-2xl border border-purple-500/15">
            <div className="flex justify-between items-center text-xs">
              <span className="font-semibold text-slate-300 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-purple-400"></span>
                Monthly Net Inflow (Income)
              </span>
              <span className="font-mono font-bold text-purple-300 text-sm">{formatINR(income)}</span>
            </div>
            <input
              type="range"
              min="20000"
              max="250000"
              step="2000"
              value={income}
              onChange={(e) => setIncome(Number(e.target.value))}
              className="w-full accent-purple-500 h-2 bg-slate-800 rounded-lg cursor-pointer"
            />
          </div>

          {/* Housing & Rent */}
          <div className="space-y-2 bg-[#120a22]/70 p-4 rounded-2xl border border-purple-500/15">
            <div className="flex justify-between items-center text-xs">
              <span className="font-semibold text-slate-300 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-rose-400"></span>
                Rent & Fixed Utilities
              </span>
              <span className="font-mono font-bold text-rose-300 text-sm">{formatINR(housing)}</span>
            </div>
            <input
              type="range"
              min="5000"
              max="100000"
              step="1000"
              value={housing}
              onChange={(e) => setHousing(Number(e.target.value))}
              className="w-full accent-rose-500 h-2 bg-slate-800 rounded-lg cursor-pointer"
            />
          </div>

          {/* Food & Living */}
          <div className="space-y-2 bg-[#120a22]/70 p-4 rounded-2xl border border-purple-500/15">
            <div className="flex justify-between items-center text-xs">
              <span className="font-semibold text-slate-300 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-amber-400"></span>
                Food, Groceries & Commute
              </span>
              <span className="font-mono font-bold text-amber-300 text-sm">{formatINR(food)}</span>
            </div>
            <input
              type="range"
              min="3000"
              max="60000"
              step="1000"
              value={food}
              onChange={(e) => setFood(Number(e.target.value))}
              className="w-full accent-amber-500 h-2 bg-slate-800 rounded-lg cursor-pointer"
            />
          </div>

          {/* Discretionary & Lifestyle */}
          <div className="space-y-2 bg-[#120a22]/70 p-4 rounded-2xl border border-purple-500/15">
            <div className="flex justify-between items-center text-xs">
              <span className="font-semibold text-slate-300 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-pink-400"></span>
                Discretionary, Subscriptions & Outings
              </span>
              <span className="font-mono font-bold text-pink-300 text-sm">{formatINR(lifestyle)}</span>
            </div>
            <input
              type="range"
              min="1000"
              max="50000"
              step="1000"
              value={lifestyle}
              onChange={(e) => setLifestyle(Number(e.target.value))}
              className="w-full accent-pink-500 h-2 bg-slate-800 rounded-lg cursor-pointer"
            />
          </div>
        </div>

        {/* Dynamic Analytics Calculation Card (5 cols) */}
        <div className="lg:col-span-5 bg-gradient-to-b from-[#1b0d30] to-[#120822] rounded-2xl p-6 border border-purple-500/30 space-y-6 shadow-xl relative">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Estimated Outcome</span>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30">
              Live Engine
            </span>
          </div>

          {/* Key Stat Cards */}
          <div className="grid grid-cols-2 gap-3">
            <div className="p-3.5 rounded-xl bg-slate-950/60 border border-purple-500/20">
              <span className="text-[11px] text-slate-400 block mb-1 font-medium">Monthly Outflow</span>
              <span className="text-lg sm:text-xl font-bold text-rose-400 font-mono">
                {formatINR(simulation.totalExpenses)}
              </span>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-950/60 border border-purple-500/20">
              <span className="text-[11px] text-slate-400 block mb-1 font-medium">Retained Surplus</span>
              <span className={`text-lg sm:text-xl font-bold font-mono ${simulation.isDeficit ? 'text-rose-500' : 'text-purple-300'}`}>
                {formatINR(simulation.netSavings)}
              </span>
            </div>
          </div>

          {/* Savings Rate Gauge Bar */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-300 font-medium">Retained Savings Rate</span>
              <span className={`font-mono font-bold text-sm ${simulation.isDeficit ? 'text-rose-400' : 'text-purple-300'}`}>
                {simulation.savingsRate}%
              </span>
            </div>
            <div className="w-full h-3 bg-slate-950/80 rounded-full overflow-hidden p-0.5 border border-purple-500/20 flex">
              <div
                style={{ width: `${Math.min(100, Math.max(0, simulation.housingPct))}%` }}
                className="h-full bg-rose-500 rounded-l-full"
                title="Rent"
              />
              <div
                style={{ width: `${Math.min(100, Math.max(0, simulation.foodPct))}%` }}
                className="h-full bg-amber-500"
                title="Food"
              />
              <div
                style={{ width: `${Math.min(100, Math.max(0, simulation.lifestylePct))}%` }}
                className="h-full bg-pink-500"
                title="Lifestyle"
              />
              <div
                style={{ width: `${Math.min(100, Math.max(0, simulation.retainedPct))}%` }}
                className="h-full bg-gradient-to-r from-purple-500 to-indigo-400 rounded-r-full"
                title="Savings"
              />
            </div>
            <div className="flex items-center justify-between text-[10px] text-slate-400 pt-1">
              <span className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-rose-500"></span> Rent
              </span>
              <span className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span> Food
              </span>
              <span className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-pink-500"></span> Lifestyle
              </span>
              <span className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-purple-400"></span> Savings
              </span>
            </div>
          </div>

          {/* CTA Button */}
          <button
            type="button"
            onClick={() => onOpenAuth('register')}
            className="w-full py-3 px-4 rounded-xl btn-primary flex items-center justify-center gap-2 text-xs font-bold cursor-pointer"
          >
            <span>Track Your Actual Wealth in Pocketify</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default InteractiveSimulator;
