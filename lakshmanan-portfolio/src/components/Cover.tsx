import type { Project } from '../data/projects'

/** Project image, or a clean typographic panel when no cover exists yet. */
export default function Cover({ project, className = '' }: { project: Project; className?: string }) {
  if (project.cover) {
    return <img src={project.cover} alt={`${project.short} cover`} loading="lazy" draggable={false} className={`w-full h-full object-cover ${className}`} />
  }
  return (
    <div className={`w-full h-full flex flex-col justify-between p-6 text-white ${className}`} style={{ background: `linear-gradient(150deg, ${project.accent}, #171717 75%)` }}>
      <span className="text-xs uppercase tracking-[0.18em] opacity-80">Mobile app</span>
      <span className="text-3xl sm:text-4xl font-semibold tracking-tight">{project.short}</span>
    </div>
  )
}
