import { useReveal } from '../hooks'
import HeroContent from '../components/HeroContent'
import ImageMarquee from '../components/ImageMarquee'
import BottomSection from '../components/BottomSection'
import WorkList from '../components/WorkList'
import SideQuests from '../components/SideQuests'
import About from '../components/About'
import Contact from '../components/Contact'
import Footer from '../components/Footer'

export default function Home() {
  useReveal('home')
  return (
    <main>
      <HeroContent />
      <ImageMarquee />
      <BottomSection />
      <WorkList />
      <SideQuests />
      <About />
      <Contact />
      <Footer />
    </main>
  )
}
