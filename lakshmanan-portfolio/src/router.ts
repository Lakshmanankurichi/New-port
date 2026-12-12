import { useEffect, useState } from 'react'

/* Hash routing (#/ and #/work/slug) works on any static host with no server setup. */
export function getRoute() {
  const h = window.location.hash.replace(/^#/, '') || '/'
  return h.startsWith('/') ? h : '/'
}

export function useRoute() {
  const [route, setRoute] = useState(getRoute())
  useEffect(() => {
    const on = () => setRoute(getRoute())
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])
  return route
}

/** Go to the home page and scroll to a section id. */
export function goToSection(id: string) {
  const scroll = () => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  if (getRoute() !== '/') {
    window.location.hash = '#/'
    setTimeout(scroll, 120)
  } else scroll()
}

export function openProject(slug: string) {
  window.location.hash = `#/work/${slug}`
}
