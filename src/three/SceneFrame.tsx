import { ReactNode } from 'react'
import { useInView, useReducedMotion } from '@/lib/hooks'

/**
 * Mounts a WebGL scene only when it approaches the viewport, and pauses
 * rendering when it leaves. Keeps the page light when several scenes exist.
 */
export function SceneFrame({
  children,
  className,
  label,
  rootMargin = '320px',
}: {
  children: (frameloop: 'always' | 'demand') => ReactNode
  className?: string
  label: string
  rootMargin?: string
}) {
  const { ref, inView } = useInView<HTMLDivElement>({ once: false, rootMargin, threshold: 0 })
  const reduced = useReducedMotion()
  return (
    <div ref={ref} className={className} role="img" aria-label={label}>
      {inView ? children(reduced ? 'demand' : 'always') : null}
    </div>
  )
}
