import { Link } from 'react-router-dom'
import { ArrowUpRight, ChevronRight } from 'lucide-react'

const ROUTES = [
  { label: 'Planet Earth', href: '/earth' },
  { label: 'Soil Science', href: '/soil-science' },
  { label: 'Topography', href: '/topography' },
  { label: 'Landforms', href: '/landforms' },
  { label: 'Learning Lab', href: '/learning-lab' },
  { label: 'Glossary', href: '/glossary' },
]

export default function NotFound() {
  return (
    <section
      className="on-dark relative flex min-h-[100svh] flex-col justify-center overflow-hidden bg-forest-deep text-cream"
      aria-labelledby="notfound-title"
    >
      <div className="contour-bg-cream contour-drift pointer-events-none absolute inset-0 opacity-[0.07]" aria-hidden />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(90%_80%_at_75%_25%,rgba(49,95,121,0.3)_0%,transparent_60%)]"
        aria-hidden
      />
      <div className="pointer-events-none absolute -left-24 bottom-1/4 h-[420px] w-[420px] rounded-full bg-moss/[0.08] blur-[100px]" aria-hidden />

      <div className="shell relative pb-16 pt-32 sm:pb-20 sm:pt-36 lg:pt-40">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 font-mono text-[9.5px] uppercase tracking-[0.16em] text-cream/45"
        >
          <Link to="/" className="transition-colors hover:text-cream">
            Home
          </Link>
          <ChevronRight className="h-3 w-3" aria-hidden />
          <span className="text-cream/80" aria-current="page">
            404
          </span>
        </nav>

        <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3">
              <span className="label text-sand">Error 404</span>
              <span className="h-px w-7 bg-cream/30" aria-hidden />
              <span className="label text-cream/60">Off the map</span>
            </div>
            <div
              className="mt-3 select-none font-display text-[clamp(6.5rem,22vw,14rem)] leading-[0.8] tracking-[-0.04em] text-cream/90"
              aria-hidden
            >
              404
            </div>
            <h1 id="notfound-title" className="mt-6 text-display-lg">
              This path isn’t on <em className="display-italic text-sand">any chart.</em>
            </h1>
          </div>

          <div className="lg:col-span-5">
            <p className="max-w-md border-l border-sand/50 pl-4 text-[14.5px] leading-relaxed text-cream/70">
              The address you followed doesn’t match a page here. It may have been mistyped, or moved during a
              revision of the atlas. Nothing is broken — you are simply off the surveyed area.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/" className="btn btn-cream">
                Back to the surface <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
              </Link>
              <Link to="/learning-lab" className="btn btn-ghost">
                Open the Learning Lab
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-14 border-t border-cream/15 pt-5 sm:mt-20">
          <div className="label text-cream/35">Or pick up the trail</div>
          <div className="mt-4 flex flex-wrap gap-x-8 gap-y-2">
            {ROUTES.map((r) => (
              <Link
                key={r.href}
                to={r.href}
                className="group inline-flex items-baseline gap-2 font-display text-[24px] leading-tight text-cream/75 transition-colors hover:text-sand sm:text-[28px]"
              >
                {r.label}
                <ArrowUpRight
                  className="h-3.5 w-3.5 -translate-y-0.5 text-cream/30 transition-all group-hover:translate-x-0.5 group-hover:text-sand"
                  aria-hidden
                />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
