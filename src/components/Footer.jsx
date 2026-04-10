import React from 'react'
import { Cpu, Twitter, Github, Instagram, Linkedin, Globe } from 'lucide-react'

const Footer = () => {
  const currentYear = new Date().getFullYear()
  
  return (
    <footer className="pt-24 pb-12 bg-primary border-t border-white/5 relative z-10">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
                <Cpu className="text-white" size={18} />
              </div>
              <span className="text-xl font-display font-bold">NovaCore</span>
            </div>
            <p className="text-white/40 max-w-sm leading-relaxed mb-8">
              Pioneering the intersection of extreme computational power and minimalist aesthetics. Engineered in the future, available today.
            </p>
            <div className="flex gap-4">
              {[Twitter, Github, Instagram, Linkedin].map((Icon, idx) => (
                <a 
                  key={idx} 
                  href="#" 
                  className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/40 hover:bg-accent hover:text-white transition-all duration-300"
                >
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>
          
          <div>
            <h4 className="font-bold mb-6 uppercase tracking-widest text-xs text-white/60">Product</h4>
            <ul className="space-y-4 text-white/40 text-sm font-medium">
              <li><a href="#" className="hover:text-accent transition-colors">NovaCore Air</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">NovaCore Pro</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">NovaCore X</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Accessories</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold mb-6 uppercase tracking-widest text-xs text-white/60">Support</h4>
            <ul className="space-y-4 text-white/40 text-sm font-medium">
              <li><a href="#" className="hover:text-accent transition-colors">Documentation</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Community</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Contact</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Privacy Policy</a></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-white/30 text-xs font-bold tracking-[0.2em] uppercase">
          <p>© {currentYear} NOVACORE TECHNOLOGY LTD.</p>
          <div className="flex items-center gap-2">
            <Globe size={14} />
            <span>GLOBAL / ENGLISH</span>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
