
import React from 'react';
import { motion } from 'framer-motion';
import { Send, Phone, Mail, Instagram } from 'lucide-react';
import Sticker from '../components/Sticker';

const Contact: React.FC = () => {
  return (
    <div className="min-h-screen bg-grid py-20 px-6 md:px-12 flex items-center justify-center">
      <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
        
        {/* Contact Info Side */}
        <div className="space-y-12">
          <header>
            <h1 className="font-headline text-7xl md:text-9xl uppercase tracking-tighter leading-none mb-8">Het begint hier.</h1>
            <p className="font-body text-xl opacity-70">
              Klaar om je merk naar een hoger niveau te tillen? Laat een bericht achter en ons creatieve team neemt binnen 24 uur contact met je op.
            </p>
          </header>

          <div className="space-y-6">
            <div className="flex items-center gap-4 group">
              <div className="bg-[#f0777b] p-3 rounded-full text-white group-hover:scale-110 transition-transform">
                <Mail className="w-6 h-6" />
              </div>
              <span className="font-body font-bold text-lg">hello@houseofengagement.nl</span>
            </div>
            <div className="flex items-center gap-4 group">
              <div className="bg-[#f0777b] p-3 rounded-full text-white group-hover:scale-110 transition-transform">
                <Phone className="w-6 h-6" />
              </div>
              <span className="font-body font-bold text-lg">+31 (0) 6 123 456 78</span>
            </div>
            <div className="flex items-center gap-4 group">
              <div className="bg-[#f0777b] p-3 rounded-full text-white group-hover:scale-110 transition-transform">
                <Instagram className="w-6 h-6" />
              </div>
              <span className="font-body font-bold text-lg">@houseofengagement</span>
            </div>
          </div>

          <Sticker rotation={-5} className="mt-12 hidden lg:block">
            <img 
              src="https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=80&w=400" 
              alt="Retro Camera Object" 
              className="w-64 grayscale contrast-125 hover:grayscale-0 transition-all duration-500" 
            />
          </Sticker>
        </div>

        {/* Paper Form Side */}
        <motion.div 
          initial={{ rotate: 1 }}
          animate={{ rotate: -1 }}
          transition={{ repeat: Infinity, repeatType: "reverse", duration: 5 }}
          className="bg-white p-8 md:p-12 shadow-[20px_20px_0px_rgba(0,0,0,0.1)] border border-black/5 relative"
        >
          {/* Decorative holes like paper */}
          <div className="absolute left-4 top-0 bottom-0 flex flex-col justify-around py-8 pointer-events-none">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="w-4 h-4 rounded-full bg-grid shadow-inner border border-black/5" />
            ))}
          </div>

          <form className="ml-8 space-y-8 font-body" onSubmit={(e) => e.preventDefault()}>
            <div className="space-y-2">
              <label className="block text-xs font-bold uppercase tracking-widest text-[#f0777b]">Naam / Merk</label>
              <input 
                type="text" 
                placeholder="Hoe heet je?" 
                className="w-full bg-transparent border-b-2 border-black/10 py-2 focus:border-[#f0777b] outline-none transition-colors"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-bold uppercase tracking-widest text-[#f0777b]">Wat is het plan?</label>
              <textarea 
                rows={4}
                placeholder="Vertel ons over je project..." 
                className="w-full bg-transparent border-b-2 border-black/10 py-2 focus:border-[#f0777b] outline-none transition-colors resize-none"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <label className="block text-xs font-bold uppercase tracking-widest text-[#f0777b]">Budget</label>
                <select className="w-full bg-transparent border-b-2 border-black/10 py-2 focus:border-[#f0777b] outline-none transition-colors cursor-pointer appearance-none">
                  <option>€2k - €5k</option>
                  <option>€5k - €10k</option>
                  <option>€10k+</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="block text-xs font-bold uppercase tracking-widest text-[#f0777b]">Deadline</label>
                <input 
                  type="date" 
                  className="w-full bg-transparent border-b-2 border-black/10 py-2 focus:border-[#f0777b] outline-none transition-colors cursor-pointer"
                />
              </div>
            </div>

            <button 
              type="submit"
              className="w-full bg-[#1A1A1A] text-white py-6 font-headline text-3xl uppercase tracking-tighter hover:bg-[#f0777b] transition-colors flex items-center justify-center gap-4 group"
            >
              Verstuur Bericht
              <Send className="w-6 h-6 group-hover:translate-x-2 group-hover:-translate-y-2 transition-transform" />
            </button>
          </form>
        </motion.div>
      </div>
    </div>
  );
};

export default Contact;
