import { useState, type KeyboardEvent as ReactKeyboardEvent } from 'react'
import { ArrowDownRight, Droplets, Mountain, Sprout } from 'lucide-react'
import { SLOPE_POSITIONS } from '@/data/topography'
import { SectionHeader } from '@/components/ui/Layout'
import { cn } from '@/lib/utils'

const surface = (t: number) => ({ x: t * 640, y: 70 + 290 * Math.pow(t, 1.36) })
const thick = (t: number) => 11 + 48 * Math.pow(t, 1.7)

const topPoints = Array.from({ length: 41 }, (_, i) => {
  const p = surface(i / 40)
  return `${p.x.toFixed(1)} ${p.y.toFixed(1)}`
})
const bottomPoints = Array.from({ length: 41 }, (_, i) => {
  const t = 1 - i / 40
  const p = surface(t)
  return `${p.x.toFixed(1)} ${(p.y + thick(t)).toFixed(1)}`
})
const soilPath = `M${topPoints.join('L')}L${bottomPoints.join('L')}Z`
const surfacePath = `M${topPoints.join('L')}`

function bandPath(t0: number, t1: number, offset: (t: number) => number) {
  const pts: string[] = []
  for (let i = 0; i <= 16; i++) {
    const t = t0 + ((t1 - t0) * i) / 16
    const p = surface(t)
    pts.push(`${p.x.toFixed(1)} ${(p.y + offset(t)).toFixed(1)}`)
  }
  return `M${pts.join('L')}`
}

const ZONE_T: Record<string, [number, number]> = { upper: [0, 0.3], middle: [0.3, 0.66], lower: [0.66, 1] }
const MARK_T: Record<string, number> = { upper: 0.16, middle: 0.49, lower: 0.83 }

