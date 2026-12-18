import { useMemo, useState } from 'react'
import { RotateCcw } from 'lucide-react'
import { PARENT_MATERIALS, simulateFormation, type FormationInputs } from '@/lib/soil'
import { cn } from '@/lib/utils'

type SliderKey = 'temperature' | 'rainfall' | 'organisms' | 'relief' | 'time'

const DEFAULT_INPUTS: FormationInputs = {
  parent: 'loess',
  temperature: 50,
  rainfall: 55,
  organisms: 70,
  relief: 25,
  time: 55,
}

const SLIDERS: { key: SliderKey; label: string; low: string; high: string }[] = [
  { key: 'temperature', label: 'Temperature', low: 'Cool', high: 'Hot' },
  { key: 'rainfall', label: 'Rainfall', low: 'Arid', high: 'Very wet' },
  { key: 'organisms', label: 'Organisms & vegetation', low: 'Sparse', high: 'Lush' },
  { key: 'relief', label: 'Relief', low: 'Flat', high: 'Steep' },
  { key: 'time', label: 'Time', low: 'Young', high: 'Ancient' },
]

const PRESETS: { name: string; detail: string; inputs: FormationInputs }[] = [
  {
    name: 'Temperate loess',
    detail: 'Deep, dark, fertile',
    inputs: { parent: 'loess', temperature: 50, rainfall: 55, organisms: 70, relief: 25, time: 55 },
  },
  {
    name: 'Wet tropical granite',
    detail: 'Deeply weathered, leached, acid',
    inputs: { parent: 'granite', temperature: 88, rainfall: 90, organisms: 75, relief: 35, time: 80 },
  },
  {
    name: 'Dry cold basin',
    detail: 'Thin, dry, organic-poor',
    inputs: { parent: 'sandstone', temperature: 22, rainfall: 10, organisms: 12, relief: 18, time: 40 },
  },
  {
    name: 'Young basalt volcano',
    detail: 'Steep, fertile, eroding',
    inputs: { parent: 'basalt', temperature: 65, rainfall: 60, organisms: 40, relief: 85, time: 15 },
  },
]

const PARENTS = Object.keys(PARENT_MATERIALS) as FormationInputs['parent'][]

const BAND_FILL: Record<string, string> = {
  O: '#3F3226',
  A: '#5B4330',
  E: '#9B7E5C',
  B: '#A66A42',
  C: '#C4A67E',
  R: '#77746C',
}

const COLUMN_H = 312

function matchesPreset(a: FormationInputs, b: FormationInputs) {
  return a.parent === b.parent && SLIDERS.every((s) => a[s.key] === b[s.key])
}

function pHNote(ph: number) {
  if (ph < 5.5) return 'strongly acid'
  if (ph < 6.5) return 'slightly acid'
  if (ph < 7.4) return 'near neutral'
  if (ph < 8) return 'slightly alkaline'
  return 'alkaline'
}

/**
 * A directional teaching model of the five soil-forming factors.
 * Everything shown is computed live from the shared `simulateFormation` helper.
 */
