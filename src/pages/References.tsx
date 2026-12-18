import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, ExternalLink } from 'lucide-react'
import { ChapterHero, NextChapters } from '@/components/layout/ChapterHero'
import { SectionHeader } from '@/components/ui/Layout'
import { REFERENCES } from '@/data/glossary'

const METHOD = [
  {
    n: 'A',
    title: 'Numbers & claims',
    copy: 'Figures are rounded to the precision a general reader needs and reflect widely published values from NASA, USGS, USDA, FAO and other agencies. Order-of-magnitude statements — such as soil forming over centuries — are labelled as such.',
  },
  {
    n: 'B',
    title: 'Diagrams & 3D scenes',
    copy: 'Every illustration is drawn in code, as SVG or WebGL. The globe, terrain model, contour hill and landscape comparison are synthetic teaching examples, not surveys of real places. Vertical relief is exaggerated so features read clearly.',
  },
  {
    n: 'C',
    title: 'Interactive models',
    copy: 'The texture triangle approximates the USDA classification; the soil-formation simulator and Earth-layer explorer are deliberately simplified. They are directional — useful for seeing how variables interact, not for predicting a real site.',
  },
  {
    n: 'D',
    title: 'Privacy',
    copy: 'No accounts, no cookies, no analytics, no ads. Quiz best scores are kept only in this browser’s localStorage and never leave your device. Clearing site data removes them.',
  },
]

const ACCESSIBILITY = [
  {
    n: '01',
    title: 'Landmarks & structure',
    copy: 'Semantic header, navigation, main and footer landmarks; one h1 per page; headings in order and regions labelled for screen-reader navigation. A skip link at the top of every page jumps straight to the main content.',
  },
  {
    n: '02',
    title: 'Keyboard & focus',
    copy: 'Links, filters, sliders, chart handles and the erosion comparison divider can all be operated from the keyboard. Focus is always visible. Arrow keys, Home/End and Page Up/Down nudge sliders and handles; Escape closes the search dialog and open menus.',
  },
  {
    n: '03',
    title: 'Motion & animation',
    copy: 'The site honours prefers-reduced-motion: CSS animations, transitions and smooth scrolling are switched off, and 3D scenes render on demand instead of looping. Scroll-driven effects settle into near-static states.',
  },
  {
    n: '04',
    title: 'Colour & text',
    copy: 'Text and background combinations aim for WCAG 2.2 AA contrast, and colour is never the only way to read a diagram — layers, categories and handles also carry labels, numbers or shapes. Text can be enlarged with browser zoom and reflows on narrow screens.',
  },
  {
    n: '05',
    title: 'Visual alternatives',
    copy: 'Each WebGL scene has a text description on its frame, and the explanation around it is written in HTML and SVG, so the lesson works without the 3D view. Interactive diagrams pair their visuals with selectable lists and numeric readouts. If WebGL is unavailable or disabled, 3D models will not render; the surrounding text carries the content.',
  },
  {
    n: '06',
    title: 'Known limits',
    copy: 'This is a teaching project, not a certified audit. Some 3D scenes are partly decorative, and automated checks never catch everything. We aim for WCAG 2.2 AA; if you meet a barrier — focus order, contrast, a control that will not respond — please flag it through the channel below.',
  },
]

function hostOf(url: string) {
  try {
    return new URL(url).hostname.replace(/^www\./, '')
  } catch {
    return url
  }
}

