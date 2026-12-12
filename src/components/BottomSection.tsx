import { site } from '../data/site'
import { bookHref } from './BookLink'
import { goToSection } from '../router'

const LINK = 'text-neutral-900 font-semibold underline underline-offset-4 decoration-neutral-400 hover:decoration-neutral-900 transition-colors'

export default function BottomSection() {
  const href = bookHref()
  return (
    <section className="text-center px-4 sm:px-6 pt-2 pb-12 sm:pb-16 max-w-2xl mx-auto">
      <p className="text-base sm:text-lg md:text-xl text-neutral-900 leading-relaxed">{site.intro}</p>
      <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8">
        <a href={href || '#contact'} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer"
          onClick={e => { if (!href) { e.preventDefault(); goToSection('contact') } }} className={LINK}>Book a call</a>
        <a href="#work" onClick={e => { e.preventDefault(); goToSection('work') }} className={LINK}>See Case Studies</a>
      </div>
    </section>
  )
}
