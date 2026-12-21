import { useEffect, useRef, useState } from 'react'
import { RotateCcw, Sparkles } from 'lucide-react'
import { EARTH_SYSTEMS, PLANET_FACTS } from '@/data/earth'
import type { EarthMode } from '@/three/EarthGlobe'
import { EarthCanvas } from '@/three/EarthGlobe'
import { QUIZZES } from '@/data/quizzes'
import { SectionHeader, Rule, KeyValue } from '@/components/ui/Layout'
import { Quiz } from '@/components/ui/Quiz'
import { Reveal } from '@/components/ui/Reveal'
import { cn } from '@/lib/utils'

function TiltDiagram() {
  return (
    <svg viewBox="0 0 300 190" className="w-full" role="img" aria-label="Diagram of Earth's 23.4 degree axial tilt and its orbit around the Sun">
      <defs>
        <radialGradient id="sun-g" cx="40%" cy="40%">
          <stop offset="0%" stopColor="#F4D9A0" />
          <stop offset="100%" stopColor="#A66A42" />
        </radialGradient>
        <radialGradient id="earth-g" cx="35%" cy="30%">
          <stop offset="0%" stopColor="#5d8a6b" />
          <stop offset="70%" stopColor="#2c5a63" />
          <stop offset="100%" stopColor="#102a24" />
        </radialGradient>
      </defs>
      <ellipse cx="150" cy="112" rx="118" ry="46" fill="none" stroke="#F4F0E7" strokeOpacity="0.18" strokeDasharray="2 5" />
      <circle cx="52" cy="88" r="18" fill="url(#sun-g)" />
      <circle cx="52" cy="88" r="28" fill="none" stroke="#F4D9A0" strokeOpacity="0.18" />
      <circle cx="228" cy="96" r="13" fill="url(#earth-g)" />
      <path d="M228 72v48" stroke="#F4F0E7" strokeOpacity="0.6" strokeWidth="1.2" />
      <path d="M228 78l-5-8M228 78l5-8" stroke="#F4F0E7" strokeOpacity="0.6" strokeWidth="1.2" fill="none" />
      <path d="M214 84a14 14 0 0 1 28 0" fill="none" stroke="#D8C19A" strokeOpacity="0.7" strokeDasharray="2 3" />
      <text x="244" y="86" fill="#D8C19A" fontFamily="IBM Plex Mono, monospace" fontSize="9">23.4°</text>
      <text x="140" y="176" fill="#F4F0E7" fillOpacity="0.4" fontFamily="IBM Plex Mono, monospace" fontSize="8" letterSpacing="1.5">ORBIT · 365.256 DAYS</text>
      <text x="18" y="128" fill="#F4F0E7" fillOpacity="0.4" fontFamily="IBM Plex Mono, monospace" fontSize="8" letterSpacing="1.5">SUN</text>
      <path d="M92 96c22-10 54-14 92-8" stroke="#F4F0E7" strokeOpacity="0.2" strokeDasharray="2 4" fill="none" />
    </svg>
  )
}

