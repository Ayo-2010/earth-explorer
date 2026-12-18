import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowDownToLine, CloudRain, Layers, Pause, Play, RotateCcw, Snowflake, Wind } from 'lucide-react'
import { PROCESS_GROUPS } from '@/data/topography'
import { SectionHeader } from '@/components/ui/Layout'
import { cn } from '@/lib/utils'

/* ------------------------------------------------------------------ */
/* Experiment 01 — freeze–thaw weathering                              */
/* ------------------------------------------------------------------ */

function WeatheringLab() {
  const [cycles, setCycles] = useState(2)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    if (!playing) return
    const id = window.setInterval(() => {
      setCycles((c) => Math.min(10, c + 1))
    }, 850)
    return () => window.clearInterval(id)
  }, [playing])

  useEffect(() => {
    if (playing && cycles >= 10) setPlaying(false)
  }, [playing, cycles])

  const w = 1 + cycles * 1.25
  const leftEdge = 180 - w
  const rightEdge = 180 + w
  const iceDepth = 30 + cycles * 2.4

  return (
    <div>
      <svg viewBox="0 0 360 260" className="h-auto w-full" role="img" aria-label={`Rock split by freeze–thaw weathering after ${cycles} cycles. Ice in the crack widens it a little more each time water freezes.`}>
        <defs>
          <linearGradient id="we-rock" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#7a6650" />
            <stop offset="100%" stopColor="#40362b" />
          </linearGradient>
          <pattern id="we-speck" width="24" height="24" patternUnits="userSpaceOnUse">
            <circle cx="5" cy="8" r="1" fill="#F4F0E7" opacity="0.2" />
            <circle cx="17" cy="16" r="1.3" fill="#0a1c18" opacity="0.3" />
          </pattern>
        </defs>

        <line x1="16" y1="222" x2="344" y2="222" stroke="#F4F0E7" strokeOpacity="0.2" />
        <ellipse cx="180" cy="226" rx="150" ry="8" fill="#0a1c18" opacity="0.5" />

        {/* Left half */}
        <path
          d={`M70 222 L70 104 L86 92 L104 100 L122 88 L140 98 L158 90 L${leftEdge} 100 L${leftEdge} 222 Z`}
          fill="url(#we-rock)"
          stroke="#F4F0E7"
          strokeOpacity="0.2"
        />
        {/* Right half */}
        <path
          d={`M${rightEdge} 222 L${rightEdge} 100 L204 90 L222 98 L240 88 L258 100 L276 92 L290 104 L290 222 Z`}
          fill="url(#we-rock)"
          stroke="#F4F0E7"
          strokeOpacity="0.2"
        />
        <path
          d={`M70 222 L70 104 L86 92 L104 100 L122 88 L140 98 L158 90 L${leftEdge} 100 L${leftEdge} 222 Z`}
          fill="url(#we-speck)"
        />
        <path
          d={`M${rightEdge} 222 L${rightEdge} 100 L204 90 L222 98 L240 88 L258 100 L276 92 L290 104 L290 222 Z`}
          fill="url(#we-speck)"
        />

        {/* Strata */}
        <g stroke="#0a1c18" strokeOpacity="0.35" fill="none">
          <path d={`M70 150 H${leftEdge - 4}`} />
          <path d={`M70 188 H${leftEdge - 10}`} />
          <path d={`M${rightEdge + 4} 150 H290`} />
          <path d={`M${rightEdge + 10} 186 H290`} />
        </g>

        {/* Ice wedge */}
        <g style={{ transition: 'opacity 400ms' }}>
          <path
            d={`M${leftEdge - 0.5} 100 L${rightEdge + 0.5} 100 L180 ${100 + iceDepth} Z`}
            fill="#9DC7D8"
            opacity={0.25 + cycles * 0.035}
          />
          <path
            d={`M${180 - w * 0.5} 102 L${180 + w * 0.5} 102 L180 ${100 + iceDepth * 0.7} Z`}
            fill="#C8E3EC"
            opacity={0.35}
          />
        </g>

        {/* Loose chips */}
        {Array.from({ length: Math.floor(cycles / 2) }).map((_, i) => (
          <polygon
            key={i}
            points={`${168 + (i % 3) * 10 - 4},${220 - (i % 2) * 4} ${176 + (i % 3) * 10},${214 - (i % 2) * 3} ${182 + (i % 3) * 10},${221 - (i % 2) * 4}`}
            fill="#8a7355"
            opacity="0.8"
          />
        ))}

        <g fontFamily="IBM Plex Mono, monospace">
          <text x="20" y="30" fontSize="9" letterSpacing="1.6" fill="#D8C19A">
            FREEZE–THAW CYCLES {String(cycles).padStart(2, '0')} / 10
          </text>
          <text x="20" y="44" fontSize="7.5" fill="#F4F0E7" fillOpacity="0.4">
            {cycles === 0 ? 'Intact rock, hairline crack' : cycles < 4 ? 'Water freezes in the crack and expands' : cycles < 8 ? 'Crack deepens, edges break away' : 'Rock split into angular fragments'}
          </text>
          <text x="180" y="88" textAnchor="middle" fontSize="7" letterSpacing="1.2" fill="#9DC7D8" fillOpacity="0.8">
            ICE
          </text>
          <text x="340" y="248" textAnchor="end" fontSize="7" letterSpacing="1.2" fill="#F4F0E7" fillOpacity="0.35">
            ICE EXPANDS ~9% AS IT FREEZES
          </text>
        </g>
      </svg>

      <div className="mt-3 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => {
            if (cycles >= 10) setCycles(0)
            setPlaying((p) => !p)
          }}
          className="btn btn-sm btn-cream"
        >
          {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
          {playing ? 'Pause' : 'Run cycles'}
        </button>
        <button type="button" onClick={() => { setCycles(0); setPlaying(false) }} className="btn btn-sm btn-ghost text-cream">
          <RotateCcw className="h-3.5 w-3.5" /> Reset
        </button>
        <input
          type="range"
          min={0}
          max={10}
          step={1}
          value={cycles}
          onChange={(e) => {
            setPlaying(false)
            setCycles(Number(e.target.value))
          }}
          className="ml-auto w-32 text-cream sm:w-40"
          aria-label="Freeze–thaw cycles"
        />
      </div>
      <p className="mt-3 text-[10.5px] leading-relaxed text-cream/40">
        Water seeps into a crack, freezes and expands by about 9%, prising the rock open. Repeated freeze–thaw
        cycles — frost wedging — break rock without changing its chemistry. A physical weathering process.
      </p>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Experiment 02 — rain on bare vs vegetated soil                      */
/* ------------------------------------------------------------------ */

function ErosionLab() {
  const [exposure, setExposure] = useState(0)
  const [raining, setRaining] = useState(false)

  useEffect(() => {
    if (!raining) return
    const id = window.setInterval(() => {
      setExposure((e) => Math.min(100, e + 2))
    }, 95)
    return () => window.clearInterval(id)
  }, [raining])

  useEffect(() => {
    if (exposure >= 100) setRaining(false)
  }, [exposure, raining])

  const bareLoss = 0.44 * exposure
  const covLoss = 0.03 * exposure
  const bareDrop = bareLoss * 0.55
  const covDrop = covLoss * 0.55

  const tray = (x: number, drop: number, covered: boolean) => {
    const surfaceY = 92 + drop
    const topsoilBottom = 120
    const topsoilH = Math.max(0, topsoilBottom - surfaceY)
    const lid = x + 8
    return (
      <g>
        {/* Soil */}
        <rect x={lid} y={topsoilBottom} width="126" height={168 - topsoilBottom} fill="#6B4327" opacity="0.85" />
        <rect x={lid} y={topsoilBottom} width="126" height={168 - topsoilBottom} fill="url(#er-speck)" />
        <rect x={lid} y={surfaceY} width="126" height={topsoilH} fill="#2C1E15" />
        <rect x={lid} y={surfaceY} width="126" height={topsoilH} fill="url(#er-speck)" />
        <line x1={lid} y1={topsoilBottom} x2={lid + 126} y2={topsoilBottom} stroke="#F4F0E7" strokeOpacity="0.12" />
        {/* Stones in subsoil */}
        {[0, 1, 2, 3].map((i) => (
          <ellipse key={i} cx={lid + 16 + i * 30} cy={136 + (i % 2) * 16} rx={5 + (i % 2) * 2} ry="3" fill="#C9B79D" opacity="0.35" />
        ))}
        {/* Tray */}
        <path
          d={`M${x} 86 V176 H${x + 142} V86`}
          fill="none"
          stroke="#F4F0E7"
          strokeOpacity="0.35"
          strokeWidth="1.6"
        />
        <line x1={x} y1="176" x2={x + 142} y2="176" stroke="#F4F0E7" strokeOpacity="0.5" strokeWidth="2.5" />
        {/* Vegetation */}
        {covered &&
          Array.from({ length: 13 }).map((_, i) => {
            const gx = lid + 8 + i * 9.2
            return (
              <g key={i} stroke="#82966A" strokeWidth="1.5" fill="none" opacity="0.9">
                <path d={`M${gx} ${surfaceY} l-2 -9`} />
                <path d={`M${gx} ${surfaceY} l1 -12`} />
                <path d={`M${gx} ${surfaceY} l4 -8`} />
              </g>
            )
          })}
        {covered && (
          <g stroke="#C9B79D" strokeOpacity="0.45" fill="none">
            <path d={`M${lid + 40} ${surfaceY + 4} C${lid + 38} ${surfaceY + 24} ${lid + 46} ${surfaceY + 40} ${lid + 42} ${surfaceY + 58}`} strokeWidth="1.2" />
            <path d={`M${lid + 80} ${surfaceY + 4} C${lid + 82} ${surfaceY + 20} ${lid + 74} ${surfaceY + 36} ${lid + 78} ${surfaceY + 52}`} strokeWidth="1.2" />
            <path d={`M${lid + 108} ${surfaceY + 4} C${lid + 106} ${surfaceY + 18} ${lid + 112} ${surfaceY + 30} ${lid + 108} ${surfaceY + 44}`} strokeWidth="1" />
          </g>
        )}
      </g>
    )
  }

  return (
    <div>
      <svg viewBox="0 0 360 260" className="h-auto w-full" role="img" aria-label={`Rain experiment comparing bare soil, which has lost ${bareLoss.toFixed(0)} percent of its topsoil, with vegetated soil, which has lost ${covLoss.toFixed(0)} percent.`}>
        <defs>
          <pattern id="er-speck" width="22" height="22" patternUnits="userSpaceOnUse">
            <circle cx="5" cy="7" r="1" fill="#F4F0E7" opacity="0.16" />
            <circle cx="15" cy="15" r="1.2" fill="#0a1c18" opacity="0.3" />
          </pattern>
        </defs>

        {/* Clouds */}
        <g opacity={raining ? 0.9 : 0.4} style={{ transition: 'opacity 300ms' }}>
          <ellipse cx="100" cy="26" rx="52" ry="12" fill="#F4F0E7" opacity="0.12" />
          <ellipse cx="140" cy="22" rx="38" ry="13" fill="#F4F0E7" opacity="0.12" />
          <ellipse cx="262" cy="26" rx="52" ry="12" fill="#F4F0E7" opacity="0.12" />
          <ellipse cx="300" cy="22" rx="38" ry="13" fill="#F4F0E7" opacity="0.12" />
        </g>

        {/* Rain */}
        {raining &&
          Array.from({ length: 16 }).map((_, i) => (
            <line
              key={i}
              x1={22 + i * 21}
              y1={34 + (i % 4) * 8}
              x2={16 + i * 21}
              y2={58 + (i % 4) * 8}
              stroke="#9DC7D8"
              strokeWidth="1.2"
              strokeLinecap="round"
              className="rain-drop"
              style={{ animationDelay: `${(i % 6) * 0.27}s` }}
            />
          ))}

        {tray(22, bareDrop, false)}
        {tray(196, covDrop, true)}

        {/* Runoff indicators */}
        {raining && (
          <g stroke="#9DC7D8" strokeWidth="1.4" fill="none" opacity="0.7">
            <path d="M34 180 q10 6 20 0 q10 -6 20 0" className="dash-flow" />
            <path d="M208 180 q10 6 20 0 q10 -6 20 0" className="dash-flow" />
          </g>
        )}

        <g fontFamily="IBM Plex Mono, monospace">
          <text x="93" y="198" textAnchor="middle" fontSize="8.5" letterSpacing="1.4" fill="#F4F0E7" fillOpacity="0.75">
            BARE SOIL
          </text>
          <text x="267" y="198" textAnchor="middle" fontSize="8.5" letterSpacing="1.4" fill="#F4F0E7" fillOpacity="0.75">
            VEGETATED
          </text>

          <text x="93" y="218" textAnchor="middle" fontSize="8" fill="#D8C19A">
            {bareLoss.toFixed(0)}% TOPSoil LOST
          </text>
          <text x="267" y="218" textAnchor="middle" fontSize="8" fill="#82966A">
            {covLoss.toFixed(0)}% LOST
          </text>

          <text x="22" y="240" fontSize="7" letterSpacing="1.1" fill="#F4F0E7" fillOpacity="0.35">
            SEDIMENT IN RUNOFF
          </text>
          <rect x="152" y="233" width="86" height="6" fill="#F4F0E7" fillOpacity="0.08" />
          <rect x="152" y="233" width={(86 * bareLoss) / 44} height="6" fill="#A66A42" style={{ transition: 'width 150ms linear' }} />
          <rect x="246" y="233" width="38" height="6" fill="#F4F0E7" fillOpacity="0.08" />
          <rect x="246" y="233" width={(38 * covLoss) / 3} height="6" fill="#456B4D" style={{ transition: 'width 150ms linear' }} />
          <text x="344" y="252" textAnchor="end" fontSize="7" fill="#F4F0E7" fillOpacity="0.35">
            {Math.round(exposure)}% OF RAIN EVENT
          </text>
        </g>
      </svg>

      <div className="mt-3 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => {
            if (exposure >= 100) setExposure(0)
            setRaining((r) => (exposure >= 100 ? true : !r))
          }}
          className="btn btn-sm btn-cream"
        >
          {raining ? <Pause className="h-3.5 w-3.5" /> : <CloudRain className="h-3.5 w-3.5" />}
          {raining ? 'Pause rain' : exposure > 0 && exposure < 100 ? 'Continue rain' : 'Make it rain'}
        </button>
        <button type="button" onClick={() => { setExposure(0); setRaining(false) }} className="btn btn-sm btn-ghost text-cream">
          <RotateCcw className="h-3.5 w-3.5" /> Reset
        </button>
        <span className="ml-auto font-mono text-[8.5px] uppercase tracking-[0.14em] text-cream/35">
          Simulated rainfall
        </span>
      </div>
      <p className="mt-3 text-[10.5px] leading-relaxed text-cream/40">
        Raindrops detach soil particles on bare ground, and surface runoff carries them away. Vegetation
        intercepts the drops, roots bind the soil and rough ground slows the flow. Erosion rates here are
        illustrative, not measured — but the contrast is real.
      </p>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Experiment 03 — settling / deposition                               */
/* ------------------------------------------------------------------ */

const LANES = [
  { key: 'Gravel', r: 5.4, v: 34, color: '#C9B79D', x: 74, n: 5 },
  { key: 'Coarse sand', r: 3.4, v: 20, color: '#D8C19A', x: 148, n: 8 },
  { key: 'Silt', r: 2, v: 10.5, color: '#B7A88E', x: 222, n: 11 },
  { key: 'Clay', r: 1.25, v: 4.6, color: '#9C7A62', x: 296, n: 14 },
]

function DepositionLab() {
  const [t, setT] = useState(1.6)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    if (!playing) return
    const id = window.setInterval(() => {
      setT((v) => Math.min(8, Math.round((v + 0.08) * 100) / 100))
    }, 45)
    return () => window.clearInterval(id)
  }, [playing])

  useEffect(() => {
    if (playing && t >= 8) setPlaying(false)
  }, [playing, t])

  return (
    <div>
      <svg viewBox="0 0 360 260" className="h-auto w-full" role="img" aria-label={`Settling experiment at ${t.toFixed(1)} seconds: gravel settles first, then sand, then silt, while clay remains mostly suspended.`}>
        <defs>
          <linearGradient id="de-water" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3d7086" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#173848" stopOpacity="0.8" />
          </linearGradient>
        </defs>
        <rect x="26" y="34" width="308" height="176" fill="url(#de-water)" stroke="#F4F0E7" strokeOpacity="0.25" />
        <line x1="26" y1="34" x2="334" y2="34" stroke="#9DC7D8" strokeOpacity="0.35" />
        <line x1="26" y1="210" x2="334" y2="210" stroke="#F4F0E7" strokeOpacity="0.5" strokeWidth="2" />
        {[113, 187, 261].map((x) => (
          <line key={x} x1={x} y1="38" x2={x} y2="206" stroke="#F4F0E7" strokeOpacity="0.1" strokeDasharray="2 4" />
        ))}

        {LANES.map((lane) => (
          <g key={lane.key}>
            {Array.from({ length: lane.n }).map((_, j) => {
              const finalY = 209 - lane.r - j * lane.r * 1.72
              const y = Math.min(40 + lane.v * t, finalY)
              const x = lane.x + (j - (lane.n - 1) / 2) * (2 * lane.r + 1.1)
              const settled = 40 + lane.v * t >= finalY
              return (
                <circle
                  key={j}
                  cx={x}
                  cy={y}
                  r={lane.r}
                  fill={lane.color}
                  opacity={settled ? 0.95 : 0.7}
                />
              )
            })}
            <text
              x={lane.x}
              y="22"
              textAnchor="middle"
              fontFamily="IBM Plex Mono, monospace"
              fontSize="7.4"
              letterSpacing="1"
              fill="#F4F0E7"
              fillOpacity="0.65"
            >
              {lane.key.toUpperCase()}
            </text>
            <text
              x={lane.x}
              y="246"
              textAnchor="middle"
              fontFamily="IBM Plex Mono, monospace"
              fontSize="6.8"
              fill="#F4F0E7"
              fillOpacity="0.35"
            >
              {lane.v >= 30 ? 'SETTLES FAST' : lane.v >= 18 ? 'FAST' : lane.v >= 9 ? 'SLOW' : 'STAYS SUSPENDED'}
            </text>
          </g>
        ))}

        <text x="26" y="14" fontFamily="IBM Plex Mono, monospace" fontSize="8.5" letterSpacing="1.6" fill="#D8C19A">
          TIME SINCE RELEASE · {t.toFixed(1)} s
        </text>
        <text x="334" y="14" textAnchor="end" fontFamily="IBM Plex Mono, monospace" fontSize="7.5" fill="#F4F0E7" fillOpacity="0.4">
          STILL WATER
        </text>
      </svg>

      <div className="mt-3 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => {
            if (t >= 8) setT(0)
            setPlaying((p) => !p)
          }}
          className="btn btn-sm btn-cream"
        >
          {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
          {playing ? 'Pause' : 'Release particles'}
        </button>
        <button type="button" onClick={() => { setT(0); setPlaying(false) }} className="btn btn-sm btn-ghost text-cream">
          <RotateCcw className="h-3.5 w-3.5" /> Reset
        </button>
        <input
          type="range"
          min={0}
          max={8}
          step={0.1}
          value={t}
          onChange={(e) => {
            setPlaying(false)
            setT(Number(e.target.value))
          }}
          className="ml-auto w-32 text-cream sm:w-40"
          aria-label="Time since particles were released, in seconds"
        />
      </div>
      <p className="mt-3 text-[10.5px] leading-relaxed text-cream/40">
        When a current slows, particles settle at different rates: large, heavy grains drop first, fine silt
        later, and clay may stay suspended for days. This sorting is why river and wind deposits often change
        texture from one place to another.
      </p>
    </div>
  )
}

