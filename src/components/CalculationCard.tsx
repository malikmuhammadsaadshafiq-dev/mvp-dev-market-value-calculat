'use client'

import { useState } from 'react'
import { cn } from '@/lib/utils'

interface Calculation {
  id: string
  date: string
  userName: string
  selectedTech: string[]
  location: string
  experience: string
  marketScore: number
  automationRisk: number
  jobSecurityScore: number
  salaryMin: number
  salaryMax: number
}

interface CalculationCardProps {
  calculation: Calculation
  onDelete: (id: string) => void
  techNames: Map<string, string>
}

export function CalculationCard({ calculation, onDelete, techNames }: CalculationCardProps) {
  const [isDeleting, setIsDeleting] = useState(false)

  const handleDelete = () => {
    setIsDeleting(true)
    setTimeout(() => {
      onDelete(calculation.id)
    }, 200)
  }

  const formatSalary = (num: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(num)
  }

  return (
    <div 
      className={cn(
        'bg-slate-900 border border-slate-800 rounded-lg p-4 transition-all duration-200',
        isDeleting ? 'opacity-0 scale-95' : 'opacity-100 scale-100',
        'hover:border-slate-700'
      )}
    >
      <div className="flex items-start justify-between mb-3">
        <div>
          <h3 className="font-medium text-slate-100">{calculation.userName}</h3>
          <p className="text-xs text-slate-500">{calculation.date}</p>
        </div>
        <button
          onClick={handleDelete}
          className="text-slate-500 hover:text-red-400 transition-colors p-1"
          aria-label="Delete calculation"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        </button>
      </div>

      <div className="flex flex-wrap gap-1 mb-3">
        {calculation.selectedTech.slice(0, 4).map(techId => (
          <span key={techId} className="text-xs px-2 py-1 bg-slate-800 text-slate-300 rounded">
            {techNames.get(techId) || techId}
          </span>
        ))}
        {calculation.selectedTech.length > 4 && (
          <span className="text-xs px-2 py-1 bg-slate-800 text-slate-500 rounded">
            +{calculation.selectedTech.length - 4}
          </span>
        )}
      </div>

      <div className="grid grid-cols-2 gap-3 mb-3">
        <div>
          <p className="text-xs text-slate-500 mb-1">Market Score</p>
          <p className="text-lg font-semibold text-emerald-400">{calculation.marketScore}</p>
        </div>
        <div>
          <p className="text-xs text-slate-500 mb-1">Job Security</p>
          <p className={cn(
            'text-lg font-semibold',
            calculation.jobSecurityScore > 75 ? 'text-emerald-400' : 
            calculation.jobSecurityScore > 50 ? 'text-amber-400' : 'text-red-400'
          )}>
            {calculation.jobSecurityScore}
          </p>
        </div>
      </div>

      <div>
        <p className="text-xs text-slate-500 mb-1">Salary Range</p>
        <p className="text-sm font-medium text-slate-200">
          {formatSalary(calculation.salaryMin)} - {formatSalary(calculation.salaryMax)}
        </p>
      </div>

      <div className="mt-3 pt-3 border-t border-slate-800">
        <div className="flex items-center justify-between text-xs">
          <span className="text-slate-500">Automation Risk</span>
          <span className={cn(
            calculation.automationRisk > 60 ? 'text-red-400' : 
            calculation.automationRisk > 40 ? 'text-amber-400' : 'text-emerald-400'
          )}>
            {calculation.automationRisk}%
          </span>
        </div>
      </div>
    </div>
  )
}
