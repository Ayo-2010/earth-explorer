import { useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, MoveVertical } from 'lucide-react'
import { EARTH_LAYERS, INTERIOR_STAGES } from '@/data/earth'
import { QUIZZES } from '@/data/quizzes'
import { SectionHeader, KeyValue, Rule } from '@/components/ui/Layout'
import { Quiz } from '@/components/ui/Quiz'
import { useScrollProgress } from '@/lib/hooks'
import { cn, clamp, lerp } from '@/lib/utils'

const ZOOMS = [1, 1.28, 1.62, 2.05, 2.7]

function polar(cx: number, cy: number, r: number, deg: number) {
  const rad = (deg * Math.PI) / 180
  return [cx + r * Math.cos(rad), cy + r * Math.sin(rad)] as const
}

function EarthCutaway({ stage, zoom }: { stage: number; zoom: number }) {
  const cx = 300
  const cy = 300
  const layers = [
    { id: 'crust', r: 270, fill: '#8a6a4a' },
    { id: 'mantle', r: 263, fill: 'url(#g-mantle)' },
    { id: 'outer-core', r: 147, fill: 'url(#g-outer)' },
    { id: 'inner-core', r: 52, fill: 'url(#g-inner)' },
  ]
  const activeLayer = ['crust', 'crust', 'mantle', 'outer-core', 'inner-core'][stage]
  const labels = [
    { id: 'crust', text: 'CRUST', sub: '0 – 70 km', angle: -148, r: 292 },
    { id: 'mantle', text: 'MANTLE', sub: '70 – 2,890 km', angle: 158, r: 240 },
    { id: 'outer-core', text: 'OUTER CORE', sub: '2,890 – 5,150 km', angle: 32, r: 150 },
    { id: 'inner-core', text: 'INNER CORE', sub: '5,150 – 6,371 km', angle: -24, r: 72 },
  ]

  const feather = clamp((zoom - 1.2) / 1.2, 0, 1)
  // At higher zoom the scaled cutaway fills the SVG box and gets cut by its
  // straight edges. Feather the outer ring of the box so the zoom dissolves
  // into the page background instead of hitting a hard frame.
  const maskStart = Math.round(100 - feather * 11)
  const featherMask =
    feather > 0.01
      ? {
          WebkitMaskImage: `radial-gradient(closest-side, #000 ${maskStart}%, transparent 100%)`,
          maskImage: `radial-gradient(closest-side, #000 ${maskStart}%, transparent 100%)`,
        }
      : undefined

  return (
    <svg
      viewBox="0 0 600 600"
      className="h-full w-full"
      style={featherMask}
      role="img"
      aria-label="Cross-section of Earth showing the crust, mantle, liquid outer core and solid inner core"
    >
      <defs>
        <radialGradient id="g-mantle" cx="38%" cy="32%" r="80%">
          <stop offset="0%" stopColor="#c07a4b" />
          <stop offset="55%" stopColor="#a85734" />
          <stop offset="100%" stopColor="#6f3320" />
        </radialGradient>
        <radialGradient id="g-outer" cx="38%" cy="32%" r="80%">
          <stop offset="0%" stopColor="#f0a850" />
          <stop offset="60%" stopColor="#d97a2e" />
          <stop offset="100%" stopColor="#a24c19" />
        </radialGradient>
        <radialGradient id="g-inner" cx="38%" cy="32%" r="80%">
          <stop offset="0%" stopColor="#fbe8b6" />
          <stop offset="55%" stopColor="#efc987" />
          <stop offset="100%" stopColor="#c9974f" />
        </radialGradient>
        <radialGradient id="g-shade" cx="34%" cy="28%" r="75%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.16" />
          <stop offset="45%" stopColor="#000000" stopOpacity="0" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0.45" />
        </radialGradient>
        <filter id="f-glow" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="7" />
        </filter>
      </defs>

      <circle cx={cx} cy={cy} r={292} fill="#7fb4d2" opacity="0.07" filter="url(#f-glow)" />
      <circle cx={cx} cy={cy} r={281} fill="none" stroke="#9DC7D8" strokeOpacity="0.22" strokeWidth="7" filter="url(#f-glow)" />

      <g
        style={{
          transform: `scale(${zoom})`,
          transformOrigin: `${cx}px ${cy}px`,
          transition: 'transform 1100ms cubic-bezier(0.22,1,0.36,1)',
        }}
      >
        {layers.map((l) => (
          <circle key={l.id} cx={cx} cy={cy} r={l.r} fill={l.fill} />
        ))}

        {/* Subtle concentric texture */}
        {[240, 210, 180, 120, 90, 66].map((r) => (
          <circle key={r} cx={cx} cy={cy} r={r} fill="none" stroke="#000" strokeOpacity="0.07" strokeWidth="0.8" />
        ))}
        {Array.from({ length: 40 }).map((_, i) => {
          const a = (i * 137.5) % 360
          const rr = 60 + ((i * 53) % 190)
          const [x, y] = polar(cx, cy, rr, a)
          return <circle key={i} cx={x} cy={y} r={0.9 + (i % 3) * 0.5} fill="#fff" opacity={0.05 + (i % 4) * 0.015} />
        })}

        {/* Cut wedge for depth */}
        <path
          d={`M${cx} ${cy} L${polar(cx, cy, 270, 196)[0]} ${polar(cx, cy, 270, 196)[1]} A270 270 0 0 1 ${polar(cx, cy, 270, 286)[0]} ${polar(cx, cy, 270, 286)[1]} Z`}
          fill="#000"
          opacity="0.2"
        />
        <path
          d={`M${cx} ${cy} L${polar(cx, cy, 270, 196)[0]} ${polar(cx, cy, 270, 196)[1]} M${cx} ${cy} L${polar(cx, cy, 270, 286)[0]} ${polar(cx, cy, 270, 286)[1]}`}
          stroke="#F4F0E7"
          strokeOpacity="0.16"
          strokeWidth="1"
        />

        <circle cx={cx} cy={cy} r={270} fill="url(#g-shade)" />

        {/* Active layer halo */}
        <circle
          cx={cx}
          cy={cy}
          r={activeLayer === 'inner-core' ? 52 : activeLayer === 'outer-core' ? 100 : activeLayer === 'mantle' ? 205 : 270}
          fill="none"
          stroke="#F4F0E7"
          strokeOpacity={activeLayer === 'mantle' || activeLayer === 'outer-core' ? 0.18 : 0.5}
          strokeWidth={activeLayer === 'mantle' ? 70 : activeLayer === 'outer-core' ? 66 : 3}
          style={{ transition: 'all 700ms ease' }}
        />
        <circle
          cx={cx}
          cy={cy}
          r={activeLayer === 'inner-core' ? 58 : activeLayer === 'outer-core' ? 150 : activeLayer === 'mantle' ? 263 : 270}
          fill="none"
          stroke="#D8C19A"
          strokeOpacity="0.5"
          strokeWidth="1"
          strokeDasharray="3 6"
          className="dash-flow"
          style={{ transition: 'all 700ms ease' }}
        />
      </g>

      {/* Depth tick ring */}
      <g aria-hidden>
        {Array.from({ length: 72 }).map((_, i) => {
          const a = i * 5 - 90
          const major = i % 6 === 0
          const [x1, y1] = polar(cx, cy, 282, a)
          const [x2, y2] = polar(cx, cy, major ? 292 : 287, a)
          return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#F4F0E7" strokeOpacity={major ? 0.3 : 0.12} strokeWidth={major ? 1 : 0.6} />
        })}
      </g>

      {/* Labels */}
      <g fontFamily="IBM Plex Mono, monospace" style={{ transition: 'opacity 500ms' }}>
        {labels.map((label) => {
          const [lx, ly] = polar(cx, cy, label.r, label.angle)
          const [ex, ey] = polar(cx, cy, label.r + (label.angle < 90 && label.angle > -90 ? 24 : -24), label.angle)
          const visible = stage === 0 || activeLayer === label.id
          const anchor = label.angle < 90 && label.angle > -90 ? 'start' : 'end'
          return (
            <g key={label.id} opacity={visible ? 1 : 0.12} style={{ transition: 'opacity 500ms' }}>
              <line x1={lx} y1={ly} x2={ex} y2={ey} stroke="#F4F0E7" strokeOpacity="0.4" />
              <circle cx={lx} cy={ly} r="2" fill="#F4F0E7" opacity="0.7" />
              <text x={ex + (anchor === 'start' ? 4 : -4)} y={ey - 2} textAnchor={anchor} fontSize="8.5" letterSpacing="1.4" fill="#F4F0E7" fillOpacity="0.85">
                {label.text}
              </text>
              <text x={ex + (anchor === 'start' ? 4 : -4)} y={ey + 9} textAnchor={anchor} fontSize="7" letterSpacing="0.6" fill="#F4F0E7" fillOpacity="0.4">
                {label.sub}
              </text>
            </g>
          )
        })}
      </g>
    </svg>
  )
}

