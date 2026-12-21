import { useMemo, useRef, useState, type KeyboardEvent as ReactKeyboardEvent, type PointerEvent as ReactPointerEvent } from 'react'
import { Check, Move, RotateCcw, X } from 'lucide-react'
import { CONTOUR_CHALLENGE, CONTOUR_RULES } from '@/data/topography'
import { QUIZZES } from '@/data/quizzes'
import { hillContours, hillHeight } from '@/lib/contours'
import { useMediaQuery, useScrollProgress } from '@/lib/hooks'
import { ContourScene } from '@/three/ContourScene'
import { Quiz } from '@/components/ui/Quiz'
import { cn } from '@/lib/utils'

const MAP_W = 640
const MAP_H = 440
const LEVELS = [40, 80, 120, 160, 200, 240, 280, 320, 360]
/** Illustrative map scale: the 640-unit width represents about 2.4 km. */
const KM_PER_UNIT_X = 2.4 / MAP_W
const KM_PER_UNIT_Y = 1.65 / MAP_H

const STORY = [
  {
    kicker: 'The flat map',
    title: 'A map is flat. The land is not.',
    copy: 'A topographic map compresses three dimensions onto a sheet of paper. It does this with contour lines: each one joins every point at the same elevation.',
    note: 'Colour and shading help, but the contours carry the elevation information.',
  },
  {
    kicker: 'Lines of height',
    title: 'Every line is one height.',
    copy: 'Here the lines are spaced every 40 metres, and every fifth line is drawn heavier as an index contour. Keep scrolling: the lines begin to separate vertically.',
    note: 'The closer the lines, the steeper the slope — the same height change over a shorter distance.',
  },
  {
    kicker: 'Lifting into relief',
    title: 'Lift the lines and the hill appears.',
    copy: 'Stretch each contour to its true height and the map becomes a landscape: a summit, a spur, a hollow and a long ridge. The flat drawing was a view from directly above all along.',
    note: 'A contour map is simply a three-dimensional surface seen from above, sliced at regular height intervals.',
  },
]

const DEFAULT_A = { x: 62, y: 338 }
const DEFAULT_B = { x: 580, y: 132 }
const clampPoint = (p: { x: number; y: number }) => ({
  x: Math.min(MAP_W - 14, Math.max(14, p.x)),
  y: Math.min(MAP_H - 14, Math.max(14, p.y)),
})

interface Pt {
  x: number
  y: number
}
interface Transect {
  a: Pt
  b: Pt
}

