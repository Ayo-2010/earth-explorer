import { useEffect, useRef, useState } from 'react'
import { ChevronDown, MousePointerClick } from 'lucide-react'
import { SOIL_HORIZONS, type SoilHorizon } from '@/data/soil'
import { SectionHeader } from '@/components/ui/Layout'
import { Reveal } from '@/components/ui/Reveal'
import { cn } from '@/lib/utils'

const DEPTH = 240
const TOP = 44
const HEIGHT = 596
const y = (cm: number) => TOP + (cm / DEPTH) * HEIGHT

const BOTTOMS: Record<SoilHorizon['id'], number> = { O: 5, A: 30, E: 50, B: 100, C: 150, R: 240 }

export function ProfileDiagram({
  active,
  onSelect,
}: {
  active: SoilHorizon['id']
  onSelect: (id: SoilHorizon['id']) => void
}) {
  return (
    <svg
      viewBox="0 0 360 700"
      className="h-full w-full"
      role="img"
      aria-label="Soil profile from the surface to 240 centimetres, with horizons O, A, E, B, C and R. Click a layer to read its description."
    >
      <defs>
        {SOIL_HORIZONS.map((h) => (
          <linearGradient key={h.id} id={`sp-${h.id}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={h.colorAlt} />
            <stop offset="100%" stopColor={h.color} />
          </linearGradient>
        ))}
        <pattern id="sp-speck" width="26" height="26" patternUnits="userSpaceOnUse">
          <circle cx="5" cy="8" r="1" fill="#f4f0e7" opacity="0.16" />
          <circle cx="18" cy="19" r="1.4" fill="#0a1c18" opacity="0.25" />
          <circle cx="12" cy="24" r="0.7" fill="#f4f0e7" opacity="0.12" />
        </pattern>
        <pattern id="sp-rock" width="24" height="24" patternUnits="userSpaceOnUse" patternTransform="rotate(16)">
          <line x1="0" y1="0" x2="0" y2="24" stroke="#f4f0e7" strokeOpacity="0.13" />
          <line x1="10" y1="0" x2="10" y2="24" stroke="#0a1c18" strokeOpacity="0.2" />
        </pattern>
        <pattern id="sp-blocky" width="34" height="26" patternUnits="userSpaceOnUse">
          <path d="M0 0 H34 M0 13 H34 M17 0 V13 M34 13 V26" stroke="#2b1d14" strokeOpacity="0.18" fill="none" />
        </pattern>
        <clipPath id="sp-clip">
          <rect x="60" y={TOP} width="220" height={HEIGHT} />
        </clipPath>
      </defs>

      {/* Block shadow / frame */}
      <rect x="56" y={TOP - 4} width="228" height={HEIGHT + 8} fill="#1B2420" opacity="0.08" />
      <rect x="60" y={TOP} width="220" height={HEIGHT} fill="#1B2420" opacity="0.1" />

      <g clipPath="url(#sp-clip)">
        {SOIL_HORIZONS.map((h) => {
          const top = y(h.top)
          const bottom = y(BOTTOMS[h.id])
          const isActive = active === h.id
          return (
            <g
              key={h.id}
              style={{ opacity: isActive ? 1 : 0.62, transition: 'opacity 500ms' }}
              onClick={() => onSelect(h.id)}
              className="cursor-pointer"
            >
              <rect x="60" y={top} width="220" height={bottom - top} fill={`url(#sp-${h.id})`} />
              <rect x="60" y={top} width="220" height={bottom - top} fill="url(#sp-speck)" />
              {h.id === 'B' && <rect x="60" y={top} width="220" height={bottom - top} fill="url(#sp-blocky)" />}
              {h.id === 'R' && <rect x="60" y={top} width="220" height={bottom - top} fill="url(#sp-rock)" />}

              {/* Boundary */}
              <line x1="60" y1={top} x2="280" y2={top} stroke="#0a1c18" strokeOpacity="0.35" strokeWidth="1" />

              {/* Litter in the O horizon */}
              {h.id === 'O' &&
                Array.from({ length: 16 }).map((_, i) => (
                  <path
                    key={i}
                    d={`M${68 + i * 13} ${top + 4} q5 -5 9 0`}
                    stroke="#8a6a4a"
                    strokeWidth="1.4"
                    fill="none"
                    opacity="0.75"
                  />
                ))}

              {/* Pebbles in C */}
              {h.id === 'C' &&
                Array.from({ length: 9 }).map((_, i) => (
                  <ellipse
                    key={i}
                    cx={78 + ((i * 47) % 180)}
                    cy={top + 14 + ((i * 29) % Math.max(10, bottom - top - 24))}
                    rx={5 + (i % 3) * 3}
                    ry={3 + (i % 2) * 2}
                    fill="#c9b79d"
                    opacity="0.35"
                  />
                ))}

              {/* Fractures in R */}
              {h.id === 'R' && (
                <g stroke="#2c2c27" strokeWidth="1.6" fill="none" opacity="0.55">
                  <path d={`M110 ${top + 8} L124 ${top + 48} L112 ${top + 86} L130 ${top + 120}`} />
                  <path d={`M212 ${top + 14} L200 ${top + 58} L216 ${top + 92}`} />
                </g>
              )}
            </g>
          )
        })}

        {/* Roots */}
        <g stroke="#e2d3b6" strokeOpacity="0.45" fill="none">
          <path d="M150 44 C146 80 158 104 152 138 C148 162 160 180 156 210" strokeWidth="2.2" />
          <path d="M150 86 C132 98 122 112 118 128" strokeWidth="1.2" />
          <path d="M156 150 C174 162 184 178 186 196" strokeWidth="1.2" />
          <path d="M226 44 C222 66 232 82 228 104" strokeWidth="1.6" />
          <path d="M228 72 C244 82 250 94 252 108" strokeWidth="1" />
          <path d="M98 44 C102 60 96 74 100 90" strokeWidth="1.2" />
        </g>

        {/* Worm */}
        <g style={{ animation: 'wormCrawl 8s ease-in-out infinite' }}>
          <path
            d="M180 96 q6 -8 12 0 q6 8 12 0 q6 -8 12 0"
            stroke="#d8a08a"
            strokeWidth="3"
            fill="none"
            strokeLinecap="round"
            opacity="0.75"
          />
        </g>

        {/* Percolating water */}
        {[0, 1, 2].map((i) => (
          <circle
            key={i}
            cx={196 + i * 22}
            cy={50}
            r="2"
            fill="#9DC7D8"
            opacity="0.6"
            style={{ animation: `droplet ${5 + i * 1.4}s linear infinite`, animationDelay: `${i * 1.2}s` }}
          />
        ))}
      </g>

      {/* Active outline */}
      {SOIL_HORIZONS.map((h) => {
        if (h.id !== active) return null
        const top = y(h.top)
        const bottom = y(BOTTOMS[h.id])
        return (
          <rect
            key={h.id}
            x="57"
            y={top + 1}
            width="226"
            height={Math.max(3, bottom - top - 2)}
            fill="none"
            stroke="#F4F0E7"
            strokeWidth="2"
            strokeOpacity="0.9"
            style={{ transition: 'all 400ms' }}
          />
        )
      })}

      {/* Depth ruler */}
      <line x1="44" y1={TOP} x2="44" y2={TOP + HEIGHT} stroke="#1B2420" strokeOpacity="0.3" />
      {[0, 20, 40, 60, 80, 100, 120, 140, 160, 180, 200, 220, 240].map((cm) => (
        <g key={cm}>
          <line
            x1="38"
            y1={y(cm)}
            x2="44"
            y2={y(cm)}
            stroke="#1B2420"
            strokeOpacity={cm % 40 === 0 ? 0.45 : 0.22}
          />
          <text
            x="32"
            y={y(cm) + 3}
            textAnchor="end"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="7.5"
            fill="#1B2420"
            fillOpacity="0.45"
          >
            {cm}
          </text>
        </g>
      ))}
      <text
        x="12"
        y={TOP + HEIGHT / 2}
        textAnchor="middle"
        fontFamily="IBM Plex Mono, monospace"
        fontSize="7"
        letterSpacing="2"
        fill="#1B2420"
        fillOpacity="0.35"
        transform={`rotate(-90 12 ${TOP + HEIGHT / 2})`}
      >
        DEPTH · CM
      </text>

      {/* Horizon labels */}
      {SOIL_HORIZONS.map((h) => {
        const center = (y(h.top) + y(BOTTOMS[h.id])) / 2
        const isActive = active === h.id
        return (
          <g
            key={h.id}
            onClick={() => onSelect(h.id)}
            className="cursor-pointer"
            style={{ opacity: isActive ? 1 : 0.45, transition: 'opacity 400ms' }}
          >
            <line x1="284" y1={center} x2="300" y2={center} stroke="#1B2420" strokeOpacity="0.35" />
            <text
              x="306"
              y={center + 4}
              fontFamily="IBM Plex Mono, monospace"
              fontSize="13"
              fill="#1B2420"
              fillOpacity="0.85"
            >
              {h.id}
            </text>
            <text
              x="322"
              y={center + 3}
              fontFamily="IBM Plex Mono, monospace"
              fontSize="6.5"
              letterSpacing="1"
              fill="#1B2420"
              fillOpacity="0.4"
            >
              {h.depth}
            </text>
          </g>
        )
      })}

      {/* Surface marker */}
      <g fontFamily="IBM Plex Mono, monospace" fontSize="7" letterSpacing="1.4" fill="#1B2420" fillOpacity="0.4">
        <line x1="60" y1={TOP - 8} x2="280" y2={TOP - 8} stroke="#1B2420" strokeOpacity="0.3" />
        <text x="60" y={TOP - 13}>SURFACE</text>
        <text x="280" y={TOP - 13} textAnchor="end">240 CM</text>
      </g>
    </svg>
  )
}

export function SoilProfile() {
  const [active, setActive] = useState<SoilHorizon['id']>('A')
  const cardRefs = useRef<Record<string, HTMLDivElement | null>>({})

  useEffect(() => {
    const els = Object.values(cardRefs.current).filter((el): el is HTMLDivElement => Boolean(el))
    if (!els.length || typeof IntersectionObserver === 'undefined') return
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('data-horizon') as SoilHorizon['id'] | null
            if (id) setActive(id)
          }
        })
      },
      { rootMargin: '-42% 0px -42% 0px', threshold: 0 },
    )
    els.forEach((el) => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  const select = (id: SoilHorizon['id']) => {
    setActive(id)
    const el = document.getElementById(`horizon-${id}`)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }

  return (
    <section id="profile" data-section="06" className="relative bg-cream text-ink">
      <div className="shell pb-20 pt-16 sm:pt-24">
        <SectionHeader
          index="06"
          kicker="The soil profile"
          meta="Horizons · depth · process"
          title={
            <>
              Read the ground like a <em className="display-italic text-soil">book.</em>
            </>
          }
          lede={
            <>
              Dig a pit and the soil resolves into layers. Each horizon records a different process: organic
              accumulation at the surface, leaching in the middle, accumulation below, weathering at depth.
            </>
          }
        />

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <div className="lg:sticky lg:top-24">
              <div className="relative h-[440px] border border-ink/15 bg-gradient-to-b from-cream-dark/50 to-cream p-2 sm:h-[540px] lg:h-[calc(100vh-9rem)] lg:max-h-[720px]">
                <ProfileDiagram active={active} onSelect={select} />
              </div>
              <div className="mt-3 flex items-center justify-between gap-4">
                <span className="flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.14em] text-ink/40">
                  <MousePointerClick className="h-3 w-3" /> Click any layer
                </span>
                <span className="label text-ink/35">Not to scale</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="border-t border-ink/15 pt-5">
              <div className="label text-soil">Horizon by horizon</div>
              <p className="mt-3 max-w-prose text-[13.5px] leading-relaxed text-ink/65">
                The set of horizons in a soil is called its profile. Not every soil has every horizon: an E
                horizon is common under forest but absent in many grasslands, and a young soil may have only a
                thin A over C.
              </p>
              <p className="mt-2 max-w-prose text-[12px] leading-relaxed text-ink/45">
                Scroll the descriptions — the diagram follows the layer you are reading.
              </p>
            </div>

            <div className="mt-4">
              {SOIL_HORIZONS.map((h, i) => {
                const isActive = active === h.id
                return (
                  <div
                    key={h.id}
                    id={`horizon-${h.id}`}
                    data-horizon={h.id}
                    ref={(el) => {
                      cardRefs.current[h.id] = el
                    }}
                    className={cn(
                      'scroll-mt-28 border-t py-6 transition-colors duration-300',
                      isActive ? 'border-ink/40' : 'border-ink/12',
                    )}
                  >
                    <Reveal delay={i * 0.03}>
                      <button
                        type="button"
                        onClick={() => select(h.id)}
                        className="flex w-full items-start gap-4 text-left"
                        aria-expanded={isActive}
                      >
                        <span
                          className={cn(
                            'flex h-11 w-11 shrink-0 items-center justify-center rounded-full border font-display text-[20px] transition-colors',
                            isActive ? 'border-forest bg-forest text-cream' : 'border-ink/20 text-ink/60',
                          )}
                          style={isActive ? undefined : { background: h.color, color: '#F4F0E7' }}
                        >
                          {h.id}
                        </span>
                        <span className="flex-1">
                          <span className="flex flex-wrap items-baseline justify-between gap-2">
                            <span className="text-[21px] leading-tight">{h.name}</span>
                            <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-ink/40">
                              {h.depth}
                            </span>
                          </span>
                          <span className="mt-1 block text-[12.5px] leading-relaxed text-ink/60">
                            {h.composition}
                          </span>
                        </span>
                        <ChevronDown
                          className={cn(
                            'mt-2 h-4 w-4 shrink-0 text-ink/30 transition-transform',
                            isActive && 'rotate-180 text-soil',
                          )}
                        />
                      </button>

                      <div
                        className={cn(
                          'grid overflow-hidden transition-all duration-500 ease-editorial',
                          isActive ? 'mt-4 grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0',
                        )}
                      >
                        <div className="min-h-0">
                          <div className="grid grid-cols-1 gap-4 pl-0 sm:grid-cols-2 sm:pl-[60px]">
                            <div>
                              <div className="label text-ink/35">Why it matters</div>
                              <p className="mt-1.5 text-[12px] leading-relaxed text-ink/65">{h.importance}</p>
                            </div>
                            <div>
                              <div className="label text-ink/35">Life in this layer</div>
                              <p className="mt-1.5 text-[12px] leading-relaxed text-ink/65">{h.life}</p>
                            </div>
                          </div>
                          <div className="mt-4 flex flex-wrap gap-1.5 sm:pl-[60px]">
                            {h.characteristics.map((c) => (
                              <span
                                key={c}
                                className="rounded-full border border-ink/12 px-2.5 py-1 font-mono text-[8.5px] uppercase tracking-[0.1em] text-ink/45"
                              >
                                {c}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </Reveal>
                  </div>
                )
              })}
            </div>

            <div className="mt-4 border-t border-ink/15 pt-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <div className="label text-ink/35">Solum</div>
                  <p className="mt-1 text-[12px] leading-relaxed text-ink/55">
                    The actively developed part of the profile — usually O, A, E and B horizons.
                  </p>
                </div>
                <div>
                  <div className="label text-ink/35">Regolith</div>
                  <p className="mt-1 text-[12px] leading-relaxed text-ink/55">
                    All loose, weathered material above solid bedrock, including the soil and the C horizon.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-3 border-t border-ink/15 pt-4">
          <span className="label text-ink/35">Next — 07 / Soil types</span>
          <a href="#types" className="label link-u text-ink/60">
            From layers to texture
          </a>
        </div>
      </div>
    </section>
  )
}