function SeismicDiagram() {
  return (
    <svg viewBox="0 0 300 220" className="w-full" role="img" aria-label="Schematic diagram showing seismic waves from an earthquake and the S-wave shadow zone created by the liquid outer core">
      <circle cx="150" cy="110" r="86" fill="#14332c" stroke="#F4F0E7" strokeOpacity="0.25" />
      <circle cx="150" cy="110" r="48" fill="#8a4a24" stroke="#F4F0E7" strokeOpacity="0.2" />
      <circle cx="150" cy="110" r="17" fill="#e0b06a" stroke="#F4F0E7" strokeOpacity="0.2" />
      <circle cx="150" cy="24" r="3.5" fill="#F4F0E7" />
      <g stroke="#9DC7D8" strokeWidth="1" fill="none" strokeOpacity="0.8">
        <path d="M150 24 L198 160" />
        <path d="M150 24 L150 196" />
        <path d="M150 24 L102 160" />
      </g>
      <g stroke="#D8C19A" strokeWidth="1" strokeDasharray="2 3" fill="none" opacity="0.85">
        <path d="M150 24 L118 70" />
        <path d="M150 24 L182 70" />
      </g>
      <path d="M96 186 A70 70 0 0 0 204 186" fill="none" stroke="#A66A42" strokeWidth="5" strokeOpacity="0.4" />
      <text x="150" y="214" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="7.5" letterSpacing="1.2" fill="#F4F0E7" fillOpacity="0.45">
        S-WAVE SHADOW ZONE
      </text>
      <text x="150" y="14" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="7" letterSpacing="1" fill="#F4F0E7" fillOpacity="0.5">
        EARTHQUAKE
      </text>
      <g fontFamily="IBM Plex Mono, monospace" fontSize="7" fill="#F4F0E7" fillOpacity="0.5">
        <text x="228" y="104">MANTLE</text>
        <text x="188" y="140">OUTER CORE</text>
        <text x="158" y="113">INNER</text>
      </g>
    </svg>
  )
}