export default function References() {
  const [topic, setTopic] = useState('All')

  const topics = useMemo(() => {
    const set = new Set<string>()
    for (const r of REFERENCES) for (const t of r.topics) set.add(t)
    return ['All', ...Array.from(set)]
  }, [])

  const counts = useMemo(() => {
    const c: Record<string, number> = { All: REFERENCES.length }
    for (const r of REFERENCES) {
      for (const t of r.topics) c[t] = (c[t] ?? 0) + 1
    }
    return c
  }, [])

  const filtered = useMemo(
    () => (topic === 'All' ? REFERENCES : REFERENCES.filter((r) => r.topics.includes(topic))),
    [topic],
  )

  return (
    <>
      <ChapterHero
        index="Reference"
        kicker="References & sources"
        meta="Method · evidence · access"
        title={
          <>
            Where this <em className="display-italic text-sand">comes from.</em>
          </>
        }
        lede="The agencies, manuals and datasets behind Earth Explorer — plus a plain account of how the visuals are built, what is stored on your device and how to make the site work better for you."
        sections={[
          { id: 'about', label: 'About this project', note: 'method & privacy' },
          { id: 'sources', label: 'Sources', note: `${REFERENCES.length} organisations` },
          { id: 'accessibility', label: 'Accessibility', note: 'how the site is built' },
          { id: 'contact', label: 'Contact & corrections', note: 'flag a problem' },
        ]}
      />

      {/* 01 — About */}
      <section id="about" className="relative bg-cream text-ink">
        <div className="shell pb-20 pt-16 sm:pt-24">
          <SectionHeader
            index="01"
            kicker="About this project"
            meta="Purpose · method · privacy"
            title={
              <>
                An atlas built to <em className="display-italic text-soil">explain.</em>
              </>
            }
            lede="Earth Explorer is a self-contained, non-commercial educational project about the planet we live on — from its place in space to the soil beneath a single hillside."
          />

          <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <div className="label text-soil">Why it exists</div>
              <p className="mt-4 text-[15px] leading-relaxed text-ink/70">
                Earth science is full of things we walk over every day without seeing: the slow convection that
                moves continents, the centuries it takes to build a centimetre of topsoil, the way a contour line
                turns three dimensions into ink. This project tries to make those ideas visible — and movable.
              </p>
              <p className="mt-4 text-[13.5px] leading-relaxed text-ink/60">
                It is organised as one guided journey of fourteen chapters, then split into four routed chapters —
                Planet Earth, Soil Science, Topography and Landforms — plus a Learning Lab of interactive tools and
                this reference section. Start at the beginning or jump straight to what you need.
              </p>

              <div className="mt-7 border-l-2 border-soil pl-4">
                <div className="label text-soil">What it is not</div>
                <p className="mt-1.5 text-[12.5px] leading-relaxed text-ink/60">
                  Not a field guide, a soil survey or professional advice. Not a dataset. Every landscape, profile
                  and simulation here is an illustration made to teach a principle.
                </p>
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <Link to="/learning-lab" className="btn btn-sm btn-primary">
                  Open the Learning Lab <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                </Link>
                <Link to="/glossary" className="btn btn-sm btn-ghost text-ink">
                  Browse the glossary
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="grid grid-cols-1 gap-x-8 gap-y-7 sm:grid-cols-2">
                {METHOD.map((m) => (
                  <div key={m.n} className="border-t border-ink/15 pt-3.5">
                    <div className="flex items-baseline gap-3">
                      <span className="label text-soil">{m.n}</span>
                      <h3 className="text-[19px] leading-snug">{m.title}</h3>
                    </div>
                    <p className="mt-2 text-[12.5px] leading-relaxed text-ink/60">{m.copy}</p>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex items-start gap-3 border border-ink/12 bg-white/45 p-4">
                <ExternalLink className="mt-0.5 h-4 w-4 shrink-0 text-soil" aria-hidden />
                <p className="text-[12px] leading-relaxed text-ink/55">
                  Earth Explorer is an independent project and is not affiliated with NASA, USGS, USDA, FAO or any
                  other organisation listed below. Links point to their public material for further reading.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 02 — Sources */}
      <section id="sources" className="relative bg-cream-dark/40 text-ink">
        <div className="shell pb-20 pt-16 sm:pt-24">
          <SectionHeader
            index="02"
            kicker="Sources & further reading"
            meta={`${REFERENCES.length} references · external links`}
            title={
              <>
                Where the explanations <em className="display-italic text-soil">come from.</em>
              </>
            }
            lede="Primary agencies and educational bodies whose published material underpins the figures, processes and definitions in Earth Explorer. Each link opens in a new tab."
          />

          <div className="mt-9 flex flex-wrap gap-1.5" role="group" aria-label="Filter sources by topic">
            {topics.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTopic(t)}
                aria-pressed={topic === t}
                data-active={topic === t}
                className="chip"
              >
                {t}
                <span className="text-[8.5px] tabular-nums opacity-60">{counts[t]}</span>
              </button>
            ))}
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-ink/12 pt-3">
            <p className="label text-ink/45" aria-live="polite">
              Showing {filtered.length} of {REFERENCES.length} sources{topic !== 'All' ? ` · ${topic}` : ''}
            </p>
            {topic !== 'All' && (
              <button
                type="button"
                onClick={() => setTopic('All')}
                className="label link-u text-soil transition-colors hover:text-ink"
              >
                Show all sources
              </button>
            )}
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
            {filtered.map((r) => (
              <a
                key={r.url}
                href={r.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col border border-ink/12 bg-white/45 p-5 transition-colors duration-300 hover:border-forest/50 hover:bg-white/70 sm:p-6"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="label text-soil">{r.org}</span>
                  <span className="flex items-center gap-1.5 font-mono text-[8.5px] uppercase tracking-[0.12em] text-ink/35">
                    {hostOf(r.url)}
                    <ArrowUpRight
                      className="h-3.5 w-3.5 text-ink/35 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-soil"
                      aria-hidden
                    />
                  </span>
                </div>
                <h3 className="mt-2.5 text-[23px] leading-tight text-forest transition-colors group-hover:text-soil sm:text-[25px]">
                  {r.title}
                </h3>
                <p className="mt-2 flex-1 text-[12.5px] leading-relaxed text-ink/60">{r.note}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {r.topics.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-ink/12 px-2.5 py-0.5 font-mono text-[8px] uppercase tracking-[0.12em] text-ink/45"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            ))}
          </div>

          <p className="mt-7 max-w-3xl text-[11.5px] leading-relaxed text-ink/45">
            Links were selected for their stability and public accessibility. Agency pages change over time; if a
            link has moved, search the organisation’s site for the title shown on the card. Specific figures cited in
            the chapters — Earth’s mean radius of 6,371 km, the ~33% estimate of degraded soils, the cm-per-century
            pace of topsoil formation — come from the NASA, FAO and USDA material listed above.
          </p>
        </div>
      </section>

      {/* 03 — Accessibility */}
      <section id="accessibility" className="on-dark relative bg-forest-deep text-cream">
        <div className="pointer-events-none absolute inset-0 opacity-[0.05] contour-bg-cream" aria-hidden />
        <div className="shell relative pb-20 pt-16 sm:pt-24">
          <SectionHeader
            tone="dark"
            index="03"
            kicker="Accessibility"
            meta="Structure · keyboard · motion · alternatives"
            title={
              <>
                Designed to be read <em className="display-italic text-sand">by everyone.</em>
              </>
            }
            lede="An interactive atlas should not depend on a mouse, a fast connection or perfect colour vision. Here is what the site does today — and where it still has limits."
          />

          <div className="mt-12 grid grid-cols-1 gap-x-10 gap-y-8 sm:grid-cols-2">
            {ACCESSIBILITY.map((item) => (
              <div key={item.n} className="border-t border-cream/15 pt-4">
                <div className="flex items-baseline gap-3">
                  <span className="label text-sand">{item.n}</span>
                  <h3 className="text-[20px] leading-snug text-cream">{item.title}</h3>
                </div>
                <p className="mt-2.5 max-w-prose text-[12.5px] leading-relaxed text-cream/60">{item.copy}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-cream/15 pt-5">
            <p className="max-w-xl text-[12px] leading-relaxed text-cream/45">
              Accessibility is ongoing work, not a badge. If something here gets in your way, the next section
              explains how to flag it.
            </p>
            <a href="#contact" className="label link-u text-sand transition-colors hover:text-cream">
              Report a barrier
            </a>
          </div>
        </div>
      </section>

      {/* 04 — Contact */}
      <section id="contact" className="relative bg-cream text-ink">
        <div className="shell pb-20 pt-16 sm:pt-24">
          <SectionHeader
            index="04"
            kicker="Contact & corrections"
            meta="Feedback · accessibility · reuse"
            title={
              <>
                Spotted something? <em className="display-italic text-soil">Say so.</em>
              </>
            }
            lede="There is no contact form here, no account to create and no invented email address. Earth Explorer is shared, not operated — so feedback travels back through whoever shared it with you."
          />

          <div className="mt-12 grid grid-cols-1 gap-x-10 gap-y-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <div className="label text-soil">How to reach the project</div>
              <p className="mt-3 text-[14px] leading-relaxed text-ink/70">
                If a teacher, colleague or friend sent you this site, tell them what you found — they can pass it
                on. If you are reading it from the project’s source repository, open an issue there.
              </p>
              <p className="mt-3 text-[12.5px] leading-relaxed text-ink/55">
                Please include the page (or the chapter name), what you expected and what happened instead. For
                factual corrections, a link to a published source is the fastest way to get a fix.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-x-8 gap-y-7 sm:grid-cols-3 lg:col-span-8">
              {[
                {
                  k: 'A factual correction',
                  v: 'Name the page and the sentence or diagram. Point to a survey manual, agency page or paper if you can, so the claim can be checked against the sources.',
                },
                {
                  k: 'An accessibility barrier',
                  v: 'Tell us the page, the task you were trying to complete, your browser and any assistive technology you use. Barriers are treated as bugs, not edge cases.',
                },
                {
                  k: 'Using the material',
                  v: 'The diagrams are original, code-drawn illustrations for classroom and self-study use. Credit Earth Explorer, and check the linked sources before republishing figures.',
                },
              ].map((c) => (
                <div key={c.k} className="border-t border-ink/15 pt-3.5">
                  <h3 className="text-[19px] leading-snug">{c.k}</h3>
                  <p className="mt-2 text-[12.5px] leading-relaxed text-ink/60">{c.v}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-ink/15 pt-5">
            <p className="max-w-xl text-[11.5px] leading-relaxed text-ink/45">
              Looking for a fact you can cite? The sources section above is the best first stop — it links directly
              to the agencies whose material this project draws on.
            </p>
            <a href="#sources" className="label link-u text-soil transition-colors hover:text-ink">
              Back to the sources
            </a>
          </div>
        </div>
      </section>

      <NextChapters
        eyebrow="Keep exploring"
        heading="Return to the journey."
        items={[
          {
            label: 'Atlas index',
            title: 'Glossary',
            href: '/glossary',
            note: 'Every key term, searchable from A to Z.',
          },
          {
            label: 'Hands-on',
            title: 'Learning Lab',
            href: '/learning-lab',
            note: 'Six interactive tools for soil, terrain and the whole planet.',
          },
          {
            label: 'Chapter 01',
            title: 'Planet Earth',
            href: '/earth',
            note: 'Begin the journey with the systems and layers of the planet.',
          },
        ]}
      />
    </>
  )
}
