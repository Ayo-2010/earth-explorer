import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Droplets, Leaf, Mountain, Wind } from 'lucide-react'
import { SOIL_COMPOSITION, WHY_SOIL } from '@/data/soil'
import { useScrollProgress } from '@/lib/hooks'
import { Reveal } from '@/components/ui/Reveal'
import { cn } from '@/lib/utils'

function LandscapeScene({ p }: { p: number }) {
  const y = -p * 520
  const soilOpacity = Math.min(1, Math.max(0, (p - 0.12) / 0.35))
  return (
    <svg
      viewBox="0 0 1200 800"
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 h-full w-full"
      style={{ overflow: 'visible' }}
      aria-hidden
    >
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#081713" />
          <stop offset="32%" stopColor="#153a33" />
          <stop offset="62%" stopColor="#3f6c68" />
          <stop offset="80%" stopColor="#a8bfb6" />
          <stop offset="92%" stopColor="#e8dfc8" />
        </linearGradient>
        <radialGradient id="sun" cx="50%" cy="50%">
          <stop offset="0%" stopColor="#F4D9A0" stopOpacity="0.95" />
          <stop offset="45%" stopColor="#F4D9A0" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#F4D9A0" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="soil-g" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3a271b" />
          <stop offset="100%" stopColor="#1e140e" />
        </linearGradient>
        <linearGradient id="grass-g" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#456B4D" />
          <stop offset="100%" stopColor="#24402f" />
        </linearGradient>
        <pattern id="soil-speck" width="46" height="46" patternUnits="userSpaceOnUse">
          <circle cx="8" cy="12" r="1.1" fill="#c9b79d" opacity="0.18" />
          <circle cx="30" cy="28" r="1.6" fill="#8a6a4a" opacity="0.3" />
          <circle cx="18" cy="38" r="0.9" fill="#e8dcc4" opacity="0.14" />
        </pattern>
        <pattern id="rock-hatch" width="18" height="18" patternUnits="userSpaceOnUse" patternTransform="rotate(18)">
          <line x1="0" y1="0" x2="0" y2="18" stroke="#e8e2d6" strokeOpacity="0.14" strokeWidth="1" />
        </pattern>
        <filter id="soft"><feGaussianBlur stdDeviation="14" /></filter>
      </defs>

      <g style={{ transform: `translateY(${y}px)`, transition: 'transform 120ms linear' }}>
        {/* Sky */}
        <rect x="0" y="-300" width="1200" height="1060" fill="url(#sky)" />
        <circle cx="900" cy="560" r="240" fill="url(#sun)" />
        <circle cx="900" cy="560" r="34" fill="#f4d9a0" opacity="0.55" filter="url(#soft)" />
        {[
          { x: 180, y: 170, w: 260, h: 22, o: 0.1 },
          { x: 520, y: 240, w: 340, h: 18, o: 0.08 },
          { x: 760, y: 120, w: 220, h: 16, o: 0.07 },
        ].map((c, i) => (
          <ellipse key={i} cx={c.x} cy={c.y} rx={c.w} ry={c.h} fill="#f4f0e7" opacity={c.o} filter="url(#soft)" />
        ))}

        {/* Distant ranges */}
        <path d="M-40 640 L120 520 L210 590 L330 470 L450 610 L560 520 L700 620 L820 500 L960 610 L1080 520 L1240 640 L1240 800 L-40 800Z" fill="#2c4a44" opacity="0.7" />
        <path d="M-40 700 L90 610 L230 680 L360 580 L480 690 L620 600 L760 690 L900 610 L1040 690 L1240 600 L1240 800 L-40 800Z" fill="#24403a" opacity="0.85" />

        {/* Mid hills */}
        <path d="M-40 742 C120 690 240 716 360 700 C500 680 620 724 760 706 C900 688 1040 714 1240 690 L1240 800 L-40 800Z" fill="#1d3a30" />

        {/* Meadow */}
        <path d="M-40 762 C180 742 340 760 520 750 C700 740 900 762 1240 744 L1240 800 L-40 800Z" fill="url(#grass-g)" />
        {Array.from({ length: 110 }).map((_, i) => {
          const x = (i * 11.3) % 1200
          const h = 5 + ((i * 7) % 11)
          return <path key={i} d={`M${x} 764 l${i % 2 ? 2 : -2} -${h}`} stroke="#82966A" strokeOpacity={0.25 + (i % 4) * 0.1} strokeWidth="1.1" />
        })}

        {/* Trees */}
        {[
          { x: 190, s: 1.15 },
          { x: 260, s: 0.85 },
          { x: 1010, s: 1.05 },
          { x: 1080, s: 0.75 },
          { x: 930, s: 0.6 },
        ].map((t, i) => (
          <g key={i} transform={`translate(${t.x}, 762) scale(${t.s})`}>
            <path d="M-3 0 L-2 -66 L2 -66 L3 0Z" fill="#12251d" />
            <path d="M0 -60 L-30 -118 L-8 -110 L-26 -150 L0 -132 L26 -150 L8 -110 L30 -118Z" fill="#16342a" />
            <path d="M0 -60 L-22 -108 L0 -100 L22 -108Z" fill="#1e4434" opacity="0.85" />
          </g>
        ))}

        {/* Ground edge */}
        <path d="M-40 762 C180 742 340 760 520 750 C700 740 900 762 1240 744 L1240 774 C900 792 700 770 520 780 C340 790 180 772 -40 792Z" fill="#456B4D" />
        <path d="M-40 768 C180 748 340 766 520 756 C700 746 900 768 1240 750" stroke="#82966A" strokeOpacity="0.6" strokeWidth="1.2" fill="none" />

        {/* Soil profile */}
        <g opacity={soilOpacity} style={{ transition: 'opacity 200ms' }}>
          <rect x="-40" y="762" width="1280" height="640" fill="#1e140e" />
          <rect x="-40" y="762" width="1280" height="52" fill="#2C1E15" />
          <rect x="-40" y="814" width="1280" height="66" fill="#3F2B1D" />
          <rect x="-40" y="880" width="1280" height="46" fill="#8A7355" />
          <rect x="-40" y="926" width="1280" height="120" fill="#6B4327" />
          <rect x="-40" y="1046" width="1280" height="140" fill="#9A7D5C" />
          <rect x="-40" y="1186" width="1280" height="220" fill="#4A4A44" />
          <rect x="-40" y="1186" width="1280" height="220" fill="url(#rock-hatch)" />
          <rect x="-40" y="762" width="1280" height="644" fill="url(#soil-speck)" />

          {/* Stones */}
          {[
            [120, 960, 14, 9], [300, 1100, 22, 13], [520, 1020, 10, 7], [760, 1120, 26, 15],
            [980, 980, 12, 8], [1080, 1230, 30, 18], [420, 1250, 18, 12], [860, 1290, 14, 9],
          ].map(([x, yy, rx, ry], i) => (
            <ellipse key={i} cx={x} cy={yy} rx={rx} ry={ry} fill="#b7a88e" opacity={0.35} />
          ))}

          {/* Roots */}
          <g stroke="#c9b79d" strokeOpacity="0.5" fill="none">
            <path d="M190 762 C186 820 206 860 196 930 C190 980 210 1010 204 1060" strokeWidth="2" />
            <path d="M190 820 C170 850 150 860 140 890" strokeWidth="1.2" />
            <path d="M196 900 C220 920 230 950 228 980" strokeWidth="1.2" />
            <path d="M1010 762 C1006 800 1020 830 1012 880" strokeWidth="1.8" />
            <path d="M1012 820 C1032 840 1040 860 1044 884" strokeWidth="1" />
            <path d="M930 762 C934 790 926 810 930 836" strokeWidth="1.2" />
          </g>

          {/* Worm */}
          <g style={{ animation: 'wormCrawl 7s ease-in-out infinite' }}>
            <path d="M560 842 q8 -10 16 0 q8 10 16 0 q8 -10 16 0" stroke="#d8a08a" strokeWidth="3.2" fill="none" strokeLinecap="round" opacity="0.75" />
          </g>

          {/* Water percolating */}
          {[0, 1, 2, 3].map((i) => (
            <circle
              key={i}
              cx={700 + i * 34}
              cy={780}
              r="2.2"
              fill="#9DC7D8"
              opacity="0.6"
              style={{ animation: `droplet ${5 + i}s linear infinite`, animationDelay: `${i * 1.1}s` }}
            />
          ))}

          {/* Horizon labels */}
          {[
            { y: 790, code: 'O', label: 'Organic' },
            { y: 840, code: 'A', label: 'Topsoil' },
            { y: 900, code: 'E', label: 'Eluviated' },
            { y: 980, code: 'B', label: 'Subsoil' },
            { y: 1110, code: 'C', label: 'Parent material' },
            { y: 1290, code: 'R', label: 'Bedrock' },
          ].map((h) => (
            <g key={h.code} opacity={Math.min(1, Math.max(0, (p - 0.45) * 3))}>
              <line x1="60" y1={h.y} x2="120" y2={h.y} stroke="#F4F0E7" strokeOpacity="0.25" />
              <text x="132" y={h.y + 4} fontFamily="IBM Plex Mono, monospace" fontSize="13" fill="#F4F0E7" fillOpacity="0.7" letterSpacing="1">
                {h.code}
              </text>
              <text x="152" y={h.y + 4} fontFamily="IBM Plex Mono, monospace" fontSize="9" fill="#F4F0E7" fillOpacity="0.35" letterSpacing="1.2">
                {h.label.toUpperCase()}
              </text>
            </g>
          ))}

          {/* Depth ruler */}
          <g opacity={Math.min(1, Math.max(0, (p - 0.5) * 3))}>
            <line x1="1112" y1="762" x2="1112" y2="1180" stroke="#F4F0E7" strokeOpacity="0.25" />
            {[0, 20, 40, 60, 80, 100, 120, 150, 180].map((cm) => {
              const yy = 762 + (cm / 180) * 418
              return (
                <g key={cm}>
                  <line x1="1104" y1={yy} x2="1112" y2={yy} stroke="#F4F0E7" strokeOpacity="0.3" />
                  <text x="1096" y={yy + 3} textAnchor="end" fontFamily="IBM Plex Mono, monospace" fontSize="8" fill="#F4F0E7" fillOpacity="0.35">
                    {cm}
                  </text>
                </g>
              )
            })}
            <text x="1096" y="748" textAnchor="end" fontFamily="IBM Plex Mono, monospace" fontSize="7" fill="#F4F0E7" fillOpacity="0.3" letterSpacing="1.4">
              CM
            </text>
          </g>
        </g>
      </g>
    </svg>
  )
}

