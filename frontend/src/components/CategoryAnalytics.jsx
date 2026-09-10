import React from 'react';
import { PieChart, Tag, Sparkles, Layers, ShoppingBag, Utensils, Home, Zap, Film, Car, Briefcase, HeartPulse, MoreHorizontal } from 'lucide-react';

const CATEGORY_COLORS = [
  { text: 'text-white', bar: 'from-purple-500 via-purple-300 to-white' },
  { text: 'text-purple-200', bar: 'from-purple-600 to-purple-400' },
  { text: 'text-purple-300', bar: 'from-purple-700 to-purple-500' },
  { text: 'text-purple-100', bar: 'from-purple-400 to-white' },
  { text: 'text-white', bar: 'from-purple-800 to-purple-400' },
  { text: 'text-purple-200', bar: 'from-purple-500 to-purple-200' },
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
    <div className="glass-card rounded-2xl p-6 border border-purple-500/30 relative">
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-purple-500/20 border border-purple-400/40 text-white">
            <PieChart className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-white">Expense Distribution</h4>
            <p className="text-xs text-purple-200/80">Categorized breakdown of spending</p>
          </div>
        </div>

        <span className="text-xs font-mono font-bold text-white bg-[#180c33] px-2.5 py-1 rounded-xl border border-purple-400/30 shadow-sm">
          {categories.length} Categories
        </span>
      </div>

      {categories.length === 0 ? (
        <div className="py-8 text-center space-y-2">
          <Layers className="w-8 h-8 text-purple-400/40 mx-auto" />
          <p className="text-xs text-purple-200">No expense records found for this period.</p>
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
                    <div className={`p-1.5 rounded-lg bg-[#180c33] ${color.text} border border-purple-500/30`}>
                      <Icon className="w-3.5 h-3.5 text-purple-300" />
                    </div>
                    <span className="font-semibold text-purple-100 group-hover:text-white transition-colors">
                      {cat.category}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 font-mono">
                    <span className="text-white font-bold">{formatCurrency(cat.amount)}</span>
                    <span className="text-purple-300 text-[11px]">({pct}%)</span>
                  </div>
                </div>

                {/* Meter Bar */}
                <div className="w-full h-2 rounded-full bg-[#14082c] overflow-hidden relative border border-purple-500/20">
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
