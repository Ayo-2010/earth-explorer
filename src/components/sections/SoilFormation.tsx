import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Pause, Play, RotateCcw, Waves } from 'lucide-react'
import { FORMATION_FACTORS, FORMATION_STAGES } from '@/data/soil'
import { useReducedMotion, useScrollProgress } from '@/lib/hooks'
import { Reveal } from '@/components/ui/Reveal'
import { cn } from '@/lib/utils'

/** Illustrative timescales — order of magnitude only, not a dating result. */
const STAGE_TIME = [
  'Year zero',
  '10¹ – 10² years',
  '10² years',
  '10² – 10³ years',
  '10³ years',
  '10³ – 10⁴ years',
  '10⁴ years +',
]

const GROWTH = [0, 0, 26, 38, 58, 88, 120]
const SURFACE = 320

function SoilScene({ stage }: { stage: number }) {
  const g = GROWTH[stage]
  const k = g / 120
  const on = (n: number) => (stage >= n ? 1 : 0)
  const transition = 'opacity 700ms cubic-bezier(0.22,1,0.36,1)'

  const bands = [
    { code: 'O', name: 'Organic', y: SURFACE + 4 * k, color: '#2C1E15' },
    { code: 'A', name: 'Topsoil', y: SURFACE + 22 * k, color: '#3F2B1D' },
    { code: 'E', name: 'Eluviated', y: SURFACE + 44 * k, color: '#8A7355' },
    { code: 'B', name: 'Subsoil', y: SURFACE + 72 * k, color: '#6B4327' },
    { code: 'C', name: 'Parent material', y: SURFACE + 106 * k, color: '#9A7D5C' },
  ]

  return (
    <svg
      viewBox="0 0 900 660"
      preserveAspectRatio="xMidYMid slice"
      className="h-full w-full"
      role="img"
      aria-label={`Soil formation stage ${stage + 1}: ${FORMATION_STAGES[stage].title}. A cutaway block shows rock breaking down into a layered soil profile over time.`}
    >
      <defs>
        <linearGradient id="sf-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#06130f" />
          <stop offset="45%" stopColor="#123029" />
          <stop offset="82%" stopColor="#3d5a4d" />
          <stop offset="100%" stopColor="#8a9478" />
        </linearGradient>
        <radialGradient id="sf-sun" cx="50%" cy="50%">
          <stop offset="0%" stopColor="#F4D9A0" stopOpacity="0.9" />
          <stop offset="40%" stopColor="#F4D9A0" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#F4D9A0" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="sf-rock" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#5b584d" />
          <stop offset="55%" stopColor="#46453d" />
          <stop offset="100%" stopColor="#33332d" />
        </linearGradient>
        <pattern id="sf-speck" width="34" height="34" patternUnits="userSpaceOnUse">
          <circle cx="6" cy="9" r="1" fill="#f4f0e7" opacity="0.12" />
          <circle cx="22" cy="21" r="1.6" fill="#0a1c18" opacity="0.35" />
          <circle cx="13" cy="28" r="0.8" fill="#f4f0e7" opacity="0.1" />
          <circle cx="28" cy="5" r="0.7" fill="#d8c19a" opacity="0.18" />
        </pattern>
        <pattern id="sf-strata" width="120" height="46" patternUnits="userSpaceOnUse">
          <line x1="0" y1="0" x2="120" y2="0" stroke="#e8e2d6" strokeOpacity="0.07" strokeWidth="1" />
          <line x1="0" y1="22" x2="120" y2="22" stroke="#0a1c18" strokeOpacity="0.25" strokeWidth="2" />
        </pattern>
        <filter id="sf-blur">
          <feGaussianBlur stdDeviation="12" />
        </filter>
      </defs>

      {/* Sky */}
      <rect x="0" y="0" width="900" height={SURFACE + 4} fill="url(#sf-sky)" />
      <circle cx="712" cy="176" r="210" fill="url(#sf-sun)" />
      <circle cx="712" cy="176" r="30" fill="#f4d9a0" opacity="0.5" filter="url(#sf-blur)" />
      {[
        { x: 170, y: 120, rx: 150, ry: 12, o: 0.07 },
        { x: 480, y: 86, rx: 120, ry: 9, o: 0.06 },
        { x: 320, y: 180, rx: 190, ry: 14, o: 0.05 },
      ].map((c, i) => (
        <ellipse key={i} cx={c.x} cy={c.y} rx={c.rx} ry={c.ry} fill="#f4f0e7" opacity={c.o} filter="url(#sf-blur)" />
      ))}

      {/* Rain — weathering agent */}
      <g style={{ opacity: on(1) * 0.8, transition }}>
        {Array.from({ length: 14 }).map((_, i) => (
          <line
            key={i}
            x1={70 + i * 52}
            y1={40 + (i % 4) * 26}
            x2={62 + i * 52}
            y2={74 + (i % 4) * 26}
            stroke="#9DC7D8"
            strokeWidth="1.4"
            strokeLinecap="round"
            className="rain-drop"
            style={{ animationDelay: `${(i % 7) * 0.37}s` }}
          />
        ))}
      </g>

      {/* Rock body */}
      <rect x="0" y={SURFACE} width="900" height={660 - SURFACE} fill="url(#sf-rock)" />
      <rect x="0" y={SURFACE} width="900" height={660 - SURFACE} fill="url(#sf-strata)" />
      <rect x="0" y={SURFACE} width="900" height={660 - SURFACE} fill="url(#sf-speck)" />

      {/* Fractures — appear with weathering */}
      <g stroke="#23231f" strokeWidth="1.6" fill="none" style={{ opacity: on(1), transition }}>
        <path d="M150 322 L168 366 L150 402 L176 448 L164 492" />
        <path d="M168 366 L206 382 L228 420" strokeWidth="1" />
        <path d="M480 322 L462 360 L488 392 L470 436 L492 470" />
        <path d="M462 360 L424 374" strokeWidth="1" />
        <path d="M700 322 L716 352 L702 390 L728 424" strokeWidth="1.2" />
        <path d="M716 352 L752 366" strokeWidth="0.9" />
      </g>

      {/* Freeze–thaw wedge */}
      <g style={{ opacity: on(1) * 0.85, transition }}>
        <path d="M480 322 L492 352 L468 352 Z" fill="#9DC7D8" opacity="0.35" />
        <path d="M480 322 L492 352 L468 352 Z" fill="none" stroke="#9DC7D8" strokeWidth="0.8" opacity="0.6" />
      </g>

      {/* Weathered rind */}
      <rect
        x="0"
        y={SURFACE}
        width="900"
        height="120"
        fill="#7d6547"
        style={{ opacity: on(1) * (stage < 2 ? 0.55 : 0.18), transition }}
      />

      {/* Regolith — loose fragments */}
      <g style={{ opacity: on(2), transition }}>
        <rect x="0" y={SURFACE} width="900" height={g} fill="#8a6a4a" />
        <rect x="0" y={SURFACE} width="900" height={g} fill="url(#sf-speck)" />
        {Array.from({ length: 46 }).map((_, i) => {
          const x = (i * 137) % 880
          const y = SURFACE + 5 + ((i * 61) % Math.max(6, g - 8))
          const r = 1.4 + (i % 4) * 1.15
          return <circle key={i} cx={x} cy={y} r={r} fill={i % 3 === 0 ? '#c9b79d' : '#5d452f'} opacity="0.55" />
        })}
      </g>

      {/* Horizon bands */}
      <g style={{ opacity: on(5), transition }}>
        <rect x="0" y={SURFACE} width="900" height={8 * k} fill="#2C1E15" />
        <rect x="0" y={SURFACE + 8 * k} width="900" height={28 * k} fill="#3F2B1D" />
        <rect x="0" y={SURFACE + 36 * k} width="900" height={16 * k} fill="#8A7355" />
        <rect x="0" y={SURFACE + 52 * k} width="900" height={40 * k} fill="#6B4327" />
        <rect x="0" y={SURFACE + 92 * k} width="900" height={28 * k} fill="#9A7D5C" />
        <rect x="0" y={SURFACE} width="900" height={g} fill="url(#sf-speck)" opacity="0.7" />
        {[8, 36, 52, 92].map((p) => (
          <line
            key={p}
            x1="0"
            y1={SURFACE + p * k}
            x2="900"
            y2={SURFACE + p * k}
            stroke="#0a1c18"
            strokeOpacity="0.35"
            strokeWidth="1"
          />
        ))}
      </g>

      {/* Surface line */}
      <line x1="0" y1={SURFACE} x2="900" y2={SURFACE} stroke="#d8c19a" strokeOpacity="0.35" strokeWidth="1.2" />

      {/* Pioneer lichen and moss */}
      <g style={{ opacity: on(3), transition }}>
        {[
          { x: 330, y: SURFACE - 2, r: 9 },
          { x: 352, y: SURFACE - 1, r: 6 },
          { x: 610, y: SURFACE - 2, r: 11 },
          { x: 636, y: SURFACE - 1, r: 6.5 },
          { x: 655, y: SURFACE - 3, r: 5 },
          { x: 260, y: SURFACE - 1, r: 5.5 },
        ].map((m, i) => (
          <g key={i}>
            <ellipse cx={m.x} cy={m.y} rx={m.r} ry={m.r * 0.42} fill="#82966A" opacity="0.65" />
            <ellipse cx={m.x + 2} cy={m.y - 1.5} rx={m.r * 0.6} ry={m.r * 0.24} fill="#a3b487" opacity="0.5" />
          </g>
        ))}
        {/* Grass tufts */}
        {[90, 118, 146, 410, 440, 468, 560, 588, 690, 720].map((x, i) => (
          <g key={x} stroke="#82966A" strokeWidth="1.3" fill="none" opacity={0.55 + (i % 3) * 0.12}>
            <path d={`M${x} ${SURFACE} l-3 -${8 + (i % 4) * 3}`} />
            <path d={`M${x} ${SURFACE} l2 -${12 + (i % 3) * 4}`} />
            <path d={`M${x} ${SURFACE} l6 -${6 + (i % 2) * 5}`} />
          </g>
        ))}
      </g>

      {/* Organic layer, roots, worm */}
      <g style={{ opacity: on(4), transition }}>
        <rect x="0" y={SURFACE} width="900" height={Math.max(3, 8 * k)} fill="#2C1E15" />
        {[300, 318, 336, 354, 560, 578, 596, 700].map((x, i) => (
          <path
            key={x}
            d={`M${x} ${SURFACE - 1} q${i % 2 ? 5 : -5} -7 ${i % 2 ? 9 : -9} -11`}
            stroke="#8a6a4a"
            strokeWidth="1.4"
            fill="none"
            opacity="0.7"
          />
        ))}
        <g stroke="#c9b79d" strokeOpacity="0.4" fill="none">
          <path d="M196 322 C192 344 206 362 200 386" strokeWidth="1.8" />
          <path d="M196 344 C182 356 174 364 170 380" strokeWidth="1" />
          <path d="M200 368 C214 380 220 392 220 404" strokeWidth="1" />
          <path d="M640 322 C636 340 646 354 642 372" strokeWidth="1.4" />
        </g>
        <g style={{ animation: 'wormCrawl 7s ease-in-out infinite' }}>
          <path
            d="M508 338 q7 -9 14 0 q7 9 14 0 q7 -9 14 0"
            stroke="#d8a08a"
            strokeWidth="3"
            fill="none"
            strokeLinecap="round"
            opacity="0.7"
          />
        </g>
      </g>

      {/* Percolation */}
      <g style={{ opacity: on(5), transition }} stroke="#9DC7D8" strokeWidth="1.2" fill="none">
        {[420, 470, 520].map((x, i) => (
          <path
            key={x}
            d={`M${x} ${SURFACE + 6} L${x - 4} ${SURFACE + 40} L${x + 3} ${SURFACE + 74} L${x - 2} ${SURFACE + 104}`}
            className="flow-down"
            style={{ animationDelay: `${i * 0.8}s` }}
            opacity="0.65"
          />
        ))}
      </g>

      {/* Mature tree */}
      <g style={{ opacity: on(6), transition }}>
        <path d="M200 322 L196 268 L204 268 L202 322 Z" fill="#2b2119" />
        <path d="M200 286 L176 266 M200 298 L224 278" stroke="#2b2119" strokeWidth="2.4" />
        <path d="M200 266 L168 220 L184 224 L160 186 L186 196 L200 156 L214 196 L240 186 L216 224 L232 220 Z" fill="#1d3a2c" />
        <path d="M200 266 L180 232 L200 240 L220 232 Z" fill="#2b5240" opacity="0.8" />
      </g>

      {/* Depth scale */}
      <g style={{ opacity: on(6), transition }}>
        <line x1="770" y1={SURFACE} x2="770" y2={SURFACE + 120} stroke="#f4f0e7" strokeOpacity="0.35" />
        {[0, 20, 40, 60, 80, 100, 120].map((cm) => (
          <g key={cm}>
            <line x1="764" y1={SURFACE + cm} x2="770" y2={SURFACE + cm} stroke="#f4f0e7" strokeOpacity="0.35" />
            <text
              x="780"
              y={SURFACE + cm + 3}
              fontFamily="IBM Plex Mono, monospace"
              fontSize="8"
              fill="#f4f0e7"
              fillOpacity="0.45"
            >
              {cm}
            </text>
          </g>
        ))}
        <text
          x="820"
          y={SURFACE + 44}
          fontFamily="IBM Plex Mono, monospace"
          fontSize="7"
          letterSpacing="2"
          fill="#f4f0e7"
          fillOpacity="0.35"
          transform={`rotate(90 820 ${SURFACE + 44})`}
        >
          CM
        </text>
      </g>

      {/* Horizon annotations */}
      <g style={{ opacity: on(6), transition }}>
        <rect x="0" y={SURFACE} width="146" height="120" fill="#0A1C18" opacity="0.55" />
        {bands.map((b) => (
          <g key={b.code}>
            <line x1="104" y1={b.y} x2="138" y2={b.y} stroke="#f4f0e7" strokeOpacity="0.25" />
            <circle cx="138" cy={b.y} r="1.6" fill={b.color} stroke="#f4f0e7" strokeOpacity="0.4" />
            <text x="12" y={b.y + 3.5} fontFamily="IBM Plex Mono, monospace" fontSize="11" fill="#f4f0e7" fillOpacity="0.85">
              {b.code}
            </text>
            <text
              x="30"
              y={b.y + 3}
              fontFamily="IBM Plex Mono, monospace"
              fontSize="7"
              letterSpacing="1.1"
              fill="#f4f0e7"
              fillOpacity="0.42"
            >
              {b.name.toUpperCase()}
            </text>
          </g>
        ))}
      </g>

      {/* Stage tag */}
      <g>
        <rect x="26" y="24" width="154" height="26" fill="#0A1C18" opacity="0.55" />
        <text
          x="40"
          y="41"
          fontFamily="IBM Plex Mono, monospace"
          fontSize="9"
          letterSpacing="2"
          fill="#D8C19A"
          fillOpacity="0.9"
        >
          STAGE {String(stage + 1).padStart(2, '0')} / 07
        </text>
      </g>
    </svg>
  )
}

