import { useEffect, useState } from 'react'
import { PROCESS_STEPS } from '../data/projects'
import { processArt } from './Icons'

/* Real artifacts: drop images into public/assets/process/ named
   <slug>-research.jpg, <slug>-card-sorting.jpg, <slug>-sketching.jpg,
   <slug>-wireframing.jpg, <slug>-ui-design.jpg, <slug>-prototype.jpg
   They replace the line illustration automatically. */
function Step({ slug, step, caption, i }: { slug: string; step: string; caption: string; i: number }) {
  const [hasImg, setHasImg] = useState(false)
  const file = `assets/process/${slug}-${step.toLowerCase().replace(/\s+/g, '-')}.jpg`
  useEffect(() => {
    // Show the real artifact only if it exists; otherwise keep the illustration.
    const img = new Image()
    img.onload = () => setHasImg(true)
    img.src = file
    return () => { img.onload = null }
  }, [file])
  return (
    <li className="reveal">
      <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-neutral-50 border border-neutral-200 flex items-center justify-center">
        {hasImg
          ? <img src={file} alt={`${step} artifact`} className="w-full h-full object-cover" />
          : <div className="w-20 h-20 text-neutral-800" aria-hidden="true">{processArt[step]}</div>}
      </div>
      <p className="mt-3 text-xs text-neutral-400 font-medium">{String(i + 1).padStart(2, '0')}</p>
      <p className="font-semibold">{step}</p>
      <p className="mt-1 text-sm text-neutral-600 leading-snug">{caption}</p>
    </li>
  )
}

export default function ProcessSteps({ slug, captions }: { slug: string; captions: readonly string[] }) {
  return (
    <ol className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-x-4 gap-y-8">
      {PROCESS_STEPS.map((s, i) => <Step key={s} slug={slug} step={s} caption={captions[i]} i={i} />)}
    </ol>
  )
}
