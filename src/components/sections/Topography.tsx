import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Compass, MoveUpRight, X } from 'lucide-react'
import { TERRAIN_LABELS, type TerrainLabel } from '@/lib/contours'
import { TOPO_CONCEPTS } from '@/data/topography'
import { useMediaQuery, useScrollProgress } from '@/lib/hooks'
import { TerrainScene } from '@/three/TerrainScene'
import { Reveal } from '@/components/ui/Reveal'
import { cn } from '@/lib/utils'

const PHASES = [
  {
    kicker: 'Relief',
    title: 'Height is only half the story.',
    copy: 'This model begins almost flat, then rises into a ridge, a valley and a plain. Relief is the difference between the highest and lowest ground — the vertical range that gives a landscape its character.',
    note: 'Elevation is a point measurement. Relief describes a whole area.',
  },
  {
    kicker: 'Slope & aspect',
    title: 'Steepness has a direction.',
    copy: 'Slope is vertical change over horizontal distance; aspect is the compass direction the surface faces. Together they decide how much sun, water and soil a hillside receives.',
    note: 'A 45° slope rises one metre for every metre travelled — a 100% gradient.',
  },
  {
    kicker: 'Contours',
    title: 'Now read it as a map.',
    copy: 'Contour lines join points of equal elevation. Where they crowd together the land is steep; where they spread apart it is gentle. Select a label to inspect a feature.',
    note: 'Contours never cross, because a point cannot be at two elevations at once.',
  },
]

function SlopeCalculator() {
  const [rise, setRise] = useState(12)
  const [run, setRun] = useState(30)
  const angle = (Math.atan(rise / run) * 180) / Math.PI
  const percent = (rise / run) * 100
  const scale = Math.min(150 / run, 120 / rise)

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
      <div>
        <svg viewBox="0 0 240 180" className="w-full" role="img" aria-label={`Slope diagram: a rise of ${rise} metres over a run of ${run} metres, an angle of ${angle.toFixed(0)} degrees.`}>
          <line x1="30" y1="150" x2="210" y2="150" stroke="#F4F0E7" strokeOpacity="0.3" />
          <line x1="30" y1="150" x2="30" y2="24" stroke="#F4F0E7" strokeOpacity="0.15" strokeDasharray="3 4" />
          <path
            d={`M30 150 L${30 + run * scale} 150 L30 ${150 - rise * scale} Z`}
            fill="#A66A42"
            fillOpacity="0.18"
            stroke="#D8C19A"
            strokeWidth="1.4"
          />
          <path d={`M30 138 L42 138 L42 150`} fill="none" stroke="#F4F0E7" strokeOpacity="0.35" />
          <text x="30" y="166" fontFamily="IBM Plex Mono, monospace" fontSize="8" fill="#F4F0E7" fillOpacity="0.5">
            RUN {run} m
          </text>
          <text x="36" y={150 - rise * scale - 6} fontFamily="IBM Plex Mono, monospace" fontSize="8" fill="#F4F0E7" fillOpacity="0.5">
            RISE {rise} m
          </text>
          <text
            x={30 + run * scale * 0.45}
            y={150 - rise * scale * 0.45 - 8}
            fontFamily="IBM Plex Mono, monospace"
            fontSize="9"
            fill="#D8C19A"
          >
            {angle.toFixed(0)}° · {percent.toFixed(0)}%
          </text>
        </svg>
      </div>
      <div className="space-y-4">
        <label className="block">
          <span className="flex justify-between font-mono text-[9px] uppercase tracking-[0.14em] text-cream/45">
            <span>Vertical rise</span>
            <span className="tabular-nums text-cream/75">{rise} m</span>
          </span>
          <input
            type="range"
            min={1}
            max={60}
            value={rise}
            onChange={(e) => setRise(Number(e.target.value))}
            className="mt-1 w-full text-cream"
            aria-label="Vertical rise in metres"
          />
        </label>
        <label className="block">
          <span className="flex justify-between font-mono text-[9px] uppercase tracking-[0.14em] text-cream/45">
            <span>Horizontal run</span>
            <span className="tabular-nums text-cream/75">{run} m</span>
          </span>
          <input
            type="range"
            min={5}
            max={80}
            value={run}
            onChange={(e) => setRun(Number(e.target.value))}
            className="mt-1 w-full text-cream"
            aria-label="Horizontal run in metres"
          />
        </label>
        <div className="grid grid-cols-2 gap-3 border-t border-cream/15 pt-3">
          <div>
            <div className="label text-cream/35">Angle</div>
            <div className="mt-1 font-display text-[28px] leading-none text-sand">{angle.toFixed(1)}°</div>
          </div>
          <div>
            <div className="label text-cream/35">Gradient</div>
            <div className="mt-1 font-display text-[28px] leading-none text-sand">{percent.toFixed(0)}%</div>
          </div>
        </div>
        <p className="text-[10.5px] leading-relaxed text-cream/35">
          Slope angle = arctan(rise ÷ run). A gradient of 100% is a 45° slope; gradients above 100% are steeper
          than 45°.
        </p>
      </div>
    </div>
  )
}