export function SoilFormation() {
  const { ref, progress } = useScrollProgress<HTMLDivElement>()
  const reduced = useReducedMotion()
  const [manual, setManual] = useState<number | null>(null)
  const [playing, setPlaying] = useState(false)

  const scrollStage = Math.min(6, Math.floor(progress * 7.0001))
  const stage = manual ?? scrollStage
  const current = FORMATION_STAGES[stage]

  useEffect(() => {
    if (!playing) return
    const timer = window.setInterval(() => {
      setManual((s) => {
        const cur = s ?? scrollStage
        return cur >= 6 ? 6 : cur + 1
      })
    }, 2800)
    return () => window.clearInterval(timer)
  }, [playing, scrollStage])

  useEffect(() => {
    if (playing && stage >= 6) setPlaying(false)
  }, [playing, stage])

  const play = () => {
    if (reduced) {
      setManual(6)
      return
    }
    setManual(stage >= 6 ? 0 : stage)
    setPlaying(true)
  }

  const replay = () => {
    setManual(0)
    setPlaying(!reduced)
  }

  const pick = (i: number) => {
    setPlaying(false)
    setManual(i)
  }

  return (
    <section id="soil-formation" data-section="05" className="relative bg-forest-deep text-cream">
      <span id="formation" className="pointer-events-none absolute left-0 top-0 h-px w-px" aria-hidden />
      <div ref={ref} className="relative h-[430vh]">
        <div className="sticky top-0 h-[100svh] overflow-hidden bg-forest-deep">
          <div className="absolute inset-0 lg:left-[38%]">
            <SoilScene stage={stage} />
          </div>
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-forest-deep via-forest-deep/55 to-transparent lg:bg-gradient-to-r lg:from-forest-deep lg:via-forest-deep/80 lg:to-transparent" />

          <div className="shell relative flex h-full flex-col justify-end pb-32 pt-24 lg:justify-center lg:pb-28">
            <div className="max-w-xl lg:max-w-[38%]">
              <div className="flex items-center gap-3">
                <span className="label text-sand">05</span>
                <span className="h-px w-7 bg-cream/30" />
                <span className="label text-cream/70">Soil formation</span>
              </div>
              <p className="mt-6 font-mono text-[9.5px] uppercase tracking-[0.2em] text-sand/70">
                {current.label} · {STAGE_TIME[stage]}
              </p>
              <div key={stage} className="anim-rise">
                <h2 className="mt-3 text-display-md">{current.title}</h2>
                <p className="mt-4 max-w-md text-[14px] leading-relaxed text-cream/70">{current.copy}</p>
                <p className="mt-3 max-w-md border-l border-sand/40 pl-3 text-[12px] leading-relaxed text-cream/45">
                  {current.note}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-2">
                <button type="button" onClick={playing ? () => setPlaying(false) : play} className="btn btn-sm btn-cream">
                  {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                  {playing ? 'Pause' : 'Play'}
                </button>
                <button type="button" onClick={replay} className="btn btn-sm btn-ghost">
                  <RotateCcw className="h-3.5 w-3.5" /> Replay
                </button>
                {manual !== null && (
                  <button
                    type="button"
                    onClick={() => {
                      setPlaying(false)
                      setManual(null)
                    }}
                    className="inline-flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.16em] text-cream/45 underline-offset-4 hover:text-cream/80 hover:underline"
                  >
                    <Waves className="h-3 w-3" /> Follow scroll
                  </button>
                )}
              </div>
              <p className="mt-3 max-w-sm text-[10.5px] leading-relaxed text-cream/30">
                Timescales are illustrative orders of magnitude. Actual rates vary enormously with climate,
                parent material and landscape position.
              </p>
            </div>
          </div>

          {/* Stage rail */}
          <div className="absolute inset-x-0 bottom-0 border-t border-cream/15 bg-forest-deep/70 backdrop-blur-sm">
            <div className="shell flex items-center gap-4 py-3">
              <span className="label hidden shrink-0 text-cream/35 sm:block">Timeline</span>
              <div className="hide-scrollbar flex flex-1 items-center gap-1 overflow-x-auto">
                {FORMATION_STAGES.map((s, i) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => pick(i)}
                    aria-current={i === stage ? 'step' : undefined}
                    className={cn(
                      'group flex shrink-0 items-center gap-2 rounded-full border px-2.5 py-1.5 transition-colors',
                      i === stage
                        ? 'border-sand/60 bg-sand/10 text-cream'
                        : 'border-transparent text-cream/35 hover:border-cream/20 hover:text-cream/70',
                    )}
                  >
                    <span
                      className={cn(
                        'flex h-5 w-5 items-center justify-center rounded-full font-mono text-[8.5px]',
                        i === stage ? 'bg-sand text-forest' : 'bg-cream/10 text-cream/50',
                      )}
                    >
                      {s.id}
                    </span>
                    <span className="whitespace-nowrap font-mono text-[8.5px] uppercase tracking-[0.14em] sm:text-[9px]">
                      {s.label}
                    </span>
                  </button>
                ))}
              </div>
            </div>
            <div className="h-px w-full bg-cream/10">
              <div
                className="h-px bg-sand transition-all duration-500"
                style={{ width: `${((stage + 1) / 7) * 100}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Factors */}
      <div className="shell relative pb-20 pt-16 sm:pt-24">
        <div className="grid grid-cols-1 gap-8 border-t border-cream/15 pt-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="label text-sand">The five factors</div>
            <h3 className="mt-3 text-display-md">
              One soil, <em className="display-italic text-sand">five authors.</em>
            </h3>
            <p className="mt-4 max-w-sm text-[13.5px] leading-relaxed text-cream/60">
              Soil scientists describe formation through five interacting factors. Change any one of them and
              the resulting soil changes too — which is why soils form a continuum across the landscape rather
              than a set of neat categories.
            </p>
            <div className="mt-6 border-t border-cream/15 pt-3">
              <div className="label text-cream/35">In shorthand</div>
              <p className="mt-2 font-display text-[21px] leading-snug text-cream/85">
                S = f(P, C, O, R, T)
              </p>
              <p className="mt-2 text-[11.5px] leading-relaxed text-cream/40">
                Parent material, Climate, Organisms, Relief and Time. The equation is conceptual: it describes
                dependencies, not a calculation.
              </p>
            </div>
          </div>

          <div className="lg:col-span-8">
            <div className="grid grid-cols-1 gap-x-8 sm:grid-cols-2">
              {FORMATION_FACTORS.map((f, i) => (
                <Reveal key={f.id} delay={i * 0.05}>
                  <div className="flex gap-4 border-b border-cream/12 py-5">
                    <span className="font-mono text-[10px] text-sand/60">{f.number}</span>
                    <div>
                      <h4 className="text-[17px] leading-snug">{f.name}</h4>
                      <p className="mt-1.5 text-[12.5px] leading-relaxed text-cream/55">{f.copy}</p>
                      <p className="mt-2 font-mono text-[8.5px] uppercase tracking-[0.14em] text-cream/30">
                        {f.influence}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
              <div className="flex items-center border-b border-cream/12 py-5">
                <Link to="/soil-science" className="link-u label text-sand/80">
                  Open the full soil chapter <span aria-hidden>→</span>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Soil clock */}
        <div className="mt-14 grid grid-cols-1 gap-px overflow-hidden border border-cream/15 bg-cream/10 sm:grid-cols-3">
          {[
            { k: 'A centimetre of topsoil', v: 'Can take centuries', n: 'Rates vary from decades to many thousands of years.' },
            { k: 'A mature profile', v: 'Thousands of years', n: 'Horizon development is a geological process, not a seasonal one.' },
            { k: 'Erosion by a single storm', v: 'Can remove it', n: 'Which is why the rate of loss matters far more than the rate of formation.' },
          ].map((s) => (
            <div key={s.k} className="bg-forest-deep px-5 py-6 sm:px-7">
              <div className="label text-cream/35">{s.k}</div>
              <div className="mt-2 font-display text-[24px] leading-tight text-sand">{s.v}</div>
              <p className="mt-2 text-[11.5px] leading-relaxed text-cream/40">{s.n}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-3 border-t border-cream/15 pt-4">
          <span className="label text-cream/35">Next — 06 / The soil profile</span>
          <a href="#profile" className="label link-u text-cream/60">
            Read the layers
          </a>
        </div>
      </div>
    </section>
  )
}
