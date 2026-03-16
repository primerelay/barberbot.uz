import type { ReactNode } from 'react';

interface StatCardProps {
  label: string;
  value: number | string;
  icon?: ReactNode;
  color?: string;
}

export function StatCard({ label, value, icon, color = 'bg-primary/10 text-primary' }: StatCardProps) {
  return (
    <div className="bg-surface rounded-lg sm:rounded-xl border border-surface-lighter p-2 sm:p-3">
      <div className={`w-7 h-7 sm:w-8 sm:h-8 rounded-md flex items-center justify-center mb-1.5 ${color}`}>
        {icon}
      </div>
      <p className="text-base sm:text-lg font-bold text-accent leading-none">{value}</p>
      <p className="text-[10px] sm:text-xs text-muted mt-0.5 leading-tight truncate">{label}</p>
    </div>
  );
}
