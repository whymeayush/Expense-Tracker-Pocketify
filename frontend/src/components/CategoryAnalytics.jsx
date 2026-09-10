import React from 'react';
import { PieChart, Tag, Sparkles, Layers, ShoppingBag, Utensils, Home, Zap, Film, Car, Briefcase, HeartPulse, MoreHorizontal } from 'lucide-react';

const CATEGORY_COLORS = [
  { text: 'text-emerald-400', bar: 'from-emerald-500 to-teal-400' },
  { text: 'text-rose-400', bar: 'from-rose-500 to-pink-500' },
  { text: 'text-teal-400', bar: 'from-teal-500 to-emerald-400' },
  { text: 'text-amber-400', bar: 'from-amber-500 to-rose-400' },
  { text: 'text-red-400', bar: 'from-red-500 to-rose-500' },
  { text: 'text-emerald-300', bar: 'from-emerald-400 to-cyan-500' },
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
    <div className="glass-card rounded-2xl p-6 border border-emerald-500/20 relative">
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-300">
            <PieChart className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-white">Expense Distribution</h4>
            <p className="text-xs text-slate-400">Categorized breakdown of spending</p>
          </div>
        </div>

        <span className="text-xs font-mono text-emerald-300 bg-[#09150f] px-2.5 py-1 rounded-xl border border-emerald-500/25">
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
                    <div className={`p-1.5 rounded-lg bg-[#09150f] ${color.text} border border-emerald-500/20`}>
                      <Icon className="w-3.5 h-3.5" />
                    </div>
                    <span className="font-semibold text-slate-200 group-hover:text-white transition-colors">
                      {cat.category}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 font-mono">
                    <span className="text-slate-100 font-bold">{formatCurrency(cat.amount)}</span>
                    <span className="text-slate-400 text-[11px]">({pct}%)</span>
                  </div>
                </div>

                {/* Meter Bar */}
                <div className="w-full h-2 rounded-full bg-[#08130d] overflow-hidden relative border border-emerald-500/15">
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
