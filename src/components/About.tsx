import { site } from '../data/site'
import SectionLabel from './SectionLabel'

export default function About() {
  return (
    <section id="about" className="scroll-mt-20 max-w-6xl mx-auto px-4 sm:px-10 py-16 sm:py-20 border-t border-neutral-200">
      <div className="grid md:grid-cols-[22rem_1fr] gap-8 md:gap-16 items-center">
        <img src={site.portrait} alt={`Portrait of ${site.name}`} loading="lazy" className="reveal w-full h-[22rem] md:h-[26rem] object-cover rounded-2xl grayscale" />
        <div className="reveal">
          <SectionLabel left="About" />
          <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.08]">{site.aboutTitle}</h2>
          <p className="mt-5 text-base sm:text-lg leading-relaxed text-neutral-700 max-w-xl">{site.about}</p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {site.skills.map(s => <li key={s} className="border border-neutral-200 rounded-full px-3.5 py-1.5 text-[13px]">{s}</li>)}
          </ul>
        </div>
      </div>
    </section>
  )
}
