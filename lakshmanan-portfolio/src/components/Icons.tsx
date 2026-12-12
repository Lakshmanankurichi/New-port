import type { ReactNode } from 'react'
/* Small line icons (24px, 1.6 stroke) used across case studies. */
type P = { className?: string }
const base = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, viewBox: '0 0 24 24' }
export const Target = ({ className = 'w-5 h-5' }: P) => <svg {...base} className={className}><circle cx="12" cy="12" r="8" /><circle cx="12" cy="12" r="4" /><circle cx="12" cy="12" r="0.5" /></svg>
export const Alert = ({ className = 'w-5 h-5' }: P) => <svg {...base} className={className}><path d="M12 3 2.5 20h19Z" /><path d="M12 10v4M12 17v.01" /></svg>
export const Spark = ({ className = 'w-5 h-5' }: P) => <svg {...base} className={className}><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6" /></svg>
export const Device = ({ className = 'w-5 h-5' }: P) => <svg {...base} className={className}><rect x="6" y="2.5" width="12" height="19" rx="2.5" /><path d="M11 18.5h2" /></svg>
export const Pin = ({ className = 'w-5 h-5' }: P) => <svg {...base} className={className}><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z" /><circle cx="12" cy="9.5" r="2.5" /></svg>
export const Arrow = ({ className = 'w-4 h-4' }: P) => <svg {...base} className={className}><path d="M5 12h14M13 6l6 6-6 6" /></svg>
export const Play = ({ className = 'w-4 h-4' }: P) => <svg viewBox="0 0 24 24" fill="currentColor" className={className}><path d="M7 4.5v15l13-7.5Z" /></svg>

/* Process illustrations: simple line drawings shown until real artifacts are added. */
export const processArt: Record<string, ReactNode> = {
  'Research': <svg {...base} strokeWidth={1.2} className="w-full h-full"><circle cx="9" cy="9" r="3" /><path d="M4 18c.8-3 2.8-4.5 5-4.5s4.2 1.5 5 4.5" /><rect x="14" y="5" width="6.5" height="5" rx="1.5" /><path d="M15.5 10l-.5 2 2-2" /></svg>,
  'Card Sorting': <svg {...base} strokeWidth={1.2} className="w-full h-full"><rect x="3" y="4" width="5" height="4" rx=".8" /><rect x="3" y="10" width="5" height="4" rx=".8" /><rect x="10" y="4" width="5" height="4" rx=".8" /><rect x="10" y="10" width="5" height="4" rx=".8" /><rect x="10" y="16" width="5" height="4" rx=".8" /><rect x="17" y="4" width="4" height="4" rx=".8" /></svg>,
  'Sketching': <svg {...base} strokeWidth={1.2} className="w-full h-full"><rect x="3" y="4" width="13" height="16" rx="1.5" /><path d="M6 9c1.5-1 3 1 4.5 0M6 13h6M6 16h4" /><path d="m15 17 5.5-9.5 1.5.9L16.5 18l-1.8.6Z" /></svg>,
  'Wireframing': <svg {...base} strokeWidth={1.2} className="w-full h-full"><rect x="3" y="4" width="18" height="16" rx="1.5" /><path d="M3 8h18M7 11h4v6H7zM13 11h5M13 14h5M13 17h3" /></svg>,
  'UI Design': <svg {...base} strokeWidth={1.2} className="w-full h-full"><rect x="3" y="4" width="18" height="16" rx="1.5" /><circle cx="8" cy="10" r="2" /><path d="M12 9h6M12 12h4M6 15h12M6 17.5h8" /></svg>,
  'Prototype': <svg {...base} strokeWidth={1.2} className="w-full h-full"><rect x="2.5" y="6" width="9" height="12" rx="1.5" /><rect x="14" y="6" width="7.5" height="12" rx="1.5" /><path d="M11.5 12h2.5M12.8 10.8 14 12l-1.2 1.2" /></svg>,
}
