import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowUpRight, CornerDownLeft, Search, X } from 'lucide-react'
import { SEARCH_INDEX } from '@/data/nav'
import { cn } from '@/lib/utils'

export function SearchDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)
  const navigate = useNavigate()

  useEffect(() => {
    if (open) {
      setQuery('')
      setActive(0)
      const t = window.setTimeout(() => inputRef.current?.focus(), 40)
      return () => window.clearTimeout(t)
    }
  }, [open])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return SEARCH_INDEX.slice(0, 7)
    const terms = q.split(/\s+/)
    return SEARCH_INDEX.filter((entry) => {
      const hay = `${entry.title} ${entry.description} ${entry.group} ${entry.keywords ?? ''}`.toLowerCase()
      return terms.every((t) => hay.includes(t))
    }).slice(0, 9)
  }, [query])

  useEffect(() => setActive(0), [query])

  function go(href: string) {
    onClose()
    navigate(href)
  }

  if (!open) return null

  return (
    <div className="fixed inset-0 z-[80] flex items-start justify-center px-4 pt-[12vh] sm:pt-[16vh]" role="dialog" aria-modal="true" aria-label="Search Earth Explorer">
      <button type="button" className="absolute inset-0 bg-forest-deep/70 backdrop-blur-sm" onClick={onClose} aria-label="Close search" />
      <div className="relative w-full max-w-2xl border border-cream/20 bg-cream text-ink shadow-[0_40px_120px_-20px_rgba(0,0,0,0.6)]">
        <div className="flex items-center gap-3 border-b border-ink/15 px-5 py-4">
          <Search className="h-4 w-4 text-ink/45" aria-hidden />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'ArrowDown') {
                e.preventDefault()
                setActive((a) => Math.min(results.length - 1, a + 1))
              } else if (e.key === 'ArrowUp') {
                e.preventDefault()
                setActive((a) => Math.max(0, a - 1))
              } else if (e.key === 'Enter' && results[active]) {
                go(results[active].href)
              }
            }}
            placeholder="Search soil, contours, the mantle…"
            className="w-full bg-transparent py-1 font-body text-[15px] outline-none placeholder:text-ink/35"
            aria-label="Search"
            aria-controls="search-results"
          />
          <button type="button" onClick={onClose} className="rounded p-1 text-ink/45 transition-colors hover:text-ink" aria-label="Close search">
            <X className="h-4 w-4" />
          </button>
        </div>

        <div id="search-results" className="max-h-[54vh] overflow-y-auto">
          {results.length === 0 ? (
            <div className="px-5 py-10 text-center">
              <p className="font-display text-[22px]">No matches</p>
              <p className="mt-2 text-[13px] text-ink/55">Try “horizon”, “erosion”, “texture” or “core”.</p>
            </div>
          ) : (
            <ul className="divide-y divide-ink/8">
              {results.map((r, i) => (
                <li key={r.href}>
                  <button
                    type="button"
                    onMouseEnter={() => setActive(i)}
                    onClick={() => go(r.href)}
                    className={cn(
                      'flex w-full items-center justify-between gap-4 px-5 py-3.5 text-left transition-colors',
                      i === active ? 'bg-forest/[0.06]' : 'hover:bg-forest/[0.03]',
                    )}
                  >
                    <span>
                      <span className="label block text-soil">{r.group}</span>
                      <span className="mt-1 block text-[14px] font-medium">{r.title}</span>
                      <span className="mt-0.5 block text-[12px] leading-snug text-ink/55">{r.description}</span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-ink/35" aria-hidden />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-ink/12 px-5 py-2.5 text-ink/40">
          <span className="label">Search the atlas</span>
          <span className="flex items-center gap-3">
            <span className="flex items-center gap-1.5">
              <span className="kbd">↑</span>
              <span className="kbd">↓</span>
            </span>
            <span className="flex items-center gap-1.5">
              <CornerDownLeft className="h-3 w-3" aria-hidden />
              <span className="label">Open</span>
            </span>
            <span className="flex items-center gap-1.5">
              <span className="kbd">esc</span>
              <span className="label">Close</span>
            </span>
          </span>
        </div>
      </div>
    </div>
  )
}
