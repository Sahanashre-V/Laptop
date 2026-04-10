import React from 'react'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

const CTA = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="glass rounded-[4rem] p-12 md:p-24 border border-white/10 relative overflow-hidden text-center">
          {/* Animated Background Gradients */}
          <motion.div 
            animate={{ 
              scale: [1, 1.2, 1],
              x: [0, 50, 0],
              y: [0, -30, 0]
            }}
            transition={{ duration: 10, repeat: Infinity }}
            className="absolute -top-20 -right-20 w-80 h-80 bg-accent/20 blur-[100px] rounded-full" 
          />
          <motion.div 
            animate={{ 
              scale: [1.2, 1, 1.2],
              x: [0, -50, 0],
              y: [0, 30, 0]
            }}
            transition={{ duration: 12, repeat: Infinity }}
            className="absolute -bottom-20 -left-20 w-80 h-80 bg-purple-500/10 blur-[100px] rounded-full" 
          />

          <div className="relative z-10">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-5xl md:text-8xl font-display font-black tracking-tighter mb-8"
            >
              Ready to <span className="text-gradient">Ascend?</span>
            </motion.h2>
            <p className="text-white/60 text-xl md:text-2xl max-w-2xl mx-auto mb-12">
              Join the elite circle of those who refuse to compromise. Order your NovaCore today and step into the future.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <button className="w-full sm:w-auto bg-white text-primary hover:bg-accent hover:text-white px-12 py-5 rounded-full font-black text-xl transition-all duration-500 shadow-[0_20px_40px_rgba(255,255,255,0.1)] hover:shadow-accent/40">
                Buy NovaCore Now
              </button>
              <button className="w-full sm:w-auto px-12 py-5 rounded-full font-bold text-xl border border-white/10 hover:bg-white/5 transition-colors flex items-center justify-center gap-3 group">
                Customize Mine
                <ArrowRight className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
            
            <p className="mt-12 text-white/30 text-sm font-medium tracking-widest uppercase">
              Shipping Worldwide • 24 Month Warranty • Carbon Neutral
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default CTA