function LayerDossier({ layer, index }: { layer: (typeof EARTH_LAYERS)[number]; index: number }) {
  const [open, setOpen] = useState(index === 0)
  return (
    <div className="border-b border-cream/15">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-4 py-5 text-left"
      >
        <span className="flex items-baseline gap-4">
          <span className="font-mono text-[10px] tracking-[0.18em] text-cream/35">0{index + 1}</span>
          <span className="font-display text-[28px] leading-none sm:text-[32px]">{layer.name}</span>
        </span>
        <span className="flex items-center gap-4">
          <span className="hidden font-mono text-[10px] tracking-[0.14em] text-cream/40 sm:block">{layer.depthLabel}</span>
          <ChevronDown className={cn('h-4 w-4 text-cream/40 transition-transform', open && 'rotate-180')} />
        </span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="grid gap-5 pb-7 sm:grid-cols-2">
              <div className="space-y-4">
                <p className="text-[13.5px] leading-relaxed text-cream/70">{layer.detail}</p>
                <p className="border-l-2 border-sand/50 pl-3 text-[12.5px] italic leading-relaxed text-cream/55">{layer.fact}</p>
              </div>
              <dl className="grid grid-cols-2 gap-4">
                <KeyValue tone="dark" label="State" value={layer.state} />
                <KeyValue tone="dark" label="Temperature" value={layer.temperature} />
                <KeyValue tone="dark" label="Depth" value={layer.depthLabel} />
                <KeyValue tone="dark" label="Composition" value={layer.composition} />
              </dl>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export function Interior() {
  const { ref, progress, progressRef } = useScrollProgress<HTMLDivElement>()
  const [jumpStage, setJumpStage] = useState<number | null>(null)

  const stageFloat = clamp(progress * 5, 0, 4.999)
  const stage = Math.floor(stageFloat)
  const stageData = INTERIOR_STAGES[stage]
  const layer = stage > 0 ? EARTH_LAYERS[stage - 1] : null

  const targets = INTERIOR_STAGES.map((s) => s.depth)
  const t = targets[Math.min(4, stage)]
  const n = targets[Math.min(4, stage + 1)]
  const depth = lerp(t, n, stageFloat - stage)
  const temps = INTERIOR_STAGES.map((s) => s.temp)
  const temp = lerp(temps[Math.min(4, stage)], temps[Math.min(4, stage + 1)], stageFloat - stage)

  const zoom = lerp(ZOOMS[stage], ZOOMS[Math.min(4, stage + 1)], stageFloat - stage)

  function goToStage(i: number) {
    const el = ref.current
    if (!el) return
    const top = el.getBoundingClientRect().top + window.scrollY
    const total = el.offsetHeight - window.innerHeight
    window.scrollTo({ top: top + ((i + 0.35) / 5) * total, behavior: 'smooth' })
    setJumpStage(i)
    window.setTimeout(() => setJumpStage(null), 1200)
  }

  return (
    <section id="interior" data-section="02" className="on-dark relative isolate bg-forest-deep text-cream">
      <div className="shell relative pt-16 sm:pt-24">
        <SectionHeader
          tone="dark"
          index="02"
          kicker="Internal structure"
          meta="A journey to the centre"
          title={
            <>
              The planet is more than <em className="display-italic text-sand">what we see.</em>
            </>
          }
          lede={
            <>
              Beneath the thin crust lies 6,371 kilometres of rock and metal. We cannot drill to the centre,
              but earthquake waves travel through the interior — and their behaviour reveals its layers.
            </>
          }
        />
      </div>

      <div ref={ref} className="relative mt-10 h-[520vh]">
        <div className="sticky top-0 flex h-[100svh] flex-col overflow-clip pt-[66px] lg:pt-[78px]">
          {/* Mobile depth bar */}
          <div className="flex items-center justify-between border-y border-cream/15 px-5 py-2 lg:hidden">
            <div>
              <div className="label text-cream/35">Depth</div>
              <div className="font-mono text-[15px] text-cream">
                {Math.round(depth).toLocaleString()} <span className="text-[9px] text-cream/40">km</span>
              </div>
            </div>
            <div className="text-center">
              <div className="label text-cream/35">Stage</div>
              <div className="font-mono text-[11px] text-cream/70">
                {String(stage + 1).padStart(2, '0')} / 05
              </div>
            </div>
            <div className="text-right">
              <div className="label text-cream/35">Temp</div>
              <div className="font-mono text-[15px] text-cream">
                {Math.round(temp).toLocaleString()} <span className="text-[9px] text-cream/40">°C</span>
              </div>
            </div>
          </div>

          <div className="shell grid min-h-0 flex-1 grid-cols-1 items-center gap-2 py-3 lg:grid-cols-12 lg:gap-8 lg:py-0">
            {/* Depth rail */}
            <aside className="hidden lg:col-span-2 lg:block">
              <div className="label text-cream/35">Depth below surface</div>
              <div className="mt-2 flex items-baseline gap-1.5">
                <span className="font-mono text-[34px] leading-none tracking-[-0.02em] text-cream num-tab">
                  {Math.round(depth).toLocaleString()}
                </span>
                <span className="font-mono text-[10px] text-cream/40">km</span>
              </div>
              <div className="mt-1 flex items-baseline gap-1.5">
                <span className="font-mono text-[12px] text-sand/80">≈ {Math.round(temp).toLocaleString()}</span>
                <span className="font-mono text-[9px] text-cream/35">°C</span>
              </div>

              <div className="relative mt-6 h-[46vh]">
                <div className="absolute left-[7px] top-0 h-full w-px bg-cream/20" />
                {[0, 1000, 2000, 3000, 4000, 5000, 6371].map((d) => (
                  <div
                    key={d}
                    className="absolute left-0 flex w-full items-center gap-2"
                    style={{ top: `${(d / 6371) * 100}%` }}
                  >
                    <span className="h-px w-3 bg-cream/25" />
                    <span className="font-mono text-[8.5px] tracking-[0.08em] text-cream/35">
                      {d === 0 ? '0' : d === 6371 ? '6,371' : `${(d / 1000).toFixed(0)}k`}
                    </span>
                  </div>
                ))}
                <div
                  className="absolute left-0 flex -translate-y-1/2 items-center gap-2 transition-[top] duration-200"
                  style={{ top: `${(depth / 6371) * 100}%` }}
                >
                  <span className="relative flex h-4 w-4 items-center justify-center">
                    <span className="absolute h-4 w-4 rounded-full bg-sand/20" />
                    <span className="h-2 w-2 rounded-full bg-sand" />
                  </span>
                  <span className="whitespace-nowrap font-mono text-[9px] tracking-[0.1em] text-sand">
                    {Math.round(depth).toLocaleString()} km
                  </span>
                </div>
              </div>

              <div className="mt-6 space-y-1">
                {INTERIOR_STAGES.map((s, i) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => goToStage(i)}
                    className={cn(
                      'flex w-full items-center gap-2 border-l py-1.5 pl-2.5 text-left transition-colors',
                      i === stage ? 'border-sand text-cream' : 'border-cream/15 text-cream/40 hover:text-cream/70',
                    )}
                  >
                    <span className="font-mono text-[8.5px]">{String(i + 1).padStart(2, '0')}</span>
                    <span className="text-[11px]">{s.label}</span>
                  </button>
                ))}
              </div>
            </aside>

            {/* Cutaway */}
            <div className="relative min-h-0 lg:col-span-6 lg:h-full">
              <div className="relative mx-auto flex h-[44svh] max-w-[520px] items-center justify-center lg:h-full lg:max-w-none">
                <EarthCutaway stage={stage} zoom={zoom} />
                <div className="pointer-events-none absolute bottom-0 left-0 hidden font-mono text-[8px] uppercase tracking-[0.16em] text-cream/30 sm:block">
                  Cross-section · layers not to scale
                </div>
                <div className="pointer-events-none absolute right-0 top-0 hidden items-center gap-1.5 font-mono text-[8px] uppercase tracking-[0.16em] text-cream/30 sm:flex">
                  <MoveVertical className="h-3 w-3" /> Scroll to descend
                </div>
              </div>
            </div>

            {/* Stage copy */}
            <div className="min-h-0 lg:col-span-4">
              <div className="flex h-full flex-col justify-center">
                <div className="flex items-center gap-3">
                  <span className="label text-sand">{String(stage + 1).padStart(2, '0')} / 05</span>
                  <span className="h-px w-6 bg-cream/25" />
                  <span className="label text-cream/40">{stageData.label}</span>
                </div>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={stage}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <h3 className="mt-3 font-display text-[26px] leading-tight sm:text-[32px]">{stageData.title}</h3>
                    <p className="mt-2 max-w-sm text-[13px] leading-relaxed text-cream/60 sm:text-[14px]">{stageData.copy}</p>
                  </motion.div>
                </AnimatePresence>

                {layer && (
                  <div className="mt-4 hidden border-t border-cream/15 pt-3 sm:block">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="label text-cream/35">{layer.name}</span>
                      <span className="font-mono text-[10px] text-cream/50">{layer.state}</span>
                    </div>
                    <p className="mt-2 text-[12px] leading-relaxed text-cream/55">{layer.summary}</p>
                    <div className="mt-3 grid grid-cols-2 gap-3">
                      <div>
                        <div className="label text-cream/25">Temperature</div>
                        <div className="mt-0.5 font-mono text-[10px] text-cream/70">{layer.temperature}</div>
                      </div>
                      <div>
                        <div className="label text-cream/25">Depth</div>
                        <div className="mt-0.5 font-mono text-[10px] text-cream/70">{layer.depthLabel}</div>
                      </div>
                    </div>
                  </div>
                )}

                <div className="mt-3 flex gap-1.5 lg:hidden">
                  {INTERIOR_STAGES.map((s, i) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => goToStage(i)}
                      aria-label={`Jump to ${s.label}`}
                      className={cn('h-1 flex-1 transition-colors', i === stage ? 'bg-sand' : 'bg-cream/20')}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Dossiers */}
      <div className="shell relative pt-16 sm:pt-24">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="label text-sand">Layer dossiers</div>
            <h3 className="mt-3 text-display-sm">Four layers. One continuous story.</h3>
            <p className="mt-3 max-w-sm text-[13px] leading-relaxed text-cream/50">
              Boundaries are defined by changes in seismic wave speed and composition, not by a visible edge.
              The crust is exaggerated in the diagram above so that it can be seen at all.
            </p>
            <div className="mt-6 border border-cream/15 bg-white/[0.02] p-4">
              <div className="label text-sand">How we know</div>
              <p className="mt-2 text-[12px] leading-relaxed text-cream/55">
                P-waves (compression) travel through solids and liquids. S-waves (shear) cannot pass through
                liquids — and they vanish beyond the outer core. That shadow is the evidence for a liquid layer.
              </p>
              <div className="mt-4 max-w-[260px]">
                <SeismicDiagram />
              </div>
            </div>
          </div>
          <div className="border-t border-cream/15 lg:col-span-8">
            {EARTH_LAYERS.map((l, i) => (
              <LayerDossier key={l.id} layer={l} index={i} />
            ))}
          </div>
        </div>
      </div>

      <div className="shell relative mt-16 pb-20">
        <div id="interior-quiz" className="scroll-mt-28">
          <Quiz quiz={QUIZZES.find((q) => q.id === 'interior')!} tone="dark" />
        </div>
        <Rule tone="dark" className="mt-10" />
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <span className="label text-cream/30">Next — 03 / Geological processes</span>
          <a href="#rock-cycle" className="label link-u text-cream/60">
            Follow the rock cycle
          </a>
        </div>
      </div>
    </section>
  )
}
