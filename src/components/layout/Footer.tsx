import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUp, ArrowUpRight } from 'lucide-react'
import { Logo } from './Logo'
import { cn } from '@/lib/utils'

const COLUMNS = [
  {
    title: 'Explore',
    links: [
      { label: 'Planet Earth', href: '/earth' },
      { label: 'Soil Science', href: '/soil-science' },
      { label: 'Topography', href: '/topography' },
      { label: 'Landforms', href: '/landforms' },
      { label: 'Learning Lab', href: '/learning-lab' },
      { label: 'About this project', href: '/references#about' },
    ],
  },
  {
    title: 'Reference',
    links: [
      { label: 'Glossary', href: '/glossary' },
      { label: 'References & sources', href: '/references' },
      { label: 'Accessibility', href: '/references#accessibility' },
      { label: 'Contact', href: '/references#contact' },
    ],
  },
]

function BackToTop() {
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 900)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Back to top"
      className={cn(
        'fixed bottom-5 right-5 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-ink/20 bg-cream/90 text-ink shadow-lg backdrop-blur-md transition-all duration-500 hover:bg-forest hover:text-cream sm:bottom-8 sm:right-8',
        visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0',
      )}
    >
      <ArrowUp className="h-4 w-4" />
    </button>
  )
}

export function Footer() {
  return (
    <>
      <footer className="on-dark relative overflow-hidden bg-forest-deep text-cream">
        <div className="contour-bg-cream contour-drift pointer-events-none absolute inset-0 opacity-[0.07]" aria-hidden />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-forest-deep to-transparent" aria-hidden />

        <div className="shell relative pb-10 pt-16 sm:pt-20">
          <div className="grid grid-cols-12 gap-x-6 gap-y-10">
            <div className="col-span-12 lg:col-span-5">
              <Logo className="text-cream" />
              <p className="mt-6 max-w-sm font-display text-[26px] leading-[1.2] text-cream/85 sm:text-[30px]">
                Discover the systems beneath our feet and the forces that shape our planet.
              </p>
              <div className="mt-8 flex items-center gap-3">
                <span className="label text-cream/35">From orbit to bedrock</span>
                <span className="h-px flex-1 bg-cream/15" aria-hidden />
                <span className="font-mono text-[10px] tracking-[0.14em] text-cream/35">6,371 km</span>
              </div>
            </div>

            <div className="col-span-6 lg:col-span-2 lg:col-start-7">
              <h3 className="label text-sand">{COLUMNS[0].title}</h3>
              <ul className="mt-4 space-y-2.5">
                {COLUMNS[0].links.map((l) => (
                  <li key={l.label}>
                    <Link to={l.href} className="group inline-flex items-center gap-1.5 text-[13px] text-cream/65 transition-colors hover:text-cream">
                      {l.label}
                      <ArrowUpRight className="h-3 w-3 opacity-0 transition-opacity group-hover:opacity-60" aria-hidden />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-6 lg:col-span-2">
              <h3 className="label text-sand">{COLUMNS[1].title}</h3>
              <ul className="mt-4 space-y-2.5">
                {COLUMNS[1].links.map((l) => (
                  <li key={l.label}>
                    <Link to={l.href} className="group inline-flex items-center gap-1.5 text-[13px] text-cream/65 transition-colors hover:text-cream">
                      {l.label}
                      <ArrowUpRight className="h-3 w-3 opacity-0 transition-opacity group-hover:opacity-60" aria-hidden />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-12 lg:col-span-2">
              <h3 className="label text-sand">A note on accuracy</h3>
              <p className="mt-4 text-[12px] leading-relaxed text-cream/50">
                Diagrams are simplified for teaching. Proportions, depths and rates are approximate and clearly labelled where they are illustrative.
              </p>
              <Link to="/references" className="mt-3 inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-cream/70 underline decoration-cream/30 underline-offset-4 hover:text-sand">
                Read the sources
              </Link>
            </div>
          </div>

          <div className="mt-14 overflow-hidden">
            <div className="font-display leading-[0.8] text-cream/[0.07] text-[15vw] tracking-[-0.03em] select-none" aria-hidden>
              EARTH EXPLORER
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-4 border-t border-cream/15 pt-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <span className="label text-cream/35">© 2026 Earth Explorer</span>
              <span className="label text-cream/25">An educational project</span>
            </div>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <span className="font-mono text-[10px] tracking-[0.14em] text-cream/30">51°N · 0°W</span>
              <button
                type="button"
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="group inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-cream/60 transition-colors hover:text-cream"
              >
                Back to the surface
                <span className="flex h-6 w-6 items-center justify-center rounded-full border border-cream/25 transition-colors group-hover:border-cream/60">
                  <ArrowUp className="h-3 w-3" />
                </span>
              </button>
            </div>
          </div>
        </div>
      </footer>
      <BackToTop />
    </>
  )
}
