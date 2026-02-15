'use client'

import { useState, useEffect } from 'react'
import { TechMatrix } from '@/components/TechMatrix'
import { CalculationCard } from '@/components/CalculationCard'
import { StatsCard } from '@/components/StatsCard'
import { cn } from '@/lib/utils'

interface TechItem {
  id: string
  name: string
  category: string
  demandScore: number
  automationRisk: number
}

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

const TECH_STACK: TechItem[] = [
  { id: 'react', name: 'React', category: 'Frontend', demandScore: 95, automationRisk: 30 },
  { id: 'vue', name: 'Vue.js', category: 'Frontend', demandScore: 85, automationRisk: 35 },
  { id: 'angular', name: 'Angular', category: 'Frontend', demandScore: 80, automationRisk: 40 },
  { id: 'svelte', name: 'Svelte', category: 'Frontend', demandScore: 70, automationRisk: 25 },
  { id: 'typescript', name: 'TypeScript', category: 'Frontend', demandScore: 92, automationRisk: 25 },
  { id: 'nextjs', name: 'Next.js', category: 'Frontend', demandScore: 88, automationRisk: 35 },
  { id: 'tailwind', name: 'Tailwind', category: 'Frontend', demandScore: 86, automationRisk: 45 },
  { id: 'node', name: 'Node.js', category: 'Backend', demandScore: 90, automationRisk: 45 },
  { id: 'python', name: 'Python', category: 'Backend', demandScore: 95, automationRisk: 20 },
  { id: 'java', name: 'Java', category: 'Backend', demandScore: 85, automationRisk: 50 },
  { id: 'go', name: 'Go', category: 'Backend', demandScore: 88, automationRisk: 30 },
  { id: 'rust', name: 'Rust', category: 'Backend', demandScore: 92, automationRisk: 15 },
  { id: 'php', name: 'PHP', category: 'Backend', demandScore: 75, automationRisk: 65 },
  { id: 'django', name: 'Django', category: 'Backend', demandScore: 82, automationRisk: 30 },
  { id: 'spring', name: 'Spring', category: 'Backend', demandScore: 84, automationRisk: 48 },
  { id: 'fastapi', name: 'FastAPI', category: 'Backend', demandScore: 87, automationRisk: 25 },
  { id: 'aws', name: 'AWS', category: 'Cloud', demandScore: 94, automationRisk: 40 },
  { id: 'docker', name: 'Docker', category: 'Cloud', demandScore: 88, automationRisk: 55 },
  { id: 'kubernetes', name: 'Kubernetes', category: 'Cloud', demandScore: 90, automationRisk: 50 },
  { id: 'vercel', name: 'Vercel', category: 'Cloud', demandScore: 85, automationRisk: 40 },
  { id: 'postgres', name: 'PostgreSQL', category: 'Database', demandScore: 92, automationRisk: 45 },
  { id: 'mongo', name: 'MongoDB', category: 'Database', demandScore: 80, automationRisk: 50 },
  { id: 'redis', name: 'Redis', category: 'Database', demandScore: 85, automationRisk: 60 },
  { id: 'mysql', name: 'MySQL', category: 'Database', demandScore: 88, automationRisk: 55 },
  { id: 'oracle', name: 'Oracle', category: 'Database', demandScore: 78, automationRisk: 58 },
  { id: 'supabase', name: 'Supabase', category: 'Database', demandScore: 82, automationRisk: 35 },
  { id: 'pinecone', name: 'Pinecone', category: 'Database', demandScore: 80, automationRisk: 20 },
  { id: 'tensorflow', name: 'TensorFlow', category: 'AI/ML', demandScore: 88, automationRisk: 10 },
  { id: 'pytorch', name: 'PyTorch', category: 'AI/ML', demandScore: 90, automationRisk: 10 },
  { id: 'langchain', name: 'LangChain', category: 'AI/ML', demandScore: 85, automationRisk: 15 },
  { id: 'openai', name: 'OpenAI API', category: 'AI/ML', demandScore: 92, automationRisk: 20 },
  { id: 'graphql', name: 'GraphQL', category: 'API', demandScore: 82, automationRisk: 40 },
  { id: 'grpc', name: 'gRPC', category: 'API', demandScore: 84, automationRisk: 35 },
  { id: 'jenkins', name: 'Jenkins', category: 'Cloud', demandScore: 79, automationRisk: 62 },
  { id: 'prometheus', name: 'Prometheus', category: 'Cloud', demandScore: 86, automationRisk: 45 },
  { id: 'vite', name: 'Vite', category: 'Frontend', demandScore: 84, automationRisk: 40 },
  { id: 'prisma', name: 'Prisma', category: 'Database', demandScore: 83, automationRisk: 38 },
  { id: 'laravel', name: 'Laravel', category: 'Backend', demandScore: 81, automationRisk: 48 },
]

