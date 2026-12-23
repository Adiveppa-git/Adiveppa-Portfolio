import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  BrainCircuit,
  Code2,
  Database,
  Layers,
  ScanFace,
  Sparkles,
} from 'lucide-react'
import { SKILL_CATEGORIES } from '../../data/skills'
import { GlassCard } from '../ui/GlassCard'
import { GradientBadge } from '../ui/GradientBadge'
import { FadeIn } from '../ui/MotionPrimitives'
import { SectionHeader } from '../ui/SectionHeader'
import { SectionWrapper } from '../ui/SectionWrapper'

const CATEGORY_ICONS = {
  programming: Code2,
  'ml-dl': BrainCircuit,
  'computer-vision': ScanFace,
  'nlp-genai': Sparkles,
  'backend-frontend': Layers,
  'databases-tools': Database,
}

export function Skills() {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [activeSkill, setActiveSkill] = useState(null)

  const visibleCategories =
    selectedCategory === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selectedCategory)

  return (
    <SectionWrapper id="skills">
      <SectionHeader
        eyebrow="Technical Skills"
        title="Core Stack Across AI, Vision & Full-Stack Systems"
        subtitle="Filter by technical domain or select any skill badge to inspect tools across machine learning, computer vision, generative AI, and engineering."
      />

      {/* Interactive Category Filter */}
      <FadeIn className="mb-8 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setSelectedCategory('all')}
          className={`rounded-xl px-4 py-2 text-xs font-medium transition-all sm:text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400 ${
            selectedCategory === 'all'
              ? 'bg-gradient-to-r from-violet-600 via-blue-600 to-cyan-500 text-white shadow-[0_6px_20px_-6px_rgba(59,130,246,0.7)]'
              : 'border border-slate-800 bg-[#091124]/80 text-slate-300 hover:border-slate-700 hover:text-white'
          }`}
        >
          All Categories
        </button>

        {SKILL_CATEGORIES.map((category) => {
          const isSelected = selectedCategory === category.id
          return (
            <button
              key={category.id}
              type="button"
              onClick={() => setSelectedCategory(category.id)}
              className={`rounded-xl px-4 py-2 text-xs font-medium transition-all sm:text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400 ${
                isSelected
                  ? 'bg-gradient-to-r from-violet-600 via-blue-600 to-cyan-500 text-white shadow-[0_6px_20px_-6px_rgba(59,130,246,0.7)]'
                  : 'border border-slate-800 bg-[#091124]/80 text-slate-300 hover:border-slate-700 hover:text-white'
              }`}
            >
              {category.title}
            </button>
          )
        })}
      </FadeIn>

      {/* Skill Cards Grid */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {visibleCategories.map((category, idx) => {
          const Icon = CATEGORY_ICONS[category.id] || Code2
          return (
            <motion.div
              key={category.id}
              layout
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: idx * 0.04 }}
              whileHover={{ y: -4 }}
              className="h-full"
            >
              <GlassCard className="flex h-full flex-col justify-between gap-5">
                <div>
                  <div className="mb-4 flex items-center justify-between gap-3">
                    <div
                      className={`inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${category.accent} text-cyan-300 ring-1 ring-cyan-400/25`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="font-mono text-xs text-slate-400">
                      {category.items.length} skills
                    </span>
                  </div>

                  <h3 className="font-display text-lg font-semibold text-slate-100">
                    {category.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    {category.summary}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {category.items.map((skill) => {
                    const isHighlighted = activeSkill === skill
                    return (
                      <button
                        key={skill}
                        type="button"
                        onClick={() =>
                          setActiveSkill((prev) => (prev === skill ? null : skill))
                        }
                        aria-pressed={isHighlighted}
                        className="rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
                      >
                        <GradientBadge
                          className={
                            isHighlighted
                              ? '!border-cyan-400/70 !bg-cyan-500/15 !text-cyan-200'
                              : 'cursor-pointer hover:border-blue-400/40 hover:text-slate-100'
                          }
                        >
                          {skill}
                        </GradientBadge>
                      </button>
                    )
                  })}
                </div>
              </GlassCard>
            </motion.div>
          )
        })}
      </div>
    </SectionWrapper>
  )
}
