import type { ReactNode } from 'react'
import type { Persona } from '../data/projects'
import { Alert, Device, Pin, Spark, Target } from './Icons'

function Block({ icon, label, items }: { icon: ReactNode; label: string; items: string[] }) {
  return (
    <div>
      <div className="flex items-center gap-2 text-neutral-900">{icon}<b className="text-sm font-semibold uppercase tracking-[0.1em]">{label}</b></div>
      <ul className="mt-3 space-y-2">
        {items.map(t => <li key={t} className="text-[15px] leading-snug text-neutral-700 pl-4 relative before:absolute before:left-0 before:top-[0.6em] before:w-1.5 before:h-1.5 before:rounded-full before:bg-neutral-300">{t}</li>)}
      </ul>
    </div>
  )
}

export default function PersonaCard({ persona }: { persona: Persona }) {
  const initials = persona.name.slice(0, 1)
  return (
    <div className="rounded-3xl border border-neutral-200 overflow-hidden grid lg:grid-cols-[20rem_1fr]">
      <div className="bg-neutral-50 p-6 sm:p-8 flex flex-col gap-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-neutral-900 text-white flex items-center justify-center text-2xl font-semibold" aria-hidden="true">{initials}</div>
          <div>
            <p className="text-xl font-semibold">{persona.name}</p>
            <p className="text-sm text-neutral-600">{persona.role}</p>
          </div>
        </div>
        <blockquote className="text-lg leading-snug font-medium">“{persona.quote}”</blockquote>
        <div>
          <div className="flex items-center gap-2"><Device /><b className="text-sm font-semibold uppercase tracking-[0.1em]">Tools & devices</b></div>
          <ul className="mt-3 flex flex-wrap gap-2">{persona.tools.map(t => <li key={t} className="text-[13px] bg-white border border-neutral-200 rounded-full px-3 py-1">{t}</li>)}</ul>
        </div>
        <div>
          <div className="flex items-center gap-2"><Pin /><b className="text-sm font-semibold uppercase tracking-[0.1em]">Context of use</b></div>
          <ul className="mt-3 space-y-1.5">{persona.context.map(t => <li key={t} className="text-[15px] text-neutral-700">{t}</li>)}</ul>
        </div>
        <p className="mt-auto text-xs text-neutral-500">Proto-persona based on real project roles.</p>
      </div>
      <div className="p-6 sm:p-8 grid sm:grid-cols-3 gap-8">
        <Block icon={<Target />} label="Goals" items={persona.goals} />
        <Block icon={<Alert />} label="Pain points" items={persona.pains} />
        <Block icon={<Spark />} label="Needs" items={persona.needs} />
      </div>
    </div>
  )
}
