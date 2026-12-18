import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Search, X } from 'lucide-react'
import { ChapterHero, NextChapters } from '@/components/layout/ChapterHero'
import { GLOSSARY, type GlossaryTerm } from '@/data/glossary'

type Category = GlossaryTerm['category']
type Filter = 'All' | Category

const CATEGORIES: Filter[] = ['All', 'Planet', 'Geology', 'Soil', 'Topography']
const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')

const CATEGORY_DOT: Record<Category, string> = {
  Planet: '#315F79',
  Geology: '#76543A',
  Soil: '#A66A42',
  Topography: '#456B4D',
}

export default function Glossary() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<Filter>('All')

  const counts = useMemo(() => {
    const c: Record<Filter, number> = { All: GLOSSARY.length, Planet: 0, Geology: 0, Soil: 0, Topography: 0 }
    for (const t of GLOSSARY) c[t.category] += 1
    return c
  }, [])

  const groups = useMemo(() => {
    const q = query.trim().toLowerCase()
    const items = GLOSSARY.filter((t) => {
      if (category !== 'All' && t.category !== category) return false
      if (!q) return true
      return t.term.toLowerCase().includes(q) || t.definition.toLowerCase().includes(q)
    }).sort((a, b) => a.term.localeCompare(b.term, 'en', { sensitivity: 'base' }))

    const map = new Map<string, GlossaryTerm[]>()
    for (const t of items) {
      const letter = t.term.charAt(0).toUpperCase()
      const list = map.get(letter)
      if (list) list.push(t)
      else map.set(letter, [t])
    }
    return Array.from(map.entries())
  }, [query, category])

  const present = useMemo(() => new Set(groups.map(([letter]) => letter)), [groups])
  const total = groups.reduce((n, [, terms]) => n + terms.length, 0)
  const dirty = query.trim() !== '' || category !== 'All'

  const clear = () => {
    setQuery('')
    setCategory('All')
  }

  return (
    <>
      <ChapterHero
        index="A–Z"
        kicker="Glossary"
        meta={`${GLOSSARY.length} terms · four fields`}
        title={
          <>
            The language of <em className="display-italic text-sand">the land.</em>
          </>
        }
        lede="From aspect to weathering: plain-language definitions for the terms used across Earth Explorer, searchable and grouped alphabetically."
      />

      <div className="relative bg-cream text-ink">
        {/* Search and filters */}
        <div className="shell pt-12 sm:pt-16">
          <div className="grid grid-cols-1 gap-x-10 gap-y-6 lg:grid-cols-12 lg:items-end">
            <form role="search" className="lg:col-span-6" onSubmit={(e) => e.preventDefault()}>
              <label htmlFor="glossary-search" className="label text-soil">
                Search the index
              </label>
              <div className="mt-2 flex items-center gap-3 border-b border-ink/30 pb-1 transition-colors focus-within:border-soil">
                <Search className="h-4 w-4 shrink-0 text-ink/40" aria-hidden />
                <input
                  id="glossary-search"
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Try ‘catena’, ‘pH’ or ‘weathering’"
                  autoComplete="off"
                  spellCheck={false}
                  className="w-full bg-transparent py-2 text-[15px] text-ink outline-none placeholder:text-ink/35"
                />
                {query !== '' && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    aria-label="Clear search"
                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-ink/15 text-ink/50 transition-colors hover:border-ink/40 hover:text-ink"
                  >
                    <X className="h-3.5 w-3.5" aria-hidden />
                  </button>
                )}
              </div>
            </form>

            <div className="lg:col-span-6">
              <div className="label text-ink/40 lg:text-right">Filter by field</div>
              <div
                className="mt-2 flex flex-wrap gap-1.5 lg:justify-end"
                role="group"
                aria-label="Filter glossary by subject"
              >
                {CATEGORIES.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setCategory(c)}
                    aria-pressed={category === c}
                    data-active={category === c}
                    className="chip"
                  >
                    {c}
                    <span className="text-[8.5px] tabular-nums opacity-60">{counts[c]}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-ink/12 pt-3">
            <p className="label text-ink/45" aria-live="polite">
              Showing {total} of {GLOSSARY.length} terms
              {category !== 'All' ? ` · ${category}` : ''}
            </p>
            {dirty && (
              <button
                type="button"
                onClick={clear}
                className="label link-u text-soil transition-colors hover:text-ink"
              >
                Clear search &amp; filters
              </button>
            )}
          </div>
        </div>

        {/* Sticky A–Z rail */}
        <div className="sticky top-[66px] z-30 mt-6 border-y border-ink/12 bg-cream/92 backdrop-blur-md lg:top-[78px]">
          <nav aria-label="Jump to a letter" className="shell flex items-center gap-2 py-2.5">
            <span className="label mr-2 hidden shrink-0 text-ink/35 md:block">A–Z</span>
            <div className="hide-scrollbar flex flex-1 items-center justify-between gap-0.5 overflow-x-auto">
              {ALPHABET.map((letter) => {
                const has = present.has(letter)
                return has ? (
                  <a
                    key={letter}
                    href={`#letter-${letter}`}
                    aria-label={`Jump to terms beginning with ${letter}`}
                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full font-mono text-[10px] text-ink/65 transition-colors hover:bg-forest hover:text-cream"
                  >
                    {letter}
                  </a>
                ) : (
                  <span
                    key={letter}
                    aria-hidden
                    className="flex h-7 w-7 shrink-0 items-center justify-center font-mono text-[10px] text-ink/20"
                  >
                    {letter}
                  </span>
                )
              })}
            </div>
          </nav>
        </div>

        {/* Terms */}
        <div className="shell pb-20 pt-2 sm:pb-24">
          {groups.length === 0 ? (
            <div className="mx-auto mt-12 max-w-lg border border-ink/15 bg-white/40 px-6 py-12 text-center">
              <div className="label text-soil">No matches</div>
              <h2 className="mt-3 text-display-sm">
                Nothing in the index for <em className="display-italic">“{query.trim() || category}”.</em>
              </h2>
              <p className="mx-auto mt-4 max-w-sm text-[13px] leading-relaxed text-ink/55">
                Try a shorter word, a different spelling, or clear the filters to see all {GLOSSARY.length}{' '}
                terms again.
              </p>
              <button type="button" onClick={clear} className="btn btn-primary btn-sm mt-6">
                <X className="h-3.5 w-3.5" aria-hidden /> Clear search &amp; filters
              </button>
            </div>
          ) : (
            groups.map(([letter, terms]) => (
              <section key={letter} id={`letter-${letter}`} className="scroll-mt-[150px]">
                <div className="mt-10 flex items-baseline justify-between gap-4 border-b border-ink/20 pb-2 sm:mt-12">
                  <h2 className="font-display text-[44px] leading-none text-forest sm:text-[52px]">{letter}</h2>
                  <span className="label text-ink/35">
                    {terms.length} {terms.length === 1 ? 'term' : 'terms'}
                  </span>
                </div>

                <dl className="grid grid-cols-1 gap-x-12 md:grid-cols-2">
                  {terms.map((t) => (
                    <div key={t.term} className="border-b border-ink/10 py-5">
                      <dt className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                        <span className="text-[22px] leading-tight text-forest sm:text-[24px]">{t.term}</span>
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-ink/15 px-2 py-0.5 font-mono text-[8px] uppercase tracking-[0.12em] text-ink/45">
                          <span
                            className="h-1.5 w-1.5 rounded-full"
                            style={{ background: CATEGORY_DOT[t.category] }}
                            aria-hidden
                          />
                          {t.category}
                        </span>
                      </dt>
                      <dd className="mt-1.5 max-w-prose text-[13px] leading-relaxed text-ink/60">{t.definition}</dd>
                    </div>
                  ))}
                </dl>
              </section>
            ))
          )}

          <p className="mt-12 max-w-2xl border-t border-ink/12 pt-4 text-[11.5px] leading-relaxed text-ink/45">
            Definitions are simplified for teaching. Where a term has a precise technical or legal definition —
            soil classification, for example — treat the{' '}
            <Link to="/references" className="link-u text-ink/65 hover:text-ink">
              sources under References
            </Link>{' '}
            as the authority. See the terms in context in{' '}
            <Link to="/soil-science" className="link-u text-ink/65 hover:text-ink">
              Soil Science
            </Link>
            ,{' '}
            <Link to="/topography" className="link-u text-ink/65 hover:text-ink">
              Topography
            </Link>{' '}
            and{' '}
            <Link to="/earth" className="link-u text-ink/65 hover:text-ink">
              Planet Earth
            </Link>
            .
          </p>
        </div>
      </div>

      <NextChapters
        eyebrow="Keep exploring"
        heading="Put the words to work."
        items={[
          {
            label: 'Hands-on',
            title: 'Learning Lab',
            href: '/learning-lab',
            note: 'Six interactive tools that turn these terms into things you can move.',
          },
          {
            label: 'Chapter 02',
            title: 'Soil Science',
            href: '/soil-science',
            note: 'Texture, structure, pH, catena and conservation in context.',
          },
          {
            label: 'Reference',
            title: 'References & sources',
            href: '/references',
            note: 'The NASA, USGS, USDA, FAO and other sources behind the explanations.',
          },
        ]}
      />
    </>
  )
}
