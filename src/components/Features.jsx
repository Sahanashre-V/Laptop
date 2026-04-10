import React from 'react'
import { motion } from 'framer-motion'
import { Cpu, Battery, Monitor, Wind, Shield } from 'lucide-react'

const FeatureCard = ({ icon: Icon, title, desc, className }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className={`glass p-8 rounded-3xl border border-white/5 flex flex-col gap-4 group hover:border-accent/40 transition-colors ${className}`}
  >
    <div className="w-12 h-12 bg-accent/20 rounded-2xl flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-white transition-all duration-300">
      <Icon size={24} />
    </div>
    <h3 className="text-xl font-bold">{title}</h3>
    <p className="text-white/60 leading-relaxed">{desc}</p>
  </motion.div>
)

const Features = () => {
  return (
    <section id="features" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="md:col-span-2">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="h-full flex flex-col justify-center mb-8 md:mb-0"
            >
              <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
                Engineered for the <span className="text-gradient">Next Generation.</span>
              </h2>
              <p className="text-white/60 text-lg leading-relaxed max-w-md">
                Every detail of NovaCore is precision-crafted to deliver an unparalleled experience of speed and beauty.
              </p>
            </motion.div>
          </div>
          
          <FeatureCard 
            icon={Cpu}
            title="AI Powered M3 Chip"
            desc="Unmatched performance with dedicated AI neural engine for seamless multitasking."
            className="md:col-span-2"
          />
          
          <FeatureCard 
            icon={Monitor}
            title="Liquid Retina XDR"
            desc="The most advanced display ever in a laptop with 1600 nits of peak brightness."
          />
          
          <FeatureCard 
            icon={Battery}
            title="20-Hour Battery"
            desc="Go all day and night. Efficiency that moves with you."
          />
          
          <FeatureCard 
            icon={Wind}
            title="Silent Cooling"
            desc="Advanced thermal design that keeps things cool without a sound."
          />
          
          <FeatureCard 
            icon={Shield}
            title="Bionic Security"
            desc="Your data is yours. Hardware-level encryption and biometric sensors."
          />
        </div>
      </div>
    </section>
  )
}

export default Features
