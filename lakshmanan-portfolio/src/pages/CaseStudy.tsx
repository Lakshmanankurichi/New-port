import type { ReactNode } from 'react'
import type { Project } from '../data/projects'
import { projects } from '../data/projects'
import { useReveal } from '../hooks'
import Cover from '../components/Cover'
import PersonaCard from '../components/PersonaCard'
import JourneyMap from '../components/JourneyMap'
import ProcessSteps from '../components/ProcessSteps'
import BeforeAfterSlider from '../components/BeforeAfterSlider'
import PrototypePlayer from '../components/PrototypePlayer'
import Contact from '../components/Contact'
import Footer from '../components/Footer'
import { Arrow } from '../components/Icons'

function Section({ n, label, title, children, wide = false }: { n: number; label: string; title: string; children: ReactNode; wide?: boolean }) {
  return (
    <section className="reveal max-w-6xl mx-auto px-4 sm:px-10 py-14 sm:py-20 border-t border-neutral-200">
      <div className={wide ? '' : 'grid lg:grid-cols-[16rem_1fr] gap-6 lg:gap-12'}>
        <div className={wide ? 'mb-8 sm:mb-10' : ''}>
          <p className="text-xs tracking-[0.14em] uppercase text-neutral-500">{String(n).padStart(2, '0')} · {label}</p>
          <h2 className="mt-3 text-2xl sm:text-4xl font-semibold tracking-tight leading-[1.1] max-w-2xl">{title}</h2>
        </div>
        <div>{children}</div>
      </div>
    </section>
  )
}

const P = 'text-base sm:text-lg leading-relaxed text-neutral-700 max-w-2xl'

