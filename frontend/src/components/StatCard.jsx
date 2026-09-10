import React from 'react';
import { ArrowUpRight, ArrowDownRight, DollarSign } from 'lucide-react';

export const StatCard = ({
  title,
  amount,
  isCurrency = true,
  subtitle,
  icon: Icon,
  trend,
  trendLabel,
  variant = 'purple', // 'purple' | 'white' | 'lavender'
  badge,
}) => {
  const getVariantStyles = () => {
    switch (variant) {
      case 'white':
        return {
          glow: 'border-white/40 hover:border-white/70 shadow-white/10',
          iconBg: 'bg-white/15 text-white border border-white/30',
          accent: 'text-white',
          bgGradient: 'from-[#25124d]/80 to-[#120926]/95',
        };
      case 'lavender':
        return {
          glow: 'border-purple-300/40 hover:border-purple-300/60 shadow-purple-950/40',
          iconBg: 'bg-purple-300/15 text-purple-200 border border-purple-300/30',
          accent: 'text-purple-200',
          bgGradient: 'from-[#221045]/75 to-[#120926]/95',
        };
      case 'purple':
      default:
        return {
          glow: 'border-purple-500/35 hover:border-purple-400/60 shadow-purple-950/50',
          iconBg: 'bg-purple-500/20 text-white border border-purple-400/40',
          accent: 'text-white',
          bgGradient: 'from-[#1c0d38]/80 to-[#100722]/95',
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
          <span className="text-xs font-semibold text-purple-200 uppercase tracking-wider block">
            {title}
          </span>
          <div className="mt-2 flex items-baseline gap-2">
            <h3 className="text-2xl sm:text-3xl font-black text-white tracking-tight font-mono">
              {formattedAmount}
            </h3>
            {badge && (
              <span className={`text-[10px] font-mono px-2.5 py-0.5 rounded-full ${v.iconBg} font-bold`}>
                {badge}
              </span>
            )}
          </div>
        </div>

        <div className={`p-3 rounded-2xl border ${v.iconBg} shadow-sm`}>
          {Icon ? <Icon className="w-5 h-5 text-white" /> : <DollarSign className="w-5 h-5 text-white" />}
        </div>
      </div>

      <div className="mt-4 pt-3 border-t border-purple-500/20 flex items-center justify-between text-xs">
        <span className="text-purple-300/80">{subtitle || 'In selected period'}</span>
        {trend !== undefined && (
          <span
            className={`flex items-center gap-1 font-bold ${
              trend >= 0 ? 'text-white' : 'text-rose-300'
            }`}
          >
            {trend >= 0 ? (
              <ArrowUpRight className="w-3.5 h-3.5 text-white" />
            ) : (
              <ArrowDownRight className="w-3.5 h-3.5 text-rose-300" />
            )}
            {trendLabel || `${Math.abs(trend)}%`}
          </span>
        )}
      </div>
    </div>
  );
};

export default StatCard;
