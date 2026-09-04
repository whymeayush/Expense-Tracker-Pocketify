import React from 'react';
import { PieChart, Tag, Sparkles, Layers, ShoppingBag, Utensils, Home, Zap, Film, Car, Briefcase, HeartPulse, MoreHorizontal } from 'lucide-react';

const CATEGORY_COLORS = [
  { bg: 'bg-emerald-500', text: 'text-emerald-400', bar: 'from-emerald-500 to-teal-400' },
  { bg: 'bg-rose-500', text: 'text-rose-400', bar: 'from-rose-500 to-pink-500' },
  { bg: 'bg-indigo-500', text: 'text-indigo-400', bar: 'from-indigo-500 to-purple-500' },
  { bg: 'bg-amber-500', text: 'text-amber-400', bar: 'from-amber-500 to-yellow-400' },
  { bg: 'bg-cyan-500', text: 'text-cyan-400', bar: 'from-cyan-500 to-blue-400' },
  { bg: 'bg-fuchsia-500', text: 'text-fuchsia-400', bar: 'from-fuchsia-500 to-pink-400' },
];

const getCategoryIcon = (name) => {
  const lower = name?.toLowerCase() || '';
  if (lower.includes('food') || lower.includes('dining') || lower.includes('restaurant')) return Utensils;
  if (lower.includes('shop') || lower.includes('cloth') || lower.includes('grocer')) return ShoppingBag;
  if (lower.includes('rent') || lower.includes('home') || lower.includes('hous')) return Home;
  if (lower.includes('bill') || lower.includes('util') || lower.includes('electric')) return Zap;
  if (lower.includes('entertain') || lower.includes('movie') || lower.includes('game')) return Film;
  if (lower.includes('transport') || lower.includes('travel') || lower.includes('fuel')) return Car;
  if (lower.includes('salary') || lower.includes('work') || lower.includes('biz')) return Briefcase;
  if (lower.includes('health') || lower.includes('med')) return HeartPulse;
  return Layers;
};

export const CategoryAnalytics = ({ categories = [], totalExpense = 0 }) => {
  const formatCurrency = (val) =>
    new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(val || 0);

  return (
    <div className="glass-card rounded-2xl p-6 border border-slate-800 relative">
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400">
            <PieChart className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-sm font-semibold text-white">Expense Distribution</h4>
            <p className="text-xs text-slate-400">Categorized breakdown of spending</p>
          </div>
        </div>

        <span className="text-xs font-mono text-slate-400 bg-slate-800/80 px-2.5 py-1 rounded-lg border border-slate-700">
          {categories.length} Categories
        </span>
      </div>

      {categories.length === 0 ? (
        <div className="py-8 text-center space-y-2">
          <Layers className="w-8 h-8 text-slate-600 mx-auto" />
          <p className="text-xs text-slate-400">No expense records found for this period.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {categories.map((cat, idx) => {
            const Icon = getCategoryIcon(cat.category);
            const color = CATEGORY_COLORS[idx % CATEGORY_COLORS.length];
            const pct = cat.percent || (totalExpense > 0 ? Math.round((cat.amount / totalExpense) * 100) : 0);

            return (
              <div key={cat.category} className="space-y-1.5 group">
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <div className={`p-1.5 rounded-lg bg-slate-800/80 ${color.text} border border-slate-700`}>
                      <Icon className="w-3.5 h-3.5" />
                    </div>
                    <span className="font-medium text-slate-200 group-hover:text-white transition-colors">
                      {cat.category}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 font-mono">
                    <span className="text-slate-100 font-semibold">{formatCurrency(cat.amount)}</span>
                    <span className="text-slate-400 text-[11px]">({pct}%)</span>
                  </div>
                </div>

                {/* Meter Bar */}
                <div className="w-full h-2 rounded-full bg-slate-800/90 overflow-hidden relative">
                  <div
                    className={`h-full rounded-full bg-gradient-to-r ${color.bar} transition-all duration-500 ease-out`}
                    style={{ width: `${Math.min(100, Math.max(3, pct))}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default CategoryAnalytics;
