import { useEffect, useMemo, useRef, useState } from 'react'
import { Crosshair, RotateCcw } from 'lucide-react'
import {
  TEXTURE_CLASSES,
  classifySoil,
  pointToComposition,
  rebalance,
  trianglePoint,
  type TextureClass,
} from '@/lib/soil'
import { cn } from '@/lib/utils'

const W = 720
const H = Math.round((W * Math.sqrt(3)) / 2)

const CLASS_COLORS = Object.fromEntries(
  Object.entries(TEXTURE_CLASSES).map(([key, info]) => [key, hexToRgb(info.color)]),
) as Record<TextureClass, [number, number, number]>

function hexToRgb(hex: string): [number, number, number] {
  return [parseInt(hex.slice(1, 3), 16), parseInt(hex.slice(3, 5), 16), parseInt(hex.slice(5, 7), 16)]
}

function insideTriangle(x: number, y: number) {
  if (y < 0 || y > H) return false
  const half = W / 2
  const left = half * (1 - y / H)
  const right = half * (1 + y / H)
  return x >= left && x <= right
}

/** Paint the generalised USDA texture classes once into a canvas. */
function paintTriangle(canvas: HTMLCanvasElement) {
  canvas.width = W
  canvas.height = H
  const ctx = canvas.getContext('2d')
  if (!ctx) return
  const image = ctx.createImageData(W, H)
  const data = image.data

  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const i = (y * W + x) * 4
      if (!insideTriangle(x + 0.5, y + 0.5)) {
        data[i + 3] = 0
        continue
      }
      const comp = pointToComposition(x + 0.5, y + 0.5, W, H)
      const cls = classifySoil(comp.sand, comp.silt, comp.clay)
      const [r, g, b] = CLASS_COLORS[cls]
      // A little deterministic grain so the plate reads as printed, not as flat UI.
      const n = (((x * 7 + y * 13) % 9) - 4) * 1.6
      data[i] = Math.max(0, Math.min(255, r + n))
      data[i + 1] = Math.max(0, Math.min(255, g + n))
      data[i + 2] = Math.max(0, Math.min(255, b + n))
      data[i + 3] = 255
    }
  }
  ctx.putImageData(image, 0, 0)
}

const PRESETS = [
  { label: 'Sand', value: { sand: 90, silt: 5, clay: 5 } },
  { label: 'Loam', value: { sand: 40, silt: 40, clay: 20 } },
  { label: 'Silt', value: { sand: 5, silt: 90, clay: 5 } },
  { label: 'Clay', value: { sand: 20, silt: 20, clay: 60 } },
]

const CLASS_LABELS: { name: TextureClass; at: [number, number, number] }[] = [
  { name: 'Sand', at: [90, 7, 3] },
  { name: 'Loamy Sand', at: [80, 15, 5] },
  { name: 'Sandy Loam', at: [65, 27, 8] },
  { name: 'Loam', at: [40, 41, 19] },
  { name: 'Silt Loam', at: [18, 67, 15] },
  { name: 'Silt', at: [7, 88, 5] },
  { name: 'Sandy Clay Loam', at: [58, 22, 20] },
  { name: 'Clay Loam', at: [32, 34, 34] },
  { name: 'Silty Clay Loam', at: [9, 56, 35] },
  { name: 'Sandy Clay', at: [52, 6, 42] },
  { name: 'Silty Clay', at: [6, 50, 44] },
  { name: 'Clay', at: [20, 21, 59] },
]

