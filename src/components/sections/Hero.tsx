import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowDown, ArrowUpRight, Compass } from 'lucide-react'
import { EarthCanvas } from '@/three/EarthGlobe'
import { useScrollProgress } from '@/lib/hooks'
import { LineReveal } from '@/components/ui/Reveal'
import { ScrollCue } from '@/components/ui/Layout'
import { cn } from '@/lib/utils'

export function Hero() {
  const { ref, progress, progressRef } = useScrollProgress<HTMLElement>()
  const textStyle = {
    opacity: Math.max(0, 1 - progress * 2.1),
    transform: `translateY(${progress * -46}px)`,
  }

  return (
    <section ref={ref} className="relative isolate h-[150vh] bg-forest-deep text-cream" aria-label="Introduction">
      <div className="sticky top-0 h-screen overflow-clip">
        {/* Deep-space ground */}
        <div className="absolute inset-0 z-0" aria-hidden>
          <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_72%_38%,#163c33_0%,#0d2721_42%,#071612_100%)]" />
          <div className="absolute inset-0 opacity-[0.16] [background-image:radial-gradient(rgba(244,240,231,0.5)_0.5px,transparent_0.5px)] [background-size:26px_26px] [mask-image:radial-gradient(80%_70%_at_70%_40%,black,transparent)]" />
          <div className="absolute -right-[20%] top-1/2 h-[80vh] w-[80vh] -translate-y-1/2 rounded-full bg-sky/[0.07] blur-[90px]" />
        </div>

        {/* Earth — full-bleed canvas; the globe itself is offset to the right in EarthModel
            so the zooming planet is never cut by a wrapper's right edge. */}
        <div className="pointer-events-none absolute inset-0 z-10">
          <EarthCanvas
            className="h-full w-full"
            radius={1.62}
            cameraZ={4.3}
            scrollProgress={progressRef}
            scrollMode="hero"
            showStars
            dpr={[1, 1.7]}
            ariaLabel="A slowly rotating 3D Earth lit from one side, with clouds and a thin blue atmosphere"
          />
        </div>
        <div className="pointer-events-none absolute inset-0 z-20 hero-scrim" aria-hidden />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-40 bg-gradient-to-t from-forest-deep to-transparent" aria-hidden />

        {/* Copy */}
        <div className="shell relative z-30 flex h-full flex-col justify-center pb-24 pt-24 sm:pb-28">
          <div className="max-w-3xl" style={textStyle}>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.15 }}
              className="flex items-center gap-3"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sand opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-sand" />
              </span>
              <span className="label text-cream/65">An interactive journey through our planet</span>
            </motion.div>

            <h1 className="mt-6 text-display-xl sm:mt-8">
              <LineReveal delay={0.3}>Understand</LineReveal>
              <LineReveal delay={0.42}>
                <span className="text-cream/90">the Earth.</span>
              </LineReveal>
            </h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1.1, delay: 0.8 }}
              className="mt-5 max-w-lg font-display text-[clamp(1.35rem,2.2vw,2rem)] italic leading-[1.25] text-cream/60 sm:mt-6"
            >
              From the surface to its deepest layers.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.95 }}
              className="mt-6 max-w-md text-[14px] leading-relaxed text-cream/60 sm:text-[15px]"
            >
              Explore the planet beneath your feet. Discover how Earth is structured, how soil develops,
              and how landscapes are shaped by natural processes.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 1.1 }}
              className="mt-8 flex flex-wrap items-center gap-3 sm:mt-10"
            >
              <a href="#planet" className="btn btn-cream group">
                Start exploring
                <ArrowDown className="h-3.5 w-3.5 transition-transform group-hover:translate-y-0.5" />
              </a>
              <Link to="/earth" className="btn btn-ghost group border-cream/30 text-cream">
                Discover the Earth
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </motion.div>
          </div>
        </div>

        {/* Bottom telemetry */}
        <div className="absolute inset-x-0 bottom-0 z-30">
          <div className="shell">
            <div className="flex items-end justify-between gap-6 border-t border-cream/15 py-5">
              <div className="flex items-center gap-6">
                <ScrollCue label="Scroll to descend" />
                <div className="hidden items-center gap-2 sm:flex">
                  <Compass className="h-3.5 w-3.5 text-cream/30" aria-hidden />
                  <span className="font-mono text-[10px] tracking-[0.16em] text-cream/35">51.5072° N · 0.1276° W</span>
                </div>
              </div>
              <div className="flex items-center gap-6">
                <div className="hidden text-right sm:block">
                  <div className="label text-cream/30">Chapters</div>
                  <div className="font-mono text-[11px] tracking-[0.14em] text-cream/60">01 — 14</div>
                </div>
                <div className="hidden h-8 w-px bg-cream/15 sm:block" aria-hidden />
                <div className="text-right">
                  <div className="label text-cream/30">Mean radius</div>
                  <div className="font-mono text-[11px] tracking-[0.14em] text-cream/60">6,371 km</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Side rule */}
        <div className="absolute left-6 top-1/2 z-30 hidden -translate-y-1/2 xl:block" aria-hidden>
          <div className="flex flex-col items-center gap-3">
            <span className="h-16 w-px bg-cream/15" />
            <span className={cn('vertical-rl label text-cream/25')}>Earth · 2026</span>
            <span className="h-16 w-px bg-cream/15" />
          </div>
        </div>
      </div>
    </section>
  )
}
