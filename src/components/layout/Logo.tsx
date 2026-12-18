import { Link } from 'react-router-dom'
import { cn } from '@/lib/utils'

export function Logo({ className, compact = false }: { className?: string; compact?: boolean }) {
  return (
    <Link to="/" className={cn('group flex items-center gap-2.5', className)} aria-label="Earth Explorer — home">
      <svg viewBox="0 0 40 40" className="h-8 w-8 shrink-0" aria-hidden>
        <circle cx="20" cy="20" r="18" fill="none" stroke="currentColor" strokeWidth="1.1" />
        <ellipse cx="20" cy="20" rx="8.2" ry="18" fill="none" stroke="currentColor" strokeWidth="0.9" opacity="0.75" />
        <path d="M2 20h36M5.5 11h29M5.5 29h29" fill="none" stroke="currentColor" strokeWidth="0.9" opacity="0.55" />
        <circle cx="20" cy="20" r="2.2" fill="currentColor" />
        <path d="M20 2v3M20 35v3" stroke="currentColor" strokeWidth="1.1" opacity="0.5" />
      </svg>
      {!compact && (
        <span className="flex flex-col leading-none">
          <span className="font-display text-[19px] tracking-[0.01em]">Earth Explorer</span>
          <span className="mt-1 font-mono text-[7.5px] uppercase tracking-[0.32em] opacity-55">
            Surface · Soil · Terrain
          </span>
        </span>
      )}
    </Link>
  )
}