export function MapTool() {
  const svgRef = useRef<SVGSVGElement>(null)
  const drag = useRef<'a' | 'b' | null>(null)
  const [points, setPoints] = useState<Transect>({ a: DEFAULT_A, b: DEFAULT_B })

  const contours = useMemo(() => {
    const data = hillContours(LEVELS, 72)
    return data.map(({ level, segments }) => {
      let minX = Infinity
      let maxX = -Infinity
      let left: Pt = { x: 0, y: 0 }
      let right: Pt = { x: 0, y: 0 }
      const d = segments
        .map(({ a, b }) => {
          ;[a, b].forEach(([ux, uy]) => {
            const x = ux * MAP_W
            const y = uy * MAP_H
            if (x < minX) {
              minX = x
              left = { x, y }
            }
            if (x > maxX) {
              maxX = x
              right = { x, y }
            }
          })
          return `M${(a[0] * MAP_W).toFixed(1)} ${(a[1] * MAP_H).toFixed(1)}L${(b[0] * MAP_W).toFixed(1)} ${(b[1] * MAP_H).toFixed(1)}`
        })
        .join('')
      return { level, d, left, right }
    })
  }, [])

  const samples = useMemo(() => {
    const n = 120
    return Array.from({ length: n + 1 }, (_, i) => {
      const t = i / n
      const x = points.a.x + (points.b.x - points.a.x) * t
      const y = points.a.y + (points.b.y - points.a.y) * t
      return { t, e: hillHeight(x / MAP_W, y / MAP_H) }
    })
  }, [points])

  const elevations = samples.map((s) => s.e)
  const maxE = Math.max(...elevations)
  const minE = Math.min(...elevations)
  const lengthKm = Math.hypot(
    (points.b.x - points.a.x) * KM_PER_UNIT_X,
    (points.b.y - points.a.y) * KM_PER_UNIT_Y,
  )
  const gradient = lengthKm > 0.001 ? ((maxE - minE) / (lengthKm * 1000)) * 100 : 0

  const toMap = (clientX: number, clientY: number) => {
    const rect = svgRef.current?.getBoundingClientRect()
    if (!rect) return null
    return {
      x: ((clientX - rect.left) / rect.width) * MAP_W,
      y: ((clientY - rect.top) / rect.height) * MAP_H,
    }
  }

  const startDrag = (which: 'a' | 'b', e: ReactPointerEvent<SVGGElement>) => {
    drag.current = which
    e.currentTarget.setPointerCapture(e.pointerId)
  }

  const onMove = (e: ReactPointerEvent<SVGSVGElement>) => {
    if (!drag.current) return
    const p = toMap(e.clientX, e.clientY)
    if (!p) return
    const which = drag.current
    setPoints((prev) => ({ ...prev, [which]: clampPoint(p) }))
  }

  const nudge = (which: 'a' | 'b', dx: number, dy: number) => {
    setPoints((prev) => ({ ...prev, [which]: clampPoint({ x: prev[which].x + dx, y: prev[which].y + dy }) }))
  }

  const onKey = (which: 'a' | 'b') => (e: ReactKeyboardEvent<SVGGElement>) => {
    const step = e.shiftKey ? 24 : 8
    const moves: Record<string, [number, number]> = {
      ArrowLeft: [-step, 0],
      ArrowRight: [step, 0],
      ArrowUp: [0, -step],
      ArrowDown: [0, step],
    }
    const m = moves[e.key]
    if (!m) return
    e.preventDefault()
    nudge(which, m[0], m[1])
  }

  /* profile chart geometry */
  const PW = 640
  const PH = 178
  const PL = 44
  const PR = 16
  const PT = 16
  const PB = 28
  const px = (t: number) => PL + t * (PW - PL - PR)
  const py = (e: number) => PT + (1 - e / 450) * (PH - PT - PB)
  const linePath = samples.map((s, i) => `${i === 0 ? 'M' : 'L'}${px(s.t).toFixed(1)} ${py(s.e).toFixed(1)}`).join('')
  const areaPath = `${linePath}L${px(1)} ${py(0)}L${px(0)} ${py(0)}Z`
  const peakIndex = elevations.indexOf(maxE)
  const peakT = samples[peakIndex].t

  const readouts = [
    { k: 'Transect length', v: `${lengthKm.toFixed(2)} km`, n: 'along the drawn line' },
    { k: 'Elevation range', v: `${minE} – ${maxE} m`, n: 'lowest and highest on the line' },
    { k: 'Relief along line', v: `${maxE - minE} m`, n: 'highest minus lowest' },
    { k: 'Mean gradient', v: `${gradient.toFixed(0)}%`, n: 'relief ÷ length, approximate' },
  ]

  return (
    <div id="map-table" className="scroll-mt-24 border border-cream/15 bg-white/[0.02]">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-cream/15 px-5 py-4 sm:px-7">
        <div>
          <div className="label text-sand">Interactive · map reading table</div>
          <h3 className="mt-1.5 text-[22px] leading-tight sm:text-[26px]">Draw a transect. Read the hill.</h3>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setPoints({ a: { x: 40, y: 236 }, b: { x: 600, y: 208 } })}
            className="btn btn-sm btn-ghost text-cream"
          >
            West – east
          </button>
          <button
            type="button"
            onClick={() => setPoints({ a: DEFAULT_A, b: DEFAULT_B })}
            className="btn btn-sm btn-ghost text-cream"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Reset
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 p-5 sm:p-7 lg:grid-cols-12 lg:gap-8">
        {/* Map */}
        <div className="lg:col-span-7">
          <svg
            ref={svgRef}
            viewBox={`0 0 ${MAP_W} ${MAP_H}`}
            className="h-auto w-full touch-none select-none"
            role="img"
            aria-label="Topographic contour map of a hill with a draggable transect line from point A to point B."
            onPointerMove={onMove}
            onPointerUp={() => {
              drag.current = null
            }}
            onPointerCancel={() => {
              drag.current = null
            }}
          >
            <defs>
              <radialGradient id="cm-hill" cx="42%" cy="55%" r="62%">
                <stop offset="0%" stopColor="#5f7a4e" />
                <stop offset="38%" stopColor="#34503c" />
                <stop offset="72%" stopColor="#1d3329" />
                <stop offset="100%" stopColor="#152720" />
              </radialGradient>
              <pattern id="cm-grid" width="80" height="80" patternUnits="userSpaceOnUse">
                <path d="M80 0 H0 V80" fill="none" stroke="#F4F0E7" strokeOpacity="0.05" />
              </pattern>
            </defs>
            <rect width={MAP_W} height={MAP_H} fill="#14251f" />
            <rect width={MAP_W} height={MAP_H} fill="url(#cm-hill)" />
            <rect width={MAP_W} height={MAP_H} fill="url(#cm-grid)" />

            {/* Contours */}
            {contours.map((c) => (
              <path
                key={c.level}
                d={c.d}
                fill="none"
                stroke={c.level % 200 === 0 ? '#F4F0E7' : '#D8C19A'}
                strokeOpacity={c.level % 200 === 0 ? 0.88 : 0.6}
                strokeWidth={c.level % 200 === 0 ? 1.9 : 1.15}
                strokeLinejoin="round"
                strokeLinecap="round"
              />
            ))}

            {/* Contour labels at the map edges */}
            {contours.map((c, i) => {
              const onRight = i % 2 === 0
              const pt = onRight ? c.right : c.left
              const lx = onRight ? pt.x + 8 : pt.x - 8
              const ly = onRight ? pt.y + 3 : pt.y - 4
              return (
                <g key={c.level}>
                  <rect
                    x={onRight ? lx - 2 : lx - 22}
                    y={ly - 9}
                    width="24"
                    height="12"
                    rx="2"
                    fill="#14251f"
                    opacity="0.7"
                  />
                  <text
                    x={lx}
                    y={ly}
                    textAnchor={onRight ? 'start' : 'end'}
                    fontFamily="IBM Plex Mono, monospace"
                    fontSize="9"
                    fill={c.level % 200 === 0 ? '#F4F0E7' : '#D8C19A'}
                    fillOpacity="0.95"
                  >
                    {c.level}
                  </text>
                </g>
              )
            })}

            {/* Summit */}
            <g>
              <path d="M211 235 l5 7 h-10 Z" fill="#F4F0E7" opacity="0.7" />
              <text x="211" y="256" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="8" fill="#F4F0E7" fillOpacity="0.75">
                397 m
              </text>
            </g>

            {/* Transect */}
            <line
              x1={points.a.x}
              y1={points.a.y}
              x2={points.b.x}
              y2={points.b.y}
              stroke="#0a1c18"
              strokeOpacity="0.6"
              strokeWidth="4.5"
              strokeLinecap="round"
            />
            <line
              x1={points.a.x}
              y1={points.a.y}
              x2={points.b.x}
              y2={points.b.y}
              stroke="#F4F0E7"
              strokeWidth="1.8"
              strokeDasharray="7 5"
              strokeLinecap="round"
            />
            <text x={points.a.x + 13} y={points.a.y + 16} fontFamily="IBM Plex Mono, monospace" fontSize="10" fill="#F4F0E7">
              A
            </text>
            <text x={points.b.x - 19} y={points.b.y - 10} fontFamily="IBM Plex Mono, monospace" fontSize="10" fill="#F4F0E7">
              B
            </text>

            {(['a', 'b'] as const).map((which) => {
              const p = points[which]
              return (
                <g
                  key={which}
                  tabIndex={0}
                  role="slider"
                  aria-label={`Transect point ${which.toUpperCase()}`}
                  aria-valuetext={`${Math.round(p.x)}, ${Math.round(p.y)}`}
                  aria-valuenow={Math.round(p.x)}
                  aria-valuemin={0}
                  aria-valuemax={MAP_W}
                  onPointerDown={(e) => startDrag(which, e)}
                  onKeyDown={onKey(which)}
                  className="cursor-grab outline-none active:cursor-grabbing"
                >
                  <circle cx={p.x} cy={p.y} r="17" fill="transparent" />
                  <circle cx={p.x} cy={p.y} r="15" fill="#F4F0E7" opacity="0.14" />
                  <circle cx={p.x} cy={p.y} r="8" fill="#F4F0E7" stroke="#A66A42" strokeWidth="2.6" />
                  <circle cx={p.x} cy={p.y} r="2.2" fill="#1B2420" />
                </g>
              )
            })}

            {/* Map extras */}
            <g>
              <circle cx="592" cy="42" r="17" fill="#0a1c18" opacity="0.35" stroke="#F4F0E7" strokeOpacity="0.25" />
              <path d="M592 32 L597 48 L592 45 L587 48 Z" fill="#D8C19A" />
              <text x="592" y="30" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="7" fill="#F4F0E7" fillOpacity="0.5">
                N
              </text>
            </g>
            <g fontFamily="IBM Plex Mono, monospace" fontSize="7.5" fill="#F4F0E7" fillOpacity="0.55">
              <path d="M28 410 H152" stroke="#F4F0E7" strokeOpacity="0.5" />
              <path d="M28 405 V415 M90 407 V413 M152 405 V415" stroke="#F4F0E7" strokeOpacity="0.5" />
              <text x="28" y="401">
                0
              </text>
              <text x="78" y="401">
                500 m
              </text>
              <text x="132" y="401">
                1 km
              </text>
              <text x="28" y="427" fillOpacity="0.35">
                CONTOUR INTERVAL 40 M
              </text>
            </g>
          </svg>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
            <span className="flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.14em] text-cream/40">
              <Move className="h-3 w-3" /> Drag A or B · arrow keys nudge when focused
            </span>
            <span className="label text-cream/30">Each contour = 40 m</span>
          </div>
        </div>

        {/* Readouts */}
        <div className="lg:col-span-5">
          <div className="grid grid-cols-2 gap-px overflow-hidden border border-cream/12 bg-cream/10">
            {readouts.map((r) => (
              <div key={r.k} className="bg-forest-deep p-4">
                <div className="label text-cream/35">{r.k}</div>
                <div className="mt-1.5 font-display text-[26px] leading-none text-sand">{r.v}</div>
                <div className="mt-1.5 text-[10px] leading-snug text-cream/35">{r.n}</div>
              </div>
            ))}
          </div>

          <div className="mt-5 space-y-3 text-[12.5px] leading-relaxed text-cream/60">
            <p>
              The hill rises from under 40 m on its outer margins to a summit of <strong className="font-medium text-cream/85">397 m</strong>.
              Where the lines are packed tightly together — on the upper western flank — the ground climbs steeply.
            </p>
            <p>
              Where they spread out — to the south-east, in the long ridge to the west and on the outer plain —
              the slope is gentle. The heavy line is the 200 m index contour.
            </p>
            <p className="border-l border-sand/40 pl-3 text-[11.5px] text-cream/45">
              The elevation profile below the map is sampled directly from the same terrain model. Map scale is
              illustrative; gradients on a real map depend on its true scale.
            </p>
          </div>
        </div>

        {/* Profile */}
        <div className="lg:col-span-12">
          <div className="border-t border-cream/12 pt-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <div className="label text-sand">Elevation profile · A → B</div>
                <p className="mt-1 text-[11px] text-cream/40">
                  Horizontal distance in kilometres; elevation in metres. Vertical scale exaggerated for legibility.
                </p>
              </div>
              <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-cream/35">
                {maxE > 0 ? `Peak on line ${maxE} m` : 'No elevation data'}
              </span>
            </div>
            <svg viewBox={`0 0 ${PW} ${PH}`} className="mt-3 h-auto w-full" role="img" aria-label={`Elevation profile along the transect: from ${minE} metres to ${maxE} metres over ${lengthKm.toFixed(2)} kilometres.`}>
              <defs>
                <linearGradient id="cm-prof" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#D8C19A" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#D8C19A" stopOpacity="0.03" />
                </linearGradient>
              </defs>
              {[0, 100, 200, 300, 400].map((e) => (
                <g key={e}>
                  <line x1={PL} y1={py(e)} x2={PW - PR} y2={py(e)} stroke="#F4F0E7" strokeOpacity="0.1" />
                  <text
                    x={PL - 8}
                    y={py(e) + 3}
                    textAnchor="end"
                    fontFamily="IBM Plex Mono, monospace"
                    fontSize="8"
                    fill="#F4F0E7"
                    fillOpacity="0.4"
                  >
                    {e}
                  </text>
                </g>
              ))}
              {[0, 0.25, 0.5, 0.75, 1].map((t) => (
                <g key={t}>
                  <line x1={px(t)} y1={PT} x2={px(t)} y2={PH - PB} stroke="#F4F0E7" strokeOpacity="0.06" />
                  <text
                    x={px(t)}
                    y={PH - 10}
                    textAnchor="middle"
                    fontFamily="IBM Plex Mono, monospace"
                    fontSize="8"
                    fill="#F4F0E7"
                    fillOpacity="0.4"
                  >
                    {(lengthKm * t).toFixed(1)} km
                  </text>
                </g>
              ))}
              <path d={areaPath} fill="url(#cm-prof)" />
              <path d={linePath} fill="none" stroke="#D8C19A" strokeWidth="2.2" strokeLinejoin="round" />
              <line x1={px(peakT)} y1={py(maxE)} x2={px(peakT)} y2={PH - PB} stroke="#F4F0E7" strokeOpacity="0.25" strokeDasharray="3 4" />
              <circle cx={px(peakT)} cy={py(maxE)} r="4" fill="#F4F0E7" stroke="#A66A42" strokeWidth="2" />
              <text
                x={Math.min(PW - PR - 30, px(peakT) + 9)}
                y={py(maxE) - 6}
                fontFamily="IBM Plex Mono, monospace"
                fontSize="9"
                fill="#F4F0E7"
                fillOpacity="0.85"
              >
                {maxE} m
              </text>
              <text x={PL} y={12} fontFamily="IBM Plex Mono, monospace" fontSize="7.5" fill="#F4F0E7" fillOpacity="0.35">
                ELEVATION (M)
              </text>
              <text x={PW - PR} y={12} textAnchor="end" fontFamily="IBM Plex Mono, monospace" fontSize="7.5" fill="#F4F0E7" fillOpacity="0.35">
                A → B
              </text>
            </svg>
          </div>
        </div>
      </div>
      <div className="border-t border-cream/10 px-5 py-3 text-[11px] leading-relaxed text-cream/40 sm:px-7">
        A profile turns a route into a graph: distance along the line against elevation. Hikers, road engineers
        and pipeline planners all rely on profiles built from contour maps or elevation data.
      </div>
    </div>
  )
}