export default function CaseStudy({ project: p }: { project: Project }) {
  useReveal(p.slug)
  const idx = projects.findIndex(x => x.slug === p.slug)
  const next = projects[(idx + 1) % projects.length]
  let n = 0
  const sec = () => ++n

  return (
    <main>
      {/* Hero */}
      <header className="pt-28 sm:pt-36 max-w-6xl mx-auto px-4 sm:px-10">
        <a href="#/" className="text-sm text-neutral-500 hover:text-neutral-900">← All work</a>
        <p className="mt-8 text-xs tracking-[0.14em] uppercase text-neutral-500">{String(idx + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')} · {p.short}</p>
        <h1 className="mt-3 text-4xl sm:text-6xl md:text-7xl font-semibold tracking-tight leading-[1.04] max-w-4xl">{p.title}</h1>
        <p className="mt-5 text-lg sm:text-xl text-neutral-700 max-w-2xl leading-relaxed">{p.tagline}</p>
        <dl className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-6 border-t border-neutral-200 pt-6">
          {([['Role', p.meta.role], ['Platform', p.meta.platform], ['Domain', p.meta.domain], ['Tools', p.meta.tools]] as const).map(([k, v]) => (
            <div key={k}><dt className="text-xs uppercase tracking-[0.12em] text-neutral-500">{k}</dt><dd className="mt-1.5 text-[15px] font-medium">{v}</dd></div>
          ))}
        </dl>
      </header>
      <div className="max-w-6xl mx-auto px-4 sm:px-10 mt-10 sm:mt-14 mb-6">
        <div className="rounded-3xl overflow-hidden bg-neutral-100 aspect-[16/10] sm:aspect-[16/8]"><Cover project={p} /></div>
      </div>

      <Section n={sec()} label="Overview" title="The product"><p className={P}>{p.overview}</p></Section>

      <Section n={sec()} label="Problem" title="What wasn't working">
        <p className={P}><b className="text-neutral-900 font-semibold">{p.problem}</b></p>
        <ul className="mt-6 grid sm:grid-cols-3 gap-3">
          {p.challenges.map(c => <li key={c} className="rounded-2xl bg-neutral-50 border border-neutral-200 p-4 text-[15px] leading-snug">{c}</li>)}
        </ul>
      </Section>

      <Section n={sec()} label="Research & insights" title="What we learned">
        <ul className="flex flex-wrap gap-2">{p.methods.map(m => <li key={m} className="text-[13px] border border-neutral-300 rounded-full px-3 py-1">{m}</li>)}</ul>
        <ol className="mt-6 grid md:grid-cols-3 gap-4">
          {p.insights.map((it, i) => (
            <li key={it.title} className="rounded-2xl border border-neutral-200 p-5">
              <span className="text-xs text-neutral-400 font-medium">Insight {i + 1}</span>
              <p className="mt-2 font-semibold text-lg leading-snug">{it.title}</p>
              <p className="mt-2 text-[15px] text-neutral-600 leading-relaxed">{it.body}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section n={sec()} label="User persona" title="Who we designed for" wide><PersonaCard persona={p.persona} /></Section>

      <Section n={sec()} label="User journey" title="From first step to resolution" wide><JourneyMap stages={p.journey} /></Section>

      <Section n={sec()} label="Design process" title="How the work moved" wide><ProcessSteps slug={p.slug} captions={p.process} /></Section>

      <Section n={sec()} label="Key decisions" title="What changed, and why">
        <ol className="space-y-4">
          {p.decisions.map((d, i) => (
            <li key={d.title} className="rounded-2xl border border-neutral-200 p-5 sm:p-6">
              <p className="font-semibold text-lg"><span className="text-neutral-400 mr-2">{i + 1}.</span>{d.title}</p>
              <div className="mt-4 grid sm:grid-cols-[1fr_auto_1fr] gap-3 items-center">
                <p className="rounded-xl bg-neutral-50 p-4 text-[15px] text-neutral-600"><span className="block text-xs uppercase tracking-[0.12em] text-neutral-400 mb-1">Before</span>{d.before}</p>
                <Arrow className="w-5 h-5 text-neutral-400 hidden sm:block" />
                <p className="rounded-xl bg-neutral-900 text-white p-4 text-[15px]"><span className="block text-xs uppercase tracking-[0.12em] text-neutral-400 mb-1">After</span>{d.after}</p>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      {(p.gallery.length > 0 || p.sliders) && (
        <Section n={sec()} label="Final design" title="The experience" wide>
          <div className="space-y-10">
            {p.gallery.map(g => (
              <figure key={g.src}>
                <img src={g.src} alt={g.caption} loading="lazy" className="w-full rounded-2xl border border-neutral-200" />
                <figcaption className="mt-3 text-sm text-neutral-600">{g.caption}</figcaption>
              </figure>
            ))}
            {p.sliders?.map(s => <BeforeAfterSlider key={s.title} s={s} />)}
          </div>
        </Section>
      )}

      {p.prototype && (
        <Section n={sec()} label="Prototype" title={p.prototype.device === 'phone' ? 'Try it on the phone' : 'Click through the flows'} wide>
          <PrototypePlayer p={p.prototype} poster={p.cover || undefined} title={p.short} />
        </Section>
      )}

      <Section n={sec()} label="Impact & learnings" title="What it achieved">
        <ul className="grid sm:grid-cols-3 gap-4">
          {p.impact.map(m => (
            <li key={m.label} className="rounded-2xl bg-neutral-50 border border-neutral-200 p-5">
              <p className="text-3xl font-semibold tracking-tight">{m.value}</p>
              <p className="mt-2 text-[15px] text-neutral-600 leading-snug">{m.label}</p>
            </li>
          ))}
        </ul>
        <p className={`${P} mt-8`}><b className="text-neutral-900 font-semibold">Reflection.</b> {p.reflection}</p>
        {p.behance && <a href={p.behance} target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center gap-2 font-semibold underline underline-offset-4 decoration-neutral-400 hover:decoration-neutral-900">Full project on Behance <Arrow /></a>}
      </Section>

      {/* Next project */}
      <a href={`#/work/${next.slug}`} className="group block max-w-6xl mx-auto px-4 sm:px-10 py-14 sm:py-20 border-t border-neutral-200">
        <p className="text-xs tracking-[0.14em] uppercase text-neutral-500">Next project</p>
        <div className="mt-4 grid md:grid-cols-[1fr_22rem] gap-6 items-center">
          <p className="text-3xl sm:text-5xl font-semibold tracking-tight group-hover:text-neutral-500 transition-colors">{next.title} →</p>
          <div className="h-48 rounded-2xl overflow-hidden bg-neutral-100"><Cover project={next} className="group-hover:scale-[1.04] transition-transform duration-700" /></div>
        </div>
      </a>
      <Contact />
      <Footer />
    </main>
  )
}
