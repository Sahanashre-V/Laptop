import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react'

const testimonials = [
  {
    name: 'Sarah Jenkins',
    role: 'Creative Director at PixelDraft',
    content: 'NovaCore Pro is a game changer for my workflow. The display OLED quality is unlike anything I’ve ever seen on a laptop. It redefined my expectations.',
    avatar: 'SJ',
  },
  {
    name: 'Marcus Thorne',
    role: 'Lead Developer at NexaGen',
    content: 'The performance is simply staggering. I can compile massive projects while running multiple VMs without even hearing a fan. Absolute silence.',
    avatar: 'MT',
  },
  {
    name: 'Elena Rodriguez',
    role: 'Tech Reviewer',
    content: 'Elegance usually comes at a cost of power, but NovaCore has managed to bridge that gap perfectly. It is the most beautiful machine I own.',
    avatar: 'ER',
  },
]

const Testimonials = () => {
  const [index, setIndex] = useState(0)

  const next = () => setIndex((prev) => (prev + 1) % testimonials.length)
  const prev = () => setIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)

  return (
    <section className="py-24 relative bg-primary overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col items-center">
          <Quote className="text-accent mb-8 opacity-50" size={60} />
          
          <div className="relative h-[400px] w-full max-w-4xl flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 1.1, y: -20 }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
                className="absolute text-center"
              >
                <p className="text-2xl md:text-4xl font-display font-medium leading-relaxed mb-12 italic">
                  "{testimonials[index].content}"
                </p>
                <div className="flex flex-col items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-accent flex items-center justify-center text-xl font-bold border-4 border-white/10">
                    {testimonials[index].avatar}
                  </div>
                  <div>
                    <h4 className="text-xl font-bold">{testimonials[index].name}</h4>
                    <p className="text-white/40 uppercase tracking-widest text-xs font-bold mt-1">
                      {testimonials[index].role}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex gap-4 mt-8">
            <button 
              onClick={prev}
              className="p-4 rounded-full border border-white/10 hover:bg-white/5 transition-colors"
            >
              <ChevronLeft size={24} />
            </button>
            <button 
              onClick={next}
              className="p-4 rounded-full border border-white/10 hover:bg-white/5 transition-colors"
            >
              <ChevronRight size={24} />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Testimonials
