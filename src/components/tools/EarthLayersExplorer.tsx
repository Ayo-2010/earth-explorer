import { useMemo, useState } from 'react'
import { Layers, Scale } from 'lucide-react'
import { EARTH_LAYERS, type EarthLayer } from '@/data/earth'
import { KeyValue } from '@/components/ui/Layout'
import { cn } from '@/lib/utils'

type ScaleMode = 'stylised' | 'true'

const EARTH_RADIUS_KM = 6371
const CX = 200
const CY = 200
const R = 158
const VIEW_W = 460
const VIEW_H = 400

const STARS = Array.from({ length: 36 }, (_, i) => ({
  x: (i * 97 + 31) % VIEW_W,
  y: (i * 53 + 17) % VIEW_H,
  r: 0.5 + (i % 3) * 0.32,
  o: 0.1 + (i % 4) * 0.055,
}))

interface LayerRing {
  layer: EarthLayer
  outer: number
  inner: number
}

/**
 * Compare the textbook cutaway with true proportions.
 * Stylised radii come from the dataset's `radius` field; true radii are
 * derived directly from each layer's depth range against Earth's 6,371 km radius.
 */
export function EarthLayersExplorer() {
  const [mode, setMode] = useState<ScaleMode>('stylised')
  const [activeId, setActiveId] = useState<EarthLayer['id']>('mantle')

  const rings = useMemo<LayerRing[]>(() => {
    return EARTH_LAYERS.map((layer, i) => {
      if (mode === 'stylised') {
        const outer = layer.radius
        const inner = EARTH_LAYERS[i + 1]?.radius ?? 0
        return { layer, outer, inner }
      }
      return {
        layer,
        outer: 1 - layer.depthStart / EARTH_RADIUS_KM,
        inner: Math.max(0, 1 - layer.depthEnd / EARTH_RADIUS_KM),
      }
    })
  }, [mode])

  const active = EARTH_LAYERS.find((l) => l.id === activeId) ?? EARTH_LAYERS[0]
  const activeRing = rings.find((r) => r.layer.id === active.id) ?? rings[0]

  const crustExaggeration = useMemo(() => {
    const stylised = rings.find((r) => r.layer.id === 'crust')
    if (!stylised) return 0
    const trueThickness = 70 / EARTH_RADIUS_KM
    return Math.round((stylised.outer - stylised.inner) / trueThickness)
  }, [rings])

  const diagramLabel =
    mode === 'stylised'
      ? `Stylised cutaway of Earth’s interior with the crust drawn thicker than true scale. Highlighted layer: ${active.name}, ${active.depthLabel}.`
      : `True-scale cutaway of Earth’s interior, with layer thicknesses proportional to Earth’s 6,371 km radius. Highlighted layer: ${active.name}, ${active.depthLabel}.`

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
      {/* Diagram */}
      <div className="lg:col-span-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex rounded-full border border-ink/15 bg-white/50 p-1" role="group" aria-label="Diagram scale">
            <button
              type="button"
              onClick={() => setMode('stylised')}
              aria-pressed={mode === 'stylised'}
              className={cn(
                'inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-[9.5px] uppercase tracking-[0.14em] transition-colors',
                mode === 'stylised' ? 'bg-forest text-cream' : 'text-ink/55 hover:text-ink',
              )}
            >
              <Layers className="h-3.5 w-3.5" aria-hidden /> Stylised cutaway
            </button>
            <button
              type="button"
              onClick={() => setMode('true')}
              aria-pressed={mode === 'true'}
              className={cn(
                'inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-[9.5px] uppercase tracking-[0.14em] transition-colors',
                mode === 'true' ? 'bg-forest text-cream' : 'text-ink/55 hover:text-ink',
              )}
            >
              <Scale className="h-3.5 w-3.5" aria-hidden /> True scale
            </button>
          </div>
          <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-ink/35">6,371 km radius</span>
        </div>

        <div className="mt-4 overflow-hidden border border-ink/15 bg-forest-deep">
          <svg viewBox={`0 0 ${VIEW_W} ${VIEW_H}`} className="block h-auto w-full" role="img" aria-label={diagramLabel}>
            <defs>
              <radialGradient id="ele-glow" cx="50%" cy="50%" r="50%">
                <stop offset="55%" stopColor="#9DC7D8" stopOpacity="0" />
                <stop offset="82%" stopColor="#9DC7D8" stopOpacity="0.16" />
                <stop offset="100%" stopColor="#9DC7D8" stopOpacity="0" />
              </radialGradient>
              <radialGradient id="ele-shade" cx="36%" cy="30%" r="76%">
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.15" />
                <stop offset="42%" stopColor="#FFFFFF" stopOpacity="0" />
                <stop offset="100%" stopColor="#000000" stopOpacity="0.44" />
              </radialGradient>
              {rings.map(({ layer }) => (
                <radialGradient key={layer.id} id={`ele-${layer.id}`} cx="36%" cy="30%" r="82%">
                  <stop offset="0%" stopColor={layer.color} />
                  <stop offset="58%" stopColor={layer.color} />
                  <stop offset="100%" stopColor={layer.colorDeep} />
                </radialGradient>
              ))}
            </defs>

            <rect width={VIEW_W} height={VIEW_H} fill="#0A1C18" />
            {STARS.map((s, i) => (
              <circle key={i} cx={s.x} cy={s.y} r={s.r} fill="#F4F0E7" opacity={s.o} />
            ))}

            <circle cx={CX} cy={CY} r={R + 20} fill="url(#ele-glow)" />
            <circle
              cx={CX}
              cy={CY}
              r={R + 6}
              fill="none"
              stroke="#9DC7D8"
              strokeOpacity="0.26"
              strokeWidth="1"
              strokeDasharray="1.5 5"
            />

            {rings.map(({ layer, outer }) => (
              <circle key={layer.id} cx={CX} cy={CY} r={outer * R} fill={`url(#ele-${layer.id})`} />
            ))}

            {/* Shading across the whole disc */}
            <circle cx={CX} cy={CY} r={R} fill="url(#ele-shade)" />

            {/* Active layer highlight */}
            <circle
              cx={CX}
              cy={CY}
              r={((activeRing.outer + activeRing.inner) / 2) * R}
              fill="none"
              stroke="#F4F0E7"
              strokeOpacity="0.16"
              strokeWidth={Math.max(1.5, (activeRing.outer - activeRing.inner) * R)}
            />
            <circle
              cx={CX}
              cy={CY}
              r={activeRing.outer * R}
              fill="none"
              stroke="#F4F0E7"
              strokeOpacity="0.88"
              strokeWidth="1.5"
            />
            <circle cx={CX} cy={CY} r={R} fill="none" stroke="#F4F0E7" strokeOpacity="0.28" strokeWidth="1" />

            {/* Labels drawn on the rings where they fit */}
            {rings.map(({ layer, outer, inner }) => {
              if (layer.id === 'crust') return null
              const thickness = (outer - inner) * R
              if (thickness < 15) return null
              const isActive = layer.id === active.id
              const fill = isActive ? '#F4D9A0' : '#F4F0E7'
              const opacity = isActive ? 1 : 0.62
              if (layer.id === 'inner-core') {
                return (
                  <text
                    key={layer.id}
                    x={CX}
                    y={CY + 2.4}
                    textAnchor="middle"
                    fontFamily="IBM Plex Mono, monospace"
                    fontSize="7.2"
                    letterSpacing="0.6"
                    fill={fill}
                    fillOpacity={opacity}
                  >
                    INNER CORE
                  </text>
                )
              }
              const mid = ((outer + inner) / 2) * R
              return (
                <text
                  key={layer.id}
                  x={CX + mid}
                  y={CY + 2.4}
                  textAnchor="middle"
                  fontFamily="IBM Plex Mono, monospace"
                  fontSize="7.2"
                  letterSpacing="0.6"
                  fill={fill}
                  fillOpacity={opacity}
                >
                  {layer.name.toUpperCase()}
                </text>
              )
            })}

            {/* Crust is too thin to hold a label, so a leader line names it */}
            <g>
              <path
                d={`M${CX + R * 0.994} ${CY - 2} L${CX + R + 14} ${CY - 22} H${CX + R + 22}`}
                fill="none"
                stroke="#D8C19A"
                strokeOpacity="0.7"
                strokeWidth="1"
              />
              <text
                x={CX + R + 27}
                y={CY - 22}
                fontFamily="IBM Plex Mono, monospace"
                fontSize="7"
                letterSpacing="1.1"
                fill={active.id === 'crust' ? '#F4D9A0' : '#D8C19A'}
                fillOpacity={active.id === 'crust' ? 1 : 0.75}
              >
                CRUST
              </text>
              <text
                x={CX + R + 27}
                y={CY - 11.5}
                fontFamily="IBM Plex Mono, monospace"
                fontSize="6"
                letterSpacing="0.5"
                fill="#F4F0E7"
                fillOpacity="0.45"
              >
                0–70 km
              </text>
            </g>
          </svg>
        </div>

        <div className="mt-3 flex items-start gap-3 border-t border-ink/12 pt-3">
          <span className="label shrink-0 pt-0.5 text-soil">{mode === 'stylised' ? 'Stylised' : 'True scale'}</span>
          <p className="text-[12px] leading-relaxed text-ink/55">
            {mode === 'stylised' ? (
              <>
                A textbook cutaway: the crust is drawn about <strong className="font-medium text-ink/75">{crustExaggeration}×</strong>{' '}
                thicker than it really is, so every layer can carry a label. The highlighted outline marks your
                selected layer.
              </>
            ) : (
              <>
                Each layer is drawn to its true share of Earth’s radius. The crust — 70 km at its thickest beneath
                continents — becomes a hairline around a 6,371 km planet. Most of the volume is mantle.
              </>
            )}
          </p>
        </div>
      </div>

      {/* Selector and dossier */}
      <div className="lg:col-span-6">
        <div className="label text-ink/40">Choose a layer</div>
        <div className="mt-2 border-t border-ink/15" role="group" aria-label="Earth layers">
          {EARTH_LAYERS.map((l) => {
            const selected = l.id === active.id
            return (
              <button
                key={l.id}
                type="button"
                onClick={() => setActiveId(l.id)}
                aria-pressed={selected}
                className={cn(
                  'flex w-full items-center gap-3 border-b border-ink/12 px-3 py-3 text-left transition-colors',
                  selected ? 'bg-white/65' : 'hover:bg-white/35',
                )}
              >
                <span
                  className="h-3.5 w-3.5 shrink-0 rounded-full border border-ink/20"
                  style={{ background: `linear-gradient(135deg, ${l.color}, ${l.colorDeep})` }}
                  aria-hidden
                />
                <span className="min-w-0 flex-1">
                  <span className={cn('block text-[15px] leading-tight', selected && 'text-forest')}>{l.name}</span>
                  <span className="mt-0.5 block font-mono text-[9px] uppercase tracking-[0.14em] text-ink/40">
                    {l.depthLabel}
                  </span>
                </span>
                <span className="hidden shrink-0 font-mono text-[8.5px] uppercase tracking-[0.12em] text-ink/35 sm:block">
                  {l.state}
                </span>
                <span
                  className={cn(
                    'h-1.5 w-1.5 shrink-0 rounded-full transition-colors',
                    selected ? 'bg-soil' : 'bg-ink/15',
                  )}
                  aria-hidden
                />
              </button>
            )
          })}
        </div>

        <div className="mt-5 border border-ink/12 bg-white/45 p-5">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <div>
              <div className="label text-soil">Selected layer</div>
              <h4 className="mt-1.5 text-[26px] leading-none">{active.name}</h4>
            </div>
            <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-ink/40">{active.depthLabel}</span>
          </div>
          <p className="mt-3 text-[13px] leading-relaxed text-ink/60">{active.summary}</p>

          <div className="mt-4 grid grid-cols-2 gap-4">
            <KeyValue label="State" value={active.state} />
            <KeyValue label="Temperature" value={active.temperature} />
            <KeyValue label="Depth" value={active.depthLabel} />
            <KeyValue label="Composition" value={active.composition} />
          </div>

          <p className="mt-4 border-t border-ink/10 pt-3 text-[12.5px] leading-relaxed text-ink/60">{active.detail}</p>

          <div className="mt-4 border-l-2 border-soil pl-3.5">
            <div className="label text-soil">Did you know?</div>
            <p className="mt-1 text-[12.5px] leading-relaxed text-ink/65">{active.fact}</p>
          </div>
        </div>

        <p className="mt-3 text-[11px] leading-relaxed text-ink/45">
          Boundaries are approximate: the crust is roughly 5–10 km thick beneath the oceans and 30–70 km beneath
          continents. Depths and temperatures are rounded for teaching.
        </p>
      </div>
    </div>
  )
}