export function FormationSimulator() {
  const [inputs, setInputs] = useState<FormationInputs>(DEFAULT_INPUTS)

  const result = useMemo(() => simulateFormation(inputs), [inputs])
  const presetActive = PRESETS.some((p) => matchesPreset(inputs, p.inputs))

  const { placed, columnLabel } = useMemo(() => {
    const rows = result.horizons
      .filter((h) => h.thickness > 0)
      .map((h) => ({
        code: h.code,
        label: h.label,
        thickness: h.thickness,
        note: h.note,
        fill: BAND_FILL[h.code] ?? '#A66A42',
        bedrock: false,
      }))
    rows.push({
      code: 'R',
      label: 'Bedrock',
      thickness: Math.max(10, Math.round(result.depth * 0.14)),
      note: 'Consolidated rock beneath the solum; not part of the soil itself.',
      fill: BAND_FILL.R,
      bedrock: true,
    })
    const total = rows.reduce((sum, r) => sum + r.thickness, 0)
    let acc = 0
    const positioned = rows.map((r) => {
      const px = (r.thickness / total) * COLUMN_H
      const top = acc
      acc += px
      return { ...r, top, px }
    })
    const label = `Horizon column for the current run, from the surface down: ${positioned
      .map((b) => (b.bedrock ? `${b.label}` : `${b.label} ${b.thickness} centimetres`))
      .join(', ')}.`
    return { placed: positioned, columnLabel: label }
  }, [result])

  const metrics = [
    { k: 'Soil depth', v: `≈ ${result.depth} cm`, n: 'model thickness to bedrock' },
    { k: 'Surface texture', v: result.texture, n: 'weathered mineral fraction' },
    { k: 'Organic matter', v: `${result.organicMatter} %`, n: 'by weight, approximate' },
    { k: 'pH', v: result.ph.toFixed(1), n: pHNote(result.ph) },
    { k: 'Drainage', v: `${result.drainage} / 100`, n: 'higher is freer draining' },
    { k: 'Erosion risk', v: `${result.erosionRisk} / 100`, n: 'relief × rainfall ÷ cover' },
  ]

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
      {/* Controls */}
      <div className="lg:col-span-5">
        <div className="flex items-baseline justify-between gap-3">
          <span className="label text-ink/45">Parent material</span>
          <span className="font-mono text-[8.5px] uppercase tracking-[0.12em] text-ink/35">weathers at different rates</span>
        </div>
        <div className="mt-2 flex flex-wrap gap-1.5" role="group" aria-label="Parent material">
          {PARENTS.map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setInputs((prev) => ({ ...prev, parent: key }))}
              data-active={inputs.parent === key}
              aria-pressed={inputs.parent === key}
              className="chip"
            >
              {PARENT_MATERIALS[key].label}
            </button>
          ))}
        </div>
        <p className="mt-2 text-[11.5px] leading-relaxed text-ink/50">{PARENT_MATERIALS[inputs.parent].note}</p>

        <div className="mt-6 flex items-baseline justify-between gap-3 border-t border-ink/12 pt-4">
          <span className="label text-ink/45">Or start from a scenario</span>
          <button
            type="button"
            onClick={() => setInputs(DEFAULT_INPUTS)}
            disabled={presetActive && matchesPreset(inputs, DEFAULT_INPUTS)}
            className="inline-flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.14em] text-ink/45 transition-colors hover:text-ink disabled:opacity-35"
          >
            <RotateCcw className="h-3 w-3" aria-hidden /> Reset
          </button>
        </div>
        <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
          {PRESETS.map((p) => {
            const active = matchesPreset(inputs, p.inputs)
            return (
              <button
                key={p.name}
                type="button"
                onClick={() => setInputs(p.inputs)}
                aria-pressed={active}
                className={cn(
                  'border px-3 py-2.5 text-left transition-colors',
                  active
                    ? 'border-forest bg-forest text-cream'
                    : 'border-ink/15 bg-white/35 hover:border-ink/35',
                )}
              >
                <span className="block text-[12.5px] font-medium leading-tight">{p.name}</span>
                <span
                  className={cn(
                    'mt-1 block font-mono text-[8px] uppercase tracking-[0.12em]',
                    active ? 'text-cream/50' : 'text-ink/40',
                  )}
                >
                  {p.detail}
                </span>
              </button>
            )
          })}
        </div>

        <div className="mt-6 space-y-4 border-t border-ink/12 pt-4">
          {SLIDERS.map((s) => (
            <label key={s.key} className="block">
              <span className="flex items-baseline justify-between gap-3">
                <span className="text-[12.5px] font-medium text-ink/80">{s.label}</span>
                <span className="font-mono text-[10px] tabular-nums text-soil">{inputs[s.key]}</span>
              </span>
              <input
                type="range"
                min={0}
                max={100}
                step={1}
                value={inputs[s.key]}
                onChange={(e) =>
                  setInputs((prev) => ({ ...prev, [s.key]: Number(e.target.value) }))
                }
                className="mt-1 w-full text-forest"
                aria-label={`${s.label}: ${s.low} (0) to ${s.high} (100)`}
              />
              <span className="mt-0.5 flex justify-between font-mono text-[8px] uppercase tracking-[0.12em] text-ink/35">
                <span>{s.low}</span>
                <span>{s.high}</span>
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Output */}
      <div className="lg:col-span-7">
        <div className="h-full border border-ink/12 bg-white/55 p-4 sm:p-6">
          <div className="flex flex-wrap items-end justify-between gap-x-4 gap-y-2 border-b border-ink/12 pb-3">
            <div>
              <div className="label text-soil">Model output</div>
              <h4 className="mt-1.5 text-[24px] leading-none">The soil that would develop.</h4>
            </div>
            <p
              className="font-mono text-[9.5px] tabular-nums uppercase tracking-[0.14em] text-ink/50"
              aria-live="polite"
            >
              ≈ {result.depth} cm · {result.texture} · pH {result.ph.toFixed(1)}
            </p>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-x-5 gap-y-4 sm:grid-cols-3">
            {metrics.map((m) => (
              <div key={m.k} className="border-t border-ink/12 pt-2.5">
                <div className="label text-ink/40">{m.k}</div>
                <div className="mt-1.5 font-display text-[21px] leading-tight text-forest sm:text-[23px]">{m.v}</div>
                <div className="mt-0.5 text-[10.5px] leading-snug text-ink/45">{m.n}</div>
              </div>
            ))}
          </div>

          <div className="mt-5 border-t border-ink/12 pt-3">
            <div className="flex items-baseline justify-between gap-3">
              <span className="label text-ink/40">Profile development</span>
              <span className="font-mono text-[10px] tabular-nums text-ink/60">{result.development} / 100</span>
            </div>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-ink/10">
              <div
                className="h-full rounded-full bg-forest transition-[width] duration-500 ease-out"
                style={{ width: `${result.development}%` }}
              />
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 border-t border-ink/12 pt-5 sm:grid-cols-12">
            <div className="sm:col-span-5">
              <div className="label text-ink/40">Horizon column</div>
              <div className="mt-2 grid grid-cols-[104px_1fr] gap-3 sm:grid-cols-[118px_1fr]">
                <div
                  className="relative h-[312px] overflow-hidden border border-ink/25 bg-sand"
                  role="img"
                  aria-label={columnLabel}
                >
                  {placed.map((b, i) => (
                    <div
                      key={b.code}
                      className="absolute inset-x-0 flex items-center justify-center overflow-hidden"
                      style={{ top: b.top, height: b.px, background: b.fill }}
                    >
                      {b.px >= 18 && (
                        <span className="font-mono text-[8.5px] uppercase tracking-[0.14em] text-cream/90">
                          {b.code}
                        </span>
                      )}
                      {i < placed.length - 1 && (
                        <span className="absolute inset-x-0 bottom-0 h-px bg-ink/40" aria-hidden />
                      )}
                    </div>
                  ))}
                  <div
                    className="pointer-events-none absolute inset-0"
                    style={{
                      backgroundImage: 'radial-gradient(rgba(16,42,36,0.24) 0.8px, transparent 0.9px)',
                      backgroundSize: '6px 9px',
                    }}
                    aria-hidden
                  />
                </div>
                <div className="relative h-[312px]" aria-hidden>
                  {placed.map((b) => (
                    <div
                      key={b.code}
                      className="absolute left-0 right-0 flex -translate-y-1/2 items-baseline gap-1.5"
                      style={{ top: Math.min(COLUMN_H - 8, Math.max(9, b.top + b.px / 2)) }}
                    >
                      <span className="font-mono text-[9px] font-medium uppercase tracking-[0.12em] text-soil">
                        {b.code}
                      </span>
                      <span className="text-[11.5px] leading-none text-ink/70">{b.label}</span>
                      <span className="ml-auto hidden font-mono text-[8.5px] tabular-nums text-ink/35 sm:inline">
                        {b.bedrock ? '—' : `${b.thickness} cm`}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
              <p className="mt-2 font-mono text-[8px] uppercase leading-relaxed tracking-[0.12em] text-ink/35">
                Block heights ∝ model thickness · bedrock fixed
              </p>
            </div>

            <div className="sm:col-span-7">
              <div className="label text-ink/40">How this profile reads</div>
              <p className="mt-2 text-[13px] leading-relaxed text-ink/65">{result.narrative}</p>
              <div className="mt-4 border-l-2 border-soil pl-3.5">
                <div className="label text-soil">Limiting factor</div>
                <p className="mt-1 text-[12.5px] leading-relaxed text-ink/65">{result.limiting}</p>
              </div>
            </div>
          </div>

          <div className="mt-6 border-t border-ink/12 pt-4">
            <div className="label text-ink/40">The horizons, top to bottom</div>
            <div className="mt-2 grid grid-cols-1 gap-x-6 sm:grid-cols-2">
              {result.horizons.map((h) => (
                <div key={h.code} className="border-t border-ink/10 py-2">
                  <div className="flex items-baseline gap-2">
                    <span className="font-mono text-[9px] font-medium text-soil">{h.code}</span>
                    <span className="text-[12px] font-medium text-ink/80">{h.label}</span>
                    <span className="ml-auto font-mono text-[8.5px] tabular-nums text-ink/35">
                      {h.thickness > 0 ? `${h.thickness} cm` : 'solid'}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[11px] leading-relaxed text-ink/50">{h.note}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
