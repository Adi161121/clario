
import { ArrowDownRight, ArrowUpRight } from 'lucide-react'
import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

interface StatCardProps {
  title: string
  value: string
  change: number
  comparison: string
  icon: ReactNode
  accent: 'brand' | 'neutral' | 'amber' | 'green'
  entryIndex: number
  reduceMotion: boolean
}

interface StatCardAnimation {
  entryIndex: number
  reduceMotion: boolean
}

const statCardVariants = {
  hidden: ({ entryIndex, reduceMotion }: StatCardAnimation) => ({
    opacity: 0,
    y: reduceMotion ? 0 : entryIndex === 0 ? 12 : 8,
  }),
  visible: ({ entryIndex, reduceMotion }: StatCardAnimation) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.18,
      ease: 'easeOut' as const,
      delay: reduceMotion ? 0 : [0, 0.045, 0.08, 0.105][entryIndex],
    },
  }),
}

export function StatCard({ title, value, change, comparison, icon, accent, entryIndex, reduceMotion }: StatCardProps) {
  const isPositive = change >= 0

  return (
    <motion.article className="stat-card" custom={{ entryIndex, reduceMotion }} variants={statCardVariants}>
      <div className={`stat-icon stat-icon--${accent}`}>{icon}</div>
      <div className="stat-card-title">{title}</div>
      <div className="stat-card-value">{value}</div>
      <div className="stat-card-footer">
        <span className={`change-badge ${isPositive ? 'change-badge--positive' : 'change-badge--negative'}`}>
          {isPositive ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
          {Math.abs(change)}%
        </span>
        <span className="stat-comparison">{comparison}</span>
      </div>
    </motion.article>
  )
}