import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

const TITLES: Record<string, string> = {
  '/': 'Earth Explorer — From the Surface to Its Deepest Layers',
  '/earth': 'Planet Earth — Earth Explorer',
  '/soil-science': 'Soil Science — Earth Explorer',
  '/topography': 'Topography — Earth Explorer',
  '/landforms': 'Landforms — Earth Explorer',
  '/learning-lab': 'Learning Lab — Earth Explorer',
  '/glossary': 'Glossary — Earth Explorer',
  '/references': 'References & Sources — Earth Explorer',
}

/** Scroll instantly, overriding `html { scroll-behavior: smooth }` for a moment. */
function jumpToElement(el: HTMLElement | null) {
  const root = document.documentElement
  const prev = root.style.scrollBehavior
  root.style.scrollBehavior = 'auto'
  if (el) el.scrollIntoView({ block: 'start' })
  root.style.scrollBehavior = prev
}

function jumpToTop() {
  const root = document.documentElement
  const prev = root.style.scrollBehavior
  root.style.scrollBehavior = 'auto'
  window.scrollTo(0, 0)
  root.style.scrollBehavior = prev
}

/**
 * React Router keeps the scroll position between navigations and does not scroll to
 * hashes. This manager restores the expected behaviour: new route → top of page;
 * hash → the matching element (after layout, then once more after paint).
 */
export function ScrollManager() {
  const { pathname, hash, key } = useLocation()

  useEffect(() => {
    document.title = TITLES[pathname] ?? 'Page not found — Earth Explorer'
  }, [pathname])

  useEffect(() => {
    let raf1 = 0
    let raf2 = 0
    let timer = 0

    const scrollToHash = () => {
      if (!hash) {
        jumpToTop()
        return
      }
      const id = decodeURIComponent(hash.slice(1))
      const el = document.getElementById(id)
      if (el) jumpToElement(el)
      else jumpToTop()
    }

    if (hash) {
      raf1 = requestAnimationFrame(() => {
        scrollToHash()
        raf2 = requestAnimationFrame(() => {
          const id = decodeURIComponent(hash.slice(1))
          jumpToElement(document.getElementById(id))
        })
        // Late layout (web fonts, lazily sized sections) can shift the target.
        timer = window.setTimeout(() => {
          const id = decodeURIComponent(hash.slice(1))
          const el = document.getElementById(id)
          if (el && Math.abs(el.getBoundingClientRect().top - 84) > 240) jumpToElement(el)
        }, 420)
      })
    } else {
      raf1 = requestAnimationFrame(() => jumpToTop())
    }

    return () => {
      cancelAnimationFrame(raf1)
      cancelAnimationFrame(raf2)
      window.clearTimeout(timer)
    }
  }, [pathname, hash, key])

  return null
}
