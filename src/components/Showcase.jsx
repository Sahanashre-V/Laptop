import React from 'react'
import { motion } from 'framer-motion'
import { Layers, ShieldCheck, Zap } from 'lucide-react'

const ShowcaseCard = ({ model, specs, image, color }) => {
  return (
    <motion.div
      whileHover={{ y: -10, rotateX: 2, rotateY: 2 }}
      className="group relative bg-secondary p-8 rounded-[2rem] border border-white/5 overflow-hidden transition-all duration-500 hover:border-accent/40"
    >
      <div className={`absolute top-0 right-0 w-32 h-32 bg-${color}/10 blur-[60px] rounded-full`} />
      
      <div className="relative z-10 flex flex-col h-full">
        <span className="text-accent font-bold tracking-widest uppercase text-xs mb-4">
          Premium Edition
        </span>
        <h3 className="text-3xl font-display font-bold mb-2">{model}</h3>
        <p className="text-white/50 text-sm mb-8">{specs}</p>
        
        <div className="mt-auto relative">
          <motion.img
            src={image}
            alt={model}
            className="w-full h-auto object-contain transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-3/4 h-2 bg-black/40 blur-lg rounded-full" />
        </div>
        
        <button className="mt-8 py-3 w-full border border-white/10 rounded-xl font-bold hover:bg-white hover:text-primary transition-all duration-300">
          Learn More
        </button>
      </div>
    </motion.div>
  )
}

const Showcase = () => {
  const models = [
    {
      model: 'NovaCore Air',
      specs: 'Ultra-portable. Infinite possibilities.',
      image: '/images/hero.png',
      color: 'accent',
    },
    {
      model: 'NovaCore Pro',
      specs: 'The ultimate power for creators.',
      image: '/images/hero.png',
      color: 'blue-500',
    },
    {
      model: 'NovaCore X',
      specs: 'Experimental design. Extreme speed.',
      image: '/images/hero.png',
      color: 'purple-500',
    },
  ]

  return (
    <section id="showcase" className="py-24 relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-accent font-bold tracking-[0.3em] uppercase text-sm inline-block mb-4"
          >
            Choose Your Power
          </motion.span>
          <h2 className="text-4xl md:text-6xl font-display font-bold">
            The Family of <span className="text-gradient">NovaCore</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 p-4">
          {models.map((item, idx) => (
            <ShowcaseCard key={idx} {...item} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Showcase