export function Planet() {
  const [mode, setMode] = useState<EarthMode>('base')
  const [activeIndex, setActiveIndex] = useState(-1)
  const blockRefs = useRef<(HTMLElement | null)[]>([])

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number((entry.target as HTMLElement).dataset.index)
            setActiveIndex(idx)
            setMode(EARTH_SYSTEMS[idx].id)
          }
        })
      },
      { rootMargin: '-42% 0px -46% 0px', threshold: 0 },
    )
    blockRefs.current.forEach((el) => el && obs.observe(el))
    return () => obs.disconnect()
  }, [])

  const activeSystem = activeIndex >= 0 ? EARTH_SYSTEMS[activeIndex] : null
  const quiz = QUIZZES.find((q) => q.id === 'planet')!

  return (
    <section id="planet" data-section="01" className="on-dark relative isolate overflow-clip bg-forest text-cream">
      <div className="pointer-events-none absolute inset-0 opacity-[0.04] contour-bg-cream" aria-hidden />
      <div className="shell relative pt-16 sm:pt-24">
        <SectionHeader
          tone="dark"
          index="01"
          kicker="The planet"
          meta="Planetary systems"
          title={
            <>
              One planet. <em className="display-italic text-sand">Countless</em> interconnected systems.
            </>
          }
          lede={
            <>
              Earth is not a collection of separate parts. Its air, water, rock and life are in constant
              exchange — a single system with four overlapping spheres. Change one, and the others respond.
            </>
          }
        />

        <div className="mt-10 grid grid-cols-1 border-y border-cream/15 sm:grid-cols-3 sm:divide-x sm:divide-cream/15">
          {[
            {
              k: 'Shape',
              v: 'Oblate spheroid',
              c: 'Rotation makes Earth bulge at the equator: the equatorial diameter is about 42 km wider than the polar diameter.',
            },
            {
              k: 'Rotation',
              v: '23h 56m 04s',
              c: 'One sidereal rotation relative to the stars. A solar day — noon to noon — is about 24 hours.',
            },
            {
              k: 'Revolution',
              v: '365.256 days',
              c: 'One orbit around the Sun. The 23.44° axial tilt, not distance, drives the seasons.',
            },
          ].map((item, i) => (
            <Reveal key={item.k} delay={i * 0.08} className="px-0 py-5 sm:px-6 sm:first:pl-0">
              <div className="label text-sand/80">{item.k}</div>
              <div className="mt-1.5 font-display text-[24px] leading-tight">{item.v}</div>
              <p className="mt-2 max-w-xs text-[12px] leading-relaxed text-cream/45">{item.c}</p>
            </Reveal>
          ))}
        </div>
      </div>

      <span id="systems" className="pointer-events-none absolute left-0 top-0 h-px w-px" aria-hidden />
      <div className="shell relative mt-12 grid grid-cols-1 gap-10 pb-6 lg:grid-cols-12 lg:gap-12">
        {/* Sticky globe */}
        <div className="lg:col-span-6">
          <div className="lg:sticky lg:top-[96px]">
            <div className="relative aspect-square w-full overflow-hidden border border-cream/15 bg-forest-deep sm:aspect-[4/3] lg:aspect-square lg:h-[calc(100vh-130px)]">
              <EarthCanvas
                className="absolute inset-0 h-full w-full"
                mode={mode}
                interactive
                autoRotate
                radius={1.42}
                cameraZ={4.5}
                dpr={[1, 1.6]}
                ariaLabel={`3D Earth highlighting the ${activeSystem ? activeSystem.name.toLowerCase() : 'whole planet'}`}
              />
              <div className="pointer-events-none absolute inset-x-0 top-0 flex items-start justify-between p-4 sm:p-5">
                <div>
                  <div className="label text-cream/35">Fig. 01.1</div>
                  <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.16em] text-cream/70">
                    Earth systems model
                  </div>
                </div>
                <div className="text-right">
                  <div className="label text-cream/35">Displaying</div>
                  <div className="mt-1 flex items-center justify-end gap-2 font-mono text-[10px] uppercase tracking-[0.16em]">
                    <span
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ background: activeSystem?.color ?? '#D8C19A' }}
                    />
                    {activeSystem ? activeSystem.name : 'Whole planet'}
                  </div>
                </div>
              </div>
              <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 bg-gradient-to-t from-forest-deep/90 to-transparent p-4 pt-12 sm:p-5">
                <div className="flex items-center gap-2 text-cream/40">
                  <Sparkles className="h-3 w-3" aria-hidden />
                  <span className="font-mono text-[9px] uppercase tracking-[0.16em]">Drag to rotate · scroll to read</span>
                </div>
                <div className="hidden items-center gap-1.5 sm:flex" aria-hidden>
                  {EARTH_SYSTEMS.map((s) => (
                    <span
                      key={s.id}
                      className={cn(
                        'h-1 w-5 transition-colors duration-500',
                        activeSystem?.id === s.id ? 'bg-sand' : 'bg-cream/20',
                      )}
                    />
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-3 flex items-center justify-between">
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    setMode('base')
                    setActiveIndex(-1)
                  }}
                  className={cn('chip', activeIndex === -1 && 'bg-cream/10')}
                  data-active={activeIndex === -1}
                >
                  <RotateCcw className="h-3 w-3" /> Whole planet
                </button>
                {EARTH_SYSTEMS.map((s, i) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => {
                      setMode(s.id)
                      setActiveIndex(i)
                    }}
                    className="chip"
                    data-active={activeIndex === i}
                  >
                    {s.name}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Scrolling systems */}
        <div className="lg:col-span-6">
          <div className="max-w-xl border-t border-cream/15 py-6">
            <p className="font-display text-[22px] leading-snug text-cream/85">
              Four spheres, one planet. The boundaries between them are where the most interesting science happens.
            </p>
            <p className="mt-3 text-[13px] leading-relaxed text-cream/50">
              Select a system to highlight it on the model, or keep scrolling to move through them in sequence.
            </p>
          </div>

          {EARTH_SYSTEMS.map((system, i) => (
            <article
              key={system.id}
              ref={(el) => (blockRefs.current[i] = el)}
              data-index={i}
              className={cn(
                'border-t border-cream/15 py-8 transition-opacity duration-500 sm:py-10',
                activeIndex === i || activeIndex === -1 ? 'opacity-100' : 'opacity-45 hover:opacity-80',
              )}
              onClick={() => {
                setMode(system.id)
                setActiveIndex(i)
              }}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-baseline gap-4">
                  <span className="font-mono text-[11px] tracking-[0.18em] text-sand/80">0{i + 1}</span>
                  <div>
                    <h3 className="font-display text-[30px] leading-none sm:text-[34px]">{system.name}</h3>
                    <p className="mt-1.5 font-mono text-[9.5px] uppercase tracking-[0.16em] text-cream/40">
                      {system.tagline}
                    </p>
                  </div>
                </div>
                <span
                  className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full ring-4 ring-[color:color-mix(in_srgb,currentColor_10%,transparent)]"
                  style={{ background: system.color }}
                  aria-hidden
                />
              </div>
              <p className="mt-4 max-w-md text-[13.5px] leading-relaxed text-cream/60">{system.description}</p>
              <dl className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {system.facts.map((f) => (
                  <div key={f.label} className="border-t border-cream/15 pt-2">
                    <dt className="label text-cream/35">{f.label}</dt>
                    <dd className="mt-1 font-mono text-[11px] leading-snug text-cream/75">{f.value}</dd>
                  </div>
                ))}
              </dl>
              <button
                type="button"
                className="mt-5 inline-flex items-center gap-2 font-mono text-[9.5px] uppercase tracking-[0.18em] text-sand/80 transition-colors hover:text-sand"
                onClick={(e) => {
                  e.stopPropagation()
                  setMode(system.id)
                  setActiveIndex(i)
                }}
              >
                <span className="h-px w-6 bg-sand/40" /> Highlight on the globe
              </button>
            </article>
          ))}
        </div>
      </div>

      {/* Facts */}
      <div id="facts" className="shell relative mt-16 scroll-mt-24 sm:mt-24">
        <div className="grid grid-cols-1 gap-8 border-t border-cream/15 pt-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="label text-sand">The measurements</div>
            <h3 className="mt-3 text-display-sm">A world of precise numbers.</h3>
            <p className="mt-3 max-w-sm text-[13px] leading-relaxed text-cream/50">
              Earth is the largest of the rocky planets and the only one known to support life. These figures
              describe the planet as a whole — the ground beneath us is a thin, active skin on a much larger body.
            </p>
            <div className="mt-6 max-w-[300px]">
              <TiltDiagram />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-x-6 gap-y-6 sm:grid-cols-4 lg:col-span-8">
            {PLANET_FACTS.map((f) => (
              <Reveal key={f.label}>
                <div className="border-t border-cream/20 pt-2.5">
                  <div className="font-display text-[26px] leading-none text-cream sm:text-[30px]">
                    {f.value}
                    <span className="ml-1 font-mono text-[9px] uppercase tracking-[0.12em] text-cream/40">{f.unit}</span>
                  </div>
                  <div className="label mt-2 text-cream/35">{f.label}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2">
          <span className="label text-cream/30">Note</span>
          <p className="text-[12px] text-cream/45">
            Values are rounded. Earth is an oblate spheroid, so its diameter depends on where you measure it.
          </p>
        </div>
      </div>

      <div className="shell relative mt-16 pb-20 sm:mt-24">
        <div id="quiz" className="scroll-mt-28">
          <Quiz quiz={quiz} tone="dark" />
        </div>
        <Rule tone="dark" className="mt-10" />
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <span className="label text-cream/30">Next — 02 / Internal structure</span>
          <a href="#interior" className="label link-u text-cream/60">
            Descend into the planet
          </a>
        </div>
      </div>
    </section>
  )
}
