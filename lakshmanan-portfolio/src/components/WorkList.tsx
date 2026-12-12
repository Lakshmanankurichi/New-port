import { projects } from '../data/projects'
import Cover from './Cover'
import SectionLabel from './SectionLabel'

export default function WorkList() {
  return (
    <section id="work" className="scroll-mt-20 max-w-6xl mx-auto px-4 sm:px-10 py-16 sm:py-20 border-t border-neutral-200">
      <SectionLabel left="Selected work" right={String(projects.length).padStart(2, '0')} />
      <ul>
        {projects.map((p, i) => (
          <li key={p.slug} className="reveal border-t border-neutral-200 first:border-t-0">
            <a href={`#/work/${p.slug}`}
              className="group grid grid-cols-1 sm:grid-cols-[3rem_1fr_16rem_14rem] gap-3 sm:gap-6 items-center py-6 sm:py-7">
              <span className="hidden sm:block text-sm text-neutral-400">{String(i + 1).padStart(2, '0')}</span>
              <span className="order-2 sm:order-none text-xl sm:text-2xl font-semibold tracking-tight text-neutral-900 group-hover:text-neutral-500 transition-colors">
                {p.title}{!p.title.includes(p.short) && <span className="text-neutral-400 font-medium"> · {p.short}</span>}
              </span>
              <span className="order-3 sm:order-none text-[15px] text-neutral-600 leading-relaxed">{p.tagline}</span>
              <span className="order-1 sm:order-none block w-full h-48 sm:h-32 rounded-xl overflow-hidden bg-neutral-100">
                <span className="block w-full h-full transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"><Cover project={p} /></span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
