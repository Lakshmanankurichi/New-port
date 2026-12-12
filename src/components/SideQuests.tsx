import { sideQuests } from '../data/site'
import SectionLabel from './SectionLabel'

export default function SideQuests() {
  return (
    <section id="side-quests" className="scroll-mt-20 max-w-6xl mx-auto px-4 sm:px-10 py-16 sm:py-20 border-t border-neutral-200">
      <SectionLabel left="Side quests" right="Built with AI" />
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        {sideQuests.map(q => {
          const body = (
            <>
              <span className="block aspect-[16/10] rounded-2xl overflow-hidden border border-neutral-200 bg-neutral-100">
                <img src={q.image} alt={q.title} loading="lazy" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
              </span>
              <span className="mt-3 flex items-center justify-between gap-2">
                <b className="text-sm sm:text-[17px] font-semibold">{q.title}</b>
                {q.url && <span className="text-xs text-neutral-500 group-hover:text-neutral-900">Try it ↗</span>}
              </span>
              <span className="hidden sm:block mt-1 text-sm text-neutral-600">{q.line}</span>
            </>
          )
          return q.url
            ? <a key={q.title} href={q.url} target="_blank" rel="noreferrer" className="reveal group block">{body}</a>
            : <div key={q.title} className="reveal group">{body}</div>
        })}
      </div>
    </section>
  )
}
