import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, ChevronRight } from 'lucide-react'

export interface ChapterSection {
  id: string
  label: string
  note?: string
}

/**
 * Dark cover used at the top of every routed sub-page.
 * The site header is transparent with cream type until the page is scrolled,
 * so every sub-page opens on a dark, full-width cover.
 */
export function ChapterHero({
  index,
  kicker,
  title,
  lede,
  meta,
  sections = [],
  children,
}: {
  index?: string
  kicker: string
  title: ReactNode
  lede: ReactNode
  meta?: string
  sections?: ChapterSection[]
  children?: ReactNode
}) {
  return (
    <section className="on-dark relative overflow-hidden bg-forest-deep text-cream" aria-label={`${kicker} — chapter introduction`}>
      <div className="contour-bg-cream contour-drift pointer-events-none absolute inset-0 opacity-[0.07]" aria-hidden />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(90%_80%_at_82%_8%,rgba(49,95,121,0.28)_0%,transparent_60%)]"
        aria-hidden
      />
      <div className="pointer-events-none absolute -left-24 top-1/3 h-[420px] w-[420px] rounded-full bg-moss/[0.08] blur-[100px]" aria-hidden />

      <div className="shell relative pb-12 pt-32 sm:pb-16 sm:pt-40 lg:pt-44">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 font-mono text-[9.5px] uppercase tracking-[0.16em] text-cream/45">
          <Link to="/" className="transition-colors hover:text-cream">
            Home
          </Link>
          <ChevronRight className="h-3 w-3" aria-hidden />
          <span className="text-cream/80" aria-current="page">
            {kicker}
          </span>
        </nav>

        <div className="mt-9 grid grid-cols-1 gap-8 lg:mt-12 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="lg:col-span-8">
            <div className="flex flex-wrap items-center gap-3">
              {index && <span className="label text-sand">{index}</span>}
              {index && <span className="h-px w-7 bg-cream/30" aria-hidden />}
              <span className="label text-cream/60">{meta ?? 'Earth Explorer'}</span>
            </div>
            <h1 className="mt-5 text-display-xl">{title}</h1>
          </div>
          <div className="lg:col-span-4">
            <p className="max-w-md border-l border-sand/50 pl-4 text-[14.5px] leading-relaxed text-cream/70">{lede}</p>
            {children}
          </div>
        </div>

        {sections.length > 0 && (
          <nav aria-label="On this page" className="mt-12 border-t border-cream/15 pt-4 sm:mt-14">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <span className="label text-cream/35">On this page</span>
              <span className="label hidden text-cream/25 sm:block">
                {String(sections.length).padStart(2, '0')} stops
              </span>
            </div>
            <ul className="mt-3 grid grid-cols-1 gap-x-6 sm:grid-cols-2 lg:grid-cols-4">
              {sections.map((s, i) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    className="group flex items-baseline gap-3 border-t border-cream/10 py-2.5 text-[13px] text-cream/65 transition-colors hover:text-cream"
                  >
                    <span className="font-mono text-[9px] text-sand/60 transition-colors group-hover:text-sand">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="flex-1">{s.label}</span>
                    {s.note && (
                      <span className="hidden font-mono text-[8.5px] uppercase tracking-[0.12em] text-cream/25 xl:inline">
                        {s.note}
                      </span>
                    )}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </div>
    </section>
  )
}

export interface NextItem {
  label: string
  title: string
  href: string
  note?: string
}

/** Dark closing strip linking onward to related chapters and tools. */
export function NextChapters({
  items,
  eyebrow = 'Keep going',
  heading = 'Where to next?',
}: {
  items: NextItem[]
  eyebrow?: string
  heading?: string
}) {
  return (
    <section className="on-dark relative overflow-hidden bg-forest-deep text-cream" aria-label="Continue exploring">
      <div className="pointer-events-none absolute inset-0 opacity-[0.05] contour-bg-cream" aria-hidden />
      <div className="shell relative py-14 sm:py-20">
        <div className="flex flex-wrap items-end justify-between gap-4 border-t border-cream/15 pt-5">
          <div>
            <div className="label text-sand">{eyebrow}</div>
            <h2 className="mt-2 text-display-sm">{heading}</h2>
          </div>
          <Link to="/" className="label link-u text-cream/55 hover:text-cream">
            Back to the beginning
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((it) => (
            <Link
              key={it.href}
              to={it.href}
              className="group flex flex-col border border-cream/15 bg-white/[0.02] p-5 transition-colors duration-300 hover:border-sand/60 hover:bg-white/[0.045] sm:p-6"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="label text-sand/75">{it.label}</span>
                <ArrowUpRight className="h-4 w-4 text-cream/35 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-sand" aria-hidden />
              </div>
              <span className="mt-3 font-display text-[26px] leading-tight text-cream sm:text-[28px]">{it.title}</span>
              {it.note && <span className="mt-2 text-[12px] leading-relaxed text-cream/45">{it.note}</span>}
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