export function ContourChallenge() {
  const [idx, setIdx] = useState(0)
  const [picked, setPicked] = useState<number | null>(null)
  const [checked, setChecked] = useState(false)
  const [score, setScore] = useState(0)
  const [done, setDone] = useState(false)
  const q = CONTOUR_CHALLENGE[idx]
  const correct = picked === q.answer

  const check = () => {
    if (picked === null || checked) return
    setChecked(true)
    if (picked === q.answer) setScore((s) => s + 1)
  }

  const next = () => {
    if (idx + 1 >= CONTOUR_CHALLENGE.length) {
      setDone(true)
      return
    }
    setIdx((i) => i + 1)
    setPicked(null)
    setChecked(false)
  }

  const restart = () => {
    setIdx(0)
    setPicked(null)
    setChecked(false)
    setScore(0)
    setDone(false)
  }

  return (
    <div className="border border-cream/15 bg-white/[0.02]">
      <div className="flex items-center justify-between gap-4 border-b border-cream/15 px-5 py-4 sm:px-6">
        <div>
          <div className="label text-sand">Quick practice</div>
          <h3 className="mt-1 text-[22px] leading-tight">Map reading drill</h3>
        </div>
        <span className="font-mono text-[9px] tabular-nums text-cream/40">
          {String(Math.min(idx + 1, CONTOUR_CHALLENGE.length)).padStart(2, '0')} / {String(CONTOUR_CHALLENGE.length).padStart(2, '0')}
        </span>
      </div>

      {done ? (
        <div className="px-5 py-8 text-center sm:px-6">
          <div className="label text-sand">Result</div>
          <div className="mt-2 font-display text-[52px] leading-none">
            {score} <span className="text-cream/35 text-[30px]">/ {CONTOUR_CHALLENGE.length}</span>
          </div>
          <p className="mx-auto mt-3 max-w-xs text-[12px] leading-relaxed text-cream/50">
            {score === CONTOUR_CHALLENGE.length
              ? 'You can read contours like a surveyor.'
              : 'Re-read the rules above, then try again.'}
          </p>
          <button type="button" onClick={restart} className="btn btn-sm btn-cream mt-5">
            <RotateCcw className="h-3.5 w-3.5" /> Try again
          </button>
        </div>
      ) : (
        <div className="p-5 sm:p-6">
          <p className="text-[15px] leading-snug">{q.prompt}</p>
          <div className="mt-4 grid grid-cols-1 gap-2">
            {q.options.map((opt, i) => {
              const chosen = picked === i
              const showRight = checked && i === q.answer
              const showWrong = checked && chosen && i !== q.answer
              return (
                <button
                  key={opt}
                  type="button"
                  disabled={checked}
                  onClick={() => setPicked(i)}
                  className={cn(
                    'flex items-center gap-3 border px-3.5 py-2.5 text-left text-[12.5px] transition-colors',
                    showRight && 'border-moss bg-moss/15 text-cream',
                    showWrong && 'border-soil bg-soil/20 text-cream',
                    !checked && chosen && 'border-sand/70 bg-sand/10 text-cream',
                    !checked && !chosen && 'border-cream/12 text-cream/65 hover:border-cream/35',
                    checked && !showRight && !showWrong && 'border-cream/8 text-cream/30',
                  )}
                >
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[color:color-mix(in_srgb,currentColor_40%,transparent)] font-mono text-[8.5px]">
                    {showRight ? <Check className="h-3 w-3" /> : showWrong ? <X className="h-3 w-3" /> : String.fromCharCode(65 + i)}
                  </span>
                  {opt}
                </button>
              )
            })}
          </div>

          {checked && (
            <div className="mt-4 border-l-2 border-sand/50 pl-3 text-[12px] leading-relaxed text-cream/60">
              <span className={cn('font-mono text-[9px] uppercase tracking-[0.14em]', correct ? 'text-moss' : 'text-soil')}>
                {correct ? 'Correct' : 'Not quite'} ·{' '}
              </span>
              {q.explain}
            </div>
          )}

          <div className="mt-5 flex justify-end">
            {!checked ? (
              <button type="button" onClick={check} disabled={picked === null} className="btn btn-sm btn-cream disabled:opacity-35">
                Check answer
              </button>
            ) : (
              <button type="button" onClick={next} className="btn btn-sm btn-cream">
                {idx + 1 >= CONTOUR_CHALLENGE.length ? 'See score' : 'Next question'}
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

export function ContourMap() {
  const { ref, progress, progressRef } = useScrollProgress<HTMLDivElement>()
  const phaseIndex = progress < 0.3 ? 0 : progress < 0.62 ? 1 : 2
  const phase = STORY[phaseIndex]
  // In-scene labels are desktop-only; below lg the copy overlays the canvas
  // and the two named callouts would clip against the screen edges.
  const desktop = useMediaQuery('(min-width: 1024px)')
  const topoQuiz = QUIZZES.find((q) => q.id === 'topography')!

  return (
    <section id="contours" data-section="11" className="on-dark relative isolate bg-forest-deep text-cream">
      <div ref={ref} className="relative h-[250vh]">
        <div className="sticky top-0 h-[100svh] overflow-clip bg-forest-deep">
          <div className="absolute inset-0 lg:left-[32%]">
            <ContourScene
              progressRef={progressRef}
              story
              showLabels={desktop}
              className="h-full w-full"
              label="Contour lines of a hill lifting from a flat map into a three-dimensional landscape as the camera tilts"
            />
          </div>
          <div className="pointer-events-none absolute inset-0 z-10 story-scrim" />

          <div className="shell pointer-events-none relative z-20 flex h-full flex-col justify-end pb-24 pt-24 lg:justify-center">
            <div className="max-w-xl lg:max-w-[36%]">
              <div className="flex items-center gap-3">
                <span className="label text-sand">11</span>
                <span className="h-px w-7 bg-cream/30" />
                <span className="label text-cream/70">Contour maps</span>
              </div>
              <p className="mt-6 font-mono text-[9.5px] uppercase tracking-[0.2em] text-sand/70">
                {phase.kicker} · {Math.round(progress * 100)}%
              </p>
              <div key={phaseIndex} className="anim-rise">
                <h2 className="mt-3 text-display-md">{phase.title}</h2>
                <p className="mt-4 max-w-md text-[14px] leading-relaxed text-cream/70">{phase.copy}</p>
                <p className="mt-3 max-w-md border-l border-sand/40 pl-3 text-[12px] leading-relaxed text-cream/45">
                  {phase.note}
                </p>
              </div>
            </div>
          </div>

          <div className="absolute inset-x-0 bottom-0 z-30 border-t border-cream/15 bg-forest-deep/70 backdrop-blur-sm">
            <div className="shell flex items-center justify-between gap-4 py-3">
              <div className="flex items-center gap-2">
                {STORY.map((p, i) => (
                  <span
                    key={p.kicker}
                    className={cn(
                      'h-1.5 w-1.5 rounded-full transition-colors',
                      i <= phaseIndex ? 'bg-sand' : 'bg-cream/20',
                    )}
                  />
                ))}
                <span className="ml-2 font-mono text-[9px] uppercase tracking-[0.14em] text-cream/45">
                  Contour interval 40 m
                </span>
              </div>
              <span className="hidden font-mono text-[9px] uppercase tracking-[0.14em] text-cream/35 sm:block">
                Scroll to lift the map
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="shell relative pb-20 pt-16 sm:pt-24">
        <div className="grid grid-cols-1 gap-8 border-t border-cream/15 pt-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="label text-sand">Reading maps</div>
            <h3 className="mt-3 text-display-md">
              Six rules, <em className="display-italic text-sand">one hill.</em>
            </h3>
            <p className="mt-4 max-w-md text-[13.5px] leading-relaxed text-cream/60">
              A topographic map is a set of agreements about how elevation is drawn. Learn the conventions and
              an unfamiliar landscape becomes readable at a glance.
            </p>
            <p className="mt-3 max-w-md text-[12px] leading-relaxed text-cream/40">
              The rules below apply to standard contour maps. Cliffs and overhangs break the conventions, which
              is why surveyors map them with special symbols.
            </p>
          </div>
          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 gap-x-8 sm:grid-cols-2">
              {CONTOUR_RULES.map((r, i) => (
                <div key={r.rule} className="border-t border-cream/12 py-4">
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-[8.5px] text-sand/60">{String(i + 1).padStart(2, '0')}</span>
                    <h4 className="text-[15px] leading-snug">{r.rule}</h4>
                  </div>
                  <p className="mt-1.5 pl-7 text-[12px] leading-relaxed text-cream/50">{r.meaning}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12">
          <MapTool />
        </div>

        <div className="mt-10">
          <ContourChallenge />
        </div>

        <div className="mt-16 border-t border-cream/15 pt-10">
          <Quiz quiz={topoQuiz} tone="dark" />
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-3 border-t border-cream/15 pt-4">
          <span className="label text-cream/35">Next — 12 / Soil &amp; topography</span>
          <a href="#soil-topography" className="label link-u text-cream/60">
            Where soil sits on the slope
          </a>
        </div>
      </div>
    </section>
  )
}