function SlopeScene({ active, onSelect }: { active: string; onSelect: (id: string) => void }) {
  return (
    <svg
      viewBox="0 0 640 420"
      className="h-auto w-full"
      role="img"
      aria-label="Hillslope cross-section showing a catena: thin soil on the upper slope eroding, a transport zone in the middle, and thick depositional soil on the lower slope, with rain and runoff moving downslope."
    >
      <defs>
        <linearGradient id="st-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0b1e19" />
          <stop offset="60%" stopColor="#1e3d34" />
          <stop offset="100%" stopColor="#5c7465" />
        </linearGradient>
        <linearGradient id="st-rock" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#5b4a3a" />
          <stop offset="55%" stopColor="#3e3a32" />
          <stop offset="100%" stopColor="#2a2a26" />
        </linearGradient>
        <linearGradient id="st-soil" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3a2a1e" />
          <stop offset="55%" stopColor="#6b4327" />
          <stop offset="100%" stopColor="#9a7d5c" />
        </linearGradient>
        <pattern id="st-speck" width="30" height="30" patternUnits="userSpaceOnUse">
          <circle cx="6" cy="10" r="1" fill="#f4f0e7" opacity="0.14" />
          <circle cx="22" cy="20" r="1.4" fill="#0a1c18" opacity="0.28" />
          <circle cx="14" cy="26" r="0.7" fill="#f4f0e7" opacity="0.1" />
        </pattern>
        <pattern id="st-strata" width="140" height="34" patternUnits="userSpaceOnUse">
          <line x1="0" y1="0" x2="140" y2="0" stroke="#f4f0e7" strokeOpacity="0.07" />
          <line x1="0" y1="16" x2="140" y2="16" stroke="#0a1c18" strokeOpacity="0.25" strokeWidth="2" />
        </pattern>
        <clipPath id="st-soil-clip">
          <path d={soilPath} />
        </clipPath>
      </defs>

      <rect width="640" height="420" fill="url(#st-sky)" />

      {/* Clouds */}
      {[
        { x: 90, y: 36, rx: 62, ry: 15 },
        { x: 150, y: 28, rx: 48, ry: 16 },
        { x: 212, y: 40, rx: 58, ry: 13 },
      ].map((c, i) => (
        <ellipse key={i} cx={c.x} cy={c.y} rx={c.rx} ry={c.ry} fill="#F4F0E7" opacity={0.1 + i * 0.02} />
      ))}

      {/* Rain */}
      {Array.from({ length: 22 }).map((_, i) => (
        <line
          key={i}
          x1={20 + i * 15}
          y1={46 + (i % 5) * 12}
          x2={13 + i * 15}
          y2={74 + (i % 5) * 12}
          stroke="#9DC7D8"
          strokeWidth="1.2"
          strokeLinecap="round"
          opacity="0.55"
          className="rain-drop"
          style={{ animationDelay: `${(i % 9) * 0.31}s` }}
        />
      ))}

      {/* Rock body */}
      <path d="M0 70 L640 70 L640 420 L0 420 Z" fill="url(#st-rock)" />
      <path d="M0 70 L640 70 L640 420 L0 420 Z" fill="url(#st-strata)" />

      {/* Soil mantle */}
      <path d={soilPath} fill="url(#st-soil)" />
      <path d={soilPath} fill="url(#st-speck)" />
      <path d={soilPath} fill="none" stroke="#0a1c18" strokeOpacity="0.35" />

      {/* Active zone highlight */}
      {SLOPE_POSITIONS.map((z) => {
        const [t0, t1] = ZONE_T[z.id]
        const isActive = active === z.id
        const p0 = surface(t0)
        const p1 = surface(t1)
        return (
          <g key={z.id}>
            <g clipPath="url(#st-soil-clip)" style={{ opacity: isActive ? 1 : 0, transition: 'opacity 500ms' }}>
              <rect x={p0.x} y={p0.y} width={p1.x - p0.x} height={420 - p0.y} fill="#F4F0E7" opacity="0.09" />
              <rect x={p0.x} y={p0.y} width={p1.x - p0.x} height="4" fill="#D8C19A" opacity="0.8" />
            </g>
            <line
              x1={p0.x}
              y1={p0.y + thick(t0) + 4}
              x2={p0.x}
              y2="410"
              stroke="#F4F0E7"
              strokeOpacity="0.12"
              strokeDasharray="3 5"
            />
          </g>
        )
      })}

      {/* Soil layer thickness callout */}
      <path d={bandPath(0.02, 0.98, (t) => thick(t) / 2)} fill="none" stroke="#D8C19A" strokeOpacity="0.35" strokeWidth="1" strokeDasharray="4 6" className="dash-flow" />

      {/* Runoff along the surface */}
      {[
        [0.04, 0.26],
        [0.34, 0.62],
        [0.7, 0.97],
      ].map(([a, b], i) => (
        <path
          key={i}
          d={bandPath(a, b, () => -7)}
          fill="none"
          stroke="#9DC7D8"
          strokeWidth="1.6"
          strokeOpacity="0.7"
          strokeDasharray="5 7"
          className="dash-flow"
          style={{ animationDelay: `${i * 0.9}s` }}
        />
      ))}

      {/* Surface */}
      <path d={surfacePath} fill="none" stroke="#82966A" strokeWidth="2.4" />

      {/* Grass tufts */}
      {Array.from({ length: 26 }).map((_, i) => {
        const t = 0.02 + (i / 26) * 0.96
        const p = surface(t)
        const h = 4 + (i % 4) * 2 + Math.round(t * 5)
        return (
          <g key={i} stroke="#82966A" strokeWidth="1.2" fill="none" opacity="0.5 + (i % 3) * 0.14">
            <path d={`M${p.x.toFixed(1)} ${p.y.toFixed(1)} l-2 -${h}`} />
            <path d={`M${p.x.toFixed(1)} ${p.y.toFixed(1)} l1 -${h + 3}`} />
            <path d={`M${p.x.toFixed(1)} ${p.y.toFixed(1)} l4 -${h}`} />
          </g>
        )
      })}

      {/* Depositional toe */}
      <path d="M540 368 C570 372 598 382 640 384 L640 420 L520 420 Z" fill="#9A7D5C" opacity="0.4" />
      <path d="M540 368 C570 372 598 382 640 384" fill="none" stroke="#D8C19A" strokeOpacity="0.4" />

      {/* Markers */}
      {SLOPE_POSITIONS.map((z) => {
        const t = MARK_T[z.id]
        const p = surface(t)
        const isActive = active === z.id
        return (
          <g
            key={z.id}
            role="button"
            tabIndex={0}
            aria-label={`${z.name}: ${z.headline}`}
            aria-pressed={isActive}
            onClick={() => onSelect(z.id)}
            onKeyDown={(e: ReactKeyboardEvent<SVGGElement>) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                onSelect(z.id)
              }
            }}
            className="cursor-pointer outline-none"
          >
            <line
              x1={p.x}
              y1={p.y - 20}
              x2={p.x}
              y2={p.y}
              stroke={isActive ? '#F4F0E7' : '#F4F0E7'}
              strokeOpacity={isActive ? 0.8 : 0.35}
              strokeWidth="1.2"
            />
            {isActive && <circle cx={p.x} cy={p.y} r="13" fill="none" stroke="#D8C19A" strokeOpacity="0.6" className="marker-pulse" />}
            <circle
              cx={p.x}
              cy={p.y}
              r={isActive ? 7 : 5.5}
              fill={isActive ? '#D8C19A' : '#F4F0E7'}
              stroke="#102A24"
              strokeWidth="2"
              style={{ transition: 'all 300ms' }}
            />
            <g transform={`translate(${p.x}, ${p.y - 30})`}>
              <rect
                x={-56}
                y={-17}
                width="112"
                height="22"
                rx="11"
                fill="#0A1C18"
                fillOpacity={isActive ? 0.9 : 0.6}
                stroke={isActive ? '#D8C19A' : '#F4F0E7'}
                strokeOpacity={isActive ? 0.7 : 0.18}
              />
              <text
                x="0"
                y="-2"
                textAnchor="middle"
                fontFamily="IBM Plex Mono, monospace"
                fontSize="8"
                letterSpacing="1.4"
                fill={isActive ? '#D8C19A' : '#F4F0E7'}
                fillOpacity={isActive ? 1 : 0.7}
              >
                {z.label} · {z.name.toUpperCase()}
              </text>
            </g>
          </g>
        )
      })}

      <g fontFamily="IBM Plex Mono, monospace" fontSize="7.5" letterSpacing="1.2" fill="#F4F0E7" fillOpacity="0.4">
        <text x="20" y="404">BEDROCK / WEATHERED ROCK</text>
        <text x="620" y="48" textAnchor="end">
          RAIN &amp; RUNOFF →
        </text>
      </g>
    </svg>
  )
}

