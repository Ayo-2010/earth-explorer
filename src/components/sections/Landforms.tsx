import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, MapPin } from 'lucide-react'
import { LANDFORMS, type Landform } from '@/data/topography'
import { SectionHeader } from '@/components/ui/Layout'
import { cn } from '@/lib/utils'

function Plate({ variant, large = false }: { variant: Landform['variant']; large?: boolean }) {
  const sky = `sky-${variant}`
  const water = `water-${variant}`
  const hatch = `hatch-${variant}`
  const rock = `rock-${variant}`

  return (
    <svg viewBox="0 0 360 220" className="h-full w-full" role="img" aria-label={`Illustrated cross-section of ${variant} terrain`}>
      <defs>
        <linearGradient id={sky} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#081712" />
          <stop offset="58%" stopColor="#1e3b32" />
          <stop offset="100%" stopColor="#7f8a6e" />
        </linearGradient>
        <linearGradient id={water} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3d7086" />
          <stop offset="100%" stopColor="#1d3f52" />
        </linearGradient>
        <linearGradient id={rock} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#6f5b45" />
          <stop offset="100%" stopColor="#3a2c20" />
        </linearGradient>
        <pattern id={hatch} width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(20)">
          <line x1="0" y1="0" x2="0" y2="14" stroke="#F4F0E7" strokeOpacity="0.1" />
        </pattern>
      </defs>

      <rect width="360" height="220" fill={`url(#${sky})`} />
      <circle cx="282" cy="50" r="30" fill="#F4D9A0" opacity="0.12" />
      <circle cx="282" cy="50" r="12" fill="#F4D9A0" opacity="0.35" />

      {variant === 'mountains' && (
        <>
          <path d="M0 156 L44 104 L80 134 L118 88 L154 128 L194 98 L232 136 L276 106 L318 142 L360 118 V220 H0 Z" fill="#22362d" opacity="0.85" />
          <path d="M0 190 L38 152 L72 164 L110 98 L142 134 L176 72 L212 130 L246 106 L286 152 L322 134 L360 172 V220 H0 Z" fill="#3b4a40" />
          <path d="M162 96 L176 72 L190 96 L183 92 L176 99 L169 92 Z" fill="#F4F0E7" opacity="0.9" />
          <path d="M100 120 L110 98 L121 120 L115 116 L110 122 L104 116 Z" fill="#F4F0E7" opacity="0.8" />
          <path d="M240 124 L246 106 L254 124 L250 121 L246 126 L242 121 Z" fill="#F4F0E7" opacity="0.7" />
          <path d="M0 190 L38 152 L72 164 L110 98 L142 134 L176 72 L212 130 L246 106 L286 152 L322 134 L360 172 V220 H0 Z" fill={`url(#${hatch})`} />
          <path d="M0 202 C60 192 120 200 180 194 C240 188 300 200 360 192 V220 H0 Z" fill="#16281f" />
          <g stroke="#F4F0E7" strokeOpacity="0.18" fill="none">
            <path d="M30 214 L64 178 L92 200 L124 168" />
            <path d="M238 210 L268 180 L298 202 L330 174" />
          </g>
        </>
      )}

      {variant === 'hills' && (
        <>
          <path d="M0 154 Q54 108 112 142 T224 130 Q286 104 360 146 V220 H0 Z" fill="#2c4437" />
          <path d="M0 176 Q58 136 118 162 T236 152 Q300 132 360 168 V220 H0 Z" fill="#38523f" />
          <path d="M0 198 Q66 158 140 184 T272 174 Q322 162 360 186 V220 H0 Z" fill="#456B4D" />
          <path d="M0 198 Q66 158 140 184 T272 174 Q322 162 360 186 V220 H0 Z" fill={`url(#${hatch})`} opacity="0.6" />
          {[
            { x: 70, y: 158, s: 0.8 },
            { x: 96, y: 170, s: 0.6 },
            { x: 214, y: 150, s: 0.7 },
            { x: 246, y: 158, s: 0.55 },
            { x: 304, y: 172, s: 0.75 },
          ].map((t, i) => (
            <g key={i} transform={`translate(${t.x}, ${t.y}) scale(${t.s})`}>
              <rect x="-1.5" y="-12" width="3" height="12" fill="#1b2c22" />
              <path d="M0 -10 L-9 -24 L-3 -22 L-8 -32 L0 -26 L8 -32 L3 -22 L9 -24 Z" fill="#1e3a2b" />
            </g>
          ))}
          <path d="M0 208 Q80 194 160 204 T360 198 V220 H0 Z" fill="#2f4a38" />
        </>
      )}

      {variant === 'plateau' && (
        <>
          <path d="M0 166 H360 V220 H0 Z" fill="#2b3d31" />
          <path d="M58 166 L70 86 L266 86 L280 166 Z" fill={`url(#${rock})`} />
          <rect x="70" y="82" width="196" height="8" fill="#9a7d5c" />
          <path d="M70 86 L266 86" stroke="#F4F0E7" strokeOpacity="0.3" />
          {[102, 118, 134, 150].map((yy, i) => (
            <line key={yy} x1={62 + i * 3} y1={yy} x2={276 - i * 3} y2={yy} stroke="#F4F0E7" strokeOpacity={0.16 + (i % 2) * 0.08} />
          ))}
          <path d="M58 166 L40 182 L300 182 L280 166 Z" fill="#4a382a" opacity="0.8" />
          <path d="M192 86 L198 128 L206 166 L214 128 L220 86 Z" fill="#22362d" opacity="0.65" />
          <path d="M198 128 L206 166 L214 128 Z" fill="#315F79" opacity="0.5" />
          <path d="M0 200 C80 190 160 196 240 192 C300 190 330 194 360 192 V220 H0 Z" fill="#24382c" />
          <g stroke="#F4F0E7" strokeOpacity="0.16" fill="none">
            <path d="M60 208 L100 196 L140 204 L180 196" />
            <path d="M220 204 L260 196 L300 202" />
          </g>
        </>
      )}

      {variant === 'plain' && (
        <>
          <path d="M0 148 L60 138 L120 146 L180 134 L250 144 L310 136 L360 146 V220 H0 Z" fill="#3f5a41" />
          <path d="M0 158 L360 152 V220 H0 Z" fill="#4d6a48" />
          {[0, 1, 2, 3].map((i) => (
            <path
              key={i}
              d={`M0 ${170 + i * 14} Q90 ${164 + i * 14} 180 ${170 + i * 14} T360 ${166 + i * 14}`}
              stroke="#2c4632"
              strokeOpacity="0.6"
              fill="none"
            />
          ))}
          <path d="M170 150 C160 168 130 178 118 196 C108 210 100 216 92 220 L128 220 C138 204 150 192 162 180 C172 170 180 162 186 152 Z" fill={`url(#${water})`} />
          <path d="M170 150 C160 168 130 178 118 196" stroke="#9DC7D8" strokeOpacity="0.5" fill="none" />
          {[60, 86, 230, 260, 290, 320].map((x, i) => (
            <g key={x} transform={`translate(${x}, ${154 - (i % 2) * 4}) scale(${0.4 + (i % 3) * 0.08})`}>
              <rect x="-1" y="-8" width="2" height="8" fill="#1b2c22" />
              <path d="M0 -7 L-6 -16 L-2 -15 L-5 -22 L0 -18 L5 -22 L2 -15 L6 -16 Z" fill="#1e3a2b" />
            </g>
          ))}
          <path d="M0 210 C80 202 160 208 240 204 C300 202 330 206 360 204 V220 H0 Z" fill="#3b573d" />
        </>
      )}

      {variant === 'valley' && (
        <>
          <path d="M0 46 L124 196 L0 220 Z" fill="#4a3a2b" />
          <path d="M360 46 L236 196 L360 220 Z" fill="#4a3a2b" />
          {[0, 1, 2, 3].map((i) => (
            <g key={i} stroke="#F4F0E7" strokeOpacity="0.13" fill="none">
              <path d={`M0 ${76 + i * 26} L${104 + i * 6} ${170 + i * 12}`} />
              <path d={`M360 ${76 + i * 26} L${256 - i * 6} ${170 + i * 12}`} />
            </g>
          ))}
          <path d="M124 196 L236 196 L214 220 L146 220 Z" fill="#2c3f33" />
          <path d="M150 172 C158 186 166 200 168 220 L196 220 C194 200 200 186 208 172 Z" fill={`url(#${water})`} />
          <path d="M150 172 C158 186 166 200 168 220" stroke="#9DC7D8" strokeOpacity="0.45" fill="none" />
          <path d="M0 46 L124 196 L0 220 Z" fill={`url(#${hatch})`} opacity="0.5" />
          <path d="M360 46 L236 196 L360 220 Z" fill={`url(#${hatch})`} opacity="0.5" />
          {[36, 62, 292, 318].map((x, i) => (
            <g key={x} transform={`translate(${x}, ${58 + i * 12}) scale(0.6)`}>
              <path d="M0 -6 L-6 -18 L0 -14 L6 -18 Z" fill="#1e3a2b" />
            </g>
          ))}
        </>
      )}

      {variant === 'basin' && (
        <>
          <path d="M0 54 C58 54 78 112 116 158 C96 176 60 198 0 220 Z" fill="#4a3a2b" />
          <path d="M360 54 C302 54 282 112 244 158 C264 176 300 198 360 220 Z" fill="#4a3a2b" />
          <path d="M0 54 C58 54 78 112 116 158 L0 220 Z" fill={`url(#${hatch})`} opacity="0.4" />
          <path d="M360 54 C302 54 282 112 244 158 L360 220 Z" fill={`url(#${hatch})`} opacity="0.4" />
          <path d="M116 158 C150 174 210 174 244 158 L300 220 L60 220 Z" fill="#5b4530" />
          {[176, 190, 204].map((yy) => (
            <path key={yy} d={`M${118 + (yy - 158) * 1.1} ${yy} Q180 ${yy - 8} ${242 - (yy - 158) * 1.1} ${yy}`} stroke="#F4F0E7" strokeOpacity="0.12" fill="none" />
          ))}
          <ellipse cx="180" cy="192" rx="48" ry="9" fill={`url(#${water})`} />
          <ellipse cx="180" cy="192" rx="48" ry="9" fill="none" stroke="#9DC7D8" strokeOpacity="0.3" />
          <path d="M92 138 C120 152 140 158 180 160 C220 158 240 152 268 138" stroke="#D8C19A" strokeOpacity="0.5" strokeDasharray="4 4" fill="none" />
          <text x="180" y="128" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="7" letterSpacing="1.4" fill="#D8C19A" fillOpacity="0.6">
            RIM
          </text>
          <path d="M0 210 C60 202 120 208 180 206 C240 204 300 210 360 206 V220 H0 Z" fill="#24382c" />
        </>
      )}

      {variant === 'delta' && (
        <>
          <rect x="150" y="112" width="210" height="108" fill={`url(#${water})`} />
          <path d="M0 112 H150 V220 H0 Z" fill="#3f5a41" />
          <path d="M150 112 L360 112" stroke="#9DC7D8" strokeOpacity="0.35" />
          <path d="M0 118 L150 118 L150 136 C120 140 90 148 60 156 C36 162 16 168 0 176 Z" fill="#6f5b45" opacity="0.55" />
          <path d="M0 126 C60 128 104 136 150 148 L360 190 L360 202 L150 160 C100 148 50 142 0 140 Z" fill="#8a7355" opacity="0.75" />
          <path d="M0 128 C40 130 84 138 118 150 C136 156 148 164 160 172" stroke={`url(#${water})`} strokeWidth="8" fill="none" />
          <g stroke={`url(#${water})`} strokeWidth="4" fill="none">
            <path d="M150 152 C190 160 220 176 250 190" />
            <path d="M160 166 C196 172 226 186 250 202" />
            <path d="M148 146 C180 148 214 154 246 164" />
          </g>
          {Array.from({ length: 12 }).map((_, i) => (
            <circle key={i} cx={168 + ((i * 41) % 150)} cy={158 + ((i * 29) % 48)} r="1.6" fill="#82966A" opacity="0.6" />
          ))}
          {[0, 1, 2].map((i) => (
            <path key={i} d={`M${200 + i * 46} ${128 + i * 12} q10 -5 20 0`} stroke="#9DC7D8" strokeOpacity="0.4" fill="none" />
          ))}
          <text x="322" y="104" textAnchor="end" fontFamily="IBM Plex Mono, monospace" fontSize="7" letterSpacing="1.4" fill="#9DC7D8" fillOpacity="0.55">
            SEA
          </text>
        </>
      )}

      {variant === 'coast' && (
        <>
          <rect x="0" y="104" width="238" height="116" fill={`url(#${water})`} />
          <path d="M0 104 H360" stroke="#9DC7D8" strokeOpacity="0.25" />
          <path d="M196 58 L244 66 L262 110 L288 142 L330 154 L360 148 V220 H196 Z" fill={`url(#${rock})`} />
          <path d="M196 58 L244 66 L262 110 L288 142 L330 154 L360 148 V220 H196 Z" fill={`url(#${hatch})`} />
          {[86, 104, 122, 140].map((yy, i) => (
            <path key={yy} d={`M${210 + i * 4} ${yy} L${300 + i * 10} ${yy + 14}`} stroke="#F4F0E7" strokeOpacity="0.16" />
          ))}
          <path d="M196 58 L244 66 L238 74 L200 66 Z" fill="#456B4D" />
          <path d="M238 74 C224 92 214 104 206 118 C196 132 186 140 178 148 L238 150 C244 132 252 112 260 96 Z" fill="#D8C19A" opacity="0.7" />
          <path d="M178 148 C150 158 122 166 96 180 C70 194 44 206 18 214 L60 220 C92 206 122 194 150 182 C160 176 170 168 178 160 Z" fill="#C9B79D" opacity="0.55" />
          {[0, 1, 2, 3].map((i) => (
            <path key={i} d={`M${20 + i * 34} ${130 + i * 16} q12 -6 24 0`} stroke="#9DC7D8" strokeOpacity="0.35" fill="none" />
          ))}
          <path d="M0 214 C60 204 120 210 180 204 C220 200 250 204 270 210" stroke="#9DC7D8" strokeOpacity="0.4" fill="none" />
          <g stroke="#1e3a2b" strokeWidth="1.2" fill="none">
            <path d="M300 140 l-4 -14 M300 140 l5 -12 M300 140 l0 -16" />
            <path d="M330 152 l-4 -12 M330 152 l5 -10" />
          </g>
        </>
      )}

      <rect width="360" height="220" fill="none" stroke="#F4F0E7" strokeOpacity="0.16" />
      <g fontFamily="IBM Plex Mono, monospace" fontSize="6.5" letterSpacing="1.2" fill="#F4F0E7" fillOpacity="0.4">
        <text x="12" y="208">{large ? 'SCHEMATIC SECTION · NOT TO SCALE' : 'PLATE'}</text>
        <path d="M300 204 H340" stroke="#F4F0E7" strokeOpacity="0.35" />
        <path d="M300 201 V207 M340 201 V207" stroke="#F4F0E7" strokeOpacity="0.35" />
      </g>
    </svg>
  )
}

