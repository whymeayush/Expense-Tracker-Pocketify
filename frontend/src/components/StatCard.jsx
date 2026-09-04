import React from 'react';
import { ArrowUpRight, ArrowDownRight, TrendingUp, TrendingDown, DollarSign } from 'lucide-react';

export const StatCard = ({
  title,
  amount,
  isCurrency = true,
  subtitle,
  icon: Icon,
  trend,
  trendLabel,
  variant = 'emerald', // 'emerald' | 'rose' | 'indigo' | 'amber'
  badge,
}) => {
  const getVariantStyles = () => {
    switch (variant) {
      case 'emerald':
        return {
          glow: 'border-emerald-500/30 hover:border-emerald-500/50 shadow-emerald-500/5',
          iconBg: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
          accent: 'text-emerald-400',
          bgGradient: 'from-emerald-950/20 to-slate-900/40',
        };
      case 'rose':
        return {
          glow: 'border-rose-500/30 hover:border-rose-500/50 shadow-rose-500/5',
          iconBg: 'bg-rose-500/10 text-rose-400 border-rose-500/20',
          accent: 'text-rose-400',
          bgGradient: 'from-rose-950/20 to-slate-900/40',
        };
      case 'indigo':
        return {
          glow: 'border-indigo-500/30 hover:border-indigo-500/50 shadow-indigo-500/5',
          iconBg: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20',
          accent: 'text-indigo-400',
          bgGradient: 'from-indigo-950/20 to-slate-900/40',
        };
      case 'amber':
      default:
        return {
          glow: 'border-amber-500/30 hover:border-amber-500/50 shadow-amber-500/5',
          iconBg: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
          accent: 'text-amber-400',
          bgGradient: 'from-amber-950/20 to-slate-900/40',
        };
    }
  };

  const v = getVariantStyles();

  const formattedAmount = isCurrency
    ? new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        maximumFractionDigits: 0,
      }).format(amount || 0)
    : `${amount || 0}%`;

  return (
    <div
      className={`glass-card rounded-2xl p-5 sm:p-6 border ${v.glow} bg-gradient-to-b ${v.bgGradient} relative overflow-hidden transition-all duration-300`}
    >
      <div className="flex items-start justify-between">
        <div>
          <span className="text-xs font-medium text-slate-400 uppercase tracking-wider block">
            {title}
          </span>
          <div className="mt-2 flex items-baseline gap-2">
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight font-mono">
              {formattedAmount}
            </h3>
            {badge && (
              <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full ${v.iconBg} font-medium`}>
                {badge}
              </span>
            )}
          </div>
        </div>

        <div className={`p-3 rounded-xl border ${v.iconBg}`}>
          {Icon ? <Icon className="w-5 h-5" /> : <DollarSign className="w-5 h-5" />}
        </div>
      </div>

      <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs">
        <span className="text-slate-400">{subtitle || 'In selected period'}</span>
        {trend !== undefined && (
          <span
            className={`flex items-center gap-1 font-medium ${
              trend >= 0 ? 'text-emerald-400' : 'text-rose-400'
            }`}
          >
            {trend >= 0 ? (
              <ArrowUpRight className="w-3.5 h-3.5" />
            ) : (
              <ArrowDownRight className="w-3.5 h-3.5" />
            )}
            {trendLabel || `${Math.abs(trend)}%`}
          </span>
        )}
      </div>
    </div>
  );
};

export default StatCard;