const LOCATIONS = [
  { id: 'us', name: 'United States', multiplier: 1.0 },
  { id: 'eu', name: 'Europe', multiplier: 0.8 },
  { id: 'asia', name: 'Asia Pacific', multiplier: 0.6 },
  { id: 'remote', name: 'Remote/Global', multiplier: 0.9 },
]

const EXPERIENCE = [
  { id: 'junior', name: 'Junior (0-2 years)', multiplier: 0.8, label: 'Junior' },
  { id: 'mid', name: 'Mid-level (2-5 years)', multiplier: 1.0, label: 'Mid-level' },
  { id: 'senior', name: 'Senior (5-8 years)', multiplier: 1.3, label: 'Senior' },
  { id: 'lead', name: 'Lead/Staff (8+ years)', multiplier: 1.6, label: 'Lead' },
]

const INITIAL_DATA: Calculation[] = [
  {
    id: 'calc-001',
    date: '2024-03-15',
    userName: 'Sarah Chen',
    selectedTech: ['react', 'node', 'aws', 'postgres', 'typescript'],
    location: 'us',
    experience: 'mid',
    marketScore: 94,
    automationRisk: 32,
    jobSecurityScore: 75,
    salaryMin: 98000,
    salaryMax: 142000,
  },
  {
    id: 'calc-002',
    date: '2024-03-14',
    userName: 'Marcus Johnson',
    selectedTech: ['python', 'tensorflow', 'aws', 'docker', 'kubernetes'],
    location: 'us',
    experience: 'senior',
    marketScore: 91,
    automationRisk: 18,
    jobSecurityScore: 89,
    salaryMin: 156000,
    salaryMax: 210000,
  },
  {
    id: 'calc-003',
    date: '2024-03-13',
    userName: 'Priya Patel',
    selectedTech: ['java', 'spring', 'aws', 'oracle', 'angular'],
    location: 'eu',
    experience: 'senior',
    marketScore: 85,
    automationRisk: 48,
    jobSecurityScore: 68,
    salaryMin: 112000,
    salaryMax: 148000,
  },
  {
    id: 'calc-004',
    date: '2024-03-12',
    userName: 'Alex Rivera',
    selectedTech: ['go', 'postgres', 'redis', 'kubernetes', 'grpc'],
    location: 'remote',
    experience: 'lead',
    marketScore: 89,
    automationRisk: 28,
    jobSecurityScore: 82,
    salaryMin: 168000,
    salaryMax: 224000,
  },
  {
    id: 'calc-005',
    date: '2024-03-11',
    userName: 'Jordan Smith',
    selectedTech: ['vue', 'python', 'django', 'postgres', 'docker'],
    location: 'us',
    experience: 'mid',
    marketScore: 87,
    automationRisk: 35,
    jobSecurityScore: 71,
    salaryMin: 92000,
    salaryMax: 128000,
  },
  {
    id: 'calc-006',
    date: '2024-03-10',
    userName: 'Emma Wilson',
    selectedTech: ['react', 'typescript', 'nextjs', 'vercel', 'tailwind'],
    location: 'eu',
    experience: 'junior',
    marketScore: 88,
    automationRisk: 42,
    jobSecurityScore: 64,
    salaryMin: 58000,
    salaryMax: 78000,
  },
  {
    id: 'calc-007',
    date: '2024-03-09',
    userName: 'David Kim',
    selectedTech: ['rust', 'go', 'postgres', 'kubernetes', 'prometheus'],
    location: 'asia',
    experience: 'senior',
    marketScore: 93,
    automationRisk: 15,
    jobSecurityScore: 90,
    salaryMin: 98000,
    salaryMax: 132000,
  },
  {
    id: 'calc-008',
    date: '2024-03-08',
    userName: 'Lisa Thompson',
    selectedTech: ['angular', 'java', 'aws', 'mongo', 'jenkins'],
    location: 'us',
    experience: 'lead',
    marketScore: 83,
    automationRisk: 52,
    jobSecurityScore: 65,
    salaryMin: 145000,
    salaryMax: 195000,
  },
  {
    id: 'calc-009',
    date: '2024-03-07',
    userName: 'Ryan Garcia',
    selectedTech: ['svelte', 'node', 'supabase', 'typescript', 'vite'],
    location: 'remote',
    experience: 'mid',
    marketScore: 86,
    automationRisk: 38,
    jobSecurityScore: 69,
    salaryMin: 88000,
    salaryMax: 124000,
  },
  {
    id: 'calc-010',
    date: '2024-03-06',
    userName: 'Sophie Martin',
    selectedTech: ['python', 'langchain', 'openai', 'pinecone', 'fastapi'],
    location: 'us',
    experience: 'senior',
    marketScore: 96,
    automationRisk: 12,
    jobSecurityScore: 91,
    salaryMin: 165000,
    salaryMax: 220000,
  },
  {
    id: 'calc-011',
    date: '2024-03-05',
    userName: 'James Brown',
    selectedTech: ['php', 'laravel', 'mysql', 'aws', 'vue'],
    location: 'eu',
    experience: 'mid',
    marketScore: 78,
    automationRisk: 58,
    jobSecurityScore: 54,
    salaryMin: 72000,
    salaryMax: 98000,
  },
  {
    id: 'calc-012',
    date: '2024-03-04',
    userName: 'Nina Patel',
    selectedTech: ['react', 'node', 'graphql', 'prisma', 'postgres'],
    location: 'us',
    experience: 'junior',
    marketScore: 90,
    automationRisk: 36,
    jobSecurityScore: 72,
    salaryMin: 68000,
    salaryMax: 92000,
  },
]