export function SoilTopography() {
  const [active, setActive] = useState('upper')
  const position = SLOPE_POSITIONS.find((p) => p.id === active)!

  return (
    <section id="soil-topography" data-section="12" className="relative bg-cream text-ink">
      <div className="shell pb-20 pt-16 sm:pt-24">
        <SectionHeader
          index="12"
          kicker="Soil & topography"
          meta="A sequence down the slope"
          title={
            <>
              A slope is a <em className="display-italic text-soil">sequence.</em>
            </>
          }
          lede={
            <>
              Walk down a hillside and the soil changes beneath your feet. Soil scientists call this downslope
              sequence a catena: erosion strips the upper slope, material moves across the middle, and deposition
              builds the lower slope.
            </>
          }
        />

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <div className="overflow-hidden border border-ink/15 bg-forest-deep">
              <SlopeScene active={active} onSelect={setActive} />
            </div>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
              <span className="label text-ink/35">Rain is falling · select a slope position</span>
              <span className="font-mono text-[8.5px] uppercase tracking-[0.14em] text-ink/30">
                Schematic · not to scale
              </span>
            </div>

            <div className="mt-5 grid grid-cols-3 gap-3">
              {[
                { icon: ArrowDownRight, label: 'Erosion', note: 'upper slope: material leaves' },
                { icon: Droplets, label: 'Transport', note: 'middle slope: material passes through' },
                { icon: Mountain, label: 'Deposition', note: 'lower slope: material arrives' },
              ].map((s, i) => (
                <div key={s.label} className="border-t border-ink/15 pt-2.5">
                  <s.icon className="h-4 w-4 text-soil" />
                  <div className="mt-1.5 label text-ink/35">
                    {String(i + 1).padStart(2, '0')} · {s.label}
                  </div>
                  <p className="mt-1 text-[10.5px] leading-snug text-ink/50">{s.note}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="border-t border-ink/15 pt-4">
              <div className="label text-soil">Choose a position</div>
              <div className="mt-3 flex flex-col gap-1.5">
                {SLOPE_POSITIONS.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setActive(p.id)}
                    aria-pressed={active === p.id}
                    className={cn(
                      'flex items-center gap-4 border px-4 py-3 text-left transition-all duration-300',
                      active === p.id
                        ? 'border-forest bg-forest text-cream'
                        : 'border-ink/15 bg-white/30 text-ink hover:border-ink/40',
                    )}
                  >
                    <span
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full font-mono text-[9px]"
                      style={{ background: active === p.id ? '#D8C19A' : p.color, color: active === p.id ? '#102A24' : '#F4F0E7' }}
                    >
                      {p.label}
                    </span>
                    <span className="flex-1">
                      <span className="block text-[15px] leading-tight">{p.name}</span>
                      <span className={cn('mt-0.5 block text-[11px]', active === p.id ? 'text-cream/55' : 'text-ink/45')}>
                        {p.headline}
                      </span>
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-6 border-t border-ink/15 pt-5" key={position.id}>
              <div className="anim-rise">
                <div className="label text-soil">{position.label} / 03 · {position.name}</div>
                <h3 className="mt-2 text-display-sm">{position.headline}.</h3>
                <p className="mt-3 max-w-prose text-[13px] leading-relaxed text-ink/65">{position.process}</p>

                <dl className="mt-5 space-y-2.5">
                  {[
                    { k: 'Depth', v: position.depth },
                    { k: 'Moisture', v: position.moisture },
                    { k: 'Nutrients', v: position.nutrients },
                  ].map((row) => (
                    <div key={row.k} className="grid grid-cols-[74px_1fr] gap-3 border-t border-ink/12 pt-2">
                      <dt className="label pt-0.5 text-ink/35">{row.k}</dt>
                      <dd className="text-[12.5px] leading-snug text-ink/70">{row.v}</dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-4 flex gap-3 border-t border-ink/12 pt-3">
                  <Sprout className="mt-0.5 h-4 w-4 shrink-0 text-forest-green" />
                  <p className="text-[11.5px] leading-relaxed text-ink/50">{position.note}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Catena concept */}
        <div className="mt-14 grid grid-cols-1 gap-8 border-t border-ink/15 pt-6 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="label text-soil">Toposequence</div>
            <h3 className="mt-2 text-display-sm">
              One parent material, <em className="display-italic">many soils.</em>
            </h3>
            <p className="mt-3 max-w-md text-[12.5px] leading-relaxed text-ink/55">
              The word catena comes from the Latin for “chain”. Even where the underlying rock is the same, soil
              depth, colour, drainage and chemistry differ along the chain because water and sediment move down
              the slope.
            </p>
          </div>
          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 gap-x-8 sm:grid-cols-2">
              {[
                {
                  k: 'Depth',
                  v: 'Thicker downhill',
                  n: 'Eroded material from above collects at the foot of the slope, so lower-slope soils are often deeper.',
                },
                {
                  k: 'Water',
                  v: 'Converges below',
                  n: 'Water sheds from the upper slope and lingers lower down. Soils may be drier upslope and wetter downslope.',
                },
                {
                  k: 'Chemistry',
                  v: 'Mobile nutrients collect',
                  n: 'Dissolved and clay-bound nutrients move downslope. In dry climates, salts may also accumulate at the base.',
                },
                {
                  k: 'Management',
                  v: 'Treat each zone differently',
                  n: 'Upper slopes need cover and careful runoff control; lower slopes may need drainage where water collects.',
                },
              ].map((r) => (
                <div key={r.k} className="border-t border-ink/12 py-4">
                  <div className="label text-ink/35">{r.k}</div>
                  <div className="mt-1 font-display text-[20px] leading-tight">{r.v}</div>
                  <p className="mt-1.5 text-[11.5px] leading-relaxed text-ink/50">{r.n}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-3 border-t border-ink/15 pt-4">
          <span className="label text-ink/35">Next — 13 / Processes that shape land</span>
          <a href="#processes" className="label link-u text-ink/60">
            Weathering, erosion, deposition
          </a>
        </div>
      </div>
    </section>
  )
}
