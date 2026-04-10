import React from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Zap, Battery, Weight, Cpu } from 'lucide-react'

const StatItem = ({ label, value, icon: Icon, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ delay, duration: 0.8 }}
    viewport={{ once: true }}
    className="flex flex-col items-center text-center group"
  >
    <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center mb-6 group-hover:bg-accent/20 group-hover:text-accent transition-all duration-300">
      <Icon size={32} />
    </div>
    <span className="text-5xl md:text-7xl font-display font-black mb-2 text-gradient">{value}</span>
    <span className="text-white/40 font-bold tracking-widest uppercase text-xs">{label}</span>
  </motion.div>
)

const Performance = () => {
  return (
    <section id="performance" className="py-24 relative overflow-hidden bg-secondary/50">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
          <StatItem 
            icon={Cpu}
            label="Neural Speed"
            value="3.2x"
            delay={0.1}
          />
          <StatItem 
            icon={Zap}
            label="Peak Power"
            value="85W"
            delay={0.2}
          />
          <StatItem 
            icon={Battery}
            label="Battery Life"
            value="24h"
            delay={0.3}
          />
          <StatItem 
            icon={Weight}
            label="Lightweight"
            value="0.9kg"
            delay={0.4}
          />
        </div>
        
        <div className="mt-24 p-12 glass rounded-[3rem] border-white/5 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8">
            <Zap className="text-accent/20" size={120} />
          </div>
          
          <div className="relative z-10 max-w-2xl">
            <h3 className="text-3xl md:text-4xl font-display font-bold mb-6">Efficiency that redefines the possible.</h3>
            <p className="text-white/60 text-lg leading-relaxed mb-8">
              The NovaCore chip utilizes a 3nm architecture, integrating 20 billion transistors to deliver desktop-class performance while maintaining industry-leading power efficiency.
            </p>
            
            <div className="space-y-8">
              <div>
                <div className="flex justify-between mb-2">
                  <span className="font-bold text-sm">GPU PERFORMANCE</span>
                  <span className="text-accent font-bold text-sm">+45%</span>
                </div>
                <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: '85%' }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    viewport={{ once: true }}
                    className="h-full bg-accent shadow-[0_0_15px_rgba(109,40,217,0.5)]"
                  />
                </div>
              </div>
              
              <div>
                <div className="flex justify-between mb-2">
                  <span className="font-bold text-sm">AI PROCESSING</span>
                  <span className="text-accent font-bold text-sm">8.5 TFLOPS</span>
                </div>
                <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: '92%' }}
                    transition={{ duration: 1.5, ease: "easeOut", delay: 0.2 }}
                    viewport={{ once: true }}
                    className="h-full bg-accent shadow-[0_0_15px_rgba(109,40,217,0.5)]"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Performance
