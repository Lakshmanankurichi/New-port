/* ───────────────────────── EDIT HERE ─────────────────────────
   Your personal details. Leave a value as '' to hide that link.  */
export const site = {
  name: 'Lakshmanan',
  title: 'Product Designer',
  subhead: 'Making complex enterprise work feel simple to use.',
  intro:
    'I design enterprise platforms, accessible systems and working prototypes, from first research to final screen. No templates, no shortcuts.',
  aboutTitle: 'Senior Product Designer in Chennai.',
  about:
    'I simplify complex enterprise workflows through research, interaction design, accessibility and working prototypes, in close collaboration with product and engineering. Lately I use AI to move faster from idea to something people can actually click.',
  skills: ['Enterprise UX', 'Accessibility', 'Design Systems', 'Geospatial', 'Prototyping', 'AI-assisted Builds', 'Figma', 'Adobe XD'],
  portrait: 'assets/portrait.jpg',
  contact: {
    email: '',        // e.g. 'you@email.com'  (also powers "Book a call")
    calendar: '',     // optional Calendly link; overrides email for "Book a call"
    linkedin: '',     // e.g. 'https://www.linkedin.com/in/...'
    behance: '',      // e.g. 'https://www.behance.net/...'
    resume: '',       // e.g. 'assets/Lakshmanan-Resume.pdf'
  },
}

export type SideQuest = { title: string; line: string; image: string; url: string }

export const sideQuests: SideQuest[] = [
  { title: 'Chennai Metro', line: "Your city's metro, explored in 3D.", image: 'assets/side-quests/chennai-metro.jpg', url: '' },
  { title: 'Slice Theory', line: 'Build your dream cake, layer by layer.', image: 'assets/side-quests/slice-theory.jpg', url: '' },
  { title: 'Tesla Game', line: 'Drive a Roadster in your browser.', image: 'assets/side-quests/tesla-game.jpg', url: '' },
  { title: 'Other Eyes', line: 'See the world through another lens.', image: 'assets/side-quests/other-eyes.jpg', url: '' },
  { title: 'Gravity Sketch', line: 'Draw with physics and motion.', image: 'assets/side-quests/gravity-sketch.jpg', url: '' },
  { title: 'Job Tracker', line: 'Every job application, organised in one place.', image: 'assets/side-quests/job-tracker.jpg', url: '' },
]
