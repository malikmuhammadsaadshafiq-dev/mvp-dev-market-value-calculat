'use client'

import { cn } from '@/lib/utils'

interface TechItem {
  id: string
  name: string
  category: string
  demandScore: number
  automationRisk: number
}

interface TechMatrixProps {
  techStack: TechItem[]
  selectedTech: string[]
  onToggle: (id: string) => void
}

const categories = ['Frontend', 'Backend', 'Cloud', 'Database', 'AI/ML', 'API']

export function TechMatrix({ techStack, selectedTech, onToggle }: TechMatrixProps) {
  return (
    <div className="space-y-6">
      {categories.map(category => {
        const categoryTech = techStack.filter(t => t.category === category)
        if (categoryTech.length === 0) return null
        
        return (
          <div key={category}>
            <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">
              {category}
            </h4>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
              {categoryTech.map(tech => {
                const isSelected = selectedTech.includes(tech.id)
                return (
                  <button
                    key={tech.id}
                    onClick={() => onToggle(tech.id)}
                    className={cn(
                      'relative p-3 rounded-lg border text-left transition-all duration-150',
                      'hover:border-emerald-500/50',
                      isSelected 
                        ? 'bg-emerald-500/10 border-emerald-500/50' 
                        : 'bg-slate-900/50 border-slate-800 hover:bg-slate-800/50'
                    )}
                  >
                    <div className="flex items-start justify-between">
                      <span className={cn(
                        'text-sm font-medium',
                        isSelected ? 'text-emerald-400' : 'text-slate-200'
                      )}>
                        {tech.name}
                      </span>
                      {isSelected && (
                        <span className="text-emerald-400 text-xs">✓</span>
                      )}
                    </div>
                    <div className="mt-2 flex items-center gap-2 text-xs text-slate-500">
                      <span>D:{tech.demandScore}</span>
                      <span>R:{tech.automationRisk}</span>
                    </div>
                  </button>
                )
              })}
            </div>
          </div>
        )
      })}
    </div>
  )
}
