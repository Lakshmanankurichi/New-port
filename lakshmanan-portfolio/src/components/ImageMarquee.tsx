import type { PointerEvent } from 'react'
import { useEffect, useRef } from 'react'
import { projects } from '../data/projects'
import { openProject } from '../router'
import Cover from './Cover'

const SPEED = 0.8 // px per frame

export default function ImageMarquee() {
  const trackRef = useRef<HTMLDivElement>(null)
  const s = useRef({ offset: 0, velocity: 0, dragging: false, startX: 0, startOffset: 0, lastX: 0, lastT: 0, moved: 0 })
  const items = projects.filter(p => p.cover)
  const slides = [...items, ...items]

  useEffect(() => {
    const track = trackRef.current
    if (!track) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let raf = 0
    let visible = true
    const tick = () => {
      const st = s.current
      if (!st.dragging) {
        if (Math.abs(st.velocity) > 0.1) { st.offset += st.velocity; st.velocity *= 0.95 }
        else { st.velocity = 0; if (!reduce) st.offset -= SPEED }
      }
      const half = track.scrollWidth / 2
      if (half > 0) {
        if (st.offset <= -half) st.offset += half
        if (st.offset > 0) st.offset -= half
      }
      track.style.transform = `translate3d(${st.offset}px,0,0)`
      raf = visible ? requestAnimationFrame(tick) : 0
    }
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      if (visible && !raf) raf = requestAnimationFrame(tick)
    })
    io.observe(track)
    raf = requestAnimationFrame(tick)
    return () => { cancelAnimationFrame(raf); io.disconnect() }
  }, [])

  const onDown = (e: PointerEvent<HTMLDivElement>) => {
    const st = s.current
    st.dragging = true; st.velocity = 0; st.moved = 0
    e.currentTarget.setPointerCapture(e.pointerId)
    st.startX = st.lastX = e.clientX; st.startOffset = st.offset; st.lastT = performance.now()
    e.currentTarget.classList.replace('cursor-grab', 'cursor-grabbing')
  }
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const st = s.current
    if (!st.dragging) return
    const now = performance.now(), dt = Math.max(1, now - st.lastT)
    st.velocity = ((e.clientX - st.lastX) / dt) * 16
    st.lastX = e.clientX; st.lastT = now
    st.offset = st.startOffset + (e.clientX - st.startX)
    st.moved = Math.max(st.moved, Math.abs(e.clientX - st.startX))
  }
  const onUp = (e: PointerEvent<HTMLDivElement>) => {
    const st = s.current
    st.dragging = false
    e.currentTarget.classList.replace('cursor-grabbing', 'cursor-grab')
    // A tap (not a drag) opens the case study under the pointer
    if (st.moved < 6) {
      const el = document.elementFromPoint(e.clientX, e.clientY)?.closest('[data-slug]')
      const slug = el?.getAttribute('data-slug')
      if (slug) openProject(slug)
    }
  }

  return (
    <section className="relative py-4 overflow-hidden" aria-label="Selected projects">
      <div className="pointer-events-none absolute top-0 left-0 right-0 h-[80px] sm:h-[100px] z-10">
        <svg viewBox="0 0 1440 100" preserveAspectRatio="none" className="w-full h-full"><path fill="white" d="M0 0H1440V50C1440 50 1200 100 720 100C240 100 0 50 0 50V0Z" /></svg>
      </div>
      <div
        ref={trackRef}
        onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={onUp}
        className="flex w-max gap-3 sm:gap-4 py-4 select-none cursor-grab touch-pan-y"
        style={{ willChange: 'transform' }}
      >
        {slides.map((p, i) => (
          <div key={i} data-slug={p.slug} className="w-80 h-60 sm:w-[36rem] sm:h-[27rem] flex-shrink-0 rounded-2xl overflow-hidden bg-neutral-100">
            <Cover project={p} className="pointer-events-none" />
          </div>
        ))}
      </div>
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-[80px] sm:h-[100px] z-10">
        <svg viewBox="0 0 1440 100" preserveAspectRatio="none" className="w-full h-full"><path fill="white" d="M0 100H1440V50C1440 50 1200 0 720 0C240 0 0 50 0 50V100Z" /></svg>
      </div>
    </section>
  )
}
