import { useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { MousePointerClick, X } from 'lucide-react'
import { ChapterHero, NextChapters } from '@/components/layout/ChapterHero'
import { ToolFrame } from '@/components/ui/Layout'
import { TextureTriangle } from '@/components/tools/TextureTriangle'
import { EarthLayersExplorer } from '@/components/tools/EarthLayersExplorer'
import { FormationSimulator } from '@/components/tools/FormationSimulator'
import { ProfileDiagram } from '@/components/sections/SoilProfile'
import { MapTool, ContourChallenge } from '@/components/sections/ContourMap'
import { TerrainScene } from '@/three/TerrainScene'
import { SOIL_HORIZONS, type SoilHorizon } from '@/data/soil'
import { TERRAIN_LABELS, type TerrainLabel } from '@/lib/contours'
import { cn } from '@/lib/utils'

/* ------------------------------------------------------------------ */
/* Part headings                                                       */
/* ------------------------------------------------------------------ */

function LabPart({
  kicker,
  title,
  copy,
  tone = 'light',
}: {
  kicker: string
  title: ReactNode
  copy: string
  tone?: 'light' | 'dark'
}) {
  const dark = tone === 'dark'
  return (
    <div className={cn('grid grid-cols-1 gap-x-8 gap-y-4 lg:grid-cols-12 lg:items-end', dark && 'on-dark text-cream')}>
      <div className="lg:col-span-7">
        <div className="flex items-center gap-3">
          <span className={cn('label', dark ? 'text-sand' : 'text-soil')}>{kicker}</span>
          <span className={cn('h-px w-7', dark ? 'bg-cream/30' : 'bg-ink/25')} aria-hidden />
        </div>
        <h2 className="mt-3 text-display-md">{title}</h2>
      </div>
      <p className={cn('max-w-md text-[14px] leading-relaxed lg:col-span-5', dark ? 'text-cream/60' : 'text-ink/60')}>
        {copy}
      </p>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Tool 02 — soil profile explorer                                     */
/* ------------------------------------------------------------------ */

function ProfileExplorer() {
  const [activeId, setActiveId] = useState<SoilHorizon['id']>('A')
  const active = SOIL_HORIZONS.find((h) => h.id === activeId) ?? SOIL_HORIZONS[0]

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
      <div className="lg:col-span-5">
        <div className="relative h-[440px] border border-ink/15 bg-gradient-to-b from-cream-dark/50 to-cream p-2 sm:h-[540px]">
          <ProfileDiagram active={activeId} onSelect={setActiveId} />
        </div>
        <div className="mt-3 flex items-center justify-between gap-4">
          <span className="flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.14em] text-ink/40">
            <MousePointerClick className="h-3 w-3" aria-hidden /> Click any layer
          </span>
          <span className="label text-ink/35">Not to scale</span>
        </div>
      </div>

      <div className="lg:col-span-7">
        <div className="label text-ink/40">Select a horizon</div>
        <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-3" role="group" aria-label="Soil horizons">
          {SOIL_HORIZONS.map((h) => {
            const selected = h.id === activeId
            return (
              <button
                key={h.id}
                type="button"
                onClick={() => setActiveId(h.id)}
                aria-pressed={selected}
                className={cn(
                  'flex items-center gap-2.5 border px-3 py-2.5 text-left transition-colors',
                  selected ? 'border-forest bg-forest text-cream' : 'border-ink/15 bg-white/35 hover:border-ink/35',
                )}
              >
                <span
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full font-display text-[15px] leading-none"
                  style={{ background: h.color, color: '#F4F0E7' }}
                  aria-hidden
                >
                  {h.id}
                </span>
                <span className="min-w-0">
                  <span className="block text-[12.5px] leading-tight">{h.name}</span>
                  <span
                    className={cn(
                      'mt-0.5 block font-mono text-[8px] uppercase tracking-[0.1em]',
                      selected ? 'text-cream/50' : 'text-ink/40',
                    )}
                  >
                    {h.depth}
                  </span>
                </span>
              </button>
            )
          })}
        </div>

        <div className="mt-5 border border-ink/12 bg-white/45 p-5" aria-live="polite">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <h4 className="text-[26px] leading-none">{active.name}</h4>
            <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-ink/40">{active.depth}</span>
          </div>
          <p className="mt-3 text-[13px] leading-relaxed text-ink/65">{active.composition}</p>

          <div className="mt-4 grid grid-cols-1 gap-4 border-t border-ink/10 pt-3.5 sm:grid-cols-2">
            <div>
              <div className="label text-soil">Why it matters</div>
              <p className="mt-1.5 text-[12px] leading-relaxed text-ink/60">{active.importance}</p>
            </div>
            <div>
              <div className="label text-soil">Life in this layer</div>
              <p className="mt-1.5 text-[12px] leading-relaxed text-ink/60">{active.life}</p>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {active.characteristics.map((c) => (
              <span
                key={c}
                className="rounded-full border border-ink/12 px-2.5 py-1 font-mono text-[8.5px] uppercase tracking-[0.1em] text-ink/45"
              >
                {c}
              </span>
            ))}
          </div>
        </div>

        <p className="mt-3 text-[11px] leading-relaxed text-ink/45">
          Horizons are defined by their properties, not just depth — and not every soil has every one. The diagram is
          a generalised profile drawn to a depth of 240 cm.
        </p>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Tool 03 — interactive 3D terrain                                    */
/* ------------------------------------------------------------------ */

function TerrainExplorer() {
  const [active, setActive] = useState<TerrainLabel | null>(null)

  return (
    <div>
      <div className="relative h-[380px] overflow-hidden border border-cream/15 bg-forest-deep sm:h-[500px]">
        <TerrainScene
          story={false}
          interactive
          showLabels
          activeId={active?.id}
          onSelect={(id) => setActive(TERRAIN_LABELS.find((l) => l.id === id) ?? null)}
          className="h-full w-full"
          label="Interactive 3D terrain model with a mountain ridge, river valley, lowland plain and steep slope. Drag to rotate and scroll to zoom; select a feature to read about it."
        />
        <div className="pointer-events-none absolute left-4 top-4 rounded-full border border-cream/20 bg-forest/70 px-3 py-1.5 font-mono text-[8.5px] uppercase tracking-[0.14em] text-cream/70 backdrop-blur-sm">
          <span className="hidden sm:inline">Drag to orbit · scroll or pinch to zoom</span>
          <span className="sm:hidden">Drag to orbit · pinch to zoom</span>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-1.5" role="group" aria-label="Terrain features">
        {TERRAIN_LABELS.map((l, i) => (
          <button
            key={l.id}
            type="button"
            onClick={() => setActive(l)}
            data-active={active?.id === l.id}
            aria-pressed={active?.id === l.id}
            className="chip"
          >
            <span className="text-[9px] opacity-55">{String(i + 1).padStart(2, '0')}</span>
            {l.name}
          </button>
        ))}
      </div>

      {active ? (
        <div className="mt-4 border border-cream/15 bg-white/[0.02] p-5" aria-live="polite">
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className="label text-sand">{active.kind}</div>
              <h4 className="mt-1.5 text-[24px] leading-none">{active.name}</h4>
            </div>
            <button
              type="button"
              onClick={() => setActive(null)}
              aria-label="Clear selected feature"
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-cream/20 text-cream/60 transition-colors hover:border-cream/50 hover:text-cream"
            >
              <X className="h-3.5 w-3.5" aria-hidden />
            </button>
          </div>
          <p className="mt-3 text-[12.5px] leading-relaxed text-cream/60">{active.detail}</p>
          <div className="mt-4 grid gap-4 border-t border-cream/10 pt-3 sm:grid-cols-2">
            <div>
              <div className="label text-cream/35">Formation</div>
              <p className="mt-1 text-[12px] leading-relaxed text-cream/55">{active.formation}</p>
            </div>
            <div>
              <div className="label text-cream/35">Why it matters</div>
              <p className="mt-1 text-[12px] leading-relaxed text-cream/55">{active.significance}</p>
            </div>
          </div>
        </div>
      ) : (
        <p className="mt-4 text-[12px] leading-relaxed text-cream/45">
          Select a label on the model or pick a feature from the list to read how it formed and why it matters. The
          model is a synthetic landscape, not a survey of a real place.
        </p>
      )}
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export default function LearningLab() {
  return (
    <>
      <ChapterHero
        index="Lab"
        kicker="Learning Lab"
        meta="Six interactive tools"
        title={
          <>
            Learn by <em className="display-italic text-sand">turning the dials.</em>
          </>
        }
        lede="Six working models to experiment with: classify a soil, dig through its horizons, orbit a landscape, read a contour map, compare Earth’s layers and simulate centuries of soil formation."
        sections={[
          { id: 'lab-texture', label: 'Texture triangle', note: 'classify a soil' },
          { id: 'lab-profile', label: 'Soil profile', note: 'explore horizons' },
          { id: 'lab-terrain', label: '3D terrain', note: 'orbit & inspect' },
          { id: 'lab-contours', label: 'Contour maps', note: 'transect & drill' },
          { id: 'lab-layers', label: 'Earth layers', note: 'stylised vs true scale' },
          { id: 'lab-formation', label: 'Formation simulator', note: 'five factors' },
        ]}
      />

      {/* Part one — light */}
      <div className="relative bg-cream text-ink">
        <div className="shell pb-4 pt-16 sm:pt-20">
          <LabPart
            kicker="Part one · Ground truth"
            title={
              <>
                Start with the soil <em className="display-italic text-soil">in your hand.</em>
              </>
            }
            copy="Texture and horizons are the two things a soil scientist records first. Classify a sample, then step down through a profile and see how each layer differs."
          />
        </div>

        <div className="shell pb-12 pt-8 sm:pb-14">
          <ToolFrame
            id="lab-texture"
            number="01"
            title="Classify a soil by its texture"
            instruction="Drag the marker inside the triangle, or nudge the sand, silt and clay sliders. The triangle returns the texture class that soil scientists would assign."
            footnote="Texture classes follow the generalised USDA textural triangle. Diagonal grid lines show constant percentages of each particle size; boundaries are slightly simplified for legibility."
          >
            <TextureTriangle />
          </ToolFrame>
        </div>

        <div className="shell pb-16 pt-2 sm:pb-20">
          <ToolFrame
            id="lab-profile"
            number="02"
            title="Explore a soil profile"
            instruction="Click a layer in the diagram or choose a horizon to read what it contains, why it matters and what lives there."
            footnote="A generalised six-horizon profile. Real soils may lack some horizons or show different depths, names and transitions."
          >
            <ProfileExplorer />
          </ToolFrame>
        </div>
      </div>

      {/* Part two — dark 3D band */}
      <div className="on-dark relative bg-forest-deep text-cream">
        <div className="shell py-16 sm:py-20">
          <LabPart
            tone="dark"
            kicker="Part two · Landscapes"
            title={
              <>
                Turn the land <em className="display-italic text-sand">in your hands.</em>
              </>
            }
            copy="Two ways to look at relief: a three-dimensional model you can orbit, and the flat contour map that surveyors carry. They describe the same kind of hill."
          />

          <div className="mt-8">
            <ToolFrame
              id="lab-terrain"
              number="03"
              tone="dark"
              title="Orbit a 3D landscape"
              instruction="Drag to rotate and scroll or pinch to zoom. Select a feature on the model — or from the list — to read how it formed."
              footnote="A synthetic teaching landscape, not a real place. Vertical relief is exaggerated so ridges, valleys and slopes read clearly."
            >
              <TerrainExplorer />
            </ToolFrame>
          </div>

          <section id="lab-contours" className="mt-14 scroll-mt-24 sm:mt-16">
            <div className="flex flex-wrap items-end justify-between gap-4 border-t border-cream/20 pt-4">
              <div className="flex items-baseline gap-3">
                <span className="label text-sand">04</span>
                <span className="h-px w-7 bg-cream/30" aria-hidden />
                <span className="label text-cream/80">Contour reading</span>
              </div>
              <span className="label hidden text-cream/35 sm:block">Transect tool · map drill</span>
            </div>
            <div className="mt-6 grid grid-cols-1 gap-x-8 gap-y-4 lg:grid-cols-12 lg:items-end">
              <h3 className="text-display-md lg:col-span-7">
                Draw across a hill. <em className="display-italic text-sand">Then read it.</em>
              </h3>
              <p className="max-w-md text-[14px] leading-relaxed text-cream/60 lg:col-span-5">
                A contour map is a landscape sliced at regular heights and seen from above. Draw a transect with the
                tool below, then test yourself on six map-reading questions.
              </p>
            </div>

            <div className="mt-8">
              <MapTool />
            </div>

            <div className="mt-6 border border-cream/15 bg-white/[0.02] p-5 sm:p-6">
              <div className="label text-sand">Things to try</div>
              <ol className="mt-3 grid grid-cols-1 gap-x-8 gap-y-2.5 sm:grid-cols-3">
                {[
                  'Move A and B onto the same contour line. The elevation range collapses toward zero.',
                  'Stretch the line over the closely spaced contours. That is where the hill is steepest.',
                  'Switch to the west–east transect. Does the profile cross the summit?',
                ].map((tip, i) => (
                  <li key={tip} className="flex gap-3 text-[12px] leading-relaxed text-cream/55">
                    <span className="mt-0.5 font-mono text-[9px] text-sand/60">{String(i + 1).padStart(2, '0')}</span>
                    <span>{tip}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="mt-8">
              <ContourChallenge />
            </div>
          </section>
        </div>
      </div>

      {/* Part three — light */}
      <div className="relative bg-cream text-ink">
        <div className="shell pb-4 pt-16 sm:pt-20">
          <LabPart
            kicker="Part three · The whole planet"
            title={
              <>
                Zoom out to <em className="display-italic text-soil">the planet.</em>
              </>
            }
            copy="From the scale of a hillside to the scale of the globe: see how thin Earth’s crust really is, then set the five soil-forming factors running over centuries."
          />
        </div>

        <div className="shell pb-12 pt-8 sm:pb-14">
          <ToolFrame
            id="lab-layers"
            number="05"
            title="Earth’s layers: stylised vs true scale"
            instruction="Pick a layer and compare two ways of drawing it: the familiar textbook cutaway, and the true proportions of a 6,371 km planet."
            footnote="Based on the standard radial model. Boundary depths vary laterally and temperatures are rounded; see Planet Earth for the evidence behind them."
          >
            <EarthLayersExplorer />
          </ToolFrame>
        </div>

        <div className="shell pb-16 pt-2 sm:pb-24">
          <ToolFrame
            id="lab-formation"
            number="06"
            title="Simulate soil formation"
            instruction="Choose a parent material, drag the five soil-forming factors, or load a scenario — and watch the profile respond."
            footnote={
              <>
                A deliberately simplified teaching model: directional, not a soil-survey prediction. For the real
                factors behind it, read{' '}
                <Link to="/soil-science#formation" className="link-u text-ink/70">
                  How soil forms
                </Link>
                .
              </>
            }
          >
            <FormationSimulator />
          </ToolFrame>
        </div>
      </div>

      <NextChapters
        eyebrow="Keep exploring"
        heading="Take the tools back to the chapters."
        items={[
          {
            label: 'Chapter 02',
            title: 'Soil Science',
            href: '/soil-science',
            note: 'The full story behind the texture triangle, profile and simulator.',
          },
          {
            label: 'Chapter 03',
            title: 'Topography',
            href: '/topography',
            note: 'Relief, slope and contour maps explained in depth.',
          },
          {
            label: 'Reference',
            title: 'Glossary',
            href: '/glossary',
            note: 'Every term used in the Lab, defined in plain language.',
          },
        ]}
      />
    </>
  )
}
