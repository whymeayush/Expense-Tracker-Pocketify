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
  variant = 'purple', // 'purple' | 'rose' | 'emerald' | 'amber'
  badge,
}) => {
  const getVariantStyles = () => {
    switch (variant) {
      case 'purple':
        return {
          glow: 'border-purple-500/30 hover:border-purple-500/55 shadow-purple-950/40',
          iconBg: 'bg-purple-500/15 text-purple-300 border-purple-500/30',
          accent: 'text-purple-300',
          bgGradient: 'from-[#1c0e32]/60 to-[#0e071c]/90',
        };
      case 'rose':
        return {
          glow: 'border-rose-500/30 hover:border-rose-500/55 shadow-rose-950/40',
          iconBg: 'bg-rose-500/15 text-rose-300 border-rose-500/30',
          accent: 'text-rose-400',
          bgGradient: 'from-[#290d1f]/60 to-[#0e071c]/90',
        };
      case 'emerald':
        return {
          glow: 'border-emerald-500/30 hover:border-emerald-500/55 shadow-emerald-950/40',
          iconBg: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
          accent: 'text-emerald-400',
          bgGradient: 'from-[#0b241c]/60 to-[#0e071c]/90',
        };
      case 'amber':
      default:
        return {
          glow: 'border-amber-500/30 hover:border-amber-500/55 shadow-amber-950/40',
          iconBg: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
          accent: 'text-amber-400',
          bgGradient: 'from-[#271d0b]/60 to-[#0e071c]/90',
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
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">
            {title}
          </span>
          <div className="mt-2 flex items-baseline gap-2">
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight font-mono">
              {formattedAmount}
            </h3>
            {badge && (
              <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full ${v.iconBg} font-semibold`}>
                {badge}
              </span>
            )}
          </div>
        </div>

        <div className={`p-3 rounded-2xl border ${v.iconBg} shadow-sm`}>
          {Icon ? <Icon className="w-5 h-5" /> : <DollarSign className="w-5 h-5" />}
        </div>
      </div>

      <div className="mt-4 pt-3 border-t border-purple-500/15 flex items-center justify-between text-xs">
        <span className="text-slate-400">{subtitle || 'In selected period'}</span>
        {trend !== undefined && (
          <span
            className={`flex items-center gap-1 font-semibold ${
              trend >= 0 ? 'text-purple-300' : 'text-rose-400'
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
