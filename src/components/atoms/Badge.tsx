import Chip from '@mui/material/Chip'
import type { ReactNode } from 'react'

type BadgeTone = 'neutral' | 'blue' | 'green' | 'red' | 'amber' | 'purple'

interface BadgeProps {
  children: ReactNode
  tone?: BadgeTone
}

export function Badge({ children, tone = 'neutral' }: BadgeProps) {
  return <Chip className={`badge badge-${tone}`} label={children} size="small" />
}