export function Topography() {
  const { ref, progress, progressRef } = useScrollProgress<HTMLDivElement>()
  const [active, setActive] = useState<TerrainLabel | null>(null)
  const phaseIndex = progress < 0.3 ? 0 : progress < 0.62 ? 1 : 2
  const phase = PHASES[phaseIndex]
  const showLabels = progress > 0.78
  // Below lg the copy sits over the canvas, so the in-scene labels are
  // desktop-only; the named chips under the copy remain the way to select
  // a feature on phones and tablets.
  const desktop = useMediaQuery('(min-width: 1024px)')

  return (
    <section id="terrain" data-section="09" className="on-dark relative isolate bg-forest-deep text-cream">
      <span id="reading" className="pointer-events-none absolute left-0 top-0 h-px w-px" aria-hidden />
      <div ref={ref} className="relative h-[330vh]">
        <div className="sticky top-0 h-[100svh] overflow-clip bg-forest-deep">
          <div className="absolute inset-0 lg:left-[26%]">
            <TerrainScene
              progressRef={progressRef}
              story
              showLabels={showLabels && desktop}
              activeId={active?.id}
              onSelect={(id) => setActive(TERRAIN_LABELS.find((l) => l.id === id) ?? null)}
              label="3D terrain model rising from a low plain into a mountain ridge, river valley and lowland plain, with contour lines appearing across the surface"
              className="h-full w-full"
            />
          </div>
          <div className="pointer-events-none absolute inset-0 z-10 story-scrim" />

          <div className="shell pointer-events-none relative z-20 flex h-full flex-col justify-end pb-32 pt-24 lg:justify-center lg:pb-24">
            <div className="max-w-xl lg:max-w-[36%]">
              <div className="flex items-center gap-3">
                <span className="label text-sand">09</span>
                <span className="h-px w-7 bg-cream/30" />
                <span className="label text-cream/70">Topography</span>
              </div>
              <p className="mt-6 font-mono text-[9.5px] uppercase tracking-[0.2em] text-sand/70">
                Phase {phaseIndex + 1} / 3 · {phase.kicker}
              </p>
              <div key={phaseIndex} className="anim-rise">
                <h2 className="mt-3 text-display-md">{phase.title}</h2>
                <p className="mt-4 max-w-md text-[14px] leading-relaxed text-cream/70">{phase.copy}</p>
                <p className="mt-3 max-w-md border-l border-sand/40 pl-3 text-[12px] leading-relaxed text-cream/45">
                  {phase.note}
                </p>
              </div>

              {phaseIndex === 2 && (
                <div className="pointer-events-auto mt-5 flex flex-wrap gap-1.5">
                  {TERRAIN_LABELS.map((l) => (
                    <button
                      key={l.id}
                      type="button"
                      onClick={() => setActive(l)}
                      data-active={active?.id === l.id}
                      className="chip"
                    >
                      {l.name}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Selected feature */}
          {active && (
            <div className="pointer-events-auto absolute bottom-24 right-4 z-30 w-[300px] max-w-[calc(100%-2rem)] border border-cream/20 bg-forest/95 p-4 backdrop-blur-sm sm:right-8 sm:w-[340px]">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="label text-sand">{active.kind}</div>
                  <h3 className="mt-1 text-[20px] leading-tight">{active.name}</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActive(null)}
                  aria-label="Close feature details"
                  className="flex h-7 w-7 items-center justify-center rounded-full border border-cream/20 text-cream/60 hover:border-cream/50 hover:text-cream"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
              <p className="mt-2 text-[11.5px] leading-relaxed text-cream/60">{active.detail}</p>
              <div className="mt-3 border-t border-cream/15 pt-2">
                <div className="label text-cream/35">Formation</div>
                <p className="mt-1 text-[11px] leading-relaxed text-cream/55">{active.formation}</p>
              </div>
              <div className="mt-2 border-t border-cream/15 pt-2">
                <div className="label text-cream/35">Why it matters</div>
                <p className="mt-1 text-[11px] leading-relaxed text-cream/55">{active.significance}</p>
              </div>
            </div>
          )}

          {/* Phase rail */}
          <div className="absolute inset-x-0 bottom-0 z-30 border-t border-cream/15 bg-forest-deep/70 backdrop-blur-sm">
            <div className="shell flex items-center gap-4 py-3">
              <span className="label hidden shrink-0 text-cream/35 sm:block">Reading the land</span>
              <div className="flex flex-1 items-center gap-2">
                {PHASES.map((p, i) => (
                  <div key={p.kicker} className="flex flex-1 items-center gap-2">
                    <span
                      className={cn(
                        'h-1.5 w-1.5 shrink-0 rounded-full transition-colors',
                        i <= phaseIndex ? 'bg-sand' : 'bg-cream/20',
                      )}
                    />
                    <span
                      className={cn(
                        'whitespace-nowrap font-mono text-[8.5px] uppercase tracking-[0.14em] transition-colors',
                        i === phaseIndex ? 'text-cream/80' : 'text-cream/30',
                      )}
                    >
                      {p.kicker}
                    </span>
                    {i < 2 && <span className="hidden h-px flex-1 bg-cream/10 sm:block" />}
                  </div>
                ))}
              </div>
              <span className="hidden font-mono text-[9px] tabular-nums text-cream/40 sm:block">
                {Math.round(progress * 100)}%
              </span>
            </div>
            <div className="h-px w-full bg-cream/10">
              <div className="h-px bg-sand transition-all duration-300" style={{ width: `${progress * 100}%` }} />
            </div>
          </div>
        </div>
      </div>

      {/* Concepts */}
      <div className="shell relative pb-20 pt-16 sm:pt-24">
        <div className="grid grid-cols-1 gap-8 border-t border-cream/15 pt-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="label text-sand">The vocabulary</div>
            <h3 className="mt-3 text-display-md">
              Seven words for <em className="display-italic text-sand">shape.</em>
            </h3>
            <p className="mt-4 max-w-sm text-[13.5px] leading-relaxed text-cream/60">
              Topography describes the arrangement of the land surface. These terms are the working vocabulary of
              surveyors, hydrologists, ecologists and soil scientists.
            </p>
            <div className="mt-6 flex gap-3 border-t border-cream/15 pt-3">
              <Compass className="mt-0.5 h-4 w-4 shrink-0 text-sand" />
              <p className="text-[11.5px] leading-relaxed text-cream/40">
                Topography is not permanent. Uplift, erosion and deposition rearrange it over geological time —
                and human earthworks can change it within a season.
              </p>
            </div>
          </div>

          <div className="lg:col-span-8">
            <div className="grid grid-cols-1 gap-x-8 sm:grid-cols-2">
              {TOPO_CONCEPTS.map((c, i) => (
                <Reveal key={c.id} delay={i * 0.04}>
                  <div className="border-b border-cream/12 py-4">
                    <div className="flex items-baseline justify-between gap-3">
                      <h4 className="text-[16px] leading-snug">{c.name}</h4>
                      <span className="font-mono text-[8px] uppercase tracking-[0.12em] text-cream/30">{c.unit}</span>
                    </div>
                    <p className="mt-1.5 text-[12px] leading-relaxed text-cream/50">{c.copy}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>

        {/* Slope calculator */}
        <div className="mt-14 border border-cream/15 bg-white/[0.02]">
          <div className="flex flex-wrap items-start justify-between gap-3 border-b border-cream/15 px-5 py-4 sm:px-7">
            <div>
              <div className="label text-sand">Interactive · gradient</div>
              <h3 className="mt-1.5 text-[22px] leading-tight sm:text-[26px]">How steep is steep?</h3>
            </div>
            <div className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.14em] text-cream/35">
              <MoveUpRight className="h-3.5 w-3.5" /> rise ÷ run
            </div>
          </div>
          <div className="p-5 sm:p-7">
            <SlopeCalculator />
          </div>
          <div className="border-t border-cream/10 px-5 py-3 text-[11px] leading-relaxed text-cream/40 sm:px-7">
            Slope angle is the more useful measure for stability and land use; percentage gradient is common in
            engineering and agriculture.
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-3 border-t border-cream/15 pt-4">
          <span className="label text-cream/35">Next — 10 / Landforms</span>
          <Link to="/landforms#gallery" className="label link-u text-cream/60">
            The shapes that repeat
          </Link>
        </div>
      </div>
    </section>
  )
}