function CompositionChart() {
  const [active, setActive] = useState(SOIL_COMPOSITION[0].id)
  const [mounted, setMounted] = useState(false)
  const R = 88
  const C = 2 * Math.PI * R
  const total = SOIL_COMPOSITION.reduce((s, c) => s + c.percent, 0)
  const activeItem = SOIL_COMPOSITION.find((c) => c.id === active)!

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 200)
    return () => clearTimeout(t)
  }, [])

  let offset = 0
  return (
    <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-10">
      <div className="relative mx-auto w-full max-w-[360px]">
        <svg viewBox="0 0 260 260" className="w-full" role="img" aria-label="Donut chart of idealised soil composition: 45 percent mineral, 25 percent water, 25 percent air, 5 percent organic matter">
          <circle cx="130" cy="130" r={R + 14} fill="none" stroke="#1B2420" strokeOpacity="0.08" strokeDasharray="1 5" />
          <circle cx="130" cy="130" r={R} fill="none" stroke="#1B2420" strokeOpacity="0.08" strokeWidth="38" />
          {SOIL_COMPOSITION.map((c) => {
            const len = (c.percent / total) * C
            const dash = `${mounted ? len - 2 : 0} ${C}`
            const off = -((offset / total) * C)
            offset += c.percent
            const isActive = active === c.id
            return (
              <circle
                key={c.id}
                cx="130"
                cy="130"
                r={R}
                fill="none"
                stroke={c.color}
                strokeWidth={isActive ? 44 : 34}
                strokeDasharray={dash}
                strokeDashoffset={off}
                transform="rotate(-90 130 130)"
                strokeLinecap="butt"
                onClick={() => setActive(c.id)}
                className="cursor-pointer transition-all duration-700"
                opacity={active === c.id ? 1 : 0.55}
                style={{ transitionProperty: 'stroke-width, opacity, stroke-dasharray' }}
                role="button"
                tabIndex={0}
                aria-label={`${c.name}: ${c.percent}%`}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    setActive(c.id)
                  }
                }}
              />
            )
          })}
          <circle cx="130" cy="130" r="64" fill="#F4F0E7" />
          <text x="130" y="120" textAnchor="middle" fontFamily="Instrument Serif, serif" fontSize="40" fill="#1B2420">
            {activeItem.percent}
            <tspan fontSize="18" fillOpacity="0.5">%</tspan>
          </text>
          <text x="130" y="140" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="7.5" letterSpacing="1.2" fill="#1B2420" fillOpacity="0.5">
            {activeItem.name.toUpperCase()}
          </text>
          <text x="130" y="156" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="6.5" letterSpacing="1" fill="#1B2420" fillOpacity="0.3">
            ILLUSTRATIVE
          </text>
        </svg>
      </div>

      <div>
        <div className="flex flex-wrap gap-2">
          {SOIL_COMPOSITION.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setActive(c.id)}
              data-active={active === c.id}
              className="chip"
            >
              <span className="h-2 w-2 rounded-full" style={{ background: c.color }} />
              {c.name} <span className="opacity-50">{c.percent}%</span>
            </button>
          ))}
        </div>
        <div className="mt-5 border-t border-ink/15 pt-4">
          <div className="label text-soil">{activeItem.name}</div>
          <div className="mt-3 space-y-3 text-[13px] leading-relaxed">
            <p><span className="font-mono text-[9px] uppercase tracking-[0.14em] text-ink/40">Contains · </span>{activeItem.contains}</p>
            <p><span className="font-mono text-[9px] uppercase tracking-[0.14em] text-ink/40">Why it matters · </span>{activeItem.importance}</p>
            <p><span className="font-mono text-[9px] uppercase tracking-[0.14em] text-ink/40">Role · </span>{activeItem.role}</p>
          </div>
        </div>
        <div className="mt-5 flex gap-4 border-t border-ink/15 pt-3">
          {[
            { icon: Mountain, label: 'Mineral' },
            { icon: Droplets, label: 'Water' },
            { icon: Wind, label: 'Air' },
            { icon: Leaf, label: 'Organic' },
          ].map(({ icon: Icon, label }) => (
            <span key={label} className="flex items-center gap-1.5 font-mono text-[8.5px] uppercase tracking-[0.12em] text-ink/35">
              <Icon className="h-3 w-3" /> {label}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

export function SoilIntro() {
  const { ref, progress } = useScrollProgress<HTMLDivElement>()
  const headlineOpacity = Math.max(0, 1 - progress * 2.4)
  const bodyOpacity = Math.min(1, Math.max(0, (progress - 0.42) * 3))

  return (
    <section id="soil-intro" data-section="04" className="relative isolate bg-cream text-ink">
      <div ref={ref} className="relative h-[230vh]">
        <div className="sticky top-0 h-[100svh] overflow-clip bg-forest-deep text-cream">
          <LandscapeScene p={progress} />
          <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-r from-forest-deep/85 via-forest-deep/25 to-transparent" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-48 bg-gradient-to-t from-forest-deep/80 to-transparent" />

          <div className="shell relative z-20 flex h-full flex-col justify-center pb-16 pt-20">
            <div style={{ opacity: headlineOpacity, transform: `translateY(${-progress * 40}px)` }} className="max-w-2xl">
              <div className="flex items-center gap-3">
                <span className="label text-sand">04</span>
                <span className="h-px w-7 bg-cream/30" />
                <span className="label text-cream/70">Soil science</span>
              </div>
              <h2 className="mt-6 text-display-lg">
                The world beneath <em className="display-italic text-sand">your feet.</em>
              </h2>
              <p className="mt-5 max-w-md text-[14px] leading-relaxed text-cream/60">
                You are standing on it, but you have probably never seen it. Keep scrolling to move below
                the surface and into the soil.
              </p>
            </div>

            <div
              className="absolute bottom-24 left-5 right-5 max-w-xl sm:left-8 lg:left-16"
              style={{ opacity: bodyOpacity, transform: `translateY(${(1 - bodyOpacity) * 20}px)` }}
            >
              <div className="border-l-2 border-sand/60 pl-4">
                <div className="label text-sand">What is soil?</div>
                <p className="mt-2 font-display text-[22px] leading-snug text-cream/90 sm:text-[26px]">
                  A dynamic natural body of mineral particles, organic matter, water, air and living organisms.
                </p>
                <p className="mt-3 max-w-md text-[12.5px] leading-relaxed text-cream/55">
                  Soil is not inert dirt. It is a living, structured system that forms at the boundary between
                  the atmosphere, the geosphere, the hydrosphere and the biosphere.
                </p>
                <Link to="/soil-science" className="mt-4 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-sand/90 hover:text-sand">
                  Open the soil chapter <span aria-hidden>→</span>
                </Link>
              </div>
            </div>

            <div className="absolute bottom-6 left-5 right-5 flex items-center justify-between border-t border-cream/20 pt-3 sm:left-8 sm:right-8 lg:left-16 lg:right-16">
              {['Surface', 'Topsoil', 'Subsoil', 'Bedrock'].map((label, i) => (
                <div key={label} className="flex items-center gap-2">
                  <span
                    className={cn(
                      'h-1.5 w-1.5 rounded-full transition-colors duration-500',
                      progress > i * 0.22 ? 'bg-sand' : 'bg-cream/25',
                    )}
                  />
                  <span className={cn('label transition-colors duration-500', progress > i * 0.22 ? 'text-cream/70' : 'text-cream/25')}>
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div id="what-is-soil" className="shell relative scroll-mt-24 pb-20 pt-16 sm:pt-24">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="label text-soil">A working definition</div>
            <h3 className="mt-3 text-display-md">
              More than <em className="display-italic">dirt.</em>
            </h3>
            <p className="mt-5 max-w-md text-[14px] leading-relaxed text-ink/70">
              Soil is the loose, biologically active layer at the surface of the land. It forms where rock,
              climate, organisms, relief and time interact — and it continues to change as water, air and
              life move through it.
            </p>
            <p className="mt-4 max-w-md text-[13px] leading-relaxed text-ink/55">
              A handful of healthy soil contains more living organisms than there are people on Earth. Most
              are invisible, and almost all of them are doing something useful.
            </p>
            <div className="mt-7 grid grid-cols-2 gap-4">
              {[
                { k: 'Forms at', v: 'The surface', n: 'Where rock, water, air and life meet.' },
                { k: 'Forms over', v: 'Centuries', n: 'Often centimetres per century, sometimes less.' },
                { k: 'Supports', v: '≈ 95% of food', n: 'FAO estimate of food production that begins in soil.' },
                { k: 'Stores', v: 'More carbon', n: 'Than the atmosphere and vegetation combined.' },
              ].map((s) => (
                <div key={s.k} className="border-t border-ink/15 pt-2.5">
                  <div className="label text-ink/40">{s.k}</div>
                  <div className="mt-1 font-display text-[22px] leading-tight">{s.v}</div>
                  <div className="mt-1 text-[11px] leading-snug text-ink/45">{s.n}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="flex items-end justify-between border-t border-ink/15 pt-4">
              <div>
                <div className="label text-soil">Why soil matters</div>
                <h3 className="mt-2 text-display-sm">Eight reasons to look down.</h3>
              </div>
              <span className="label hidden text-ink/35 sm:block">08 systems</span>
            </div>
            <div className="mt-6 grid grid-cols-1 gap-x-8 sm:grid-cols-2">
              {WHY_SOIL.map((w, i) => (
                <Reveal key={w.title} delay={i * 0.04}>
                  <div className="flex gap-4 border-b border-ink/10 py-3.5">
                    <span className="font-mono text-[9px] text-ink/30">{String(i + 1).padStart(2, '0')}</span>
                    <div>
                      <div className="text-[13.5px] font-medium">{w.title}</div>
                      <p className="mt-1 text-[12px] leading-relaxed text-ink/55">{w.copy}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>

        {/* Composition */}
        <div id="composition" className="mt-20 scroll-mt-28 border-t border-ink/15 pt-10">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <div className="label text-soil">Composition</div>
              <h3 className="mt-3 text-display-md">What soil is made of.</h3>
              <p className="mt-4 max-w-sm text-[13.5px] leading-relaxed text-ink/65">
                An idealised mineral topsoil is often described as roughly 45% mineral matter, 25% water,
                25% air and 5% organic matter by volume.
              </p>
              <p className="mt-3 max-w-sm text-[12px] leading-relaxed text-ink/45">
                These proportions are illustrative. Real soils vary enormously — a dry sand may be mostly
                air, a peat may be mostly organic matter, and a waterlogged clay may have very little air.
              </p>
            </div>
            <div className="lg:col-span-8">
              <CompositionChart />
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-3 border-t border-ink/15 pt-4">
          <span className="label text-ink/35">Next — 05 / Soil formation</span>
          <a href="#soil-formation" className="label link-u text-ink/60">Every soil has a story</a>
        </div>
      </div>
    </section>
  )
}
