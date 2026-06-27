import { useEffect } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

// Components
import { useState } from 'react'
import Loader from './components/Loader'
import ScrollProgress from './components/ScrollProgress'
import BackToTop from './components/BackToTop'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Forest from './components/Forest'
import Ocean from './components/Ocean'
import Mountains from './components/Mountains'
import FutureCity from './components/FutureCity'
import Space from './components/Space'
import DigitalUniverse from './components/DigitalUniverse'
import CTA from './components/CTA'
import Footer from './components/Footer'

gsap.registerPlugin(ScrollTrigger)

function App() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Initialize Lenis for smooth scrolling
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      direction: 'vertical',
      gestureDirection: 'vertical',
      smooth: true,
      mouseMultiplier: 1,
      smoothTouch: false,
      touchMultiplier: 2,
      infinite: false,
    })

    function raf(time) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }

    requestAnimationFrame(raf)

    // Connect GSAP ScrollTrigger with Lenis
    lenis.on('scroll', ScrollTrigger.update)
    gsap.ticker.add((time) => {
      lenis.raf(time * 1000)
    })
    gsap.ticker.lagSmoothing(0)

    return () => {
      lenis.destroy()
      gsap.ticker.remove(lenis.raf)
    }
  }, [])

  return (
    <div className="relative w-full bg-[#050816] text-white min-h-screen overflow-hidden">
      {loading && <Loader onComplete={() => setLoading(false)} />}
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <Forest />
        <Ocean />
        <Mountains />
        <FutureCity />
        <Space />
        <DigitalUniverse />
        <CTA />
      </main>
      <Footer />
      <BackToTop />
    </div>
  )
}

export default App
