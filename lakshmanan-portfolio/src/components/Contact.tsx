import { site } from '../data/site'

const LINK = 'text-neutral-900 font-semibold underline underline-offset-4 decoration-neutral-400 hover:decoration-neutral-900 transition-colors'

export default function Contact() {
  const c = site.contact
  const links = [
    c.email && { label: 'Email', href: `mailto:${c.email}` },
    c.linkedin && { label: 'LinkedIn', href: c.linkedin },
    c.behance && { label: 'Behance', href: c.behance },
    c.resume && { label: 'Résumé', href: c.resume },
  ].filter(Boolean) as { label: string; href: string }[]

  return (
    <section id="contact" className="scroll-mt-20 max-w-6xl mx-auto px-4 sm:px-10 py-20 sm:py-24 border-t border-neutral-200 text-center">
      <h2 className="reveal text-3xl sm:text-5xl font-semibold tracking-tight">Let's build something clear.</h2>
      {links.length > 0 ? (
        <div className="mt-8 flex flex-wrap justify-center gap-x-8 gap-y-4">
          {links.map(l => <a key={l.label} href={l.href} target={l.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className={LINK}>{l.label}</a>)}
        </div>
      ) : (
        <p className="mt-6 text-neutral-500">Add your email, LinkedIn, Behance and résumé in <code>src/data/site.ts</code>.</p>
      )}
    </section>
  )
}
