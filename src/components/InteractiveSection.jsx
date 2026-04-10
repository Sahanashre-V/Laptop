import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const InteractiveSection = () => {
  const sectionRef = useRef(null)
  const imageRef = useRef(null)
  const contentRef = useRef(null)

  useEffect(() => {
    const section = sectionRef.current
    const image = imageRef.current
    const content = contentRef.current

    gsap.fromTo(
      image,
      { scale: 1.2, opacity: 0 },
      {
        scale: 1,
        opacity: 1,
        scrollTrigger: {
          trigger: section,
          start: 'top center',
          end: 'center center',
          scrub: 1,
        },
      }
    )

    gsap.fromTo(
      content,
      { y: 100, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        scrollTrigger: {
          trigger: section,
          start: 'top 60%',
          end: 'top 20%',
          scrub: 1,
        },
      }
    )
  }, [])

  return (
    <section
      ref={sectionRef}
      className="py-24 min-h-screen flex items-center relative overflow-hidden"
    >
      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div ref={contentRef} className="z-10">
          <span className="text-accent font-bold tracking-widest uppercase text-sm mb-4 inline-block">
            Internal Masterpiece
          </span>
          <h2 className="text-4xl md:text-6xl font-display font-bold mb-8">
            Beauty is <span className="text-gradient">Internal.</span>
          </h2>
          <p className="text-white/60 text-lg leading-relaxed mb-8 max-w-lg">
            Peel back the layers and witness the engineering marvel that makes NovaCore the fastest laptop on the planet. From the titanium chassis to the custom-designed silicon.
          </p>
          
          <div className="space-y-6">
            <div className="flex gap-4 items-center p-4 rounded-2xl glass border-white/5">
              <div className="w-2 h-2 rounded-full bg-accent" />
              <span className="font-medium">Carbon-Fiber Nano Tubes</span>
            </div>
            <div className="flex gap-4 items-center p-4 rounded-2xl glass border-white/5">
              <div className="w-2 h-2 rounded-full bg-accent" />
              <span className="font-medium">Cryogenic Liquid Cooling</span>
            </div>
          </div>
        </div>

        <div className="relative">
          <div
            ref={imageRef}
            className="relative z-10 p-4"
          >
            <img
              src="/images/internals.png"
              alt="NovaCore Internals"
              className="w-full h-auto drop-shadow-[0_0_50px_rgba(109,40,217,0.2)]"
            />
          </div>
          
          {/* Parallax Background Glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-accent/5 blur-[150px] -z-10 rounded-full animate-pulse-slow" />
        </div>
      </div>
    </section>
  )
}

export default InteractiveSection
