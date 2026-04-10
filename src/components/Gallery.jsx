import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const Gallery = () => {
  const scrollRef = useRef(null)
  const triggerRef = useRef(null)

  useEffect(() => {
    const pin = gsap.fromTo(
      scrollRef.current,
      {
        translateX: 0,
      },
      {
        translateX: '-150vw',
        ease: 'none',
        duration: 1,
        scrollTrigger: {
          trigger: triggerRef.current,
          start: 'top top',
          end: '2000 top',
          scrub: 0.6,
          pin: true,
        },
      }
    )
    return () => {
      pin.kill()
    }
  }, [])

  const images = [
    { src: '/images/hero.png', title: 'Carbon Black' },
    { src: '/images/display.png', title: 'OLED Perfection' },
    { src: '/images/internals.png', title: 'Pure Power' },
    { src: '/images/hero.png', title: 'Arctic Silver' },
  ]

  return (
    <section id="gallery" className="overflow-hidden">
      <div ref={triggerRef}>
        <div ref={scrollRef} className="relative h-screen flex flex-row items-center gap-20 px-[10vw]">
          {images.map((item, index) => (
            <div key={index} className="h-[70vh] min-w-[50vw] md:min-w-[40vw] flex flex-col items-center justify-center gap-8 group">
              <div className="relative h-full w-full rounded-[3rem] overflow-hidden glass border-white/5 transition-all duration-500 group-hover:border-accent/40">
                <img
                  src={item.src}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute bottom-10 left-10 translate-y-10 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500">
                  <h3 className="text-4xl font-display font-black">{item.title}</h3>
                </div>
              </div>
            </div>
          ))}
          
          <div className="h-[70vh] min-w-[30vw] flex items-center">
            <h2 className="text-6xl md:text-8xl font-display font-black text-white/10 uppercase vertical-text">
              Masterpiece
            </h2>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Gallery
