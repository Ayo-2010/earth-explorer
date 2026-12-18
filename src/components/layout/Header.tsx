import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, ArrowUpRight, ChevronDown, Menu, Search, X } from 'lucide-react'
import { MEGA_MENUS, NAV_ITEMS, type MegaMenu } from '@/data/nav'
import { cn } from '@/lib/utils'
import { useDocumentProgress, useScrollLock } from '@/lib/hooks'
import { Logo } from './Logo'
import { SearchDialog } from './SearchDialog'

function MegaPreview({ variant }: { variant: MegaMenu['preview'] }) {
  return (
    <div className="relative aspect-[4/3] overflow-hidden bg-forest text-cream">
      <svg viewBox="0 0 200 150" className="h-full w-full" aria-hidden>
        <rect width="200" height="150" fill="#102A24" />
        {variant === 'globe' && (
          <>
            <circle cx="100" cy="76" r="46" fill="#16382f" stroke="#D8C19A" strokeOpacity="0.5" />
            <ellipse cx="100" cy="76" rx="46" ry="18" fill="none" stroke="#9DC7D8" strokeOpacity="0.45" />
            <ellipse cx="100" cy="76" rx="18" ry="46" fill="none" stroke="#9DC7D8" strokeOpacity="0.3" />
            <path d="M54 76h92" stroke="#9DC7D8" strokeOpacity="0.3" />
            <path d="M78 40c14 8 28 8 44 0M74 110c16-8 36-8 52 0" fill="none" stroke="#82966A" strokeOpacity="0.6" />
            <circle cx="152" cy="36" r="1.2" fill="#F4F0E7" opacity="0.8" />
            <circle cx="42" cy="30" r="1" fill="#F4F0E7" opacity="0.6" />
            <circle cx="168" cy="112" r="1" fill="#F4F0E7" opacity="0.5" />
          </>
        )}
        {variant === 'soil' && (
          <>
            <rect y="0" width="200" height="42" fill="#2C4A3B" />
            <path d="M0 42h200v22H0z" fill="#2C1E15" />
            <path d="M0 64h200v26H0z" fill="#3F2B1D" />
            <path d="M0 90h200v20H0z" fill="#8A7355" />
            <path d="M0 110h200v40H0z" fill="#6B4327" />
            <path d="M92 42v-28M92 26l-12-10M92 18l13-9" stroke="#82966A" strokeWidth="1.4" fill="none" />
            <path d="M92 42c0 12 6 20 4 32" stroke="#C9B79D" strokeOpacity="0.5" fill="none" />
            <circle cx="132" cy="78" r="1.6" fill="#D8C19A" opacity="0.7" />
            <circle cx="66" cy="102" r="1.2" fill="#D8C19A" opacity="0.5" />
          </>
        )}
        {variant === 'contours' && (
          <>
            <g fill="none" stroke="#D8C19A" strokeOpacity="0.55">
              <path d="M24 120C10 88 34 48 74 40c42-8 76 20 78 52 2 30-28 46-62 44-28-2-58-4-66-16Z" />
              <path d="M40 112c-10-24 8-54 38-60 32-6 58 14 60 40 2 24-22 36-48 34-22-2-44-2-50-14Z" />
              <path d="M56 104c-8-18 6-40 28-44 24-4 42 10 44 28 2 18-16 26-36 24-16-1-32 0-36-8Z" />
              <path d="M72 96c-5-12 4-26 18-29 16-3 28 7 29 19 1 12-11 17-24 16-11-1-21 0-23-6Z" />
            </g>
            <path d="M22 132h156" stroke="#315F79" strokeOpacity="0.6" />
            <circle cx="101" cy="84" r="4" fill="#A66A42" />
          </>
        )}
        {variant === 'layers' && (
          <>
            <circle cx="100" cy="78" r="50" fill="#7A4A2E" />
            <circle cx="100" cy="78" r="50" fill="none" stroke="#F4F0E7" strokeOpacity="0.25" />
            <circle cx="100" cy="78" r="42" fill="#B4643D" />
            <circle cx="100" cy="78" r="30" fill="#E0903F" />
            <circle cx="100" cy="78" r="14" fill="#F4D9A0" />
            <path d="M100 28v100M50 78h100" stroke="#102A24" strokeOpacity="0.3" />
            <path d="M100 78 136 44A50 50 0 0 0 100 28Z" fill="#102A24" opacity="0.85" />
          </>
        )}
        {variant === 'peaks' && (
          <>
            <path d="M0 128 46 62l24 30 18-20 34 56z" fill="#1d3d33" />
            <path d="M0 128 46 62l24 30 18-20 34 56" fill="none" stroke="#D8C19A" strokeOpacity="0.5" />
            <path d="M46 62l-6 14 7-4 5 6 6-6 6 5-6-15z" fill="#F4F0E7" opacity="0.85" />
            <path d="M0 136h200" stroke="#9DC7D8" strokeOpacity="0.4" />
            <path d="M10 118c30-6 60-6 90 0s60 6 90 0" fill="none" stroke="#82966A" strokeOpacity="0.4" />
          </>
        )}
      </svg>
    </div>
  )
}

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [activeMenu, setActiveMenu] = useState<MegaMenu['id'] | null>(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const location = useLocation()
  const progress = useDocumentProgress()
  useScrollLock(mobileOpen)

  useEffect(() => {
    let frame = 0
    const onScroll = () => {
      if (frame) return
      frame = requestAnimationFrame(() => {
        frame = 0
        setScrolled(window.scrollY > 28)
      })
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  useEffect(() => {
    setActiveMenu(null)
    setMobileOpen(false)
    setSearchOpen(false)
  }, [location.pathname, location.hash])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setSearchOpen(true)
      }
      if (e.key === 'Escape') {
        setActiveMenu(null)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const solid = scrolled || activeMenu !== null
  const darkText = solid && !mobileOpen

  return (
    <>
      <div
        className="fixed left-0 top-0 z-[70] h-[2px] bg-soil transition-[width] duration-150 ease-out"
        style={{ width: `${progress * 100}%` }}
        aria-hidden
      />
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-colors duration-500',
          solid
            ? 'border-b border-ink/10 bg-cream/92 text-ink backdrop-blur-md'
            : 'border-b border-transparent text-cream',
          mobileOpen && 'text-cream',
        )}
        onMouseLeave={() => setActiveMenu(null)}
      >
        <div className="shell flex h-[66px] items-center justify-between gap-6 lg:h-[78px]">
          <Logo className={cn('relative z-10 transition-colors', mobileOpen ? 'text-cream' : '')} />

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
            {NAV_ITEMS.map((item) => {
              const menu = item.menu ? MEGA_MENUS.find((m) => m.id === item.menu) : undefined
              const isActive = menu ? activeMenu === menu.id : false
              return (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setActiveMenu(menu ? menu.id : null)}
                >
                  <Link
                    to={item.href}
                    aria-expanded={menu ? isActive : undefined}
                    aria-haspopup={menu ? 'true' : undefined}
                    onFocus={() => setActiveMenu(menu ? menu.id : null)}
                    className={cn(
                      'flex items-center gap-1 rounded px-3 py-2 font-mono text-[10.5px] uppercase tracking-[0.16em] transition-colors',
                      isActive ? (darkText ? 'text-soil' : 'text-sand') : darkText ? 'text-ink/70 hover:text-ink' : 'text-cream/75 hover:text-cream',
                    )}
                  >
                    {item.label}
                    {menu && <ChevronDown className={cn('h-3 w-3 transition-transform', isActive && 'rotate-180')} aria-hidden />}
                  </Link>
                </div>
              )
            })}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search Earth Explorer (Control K)"
              className={cn(
                'flex h-9 w-9 items-center justify-center rounded-full transition-colors',
                darkText ? 'text-ink/60 hover:bg-ink/5 hover:text-ink' : 'text-cream/70 hover:bg-cream/10 hover:text-cream',
              )}
            >
              <Search className="h-4 w-4" />
            </button>
            <span className={cn('hidden h-5 w-px sm:block', darkText ? 'bg-ink/15' : 'bg-cream/20')} aria-hidden />
            <Link
              to="/learning-lab"
              className={cn(
                'btn btn-sm hidden sm:inline-flex',
                darkText ? 'border-forest bg-forest text-cream hover:bg-forest-deep' : 'border-cream/40 text-cream hover:bg-cream hover:text-forest',
              )}
            >
              Explore <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              aria-expanded={mobileOpen}
              className={cn(
                'flex h-9 w-9 items-center justify-center rounded-full transition-colors lg:hidden',
                darkText ? 'text-ink hover:bg-ink/5' : 'text-cream hover:bg-cream/10',
              )}
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>

        <AnimatePresence>
          {activeMenu && !mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-x-0 top-full hidden border-t border-ink/10 bg-cream text-ink shadow-[0_40px_80px_-40px_rgba(16,42,36,0.45)] lg:block"
            >
              {(() => {
                const menu = MEGA_MENUS.find((m) => m.id === activeMenu)
                if (!menu) return null
                return (
                  <div className="shell grid grid-cols-12 gap-10 py-9">
                    <div className="col-span-3">
                      <MegaPreview variant={menu.preview} />
                      <Link
                        to={menu.href}
                        className="mt-4 flex items-center justify-between border-t border-ink/15 pt-3 text-[13px] font-medium"
                      >
                        <span className="label text-soil">{menu.title}</span>
                        <span className="flex items-center gap-1.5">
                          Overview <ArrowRight className="h-3.5 w-3.5" />
                        </span>
                      </Link>
                    </div>
                    <div className="col-span-9 grid grid-cols-2 content-start gap-x-10">
                      {menu.items.map((sub, i) => (
                        <Link
                          key={sub.label}
                          to={sub.href}
                          className="group flex items-start justify-between gap-4 border-b border-ink/10 py-3.5 transition-colors hover:border-ink/30"
                        >
                          <span className="flex gap-3">
                            <span className="mt-1 font-mono text-[9px] text-ink/30">{String(i + 1).padStart(2, '0')}</span>
                            <span>
                              <span className="block text-[14px] font-medium transition-colors group-hover:text-soil">{sub.label}</span>
                              <span className="mt-0.5 block text-[12px] leading-snug text-ink/50">{sub.description}</span>
                            </span>
                          </span>
                          <ArrowUpRight className="mt-1 h-3.5 w-3.5 shrink-0 text-ink/25 transition-colors group-hover:text-soil" aria-hidden />
                        </Link>
                      ))}
                    </div>
                  </div>
                )
              })()}
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-40 overflow-y-auto bg-forest-deep text-cream lg:hidden"
          >
            <div className="grain pointer-events-none absolute inset-0 opacity-30" aria-hidden />
            <div className="shell relative pb-14 pt-24">
              <div className="flex items-center justify-between border-b border-cream/15 pb-3">
                <span className="label text-sand">Navigate the atlas</span>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-2 rounded-full border border-cream/25 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-cream/80"
                  aria-label="Close menu"
                >
                  Close <X className="h-3.5 w-3.5" />
                </button>
              </div>
              <nav className="mt-2" aria-label="Mobile">
                {NAV_ITEMS.map((item) => (
                  <Link
                    key={item.label}
                    to={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="group flex items-baseline justify-between gap-4 border-b border-cream/12 py-3.5"
                  >
                    <span className="font-display text-[34px] leading-none sm:text-[42px]">{item.label}</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-cream/35 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
                  </Link>
                ))}
              </nav>
              <div className="mt-9 grid grid-cols-2 gap-x-6 gap-y-8">
                <div>
                  <div className="label text-sand">Study</div>
                  <ul className="mt-3 space-y-2.5 text-[14px] text-cream/70">
                    <li><Link to="/soil-science#formation" onClick={() => setMobileOpen(false)}>Soil formation</Link></li>
                    <li><Link to="/soil-science#profile" onClick={() => setMobileOpen(false)}>Soil horizons</Link></li>
                    <li><Link to="/topography#contours" onClick={() => setMobileOpen(false)}>Contour maps</Link></li>
                    <li><Link to="/earth#interior" onClick={() => setMobileOpen(false)}>Earth’s interior</Link></li>
                  </ul>
                </div>
                <div>
                  <div className="label text-sand">Reference</div>
                  <ul className="mt-3 space-y-2.5 text-[14px] text-cream/70">
                    <li><Link to="/learning-lab" onClick={() => setMobileOpen(false)}>Learning lab</Link></li>
                    <li><Link to="/glossary" onClick={() => setMobileOpen(false)}>Glossary</Link></li>
                    <li><Link to="/references" onClick={() => setMobileOpen(false)}>References</Link></li>
                    <li><button type="button" className="text-left" onClick={() => { setMobileOpen(false); setSearchOpen(true) }}>Search</button></li>
                  </ul>
                </div>
              </div>
              <p className="mt-10 max-w-xs text-[12px] leading-relaxed text-cream/40">
                An interactive journey from orbit to bedrock. Best experienced with sound off, curiosity on.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <SearchDialog open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  )
}
