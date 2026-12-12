import { useState } from 'react'
import type { Prototype } from '../data/projects'
import { Arrow, Play } from './Icons'

function embedUrl(p: Prototype) {
  if (!p.shareUrl) return ''
  if (p.tool === 'Figma') return `https://www.figma.com/embed?embed_host=share&url=${encodeURIComponent(p.shareUrl)}`
  // Adobe XD: https://xd.adobe.com/view/<id>/  →  https://xd.adobe.com/embed/<id>/
  const m = p.shareUrl.match(/xd\.adobe\.com\/view\/([^/?#]+)/)
  return m ? `https://xd.adobe.com/embed/${m[1]}/` : ''
}

export default function PrototypePlayer({ p, poster, title }: { p: Prototype; poster?: string; title: string }) {
  const [playing, setPlaying] = useState(false)
  const src = embedUrl(p)
  const openUrl = p.shareUrl || p.fallbackUrl || ''
  const phone = p.device === 'phone'

  const frame = phone
    ? 'mx-auto w-[18rem] sm:w-[20rem] aspect-[9/19.5] rounded-[2.75rem] border-[10px] border-neutral-900 bg-neutral-900 shadow-2xl'
    : 'w-full aspect-[16/10] rounded-2xl border border-neutral-200 bg-neutral-100'

  return (
    <div>
      <div className={`relative overflow-hidden ${frame}`}>
        {playing && src ? (
          <iframe src={src} title={`${title} prototype`} allowFullScreen loading="lazy" className={`absolute inset-0 w-full h-full ${phone ? 'rounded-[2rem]' : ''}`} />
        ) : src ? (
          <button type="button" onClick={() => setPlaying(true)} className="group absolute inset-0 w-full h-full" aria-label={`Play ${title} prototype`}>
            {poster
              ? <img src={poster} alt="" className="w-full h-full object-cover" />
              : <span className="absolute inset-0" style={{ background: 'linear-gradient(160deg,#262626,#0a0a0a)' }} />}
            <span className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors" />
            <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-3 text-white">
              <span className="w-16 h-16 rounded-full bg-white text-neutral-900 flex items-center justify-center group-hover:scale-105 transition-transform"><Play className="w-6 h-6 ml-0.5" /></span>
              <span className="text-sm font-medium">Play prototype</span>
            </span>
          </button>
        ) : (
          <a href={openUrl || undefined} target="_blank" rel="noreferrer" className="group absolute inset-0 block" aria-label={`View ${title} prototype`}>
            {poster && <img src={poster} alt="" className="w-full h-full object-cover" />}
            <span className="absolute inset-0 bg-black/35 group-hover:bg-black/45 transition-colors" />
            <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-white text-sm font-medium bg-neutral-900/80 rounded-full px-5 py-2.5 whitespace-nowrap">Preview · opens in a new tab ↗</span>
          </a>
        )}
      </div>
      <div className={`mt-5 flex flex-wrap gap-3 ${phone ? 'justify-center' : ''}`}>
        {src && (
          <button type="button" onClick={() => setPlaying(true)} disabled={playing}
            className="inline-flex items-center gap-2 text-sm font-medium text-white bg-neutral-900 rounded-full px-5 py-2.5 hover:bg-neutral-800 disabled:opacity-40 transition-colors">
            <Play /> {playing ? 'Playing' : 'Play'}
          </button>
        )}
        {openUrl && (
          <a href={openUrl} target="_blank" rel="noreferrer"
            className="inline-flex items-center gap-2 text-sm font-medium text-neutral-900 border border-neutral-300 rounded-full px-5 py-2.5 hover:border-neutral-900 transition-colors">
            {p.shareUrl ? 'Open full prototype' : 'View project on Behance'} <Arrow />
          </a>
        )}
      </div>
      <p className={`mt-3 text-xs text-neutral-500 ${phone ? 'text-center' : ''}`}>{p.tool} prototype{!p.shareUrl && ' · public link coming soon'}</p>
    </div>
  )
}
