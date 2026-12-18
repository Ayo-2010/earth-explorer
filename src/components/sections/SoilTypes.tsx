import { useEffect, useMemo, useState } from 'react'
import { ArrowRight, Droplets, Minus, Plus, Sprout } from 'lucide-react'
import { SOIL_TYPES, type SoilType } from '@/data/soil'
import { QUIZZES } from '@/data/quizzes'
import { TextureTriangle } from '@/components/tools/TextureTriangle'
import { Quiz } from '@/components/ui/Quiz'
import { SectionHeader, ToolFrame } from '@/components/ui/Layout'
import { Reveal } from '@/components/ui/Reveal'
import { cn } from '@/lib/utils'

interface Particle {
  x: number
  y: number
  r: number
  fill: string
  opacity: number
}

function makeParticles(type: SoilType): Particle[] {
  let seed = type.id.split('').reduce((s, c) => s + c.charCodeAt(0), 7)
  const rand = () => {
    seed = (seed * 16807) % 2147483647
    return seed / 2147483647
  }
  const { sand, silt, clay } = type.composition
  const particles: Particle[] = []
  for (let i = 0; i < 130; i++) {
    const v = rand() * 100
    let r = 1.8
    let fill = '#8C5535'
    if (v < sand) {
      r = 4.6 + rand() * 2.6
      fill = rand() > 0.5 ? '#D9C49B' : '#C6AE83'
    } else if (v < sand + silt) {
      r = 2.6 + rand() * 1.4
      fill = rand() > 0.5 ? '#B7A88E' : '#A3927A'
    } else {
      r = 1.2 + rand() * 1.1
      fill = rand() > 0.5 ? '#8C5535' : '#9C6A4A'
    }
    particles.push({
      x: 50 + rand() * 132,
      y: 56 + rand() * 206,
      r,
      fill,
      opacity: 0.5 + rand() * 0.45,
    })
  }
  return particles
}

const DRAINAGE_SECONDS: Record<SoilType['id'], number> = {
  sandy: 0.85,
  silty: 2,
  loamy: 1.35,
  clay: 4,
}

function SoilColumn({
  type,
  pouring,
  large = false,
}: {
  type: SoilType
  pouring: boolean
  large?: boolean
}) {
  const particles = useMemo(() => makeParticles(type), [type])
  const duration = DRAINAGE_SECONDS[type.id]
  const pool = Math.round((type.composition.clay / 100) * 34)
  const label = large ? 9 : 7

  return (
    <svg
      viewBox="0 0 240 300"
      className="h-full w-full"
      role="img"
      aria-label={`Particle model of ${type.name}: ${type.composition.sand}% sand, ${type.composition.silt}% silt and ${type.composition.clay}% clay${pouring ? ', with water percolating through' : ''}.`}
    >
      <defs>
        <linearGradient id={`st-fill-${type.id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={type.color} stopOpacity="0.55" />
          <stop offset="100%" stopColor="#2b1d14" stopOpacity="0.9" />
        </linearGradient>
        <clipPath id={`st-clip-${type.id}`}>
          <rect x="46" y="50" width="148" height="216" rx="2" />
        </clipPath>
      </defs>

      {/* Vessel */}
      <path d="M40 42 L200 42 L200 272 L40 272 Z" fill="#0F211C" opacity="0.06" />
      <rect x="46" y="50" width="148" height="216" fill={`url(#st-fill-${type.id})`} />
      <g clipPath={`url(#st-clip-${type.id})`}>
        {particles.map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y} r={p.r} fill={p.fill} opacity={p.opacity} />
        ))}
        {pouring && (
          <g>
            {Array.from({ length: 7 }).map((_, i) => (
              <circle
                key={i}
                cx={62 + i * 19}
                cy={56}
                r="2.4"
                fill="#9DC7D8"
                className="percolate"
                style={{ animationDuration: `${duration}s`, animationDelay: `${i * (duration / 7)}s` }}
              />
            ))}
            <rect
              x="46"
              y={266 - pool}
              width="148"
              height={pool}
              fill="#315F79"
              opacity="0.55"
              style={{ transition: 'y 900ms cubic-bezier(0.22,1,0.36,1)' }}
            />
          </g>
        )}
      </g>
      <rect x="46" y="50" width="148" height="216" fill="none" stroke="#1B2420" strokeOpacity="0.3" />
      <line x1="40" y1="50" x2="200" y2="50" stroke="#1B2420" strokeOpacity="0.5" strokeWidth="1.5" />

      {/* Water source */}
      <g opacity={pouring ? 1 : 0.25} style={{ transition: 'opacity 400ms' }}>
        <path d="M120 12 C112 24 106 30 106 38 a14 14 0 0 0 28 0 c0 -8 -6 -14 -14 -26 Z" fill="#315F79" opacity="0.8" />
        <line x1="120" y1="54" x2="120" y2="46" stroke="#9DC7D8" strokeWidth="1.5" strokeDasharray="2 3" />
      </g>

      {/* Caption */}
      <g fontFamily="IBM Plex Mono, monospace" fill="#1B2420">
        <text x="120" y="288" textAnchor="middle" fontSize={label} letterSpacing="1.6" fillOpacity="0.5">
          {type.drainage.toUpperCase()}
        </text>
        {large && (
          <text x="120" y="34" textAnchor="middle" fontSize="8" letterSpacing="1.4" fillOpacity="0.35">
            {pouring ? 'WATER APPLIED' : 'DRY SAMPLE'}
          </text>
        )}
      </g>
    </svg>
  )
}

