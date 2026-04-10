import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { motion } from 'framer-motion'
import { ArrowRight, Play } from 'lucide-react'

const Hero = () => {
  const heroRef = useRef(null)
  const titleRef = useRef(null)
  const subtitleRef = useRef(null)
  const ctaRef = useRef(null)
  const laptopRef = useRef(null)

  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: 'power4.out', duration: 1.5 } })

    tl.fromTo(
      titleRef.current,
      { y: 100, opacity: 0 },
      { y: 0, opacity: 1, delay: 0.5 }
    )
      .fromTo(
        subtitleRef.current,
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1 },
        '-=1.2'
      )
      .fromTo(
        ctaRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1 },
        '-=1'
      )
      .fromTo(
        laptopRef.current,
        { scale: 0.8, opacity: 0, rotationX: 45 },
        { scale: 1, opacity: 1, rotationX: 0, ease: 'back.out(1.7)' },
        '-=1'
      )
  }, [])

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex flex-col items-center justify-center pt-20 overflow-hidden"
    >
      <div className="container mx-auto px-6 text-center z-10">
        <div ref={titleRef}>
          <h1 className="text-5xl md:text-8xl font-display font-black tracking-tighter mb-6 leading-[1.1]">
            NovaCore<span className="text-accent"> — </span>
            <br />
            <span className="text-gradient">Power Meets Elegance</span>
          </h1>
        </div>

        <div ref={subtitleRef}>
          <p className="text-xl md:text-2xl text-white/60 max-w-2xl mx-auto mb-10 font-medium">
            Experience the future of computing with the thinnest, most powerful
            laptop ever engineered.
          </p>
        </div>

        <div ref={ctaRef} className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button className="group bg-accent hover:bg-accent-light text-white px-10 py-4 rounded-full font-bold text-lg transition-all duration-300 flex items-center gap-3 shadow-[0_0_20px_rgba(109,40,217,0.3)] hover:shadow-[0_0_40px_rgba(109,40,217,0.5)]">
            Explore NovaCore
            <ArrowRight className="group-hover:translate-x-1 transition-transform" />
          </button>
          <button className="flex items-center gap-3 px-10 py-4 rounded-full font-bold text-lg hover:bg-white/5 transition-colors">
            <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
              <Play size={18} fill="white" />
            </div>
            Watch Film
          </button>
        </div>
      </div>

      <div
        ref={laptopRef}
        className="relative mt-20 w-full max-w-5xl mx-auto"
      >
        {/* Static background glow — never rotates */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[50%] bg-accent/20 blur-[120px] -z-10 rounded-full" />

        {/* 360° auto-spinning 3D laptop */}
        <Laptop360 />

        {/* Hint text */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3 }}
          className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-white/25 text-xs font-bold tracking-[0.3em] uppercase whitespace-nowrap"
        >
          ← Drag to control rotation →
        </motion.div>
      </div>
    </section>
  )
}

/**
 * Laptop360
 * - Auto-spins continuously via GSAP ticker (60 fps)
 * - Front face: hero.png  |  Back face: internals.png
 * - Drag to grab & fling; releases resume auto-spin with momentum easing
 */
function Laptop360() {
  const cardRef  = useRef(null)
  const rotY     = useRef(0)        // current Y angle in degrees
  const vel      = useRef(0.25)     // degrees added each frame
  const dragging = useRef(false)
  const lastX    = useRef(0)

  useEffect(() => {
    const tick = () => {
      // When not dragging, smoothly ease velocity back to auto-spin speed (0.25)
      if (!dragging.current) {
        vel.current += (0.25 - vel.current) * 0.03
      }
      rotY.current += vel.current
      if (cardRef.current) {
        cardRef.current.style.transform = `rotateY(${rotY.current}deg)`
      }
    }
    gsap.ticker.add(tick)
    return () => gsap.ticker.remove(tick)
  }, [])

  /* ── mouse ── */
  const onMouseDown = (e) => {
    dragging.current = true
    lastX.current    = e.clientX
    vel.current      = 0
    e.preventDefault()
  }
  const onMouseMove = (e) => {
    if (!dragging.current) return
    const dx = e.clientX - lastX.current
    vel.current = dx * 0.6        // carry momentum into auto-spin on release
    rotY.current += dx * 0.6
    lastX.current = e.clientX
    if (cardRef.current) cardRef.current.style.transform = `rotateY(${rotY.current}deg)`
  }
  const onMouseUp = () => { dragging.current = false }

  /* ── touch ── */
  const onTouchStart = (e) => {
    dragging.current = true
    lastX.current    = e.touches[0].clientX
    vel.current      = 0
  }
  const onTouchMove = (e) => {
    if (!dragging.current) return
    const dx = e.touches[0].clientX - lastX.current
    vel.current = dx * 0.6
    rotY.current += dx * 0.6
    lastX.current = e.touches[0].clientX
    if (cardRef.current) cardRef.current.style.transform = `rotateY(${rotY.current}deg)`
  }
  const onTouchEnd = () => { dragging.current = false }

  return (
    <div
      className="w-full p-4 cursor-grab active:cursor-grabbing select-none"
      style={{ perspective: '1600px' }}
      onMouseDown={onMouseDown}
      onMouseMove={onMouseMove}
      onMouseUp={onMouseUp}
      onMouseLeave={onMouseUp}
      onTouchStart={onTouchStart}
      onTouchMove={onTouchMove}
      onTouchEnd={onTouchEnd}
    >
      {/* 3D card — both faces live inside this node */}
      <div
        ref={cardRef}
        style={{ transformStyle: 'preserve-3d' }}
        className="relative w-full"
      >
        {/* ── FRONT FACE ── */}
        <div style={{ backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }}>
          <img
            src="/images/hero.png"
            alt="NovaCore — Front"
            draggable={false}
            className="w-full h-auto drop-shadow-[0_0_60px_rgba(109,40,217,0.5)] pointer-events-none"
          />
        </div>

        {/* ── BACK FACE — flipped 180° in the same 3D space ── */}
        <div
          style={{
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)',
            position: 'absolute',
            inset: 0,
          }}
        >
          <img
            src="/images/internals.png"
            alt="NovaCore — Internals"
            draggable={false}
            className="w-full h-auto drop-shadow-[0_0_60px_rgba(139,92,246,0.6)] pointer-events-none"
          />
        </div>
      </div>
    </div>
  )
}

export default Hero
