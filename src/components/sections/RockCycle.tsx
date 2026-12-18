import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, RefreshCw } from 'lucide-react'
import { ROCK_NODES, ROCK_PROCESSES, type RockNode } from '@/data/earth'
import { QUIZZES } from '@/data/quizzes'
import { SectionHeader } from '@/components/ui/Layout'
import { Quiz } from '@/components/ui/Quiz'
import { Reveal } from '@/components/ui/Reveal'
import { cn } from '@/lib/utils'

const R = 190
const CX = 300
const CY = 300
const NODE_R = 54
const ORDER: RockNode['id'][] = ['magma', 'igneous', 'sediment', 'sedimentary', 'metamorphic']
const ANGLE: Record<RockNode['id'], number> = {
  magma: 90,
  igneous: 162,
  sediment: 234,
  sedimentary: 306,
  metamorphic: 18,
}

function pos(angle: number, r: number) {
  const rad = (angle * Math.PI) / 180
  return { x: CX + r * Math.cos(rad), y: CY + r * Math.sin(rad) }
}

function arcPath(from: number, to: number, r: number, pad = 24) {
  const a1 = from + pad
  const a2 = to - pad
  const p1 = pos(a1, r)
  const p2 = pos(a2, r)
  const mid = (a1 + a2) / 2
  const c = pos(mid, r * 1.16)
  return { d: `M${p1.x} ${p1.y} Q${c.x} ${c.y} ${p2.x} ${p2.y}`, mid: pos(mid, r * 1.2) }
}

function RockSwatch({ variant, className }: { variant: string; className?: string }) {
  const styles: Record<string, React.CSSProperties> = {
    granite: {
      backgroundColor: '#b9a58c',
      backgroundImage:
        'radial-gradient(circle at 20% 30%, #6f5f4d 0 2px, transparent 2px), radial-gradient(circle at 70% 60%, #e8e0d2 0 2.5px, transparent 2.5px), radial-gradient(circle at 45% 75%, #8d7a63 0 1.5px, transparent 1.5px), radial-gradient(circle at 80% 20%, #5d4f40 0 1.5px, transparent 1.5px)',
      backgroundSize: '34px 34px, 46px 46px, 28px 28px, 38px 38px',
    },
    basalt: {
      backgroundColor: '#3c3f3c',
      backgroundImage:
        'radial-gradient(circle at 30% 40%, rgba(120,128,120,0.35) 0 1px, transparent 1px), radial-gradient(circle at 70% 70%, rgba(160,168,160,0.2) 0 1px, transparent 1px)',
      backgroundSize: '18px 18px, 24px 24px',
    },
    sandstone: {
      backgroundColor: '#c9a878',
      backgroundImage: 'repeating-linear-gradient(2deg, rgba(150,110,70,0.35) 0 1px, transparent 1px 7px)',
    },
    limestone: {
      backgroundColor: '#ded6c6',
      backgroundImage:
        'radial-gradient(ellipse at 30% 40%, rgba(180,170,150,0.5) 0 4px, transparent 5px), radial-gradient(ellipse at 70% 65%, rgba(180,170,150,0.4) 0 3px, transparent 4px)',
      backgroundSize: '60px 50px, 44px 40px',
    },
    marble: {
      backgroundColor: '#e8e2d6',
      backgroundImage:
        'repeating-linear-gradient(115deg, rgba(140,140,135,0.25) 0 1px, transparent 1px 14px), repeating-linear-gradient(70deg, rgba(120,120,115,0.16) 0 1px, transparent 1px 22px)',
    },
    slate: {
      backgroundColor: '#4c5350',
      backgroundImage: 'repeating-linear-gradient(3deg, rgba(220,220,210,0.14) 0 1px, transparent 1px 5px)',
    },
  }
  return <div className={cn('h-full w-full', className)} style={styles[variant] ?? styles.granite} aria-hidden />
}

const SPECIMENS = [
  { name: 'Granite', family: 'Igneous', variant: 'granite', note: 'Coarse crystals · intrusive' },
  { name: 'Basalt', family: 'Igneous', variant: 'basalt', note: 'Fine-grained · extrusive' },
  { name: 'Sandstone', family: 'Sedimentary', variant: 'sandstone', note: 'Cemented sand grains' },
  { name: 'Limestone', family: 'Sedimentary', variant: 'limestone', note: 'Calcium carbonate' },
  { name: 'Marble', family: 'Metamorphic', variant: 'marble', note: 'Metamorphosed limestone' },
  { name: 'Slate', family: 'Metamorphic', variant: 'slate', note: 'Metamorphosed shale' },
]