export function TextureTriangle({ compact = false }: { compact?: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const wrapRef = useRef<HTMLDivElement>(null)
  const dragging = useRef(false)
  const [mix, setMix] = useState({ sand: 40, silt: 40, clay: 20 })

  useEffect(() => {
    if (canvasRef.current) paintTriangle(canvasRef.current)
  }, [])

  const { sand, silt, clay } = mix
  const cls = classifySoil(sand, silt, clay)
  const info = TEXTURE_CLASSES[cls]
  const point = trianglePoint(sand, silt, clay, W, H)

  const setComponent = (key: 'sand' | 'silt' | 'clay', value: number) => {
    const v = rebalance(sand, silt, clay, key)
    const r = { sand: Math.round(v.sand), silt: Math.round(v.silt), clay: Math.round(v.clay) }
    const drift = 100 - (r.sand + r.silt + r.clay)
    if (drift !== 0) {
      const others = (['sand', 'silt', 'clay'] as const).filter((k) => k !== key)
      r[others[0]] > r[others[1]] ? (r[others[0]] += drift) : (r[others[1]] += drift)
    }
    setMix(r)
  }

  const updateFromPointer = (clientX: number, clientY: number) => {
    const el = wrapRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = ((clientX - rect.left) / rect.width) * W
    const y = ((clientY - rect.top) / rect.height) * H
    const comp = pointToComposition(x, y, W, H)
    setMix({
      sand: Math.round(comp.sand * 10) / 10,
      silt: Math.round(comp.silt * 10) / 10,
      clay: Math.round(comp.clay * 10) / 10,
    })
  }

  const grid = useMemo(() => {
    const lines: { x1: number; y1: number; x2: number; y2: number; major: boolean }[] = []
    for (let v = 10; v < 100; v += 10) {
      const a = trianglePoint(100 - v, 0, v, W, H)
      const b = trianglePoint(0, 100 - v, v, W, H)
      lines.push({ x1: a.x, y1: a.y, x2: b.x, y2: b.y, major: v % 50 === 0 })
      const c = trianglePoint(v, 0, 100 - v, W, H)
      const d = trianglePoint(v, 100 - v, 0, W, H)
      lines.push({ x1: c.x, y1: c.y, x2: d.x, y2: d.y, major: v % 50 === 0 })
      const e = trianglePoint(0, v, 100 - v, W, H)
      const f = trianglePoint(100 - v, v, 0, W, H)
      lines.push({ x1: e.x, y1: e.y, x2: f.x, y2: f.y, major: v % 50 === 0 })
    }
    return lines
  }, [])

  return (
    <div className={cn('grid grid-cols-1 gap-8', !compact && 'lg:grid-cols-12 lg:gap-10')}>
      <div className={cn(!compact && 'lg:col-span-7')}>
        <div
          ref={wrapRef}
          className="relative touch-none select-none"
          onPointerDown={(e) => {
            dragging.current = true
            e.currentTarget.setPointerCapture(e.pointerId)
            updateFromPointer(e.clientX, e.clientY)
          }}
          onPointerMove={(e) => {
            if (dragging.current) updateFromPointer(e.clientX, e.clientY)
          }}
          onPointerUp={() => {
            dragging.current = false
          }}
          onPointerCancel={() => {
            dragging.current = false
          }}
          role="application"
          aria-label="USDA soil texture triangle. Drag the marker or use the sliders to change sand, silt and clay percentages."
        >
          <canvas ref={canvasRef} className="block h-auto w-full" aria-hidden />
          <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 h-full w-full">
            <g>
              {grid.map((l, i) => (
                <line
                  key={i}
                  x1={l.x1}
                  y1={l.y1}
                  x2={l.x2}
                  y2={l.y2}
                  stroke="#1B2420"
                  strokeOpacity={l.major ? 0.16 : 0.07}
                  strokeWidth={l.major ? 1 : 0.7}
                />
              ))}
            </g>
            <path
              d={`M ${W / 2} 0 L ${W} ${H} L 0 ${H} Z`}
              fill="none"
              stroke="#1B2420"
              strokeOpacity="0.55"
              strokeWidth="1.4"
            />

            {/* Class labels */}
            <g fontFamily="IBM Plex Mono, monospace" fontSize="9" letterSpacing="0.8" fill="#1B2420" fillOpacity="0.5">
              {CLASS_LABELS.map((c) => {
                const p = trianglePoint(c.at[0], c.at[1], c.at[2], W, H)
                return (
                  <text key={c.name} x={p.x} y={p.y} textAnchor="middle">
                    {c.name.toUpperCase()}
                  </text>
                )
              })}
            </g>

            {/* Axis ticks */}
            <g fontFamily="IBM Plex Mono, monospace" fontSize="8.5" fill="#1B2420" fillOpacity="0.4">
              {[20, 40, 60, 80].map((v) => {
                const b = trianglePoint(100 - v, v, 0, W, H)
                return (
                  <text key={`s${v}`} x={b.x} y={H - 9} textAnchor="middle">
                    {v}
                  </text>
                )
              })}
              {[20, 40, 60, 80].map((v) => {
                const l = trianglePoint(100 - v, 0, v, W, H)
                return (
                  <text key={`c${v}`} x={l.x + 12} y={l.y + 3} textAnchor="start">
                    {v}
                  </text>
                )
              })}
              {[20, 40, 60, 80].map((v) => {
                const r = trianglePoint(0, 100 - v, v, W, H)
                return (
                  <text key={`si${v}`} x={r.x - 12} y={r.y + 3} textAnchor="end">
                    {v}
                  </text>
                )
              })}
            </g>

            <g fontFamily="IBM Plex Mono, monospace" fontSize="9" letterSpacing="2" fill="#1B2420" fillOpacity="0.55">
              <text x={W * 0.17} y={H - 26} textAnchor="middle">
                SAND %
              </text>
              <text x={W * 0.83} y={H - 26} textAnchor="middle">
                SILT %
              </text>
              <text x={W * 0.055} y={H * 0.47} textAnchor="middle" transform={`rotate(-60 ${W * 0.055} ${H * 0.47})`}>
                CLAY %
              </text>
            </g>

            {/* Marker */}
            <g>
              <circle
                cx={point.x}
                cy={point.y}
                r="12"
                fill="none"
                stroke="#F4F0E7"
                strokeOpacity="0.7"
                strokeWidth="1.5"
                className="marker-pulse"
              />
              <circle cx={point.x} cy={point.y} r="8" fill="#F4F0E7" stroke="#1B2420" strokeWidth="2.2" />
              <circle cx={point.x} cy={point.y} r="3.4" fill={info.color} />
            </g>
          </svg>
        </div>
        <p className="mt-3 flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.14em] text-ink/35">
          <Crosshair className="h-3 w-3" /> Drag anywhere inside the triangle
        </p>
      </div>

      <div className={cn(!compact && 'lg:col-span-5')}>
        <div className="flex items-start justify-between gap-4 border-b border-ink/15 pb-3">
          <div>
            <div className="label text-ink/40">Texture class</div>
            <div className="mt-1.5 font-display text-[30px] leading-none" aria-live="polite">
              {info.name}
            </div>
          </div>
          <span className="mt-1 h-10 w-10 shrink-0 rounded-full border border-ink/15" style={{ background: info.color }} />
        </div>

        <p className="mt-3 text-[12.5px] leading-relaxed text-ink/60">{info.short}.</p>

        <dl className="mt-4 space-y-2.5">
          {[
            { k: 'Feel', v: info.feel },
            { k: 'Drainage', v: info.drainage },
            { k: 'Fertility', v: info.fertility },
          ].map((row) => (
            <div key={row.k} className="grid grid-cols-[70px_1fr] gap-3 border-t border-ink/10 pt-2">
              <dt className="font-mono text-[8.5px] uppercase tracking-[0.14em] text-ink/35">{row.k}</dt>
              <dd className="text-[11.5px] leading-snug text-ink/65">{row.v}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-5 space-y-3.5">
          {(
            [
              { key: 'sand', label: 'Sand', color: '#D9C49B' },
              { key: 'silt', label: 'Silt', color: '#B7A88E' },
              { key: 'clay', label: 'Clay', color: '#8C5535' },
            ] as const
          ).map((s) => (
            <label key={s.key} className="block">
              <span className="flex items-baseline justify-between">
                <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-ink/50">{s.label}</span>
                <span className="font-mono text-[11px] tabular-nums text-ink/70">{Math.round(mix[s.key])}%</span>
              </span>
              <span className="mt-1 flex items-center gap-3">
                <span className="h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: s.color }} />
                <input
                  type="range"
                  min={0}
                  max={100}
                  step={1}
                  value={Math.round(mix[s.key])}
                  onChange={(e) => setComponent(s.key, Number(e.target.value))}
                  className="w-full text-ink"
                  aria-label={`${s.label} percentage`}
                />
              </span>
            </label>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-2">
          {PRESETS.map((p) => (
            <button
              key={p.label}
              type="button"
              onClick={() => setMix(p.value)}
              data-active={cls === p.label || (p.label === 'Loam' && cls === 'Loam')}
              className="chip"
            >
              {p.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setMix({ sand: 40, silt: 40, clay: 20 })}
            className="ml-auto inline-flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.14em] text-ink/40 hover:text-ink/70"
          >
            <RotateCcw className="h-3 w-3" /> Reset
          </button>
        </div>

        <p className="mt-4 border-t border-ink/10 pt-3 text-[10.5px] leading-relaxed text-ink/40">
          Boundaries are a generalised teaching approximation of the USDA textural triangle. Real soil samples are
          classified in the field by feel and in the laboratory by particle-size analysis.
        </p>
      </div>
    </div>
  )
}
