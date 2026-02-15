'use client'

import { cn } from '@/lib/utils'

interface StatsCardProps {
  title: string
  value: string | number
  subtitle?: string
  trend?: 'up' | 'down' | 'neutral'
  className?: string
}

export function StatsCard({ title, value, subtitle, trend, className }: StatsCardProps) {
  return (
    <div className={cn(
      'bg-slate-900 border border-slate-800 rounded-lg p-4',
      className
    )}>
      <p className="text-xs text-slate-500 uppercase tracking-wider mb-2">{title}</p>
      <p className="text-2xl font-bold text-slate-100 mb-1">{value}</p>
      {subtitle && (
        <p className={cn(
          'text-xs',
          trend === 'up' ? 'text-emerald-400' : 
          trend === 'down' ? 'text-red-400' : 'text-slate-500'
        )}>
          {subtitle}
        </p>
      )}
    </div>
  )
}