/* ------------------------------------------------------------------ */

const TABS = [
  { id: 'weathering', icon: Snowflake },
  { id: 'erosion', icon: CloudRain },
  { id: 'deposition', icon: ArrowDownToLine },
] as const

export function SurfaceProcesses() {
  const [groupId, setGroupId] = useState<'weathering' | 'erosion' | 'deposition'>('weathering')
  const group = PROCESS_GROUPS.find((g) => g.id === groupId)!

  return (
    <section id="processes" data-section="13" className="relative bg-forest-deep text-cream">
      <div className="shell pb-20 pt-16 sm:pt-24">
        <SectionHeader
          index="13"
          kicker="Surface processes"
          meta="Weathering · erosion · deposition"
          tone="dark"
          title={
            <>
              Break it, move it, <em className="display-italic text-sand">drop it.</em>
            </>
          }
          lede={
            <>
              Three processes sculpt the land surface. Weathering breaks rock in place. Erosion detaches and
              transports the material. Deposition lays it down somewhere new. Run the experiments below to see
              each one at work.
            </>
          }
        />

        {/* Process groups */}
        <div className="mt-10">
          <div className="flex flex-wrap items-center gap-2 border-b border-cream/15 pb-3">
            {PROCESS_GROUPS.map((g) => {
              const tab = TABS.find((t) => t.id === g.id)!
              const Icon = tab.icon
              const on = groupId === g.id
              return (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => setGroupId(g.id as typeof groupId)}
                  aria-pressed={on}
                  className={cn(
                    'inline-flex items-center gap-2 rounded-full border px-4 py-2 font-mono text-[9.5px] uppercase tracking-[0.16em] transition-colors',
                    on
                      ? 'border-sand bg-sand text-forest'
                      : 'border-cream/20 text-cream/50 hover:border-cream/45 hover:text-cream/85',
                  )}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {g.name}
                </button>
              )
            })}
            <span className="ml-auto hidden items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.14em] text-cream/30 sm:flex">
              <Wind className="h-3 w-3" /> Agents of change
            </span>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5" key={group.id}>
              <div className="anim-rise">
                <div className="label text-sand">{group.name}</div>
                <p className="mt-2 max-w-md font-display text-[24px] leading-snug text-cream/85">{group.definition}</p>
                <p className="mt-3 max-w-md border-l border-sand/40 pl-3 text-[12px] leading-relaxed text-cream/50">
                  {group.note}
                </p>
              </div>
            </div>
            <div className="lg:col-span-7">
              <div className="grid grid-cols-1 gap-x-8 sm:grid-cols-2">
                {group.types.map((t, i) => (
                  <div key={t.name} className="border-t border-cream/12 py-3.5">
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono text-[8.5px] text-sand/60">{String(i + 1).padStart(2, '0')}</span>
                      <h4 className="text-[15px] leading-snug">{t.name}</h4>
                    </div>
                    <p className="mt-1.5 pl-7 text-[12px] leading-relaxed text-cream/50">{t.copy}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Experiments */}
        <div className="mt-14 flex items-end justify-between gap-4 border-t border-cream/15 pt-6">
          <div>
            <div className="label text-sand">Three experiments</div>
            <h3 className="mt-2 text-display-sm">Watch the processes work.</h3>
          </div>
          <Layers className="hidden h-5 w-5 text-cream/25 sm:block" />
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
          {[
            { n: '01', title: 'Frost wedging', tag: 'Mechanical weathering', node: <WeatheringLab /> },
            { n: '02', title: 'Rain on the ground', tag: 'Erosion by water', node: <ErosionLab /> },
            { n: '03', title: 'Settling in still water', tag: 'Deposition & sorting', node: <DepositionLab /> },
          ].map((exp) => (
            <div key={exp.n} className="flex flex-col border border-cream/15 bg-white/[0.02]">
              <div className="flex items-start justify-between gap-3 border-b border-cream/12 px-4 py-3.5">
                <div>
                  <div className="label text-sand">
                    Experiment {exp.n} · {exp.tag}
                  </div>
                  <h4 className="mt-1 text-[20px] leading-tight">{exp.title}</h4>
                </div>
              </div>
              <div className="flex-1 p-4">{exp.node}</div>
            </div>
          ))}
        </div>

        <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden border border-cream/15 bg-cream/10 sm:grid-cols-3">
          {[
            { k: 'Weathering', v: 'In place', n: 'Rock is broken down chemically or physically but does not move.' },
            { k: 'Erosion', v: 'Moved', n: 'A mobile agent — water, wind, ice or gravity — detaches and transports material.' },
            { k: 'Deposition', v: 'Dropped', n: 'When the agent loses energy, it lays its load down, sorted by size and density.' },
          ].map((s) => (
            <div key={s.k} className="bg-forest-deep px-5 py-5">
              <div className="label text-cream/35">{s.k}</div>
              <div className="mt-1.5 font-display text-[24px] leading-none text-sand">{s.v}</div>
              <p className="mt-2 text-[11.5px] leading-relaxed text-cream/45">{s.n}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-3 border-t border-cream/15 pt-4">
          <span className="label text-cream/35">Next — 14 / Protecting the earth</span>
          <Link to="/soil-science#conservation" className="label link-u text-cream/60">
            Soil is a renewable resource — slowly
          </Link>
        </div>
      </div>
    </section>
  )
}