export function Landforms() {
  const [active, setActive] = useState<Landform>(LANDFORMS[0])
  const stripRef = useRef<HTMLDivElement>(null)

  const scrollStrip = (dir: -1 | 1) => {
    const el = stripRef.current
    if (!el) return
    el.scrollBy({ left: dir * 340, behavior: 'smooth' })
  }

  const choose = (l: Landform) => {
    setActive(l)
    const el = document.getElementById(`landform-card-${l.id}`)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'nearest' })
  }

  return (
    <section id="landforms" data-section="10" className="relative bg-cream text-ink">
      <div className="shell pb-20 pt-16 sm:pt-24">
        <SectionHeader
          index="10"
          kicker="Landforms"
          meta="Tectonic · erosional · depositional"
          title={
            <>
              The shapes that <em className="display-italic text-soil">repeat.</em>
            </>
          }
          lede={
            <>
              Mountains, plateaus, plains, valleys, basins, deltas and coasts are not random. Each is the visible
              result of uplift, erosion or deposition — often all three acting in sequence.
            </>
          }
        />

        {/* Gallery */}
        <div id="gallery" className="mt-10 scroll-mt-24">
          <div className="flex items-end justify-between border-t border-ink/15 pt-4">
            <div>
              <div className="label text-soil">Field atlas</div>
              <p className="mt-1.5 text-[12.5px] text-ink/50">Eight landform types, drawn as schematic sections.</p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollStrip(-1)}
                aria-label="Scroll landforms left"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-ink/20 text-ink/60 transition-colors hover:border-ink/50 hover:text-ink"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollStrip(1)}
                aria-label="Scroll landforms right"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-ink/20 text-ink/60 transition-colors hover:border-ink/50 hover:text-ink"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div ref={stripRef} className="hide-scrollbar mt-5 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2">
            {LANDFORMS.map((l, i) => (
              <button
                key={l.id}
                id={`landform-card-${l.id}`}
                type="button"
                onClick={() => choose(l)}
                aria-pressed={active.id === l.id}
                className={cn(
                  'group w-[280px] shrink-0 snap-start border text-left transition-all duration-300 sm:w-[320px]',
                  active.id === l.id
                    ? 'border-forest bg-white/60'
                    : 'border-ink/15 bg-white/25 hover:border-ink/35',
                )}
              >
                <div className="relative">
                  <Plate variant={l.variant} />
                  <span className="absolute left-2 top-2 bg-forest/80 px-1.5 py-0.5 font-mono text-[7px] uppercase tracking-[0.14em] text-cream/80">
                    {String(i + 1).padStart(2, '0')} / {l.category}
                  </span>
                </div>
                <div className="p-3.5">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-[18px] leading-tight">{l.name}</span>
                    <ArrowRight
                      className={cn(
                        'h-3.5 w-3.5 shrink-0 transition-transform',
                        active.id === l.id ? 'translate-x-0 text-soil' : '-translate-x-1 text-ink/20 group-hover:translate-x-0',
                      )}
                    />
                  </div>
                  <div className="mt-2 border-t border-ink/10 pt-2">
                    <div className="label text-ink/35">{l.stat.label}</div>
                    <div className="mt-0.5 text-[11px] leading-snug text-ink/60">{l.stat.value}</div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Detail */}
        <div className="mt-10 grid grid-cols-1 gap-8 border-t border-ink/15 pt-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <div className="overflow-hidden border border-ink/15">
              <Plate key={active.id} variant={active.variant} large />
            </div>
            <div className="mt-3 flex items-center justify-between gap-4">
              <span className="flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.14em] text-ink/40">
                <MapPin className="h-3 w-3" /> {active.category}
              </span>
              <span className="label text-ink/30">Schematic · not to scale</span>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div key={active.id} className="anim-rise">
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <h3 className="text-display-sm">{active.name}</h3>
                <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-soil">
                  {active.stat.label}
                </span>
              </div>
              <p className="mt-3 max-w-prose text-[13.5px] leading-relaxed text-ink/70">{active.definition}</p>

              <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="border-t border-ink/15 pt-3">
                  <div className="label text-ink/35">How it forms</div>
                  <p className="mt-1.5 text-[12.5px] leading-relaxed text-ink/65">{active.formation}</p>
                </div>
                <div className="border-t border-ink/15 pt-3">
                  <div className="label text-ink/35">Where to see it</div>
                  <p className="mt-1.5 text-[12.5px] leading-relaxed text-ink/65">{active.example}</p>
                </div>
              </div>

              <div className="mt-5 border-t border-ink/15 pt-3">
                <div className="flex items-start gap-3">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-soil" />
                  <div>
                    <div className="label text-ink/35">Keep in mind</div>
                    <p className="mt-1 max-w-prose text-[12px] leading-relaxed text-ink/55">{active.note}</p>
                  </div>
                </div>
              </div>

              <div className="mt-5 border-t border-ink/15 pt-3">
                <div className="label text-ink/35">{active.stat.label}</div>
                <div className="mt-1 font-display text-[26px] leading-tight text-ink/85">{active.stat.value}</div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-1.5">
              {LANDFORMS.map((l) => (
                <button
                  key={l.id}
                  type="button"
                  onClick={() => setActive(l)}
                  data-active={active.id === l.id}
                  className="chip"
                >
                  {l.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-3 border-t border-ink/15 pt-4">
          <span className="label text-ink/35">Next — 11 / Contour maps</span>
          <Link to="/topography#contours" className="label link-u text-ink/60">
            From terrain to paper
          </Link>
        </div>
      </div>
    </section>
  )
}
