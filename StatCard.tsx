// components/admin/StatCard.tsx
// Reusable metric card for the admin dashboard

import { LucideIcon } from 'lucide-react';

type Props = {
  title: string;
  value: string;
  subtitle?: string;
  icon: LucideIcon;
  trend?: { value: string; positive: boolean };
  color?: 'fire' | 'green' | 'yellow' | 'blue' | 'red';
};

const colorMap = {
  fire:   { bg: 'bg-fire-900/20',   border: 'border-fire-900/30',   icon: 'text-fire-400',   value: 'text-fire-300' },
  green:  { bg: 'bg-green-900/20',  border: 'border-green-900/30',  icon: 'text-green-400',  value: 'text-green-300' },
  yellow: { bg: 'bg-yellow-900/20', border: 'border-yellow-900/30', icon: 'text-yellow-400', value: 'text-yellow-300' },
  blue:   { bg: 'bg-blue-900/20',   border: 'border-blue-900/30',   icon: 'text-blue-400',   value: 'text-blue-300' },
  red:    { bg: 'bg-red-900/20',    border: 'border-red-900/30',    icon: 'text-red-400',    value: 'text-red-300' },
};

export default function StatCard({ title, value, subtitle, icon: Icon, trend, color = 'fire' }: Props) {
  const c = colorMap[color];
  return (
    <div className={`relative overflow-hidden rounded-xl border ${c.border} ${c.bg} p-5 group hover:shadow-card transition-all`}>
      {/* Top row */}
      <div className="flex items-start justify-between mb-4">
        <div className={`w-10 h-10 rounded-lg bg-forge-800/60 flex items-center justify-center`}>
          <Icon size={20} className={c.icon} />
        </div>
        {trend && (
          <span className={`text-xs font-condensed font-700 px-2 py-0.5 rounded-full ${
            trend.positive ? 'bg-green-900/30 text-green-400' : 'bg-red-900/30 text-red-400'
          }`}>
            {trend.positive ? '↑' : '↓'} {trend.value}
          </span>
        )}
      </div>

      {/* Value */}
      <p
        className={`font-display text-4xl leading-none mb-1 ${c.value}`}
        style={{ fontFamily: 'Bebas Neue, Impact, sans-serif' }}
      >
        {value}
      </p>

      {/* Title */}
      <p className="font-condensed text-xs uppercase tracking-widest text-forge-500">{title}</p>

      {/* Subtitle */}
      {subtitle && <p className="text-forge-600 text-xs mt-1">{subtitle}</p>}

      {/* Decorative bottom-right glow blob */}
      <div className={`absolute -bottom-4 -right-4 w-16 h-16 rounded-full ${c.bg} blur-xl opacity-60 group-hover:opacity-100 transition-opacity`} />
    </div>
  );
}
