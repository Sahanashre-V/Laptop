import React, { useEffect } from 'react'
import Lenis from '@studio-freight/lenis'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Showcase from './components/Showcase'
import Features from './components/Features'
import InteractiveSection from './components/InteractiveSection'
import Performance from './components/Performance'
import Gallery from './components/Gallery'
import Testimonials from './components/Testimonials'
import CTA from './components/CTA'
import Footer from './components/Footer'

function App() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })

    function raf(time) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }

    requestAnimationFrame(raf)

    return () => {
      lenis.destroy()
    }
  }, [])

  return (
    <main className="bg-primary text-white selection:bg-accent selection:text-white min-h-screen">
      <div className="fixed inset-0 bg-mesh -z-10 pointer-events-none" />
      <Navbar />
      <Hero />
      <Showcase />
      <Features />
      <InteractiveSection />
      <Performance />
      <Gallery />
      <Testimonials />
      <CTA />
      <Footer />
    </main>
  )
}

export default App
