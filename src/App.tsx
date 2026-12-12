import { useEffect } from 'react'
import { useRoute } from './router'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import CaseStudy from './pages/CaseStudy'
import { projects } from './data/projects'

export default function App() {
  const route = useRoute()
  const slug = route.startsWith('/work/') ? route.slice(6) : null
  const project = slug ? projects.find(p => p.slug === slug) : null

  useEffect(() => {
    window.scrollTo(0, 0)
    document.title = project ? `${project.short} · Lakshmanan` : 'Lakshmanan · Product Designer'
  }, [route, project])

  return (
    <div className="min-h-screen bg-white overflow-hidden">
      <Navbar />
      {project ? <CaseStudy key={project.slug} project={project} /> : <Home />}
    </div>
  )
}