function CompositionBar({ type }: { type: SoilType }) {
  const parts = [
    { key: 'sand', label: 'Sand', value: type.composition.sand, color: '#D9C49B' },
    { key: 'silt', label: 'Silt', value: type.composition.silt, color: '#B7A88E' },
    { key: 'clay', label: 'Clay', value: type.composition.clay, color: '#8C5535' },
  ]
  return (
    <div>
      <div className="flex h-2 w-full overflow-hidden rounded-full">
        {parts.map((p) => (
          <span key={p.key} style={{ width: `${p.value}%`, background: p.color }} title={`${p.label} ${p.value}%`} />
        ))}
      </div>
      <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
        {parts.map((p) => (
          <span key={p.key} className="flex items-center gap-1.5 font-mono text-[8.5px] uppercase tracking-[0.12em] text-ink/45">
            <span className="h-1.5 w-1.5 rounded-full" style={{ background: p.color }} />
            {p.label} {p.value}%
          </span>
        ))}
      </div>
    </div>
  )
}

export function SoilTypes() {
  const [active, setActive] = useState<SoilType['id']>('loamy')
  const [pouring, setPouring] = useState(false)
  const type = SOIL_TYPES.find((t) => t.id === active)!

  useEffect(() => {
    if (!pouring) return
    const t = window.setTimeout(() => setPouring(false), 4600)
    return () => window.clearTimeout(t)
  }, [pouring])

  const soilQuiz = QUIZZES.find((q) => q.id === 'soil')!

  return (
    <section id="types" data-section="07" className="relative bg-cream text-ink">
      <div className="shell pb-20 pt-16 sm:pt-24">
        <SectionHeader
          index="07"
          kicker="Soil types"
          meta="Texture · behaviour · management"
          title={
            <>
              Four textures, <em className="display-italic text-soil">four behaviours.</em>
            </>
          }
          lede={
            <>
              Sand, silt and clay are not soil types in themselves — they are particle-size fractions. Their
              proportions define a texture class, and texture shapes how water, air, nutrients and roots move
              through the ground.
            </>
          }
        />

        <div className="mt-12">
          <ToolFrame
            id="texture-triangle"
            number="07"
            title="The texture triangle"
            instruction={
              <>
                Drag the marker inside the triangle, or move the sliders. The class name updates as the sand, silt
                and clay proportions change. Every position inside the triangle is a valid 100% mixture.
              </>
            }
            footnote="Class boundaries are a generalised teaching approximation of the USDA textural triangle. Laboratory particle-size analysis is the definitive method."
          >
            <TextureTriangle />
          </ToolFrame>
        </div>

        {/* Sample tray */}
        <div className="mt-16 border-t border-ink/15 pt-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="label text-soil">Sample tray</div>
              <h3 className="mt-2 text-display-sm">Compare the four end-members.</h3>
            </div>
            <span className="label hidden text-ink/35 sm:block">Select a sample</span>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {SOIL_TYPES.map((t, i) => (
              <Reveal key={t.id} delay={i * 0.04}>
                <button
                  type="button"
                  onClick={() => {
                    setActive(t.id)
                    setPouring(false)
                  }}
                  aria-pressed={active === t.id}
                  className={cn(
                    'group relative flex w-full flex-col overflow-hidden border p-3 text-left transition-all duration-300',
                    active === t.id
                      ? 'border-forest bg-white/70'
                      : 'border-ink/15 bg-white/30 hover:border-ink/35',
                  )}
                >
                  <div className="h-36 w-full sm:h-40">
                    <SoilColumn type={t} pouring={false} />
                  </div>
                  <div className="mt-1 flex items-baseline justify-between gap-2">
                    <span className="text-[15px] leading-tight">{t.name.replace(' Soil', '')}</span>
                    <span className="font-mono text-[8px] uppercase tracking-[0.12em] text-ink/35">
                      {t.composition.clay}% clay
                    </span>
                  </div>
                  <span className="mt-1 text-[10.5px] leading-snug text-ink/45">{t.tagline}</span>
                  <span
                    className={cn(
                      'mt-2 inline-flex items-center gap-1 font-mono text-[8px] uppercase tracking-[0.14em] transition-colors',
                      active === t.id ? 'text-soil' : 'text-ink/30 group-hover:text-ink/60',
                    )}
                  >
                    {active === t.id ? 'Selected' : 'Inspect'} <ArrowRight className="h-2.5 w-2.5" />
                  </span>
                </button>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Detail */}
        <div className="mt-10 grid grid-cols-1 gap-8 border-t border-ink/15 pt-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <div className="relative overflow-hidden border border-ink/15 bg-gradient-to-b from-cream-dark/60 to-cream">
              <div className="absolute left-4 top-4 z-10">
                <div className="label text-ink/40">Sample {String(SOIL_TYPES.findIndex((t) => t.id === active) + 1).padStart(2, '0')}</div>
                <div className="mt-1 font-display text-[26px] leading-none">{type.name}</div>
              </div>
              <div className="h-[330px] w-full pt-10">
                <SoilColumn key={type.id} type={type} pouring={pouring} large />
              </div>
              <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-3 border-t border-ink/15 pt-3">
                <button
                  type="button"
                  onClick={() => setPouring((p) => !p)}
                  className="btn btn-sm btn-primary"
                  aria-pressed={pouring}
                >
                  <Droplets className="h-3.5 w-3.5" />
                  {pouring ? 'Water draining…' : 'Pour water'}
                </button>
                <div className="text-right">
                  <div className="label text-ink/35">Drainage</div>
                  <div className="font-mono text-[10px] text-ink/60">{type.drainage}</div>
                </div>
              </div>
            </div>
            <p className="mt-3 text-[11px] leading-relaxed text-ink/45">
              Particle sizes are exaggerated so the texture is visible. Water movement is illustrative: real
              infiltration depends on structure, compaction, organic matter and slope as well as texture.
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <h3 className="text-display-sm">{type.tagline}.</h3>
              <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-ink/40">
                Particles {type.particleSize}
              </span>
            </div>
            <p className="mt-3 max-w-prose text-[13.5px] leading-relaxed text-ink/65">{type.description}</p>

            <div className="mt-5">
              <CompositionBar type={type} />
            </div>

            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div>
                <div className="label text-forest-green">Strengths</div>
                <ul className="mt-2 space-y-1.5">
                  {type.advantages.map((a) => (
                    <li key={a} className="flex gap-2 border-t border-ink/10 pt-1.5 text-[12px] leading-snug text-ink/65">
                      <Plus className="mt-0.5 h-3 w-3 shrink-0 text-forest-green" />
                      {a}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <div className="label text-soil">Limitations</div>
                <ul className="mt-2 space-y-1.5">
                  {type.limitations.map((a) => (
                    <li key={a} className="flex gap-2 border-t border-ink/10 pt-1.5 text-[12px] leading-snug text-ink/65">
                      <Minus className="mt-0.5 h-3 w-3 shrink-0 text-soil" />
                      {a}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-6 flex gap-3 border-t border-ink/15 pt-3">
              <Sprout className="mt-0.5 h-4 w-4 shrink-0 text-forest-green" />
              <div>
                <div className="label text-ink/40">In the field</div>
                <p className="mt-1 max-w-prose text-[12.5px] leading-relaxed text-ink/60">{type.agriculture}</p>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-3 gap-3">
              {[
                { k: 'Sand', v: `${type.composition.sand}%` },
                { k: 'Silt', v: `${type.composition.silt}%` },
                { k: 'Clay', v: `${type.composition.clay}%` },
              ].map((s) => (
                <div key={s.k} className="border-t border-ink/15 pt-2">
                  <div className="label text-ink/35">{s.k}</div>
                  <div className="mt-1 font-display text-[22px] leading-none">{s.v}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-16 border-t border-ink/15 pt-10">
          <Quiz quiz={soilQuiz} />
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-3 border-t border-ink/15 pt-4">
          <span className="label text-ink/35">Next — 08 / Soil properties</span>
          <a href="#properties" className="label link-u text-ink/60">
            Measure the invisible
          </a>
        </div>
      </div>
    </section>
  )
}