export default function Home() {
  const [activeTab, setActiveTab] = useState<'home' | 'dashboard' | 'settings'>('home')
  const [items, setItems] = useState<Calculation[]>([])
  const [loading, setLoading] = useState(true)
  const [toast, setToast] = useState<{message: string, type: 'success' | 'error'} | null>(null)
  const [theme, setTheme] = useState<'dark' | 'light'>('dark')
  
  const [selectedTech, setSelectedTech] = useState<string[]>([])
  const [location, setLocation] = useState('us')
  const [experience, setExperience] = useState('mid')
  const [userName, setUserName] = useState('')
  const [formErrors, setFormErrors] = useState<Record<string, string>>({})
  
  const [searchQuery, setSearchQuery] = useState('')
  const [sortBy, setSortBy] = useState('date')
  const [displayName, setDisplayName] = useState('')

  useEffect(() => {
    const saved = localStorage.getItem('devMarketCalculations')
    const savedTheme = localStorage.getItem('devMarketTheme') as 'dark' | 'light' | null
    if (saved) {
      setItems(JSON.parse(saved))
    } else {
      setItems(INITIAL_DATA)
    }
    if (savedTheme) {
      setTheme(savedTheme)
      document.documentElement.setAttribute('data-theme', savedTheme)
    }
    setTimeout(() => setLoading(false), 800)
  }, [])

  useEffect(() => {
    if (!loading) {
      localStorage.setItem('devMarketCalculations', JSON.stringify(items))
    }
  }, [items, loading])

  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => setToast(null), 3000)
      return () => clearTimeout(timer)
    }
  }, [toast])

  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark'
    setTheme(newTheme)
    document.documentElement.setAttribute('data-theme', newTheme)
    localStorage.setItem('devMarketTheme', newTheme)
    setToast({ message: `Switched to ${newTheme} mode`, type: 'success' })
  }

  const toggleTech = (id: string) => {
    setSelectedTech(prev => 
      prev.includes(id) ? prev.filter(t => t !== id) : [...prev, id]
    )
    if (formErrors.tech) {
      setFormErrors(prev => ({ ...prev, tech: '' }))
    }
  }

  const calculateScore = () => {
    const errors: Record<string, string> = {}
    if (selectedTech.length === 0) errors.tech = 'Select at least one technology'
    if (!userName.trim()) errors.userName = 'Enter your name'
    
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors)
      return
    }

    setLoading(true)
    
    setTimeout(() => {
      const selectedTechData = TECH_STACK.filter(t => selectedTech.includes(t.id))
      const avgDemand = selectedTechData.reduce((acc, t) => acc + t.demandScore, 0) / selectedTechData.length
      const avgAutomation = selectedTechData.reduce((acc, t) => acc + t.automationRisk, 0) / selectedTechData.length
      
      const locationMult = LOCATIONS.find(l => l.id === location)?.multiplier || 1
      const expMult = EXPERIENCE.find(e => e.id === experience)?.multiplier || 1
      
      const marketScore = Math.round(avgDemand)
      const automationRisk = Math.round(avgAutomation)
      const jobSecurityScore = Math.round((marketScore * 0.7) + ((100 - automationRisk) * 0.3))
      
      const baseSalary = 80000
      const salaryMin = Math.round(baseSalary * locationMult * expMult * (marketScore / 100))
      const salaryMax = Math.round(salaryMin * 1.4)

      const newCalc: Calculation = {
        id: `calc-${Date.now()}`,
        date: new Date().toISOString().split('T')[0],
        userName: userName.trim(),
        selectedTech: [...selectedTech],
        location,
        experience,
        marketScore,
        automationRisk,
        jobSecurityScore,
        salaryMin,
        salaryMax,
      }

      setItems(prev => [newCalc, ...prev])
      setToast({ message: 'Calculation complete! View results in Dashboard.', type: 'success' })
      setActiveTab('dashboard')
      setLoading(false)
      setFormErrors({})
      setSelectedTech([])
      setUserName('')
    }, 1200)
  }

  const deleteCalculation = (id: string) => {
    setItems(prev => prev.filter(i => i.id !== id))
    setToast({ message: 'Calculation deleted', type: 'success' })
  }

  const exportData = () => {
    const dataStr = JSON.stringify(items, null, 2)
    navigator.clipboard.writeText(dataStr)
    setToast({ message: 'Data copied to clipboard', type: 'success' })
  }

  const clearSearch = () => {
    setSearchQuery('')
  }

  const filteredItems = items.filter(item => 
    item.userName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.selectedTech.some(t => {
      const tech = TECH_STACK.find(tech => tech.id === t)
      return tech?.name.toLowerCase().includes(searchQuery.toLowerCase())
    })
  ).sort((a, b) => {
    if (sortBy === 'date') return new Date(b.date).getTime() - new Date(a.date).getTime()
    if (sortBy === 'score') return b.jobSecurityScore - a.jobSecurityScore
    if (sortBy === 'salary') return b.salaryMax - a.salaryMax
    return 0
  })

  const totalCalculations = items.length
  const avgSecurityScore = items.length > 0 
    ? Math.round(items.reduce((acc, i) => acc + i.jobSecurityScore, 0) / items.length) 
    : 0
  const highRiskCount = items.filter(i => i.automationRisk > 60).length
  const secureJobsCount = items.filter(i => i.jobSecurityScore > 80).length

  const techNames = new Map(TECH_STACK.map(t => [t.id, t.name]))

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="aurora-bg" />
        <div className="skeleton w-48 h-8 rounded-lg" />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200">
      <div className="aurora-bg" />
      
      <nav className="sticky top-0 z-50 bg-slate-950/80 backdrop-blur-md border-b border-slate-800">
        <div className="max-w-6xl mx-auto px-4 h-12 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded bg-gradient-to-br from-emerald-400 to-cyan-400" />
            <span className="font-semibold text-slate-100 tracking-tight">DevMarket</span>
          </div>
          <div className="flex gap-1">
            {[
              { id: 'home', label: 'Calculator' },
              { id: 'dashboard', label: 'Dashboard' },
              { id: 'settings', label: 'Settings' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as typeof activeTab)}
                className={cn(
                  'px-3 py-1.5 text-sm font-medium rounded-md transition-colors duration-150',
                  activeTab === tab.id 
                    ? 'bg-emerald-500/10 text-emerald-400' 
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </nav>

      <main className="relative max-w-6xl mx-auto px-4 py-8">
        {activeTab === 'home' && (
          <div className="animate-fade-in space-y-8">
            <div className="max-w-2xl">
              <h1 className="text-3xl font-bold text-slate-100 mb-3 tracking-tight">Calculate Your Market Value</h1>
              <p className="text-slate-400 leading-relaxed">
                Assess your job security and market value based on current tech stack demand. 
                Addressing the concerns of developers navigating AI disruption and market uncertainty.
              </p>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-lg p-6 space-y-6">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Your Name</label>
                <input
                  type="text"
                  value={userName}
                  onChange={(e) => {
                    setUserName(e.target.value)
                    if (formErrors.userName) setFormErrors(prev => ({ ...prev, userName: '' }))
                  }}
                  placeholder="e.g., Sarah Chen"
                  className={cn(
                    'w-full max-w-md h-9 px-3 rounded-md border bg-transparent text-sm transition-colors',
                    'placeholder:text-slate-600',
                    formErrors.userName 
                      ? 'border-red-500 focus:border-red-500' 
                      : 'border-slate-700 focus:border-emerald-500'
                  )}
                />
                {formErrors.userName && (
                  <p className="mt-1.5 text-xs text-red-400">{formErrors.userName}</p>
                )}
              </div>

              <div>
                <div className="flex items-center justify-between mb-4">
                  <label className="block text-sm font-medium text-slate-300">Tech Stack</label>
                  <span className="text-xs text-slate-500">{selectedTech.length} selected</span>
                </div>
                {formErrors.tech && (
                  <p className="mb-3 text-xs text-red-400">{formErrors.tech}</p>
                )}
                <TechMatrix 
                  techStack={TECH_STACK} 
                  selectedTech={selectedTech} 
                  onToggle={toggleTech} 
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Location</label>
                  <select
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="w-full h-9 px-3 rounded-md border border-slate-700 bg-slate-900/50 text-sm focus:border-emerald-500 outline-none transition-colors"
                  >
                    {LOCATIONS.map(loc => (
                      <option key={loc.id} value={loc.id}>{loc.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Experience Level</label>
                  <select
                    value={experience}
                    onChange={(e) => setExperience(e.target.value)}
                    className="w-full h-9 px-3 rounded-md border border-slate-700 bg-slate-900/50 text-sm focus:border-emerald-500 outline-none transition-colors"
                  >
                    {EXPERIENCE.map(exp => (
                      <option key={exp.id} value={exp.id}>{exp.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-800">
                <button
                  onClick={calculateScore}
                  disabled={loading}
                  className={cn(
                    'h-9 px-6 rounded-md bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold text-sm',
                    'transition-colors duration-150 disabled:opacity-50 disabled:cursor-not-allowed',
                    'flex items-center gap-2'
                  )}
                >
                  {loading ? (
                    <>
                      <span className="w-4 h-4 border-2 border-slate-950/30 border-t-slate-950 rounded-full animate-spin" />
                      Calculating...
                    </>
                  ) : (
                    'Calculate Market Value'
                  )}
                </button>
              </div>
            </div>

            <div className="grid sm:grid-cols-3 gap-4 text-sm">
              <div className="p-4 rounded-lg bg-slate-900/50 border border-slate-800">
                <h3 className="font-medium text-slate-200 mb-1">Market Demand</h3>
                <p className="text-slate-500">Based on current job postings and industry trends for your selected technologies.</p>
              </div>
              <div className="p-4 rounded-lg bg-slate-900/50 border border-slate-800">
                <h3 className="font-medium text-slate-200 mb-1">Automation Risk</h3>
                <p className="text-slate-500">Assessment of how likely your current stack is to be automated or disrupted by AI tools.</p>
              </div>
              <div className="p-4 rounded-lg bg-slate-900/50 border border-slate-800">
                <h3 className="font-medium text-slate-200 mb-1">Salary Estimation</h3>
                <p className="text-slate-500">Adjusted for location and experience multipliers based on 2024 market data.</p>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'dashboard' && (
          <div className="animate-fade-in space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-slate-100">Dashboard</h2>
              <div className="flex gap-2">
                <div className="relative">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search calculations..."
                    className="h-9 w-48 px-3 pr-8 rounded-md border border-slate-700 bg-slate-900/50 text-sm placeholder:text-slate-600 focus:border-emerald-500 outline-none"
                  />
                  {searchQuery && (
                    <button 
                      onClick={clearSearch}
                      className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300"
                    >
                      ×
                    </button>
                  )}
                </div>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="h-9 px-3 rounded-md border border-slate-700 bg-slate-900/50 text-sm focus:border-emerald-500 outline-none"
                >
                  <option value="date">Sort by Date</option>
                  <option value="score">Sort by Security Score</option>
                  <option value="salary">Sort by Salary</option>
                </select>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <StatsCard 
                title="Total Calculations" 
                value={totalCalculations} 
                subtitle="All time"
              />
              <StatsCard 
                title="Avg Security Score" 
                value={avgSecurityScore}
                subtitle={avgSecurityScore > 75 ? 'Strong position' : avgSecurityScore > 50 ? 'Moderate risk' : 'High risk'}
                trend={avgSecurityScore > 75 ? 'up' : avgSecurityScore > 50 ? 'neutral' : 'down'}
              />
              <StatsCard 
                title="High Risk Profiles" 
                value={highRiskCount}
                subtitle={highRiskCount > 0 ? 'Consider upskilling' : 'No high risk profiles'}
                trend={highRiskCount > 0 ? 'down' : 'up'}
              />
              <StatsCard 
                title="Secure Positions" 
                value={secureJobsCount}
                subtitle="Score above 80"
                trend="up"
              />
            </div>

            {filteredItems.length === 0 ? (
              <div className="text-center py-16 bg-slate-900/50 border border-slate-800 rounded-lg">
                <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-slate-800 flex items-center justify-center text-slate-500">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M9 17v-2a2 2 0 012-2h2a2 2 0 012 2v2M9 11V9a2 2 0 012-2h2a2 2 0 012 2v2m-6 0h6" />
                  </svg>
                </div>
                <h3 className="text-slate-300 font-medium mb-1">No calculations found</h3>
                <p className="text-slate-500 text-sm mb-4">{searchQuery ? 'Try adjusting your search' : 'Start by calculating your first market value'}</p>
                {!searchQuery && (
                  <button 
                    onClick={() => setActiveTab('home')}
                    className="h-8 px-4 rounded-md bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-medium text-sm transition-colors"
                  >
                    Add your first calculation
                  </button>
                )}
              </div>
            ) : (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredItems.map(calc => (
                  <CalculationCard 
                    key={calc.id} 
                    calculation={calc} 
                    onDelete={deleteCalculation}
                    techNames={techNames}
                  />
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="animate-fade-in max-w-2xl">
            <h2 className="text-2xl font-bold text-slate-100 mb-6">Settings</h2>
            
            <div className="space-y-6">
              <div className="bg-slate-900 border border-slate-800 rounded-lg p-6">
                <h3 className="text-sm font-semibold text-slate-200 uppercase tracking-wider mb-4">Appearance</h3>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-slate-200 font-medium">Dark Mode</p>
                    <p className="text-sm text-slate-500">Toggle between dark and light theme</p>
                  </div>
                  <button
                    onClick={toggleTheme}
                    className={cn(
                      'w-11 h-6 rounded-full transition-colors duration-200 relative',
                      theme === 'dark' ? 'bg-emerald-500' : 'bg-slate-700'
                    )}
                  >
                    <span className={cn(
                      'absolute top-1 left-1 w-4 h-4 rounded-full bg-white transition-transform duration-200',
                      theme === 'dark' ? 'translate-x-5' : 'translate-x-0'
                    )} />
                  </button>
                </div>
              </div>

              <div className="bg-slate-900 border border-slate-800 rounded-lg p-6">
                <h3 className="text-sm font-semibold text-slate-200 uppercase tracking-wider mb-4">Profile</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">Display Name</label>
                    <input
                      type="text"
                      value={displayName}
                      onChange={(e) => setDisplayName(e.target.value)}
                      placeholder="e.g., Alex Developer"
                      className="w-full h-9 px-3 rounded-md border border-slate-700 bg-transparent text-sm placeholder:text-slate-600 focus:border-emerald-500 outline-none"
                    />
                  </div>
                </div>
              </div>

              <div className="bg-slate-900 border border-slate-800 rounded-lg p-6">
                <h3 className="text-sm font-semibold text-slate-200 uppercase tracking-wider mb-4">Data</h3>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-slate-200 font-medium">Export Calculations</p>
                    <p className="text-sm text-slate-500">Copy all your data to clipboard as JSON</p>
                  </div>
                  <button
                    onClick={exportData}
                    className="h-8 px-4 rounded-md border border-slate-700 hover:border-emerald-500 text-slate-300 hover:text-emerald-400 text-sm font-medium transition-colors"
                  >
                    Export
                  </button>
                </div>
              </div>

              <div className="bg-slate-900/50 border border-slate-800 rounded-lg p-6">
                <div className="flex items-start gap-3">
                  <div className="w-5 h-5 mt-0.5 text-emerald-400">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
                      <path d="M12 16v-4M12 8h.01" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-slate-200 mb-1">Inspired by community feedback</h3>
                    <p className="text-sm text-slate-400 leading-relaxed">
                      This tool was created in response to real concerns from developers on Reddit (r/webdev) 
                      about AI job displacement anxiety. The goal is to provide objective metrics on skill 
                      marketability and help developers make informed career decisions.
                    </p>
                    <p className="text-xs text-slate-500 mt-2">
                      Reference: "I'm anxious everyday at the idea of losing my job to AI" — 321 upvotes, 171 comments
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {toast && (
        <div className="fixed bottom-4 right-4 animate-slide-in">
          <div className={cn(
            'px-4 py-3 rounded-lg shadow-lg border text-sm font-medium',
            toast.type === 'success' 
              ? 'bg-slate-900 border-emerald-500/50 text-emerald-400' 
              : 'bg-slate-900 border-red-500/50 text-red-400'
          )}>
            {toast.message}
          </div>
        </div>
      )}
    </div>
  )
}
