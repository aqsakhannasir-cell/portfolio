import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import Services from './components/Services'
import Projects from './components/Projects'
import TechStack from './components/TechStack'
import Contact from './components/Contact'

function App() {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(0,245,160,0.12),_transparent_30%),linear-gradient(135deg,_#020205_0%,_#030014_100%)] text-slate-100">
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 pt-24 sm:px-6 lg:px-8">
        <HeroSection />
        <Services />
        <Projects />
        <TechStack />
        <Contact />
      </main>
    </div>
  )
}

export default App
