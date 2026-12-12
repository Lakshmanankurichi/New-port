import type { JourneyStage } from '../data/projects'

const COL = 12 // rem per stage column
const ROWS: { key: keyof JourneyStage; label: string; tone: string }[] = [
  { key: 'action', label: 'Actions', tone: '' },
  { key: 'thought', label: 'Thoughts', tone: 'italic text-neutral-600' },
  { key: 'pain', label: 'Pain point', tone: 'bg-red-50 border border-red-100' },
  { key: 'opportunity', label: 'Opportunity', tone: 'bg-amber-50 border border-amber-100' },
  { key: 'solution', label: 'Design solution', tone: 'bg-neutral-900 text-white' },
]
const FACES = ['', '😣', '😕', '😐', '🙂', '😄']

export default function JourneyMap({ stages }: { stages: JourneyStage[] }) {
  const n = stages.length
  const W = n * 100, H = 100
  const pts = stages.map((s, i) => [i * 100 + 50, 90 - (s.emotion - 1) * 20] as const)
  const path = pts.map((p, i) => {
    if (i === 0) return `M${p[0]} ${p[1]}`
    const prev = pts[i - 1], cx = (prev[0] + p[0]) / 2
    return `C${cx} ${prev[1]} ${cx} ${p[1]} ${p[0]} ${p[1]}`
  }).join(' ')

  return (
    <div>
      <p className="text-sm text-neutral-500 mb-3 sm:hidden">Swipe to see every stage →</p>
      <div className="overflow-x-auto -mx-4 px-4 sm:mx-0 sm:px-0 pb-3" tabIndex={0} aria-label="User journey map, scrollable">
        <div className="grid gap-x-3" style={{ gridTemplateColumns: `6.5rem repeat(${n}, minmax(${COL}rem, 1fr))`, minWidth: `${6.5 + n * COL}rem` }}>
          {/* stage header */}
          <div />
          {stages.map((s, i) => (
            <div key={s.stage} className="flex items-center gap-2 pb-3">
              <span className="w-7 h-7 rounded-full bg-neutral-900 text-white text-xs flex items-center justify-center font-semibold">{i + 1}</span>
              <b className="font-semibold text-[15px]">{s.stage}</b>
            </div>
          ))}

          {/* emotion curve */}
          <div className="text-xs font-semibold uppercase tracking-[0.1em] text-neutral-500 pt-6">Emotion</div>
          <div style={{ gridColumn: `span ${n}` }} className="relative h-28 border-y border-neutral-200 my-1">
            <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className="absolute inset-0 w-full h-full" aria-hidden="true">
              <line x1="0" x2={W} y1="50" y2="50" stroke="#e5e5e5" strokeDasharray="2 3" vectorEffect="non-scaling-stroke" />
              <path d={path} fill="none" stroke="#171717" strokeWidth="2" vectorEffect="non-scaling-stroke" />
            </svg>
            {pts.map((p, i) => (
              <span key={i} className="absolute -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white border border-neutral-300 flex items-center justify-center text-base"
                style={{ left: `${(p[0] / W) * 100}%`, top: `${p[1]}%` }} role="img" aria-label={`Emotion ${stages[i].emotion} of 5`}>
                {FACES[stages[i].emotion]}
              </span>
            ))}
          </div>

          {ROWS.map(r => (
            <div key={r.key} className="contents">
              <div className="text-xs font-semibold uppercase tracking-[0.1em] text-neutral-500 pt-4">{r.label}</div>
              {stages.map(s => (
                <div key={s.stage + r.key} className={`mt-2 rounded-xl px-3.5 py-3 text-[14px] leading-snug ${r.tone || 'bg-neutral-50'}`}>
                  {String(s[r.key])}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
      <p className="mt-2 text-xs text-neutral-500">Emotion levels are qualitative, based on the project's stakeholder and workflow findings.</p>
    </div>
  )
}
