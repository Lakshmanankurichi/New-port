import { useState } from 'react'
import type { Slider } from '../data/projects'

/** Drag or use arrow keys to compare. Hides itself until both images exist. */
export default function BeforeAfterSlider({ s }: { s: Slider }) {
  const [pos, setPos] = useState(50)
  const [ok, setOk] = useState({ before: false, after: false })
  const [failed, setFailed] = useState(false)
  if (failed) return null
  const ready = ok.before && ok.after
  return (
    <figure className={ready ? '' : 'hidden'}>
      <div className="relative rounded-2xl overflow-hidden border border-neutral-200 select-none bg-neutral-100">
        <img src={s.after} alt={`${s.title} after`} className="block w-full" draggable={false}
          onLoad={() => setOk(o => ({ ...o, after: true }))} onError={() => setFailed(true)} />
        <img src={s.before} alt={`${s.title} before`} draggable={false}
          className="absolute inset-0 w-full h-full object-cover"
          style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
          onLoad={() => setOk(o => ({ ...o, before: true }))} onError={() => setFailed(true)} />
        <div className="absolute top-0 bottom-0 w-[2px] bg-white shadow" style={{ left: `${pos}%` }} aria-hidden="true">
          <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white shadow-lg flex items-center justify-center text-neutral-900 text-sm">⇆</span>
        </div>
        <span className="absolute top-3 left-3 text-xs font-medium bg-white/90 rounded-full px-3 py-1">{s.beforeLabel}</span>
        <span className="absolute top-3 right-3 text-xs font-medium bg-neutral-900 text-white rounded-full px-3 py-1">{s.afterLabel}</span>
        <input type="range" min={0} max={100} value={pos} onChange={e => setPos(Number(e.target.value))}
          aria-label={`Compare ${s.title} before and after`}
          className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize" />
      </div>
      <figcaption className="mt-3 text-sm text-neutral-600"><b className="text-neutral-900">{s.title}.</b> {s.caption}</figcaption>
    </figure>
  )
}
