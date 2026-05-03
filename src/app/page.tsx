import Navigation from '@/components/Navigation'
import HeroSection from '@/components/HeroSection'
import PhilosophySection from '@/components/PhilosophySection'
import ProjectsSection from '@/components/ProjectsSection'
import EngineeringLab from '@/components/EngineeringLab'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <>
      <Navigation />
      <main>
        <HeroSection />
        <PhilosophySection />
        <ProjectsSection />
        <EngineeringLab />
      </main>
      <Footer />
    </>
  )
}