export function RockCycle() {
  const [active, setActive] = useState<RockNode['id']>('igneous')
  const [processId, setProcessId] = useState<string | null>(null)

  const node = ROCK_NODES.find((n) => n.id === active)!
  const process = processId ? ROCK_PROCESSES.find((p) => p.id === processId) : null
  const from = useMemo(() => ROCK_PROCESSES.filter((p) => p.from === active), [active])

  const ringProcesses = useMemo(
    () =>
      ORDER.map((id, i) => {
        const next = ORDER[(i + 1) % ORDER.length]
        return ROCK_PROCESSES.find((p) => p.from === id && p.to === next) ?? null
      }).filter(Boolean) as typeof ROCK_PROCESSES,
    [],
  )

  const chords = ROCK_PROCESSES.filter((p) => p.id === 'meta-igneous' || p.id === 'melt-sed')

  return (
    <section id="rock-cycle" data-section="03" className="relative overflow-hidden bg-cream text-ink">
      <div className="pointer-events-none absolute inset-0 opacity-[0.035] contour-bg" aria-hidden />
      <div className="shell relative pt-16 sm:pt-24">
        <SectionHeader
          index="03"
          kicker="Geological processes"
          meta="The rock cycle"
          title={
            <>
              Earth is <em className="display-italic text-soil">always changing.</em>
            </>
          }
          lede={
            <>
              Rocks are not permanent. They melt, crystallise, break down, accumulate and are transformed
              again — sometimes within a human lifetime, often over hundreds of millions of years.
            </>
          }
        />
      </div>

      <div className="shell relative mt-10 grid grid-cols-1 gap-10 pb-4 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7">
          <div className="relative">
            <div className="absolute right-0 top-0 z-10 hidden items-center gap-2 font-mono text-[9px] uppercase tracking-[0.16em] text-ink/40 sm:flex">
              <RefreshCw className="h-3 w-3" /> Select a rock or process
            </div>
            <svg viewBox="0 0 600 600" className="w-full" role="img" aria-label="Circular diagram of the rock cycle showing magma, igneous, sediment, sedimentary and metamorphic rocks with the processes between them">
              <defs>
                <marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
                  <path d="M0 0 L10 5 L0 10 z" fill="#76543A" />
                </marker>
                <marker id="arrow-active" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
                  <path d="M0 0 L10 5 L0 10 z" fill="#A66A42" />
                </marker>
                <marker id="arrow-dim" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
                  <path d="M0 0 L10 5 L0 10 z" fill="#1B2420" fillOpacity="0.25" />
                </marker>
              </defs>

              <circle cx={CX} cy={CY} r={R} fill="none" stroke="#1B2420" strokeOpacity="0.1" strokeDasharray="1 7" />

              {ringProcesses.map((p) => {
                const { d, mid } = arcPath(ANGLE[p.from], ANGLE[p.to], R)
                const highlighted = processId ? p.id === processId : p.from === active
                const dim = processId ? p.id !== processId : p.from !== active
                return (
                  <g key={p.id} opacity={dim ? 0.28 : 1} className="transition-opacity duration-300">
                    <path
                      d={d}
                      fill="none"
                      stroke={highlighted ? '#A66A42' : '#76543A'}
                      strokeWidth={highlighted ? 2.2 : 1.1}
                      strokeDasharray={highlighted ? '6 5' : '3 5'}
                      className={highlighted ? 'dash-flow' : ''}
                      markerEnd={`url(#${highlighted ? 'arrow-active' : dim ? 'arrow-dim' : 'arrow'})`}
                    />
                    <text
                      x={mid.x}
                      y={mid.y}
                      textAnchor={mid.x > CX ? 'start' : mid.x < CX - 5 ? 'end' : 'middle'}
                      fontFamily="IBM Plex Mono, monospace"
                      fontSize="8"
                      letterSpacing="0.6"
                      fill={highlighted ? '#76543A' : '#1B2420'}
                      fillOpacity={highlighted ? 0.9 : 0.45}
                    >
                      {p.name.toUpperCase()}
                    </text>
                  </g>
                )
              })}

              {chords.map((p) => {
                const a = ANGLE[p.from]
                const b = ANGLE[p.to]
                const pa = pos(a, R - NODE_R)
                const pb = pos(b, R - NODE_R)
                const mid = { x: (pa.x + pb.x) / 2, y: (pa.y + pb.y) / 2 }
                const control = p.id === 'meta-igneous' ? { x: 300, y: 390 } : { x: 420, y: 300 }
                const highlighted = processId ? p.id === processId : false
                return (
                  <g key={p.id} opacity={processId ? (highlighted ? 1 : 0.15) : 0.35} className="transition-opacity duration-300">
                    <path
                      d={`M${pa.x} ${pa.y} Q${control.x} ${control.y} ${pb.x} ${pb.y}`}
                      fill="none"
                      stroke="#76543A"
                      strokeWidth="1"
                      strokeDasharray="2 5"
                      markerEnd="url(#arrow)"
                    />
                    <text x={control.x} y={control.y + 12} textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="7.5" letterSpacing="0.6" fill="#1B2420" fillOpacity="0.55">
                      {p.name.toUpperCase()}
                    </text>
                  </g>
                )
              })}

              <text x={CX} y={CY - 8} textAnchor="middle" fontFamily="Instrument Serif, serif" fontSize="26" fill="#1B2420">
                Rock cycle
              </text>
              <text x={CX} y={CY + 12} textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="7.5" letterSpacing="1.4" fill="#1B2420" fillOpacity="0.4">
                NO BEGINNING · NO END
              </text>

              {ROCK_NODES.map((n) => {
                const p = pos(ANGLE[n.id], R)
                const selected = active === n.id
                const dim = processId ? process?.from !== n.id && process?.to !== n.id : false
                return (
                  <g
                    key={n.id}
                    transform={`translate(${p.x}, ${p.y})`}
                    opacity={dim ? 0.45 : 1}
                    className="cursor-pointer transition-opacity duration-300"
                    onClick={() => {
                      setActive(n.id)
                      setProcessId(null)
                    }}
                    role="button"
                    tabIndex={0}
                    aria-label={`Select ${n.name}`}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault()
                        setActive(n.id)
                        setProcessId(null)
                      }
                    }}
                  >
                    <circle r={NODE_R + 8} fill="none" stroke={selected ? '#A66A42' : 'transparent'} strokeWidth="1" strokeDasharray="2 4" />
                    <circle r={NODE_R} fill={n.color} stroke="#1B2420" strokeOpacity="0.18" />
                    <text textAnchor="middle" y="-4" fontFamily="Instrument Serif, serif" fontSize="22" fill={n.id === 'sediment' ? '#1B2420' : '#F4F0E7'}>
                      {n.name}
                    </text>
                    <text textAnchor="middle" y="14" fontFamily="IBM Plex Mono, monospace" fontSize="6.5" letterSpacing="0.8" fill={n.id === 'sediment' ? '#1B2420' : '#F4F0E7'} fillOpacity="0.65">
                      {n.subtitle.toUpperCase()}
                    </text>
                  </g>
                )
              })}
            </svg>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="border border-ink/15 bg-white/55">
            <div className="border-b border-ink/12 p-5 sm:p-6">
              <div className="label text-soil">Selected material</div>
              <div className="mt-2 flex items-baseline justify-between gap-3">
                <h3 className="font-display text-[34px] leading-none">{node.name}</h3>
                <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-ink/40">{node.subtitle}</span>
              </div>
              <p className="mt-4 text-[13.5px] leading-relaxed text-ink/70">{node.description}</p>
              <p className="mt-4 border-l-2 border-soil/50 pl-3 text-[12.5px] italic leading-relaxed text-ink/60">
                {node.keyIdea}
              </p>
            </div>

            <div className="p-5 sm:p-6">
              <div className="label text-ink/40">Examples</div>
              <ul className="mt-3 space-y-2">
                {node.examples.map((ex) => (
                  <li key={ex.name} className="flex items-baseline justify-between gap-4 border-b border-ink/10 pb-2">
                    <span className="text-[13px] font-medium">{ex.name}</span>
                    <span className="max-w-[60%] text-right text-[11.5px] leading-snug text-ink/50">{ex.note}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-ink/12 p-5 sm:p-6">
              <div className="label text-ink/40">Pathways from {node.name.toLowerCase()}</div>
              <div className="mt-3 flex flex-wrap gap-2">
                {from.map((p) => {
                  const to = ROCK_NODES.find((n) => n.id === p.to)!
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setProcessId(processId === p.id ? null : p.id)}
                      className="chip"
                      data-active={processId === p.id}
                    >
                      {p.name} <ArrowRight className="h-3 w-3" /> {to.name}
                    </button>
                  )
                })}
              </div>
              {process && (
                <div className="mt-4 border border-soil/30 bg-soil/[0.06] p-4">
                  <div className="label text-soil">Process</div>
                  <div className="mt-1 text-[15px] font-medium">{process.name}</div>
                  <p className="mt-1.5 text-[12.5px] leading-relaxed text-ink/65">{process.detail}</p>
                  <button
                    type="button"
                    onClick={() => {
                      setActive(process.to)
                      setProcessId(null)
                    }}
                    className="mt-3 inline-flex items-center gap-1.5 font-mono text-[9.5px] uppercase tracking-[0.14em] text-soil hover:underline"
                  >
                    Inspect {ROCK_NODES.find((n) => n.id === process.to)!.name} <ArrowRight className="h-3 w-3" />
                  </button>
                </div>
              )}
            </div>
          </div>

          <p className="mt-4 text-[11.5px] leading-relaxed text-ink/45">
            A single rock can take many routes. The arrows show common pathways, not a fixed sequence —
            any rock can melt, weather or be metamorphosed.
          </p>
        </div>
      </div>

      {/* Field guide */}
      <div className="shell relative mt-12 pb-6">
        <div className="flex flex-wrap items-end justify-between gap-4 border-t border-ink/15 pt-6">
          <div>
            <div className="label text-soil">Field guide</div>
            <h3 className="mt-2 text-display-sm">Six rocks, three families.</h3>
          </div>
          <div className="flex gap-2">
            {['Igneous', 'Sedimentary', 'Metamorphic'].map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => {
                  setActive(f === 'Igneous' ? 'igneous' : f === 'Sedimentary' ? 'sedimentary' : 'metamorphic')
                  setProcessId(null)
                }}
                className="chip"
                data-active={node.id === (f === 'Igneous' ? 'igneous' : f === 'Sedimentary' ? 'sedimentary' : 'metamorphic')}
              >
                {f}
              </button>
            ))}
          </div>
        </div>
        <div className="mt-6 grid grid-cols-2 gap-px overflow-hidden border border-ink/15 bg-ink/10 sm:grid-cols-3 lg:grid-cols-6">
          {SPECIMENS.map((s) => (
            <button
              key={s.name}
              type="button"
              onClick={() => {
                setActive(s.family === 'Igneous' ? 'igneous' : s.family === 'Sedimentary' ? 'sedimentary' : 'metamorphic')
                setProcessId(null)
              }}
              className="group bg-cream p-3 text-left transition-colors hover:bg-cream-dark"
            >
              <div className="relative aspect-[4/3] overflow-hidden border border-ink/10">
                <RockSwatch variant={s.variant} />
                <span className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
              </div>
              <div className="mt-2.5 text-[13px] font-medium">{s.name}</div>
              <div className="label mt-0.5 text-ink/40">{s.family}</div>
              <div className="mt-1 text-[10.5px] leading-snug text-ink/45">{s.note}</div>
            </button>
          ))}
        </div>
      </div>

      <div className="shell relative mt-16 pb-20">
        <div id="rocks-quiz" className="scroll-mt-28">
          <Quiz quiz={QUIZZES.find((q) => q.id === 'rocks')!} />
        </div>
        <div className="mt-10 border-t border-ink/15 pt-4 flex flex-wrap items-center justify-between gap-3">
          <span className="label text-ink/35">Next — 04 / Soil science</span>
          <Link to="/soil-science#what-is-soil" className="label link-u text-ink/60">
            Go beneath the surface
          </Link>
        </div>
      </div>
    </section>
  )
}
