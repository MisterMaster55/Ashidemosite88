
import React from 'react';
import { motion } from 'framer-motion';
import { CASES } from '../constants';
import Sticker from '../components/Sticker';
import RippedPaper from '../components/RippedPaper';
import { ArrowUpRight } from 'lucide-react';

const Cases: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#F9F7F2] py-20">
      <div className="max-w-7xl mx-auto px-6 md:px-12 mb-32">
        <header className="relative py-24 text-center">
          <motion.h1 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="font-headline text-8xl md:text-[15rem] uppercase tracking-tighter leading-none mb-6 relative z-10"
          >
            Proof.
          </motion.h1>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-1 bg-[#f0777b] -rotate-3 z-0 opacity-50" />
          <p className="font-body text-xl max-w-2xl mx-auto opacity-70">
            Wij maken geen advertenties, we maken entertainment waar mensen daadwerkelijk op klikken.
          </p>
        </header>

        <div className="space-y-64">
          {CASES.map((study, idx) => (
            <div key={study.id} className={`flex flex-col ${idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} gap-24 items-center`}>
              <div className="flex-1 relative group">
                <motion.div 
                  whileInView={{ rotate: idx % 2 === 0 ? -2 : 2, scale: 1.05 }}
                  transition={{ type: "spring", stiffness: 100 }}
                  className="relative z-10"
                >
                   <div className="bg-white p-3 border-2 border-black/10 shadow-2xl overflow-hidden">
                    <img 
                      src={study.images[0]} 
                      alt={study.brand} 
                      className="w-full aspect-[4/5] object-cover filter grayscale hover:grayscale-0 transition-all duration-700" 
                    />
                    {study.isTrending && (
                      <div className="absolute -top-6 -right-6 bg-[#f0777b] text-white font-headline text-2xl px-6 py-3 rotate-12 shadow-xl border-2 border-[#1A1A1A]">
                        TRENDING
                      </div>
                    )}
                   </div>
                </motion.div>
                
                {/* Decorative Elements */}
                <div className={`absolute ${idx % 2 === 0 ? '-bottom-12 -left-12' : '-top-12 -right-12'} opacity-5 hidden lg:block`}>
                  <span className="font-headline text-[10rem] select-none">{study.brand}</span>
                </div>
              </div>

              <div className="flex-1 space-y-12">
                <div className="space-y-4">
                   <div className="font-body text-[#f0777b] font-bold uppercase tracking-[0.3em] text-xs">Case Study #{idx + 1}</div>
                   <h2 className="font-headline text-6xl md:text-8xl uppercase leading-none tracking-tighter">{study.brand}</h2>
                   <h3 className="font-body text-2xl font-bold italic opacity-60">"{study.title}"</h3>
                </div>

                <div className="grid grid-cols-1 gap-4">
                  <div className="p-8 bg-white border-2 border-black/5 hover:border-[#f0777b] transition-colors relative group">
                    <h4 className="font-headline text-xs uppercase mb-4 tracking-[0.2em] opacity-40">De Uitdaging</h4>
                    <p className="font-body text-lg leading-relaxed">{study.question}</p>
                    <ArrowUpRight className="absolute top-4 right-4 w-6 h-6 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                  
                  <div className="p-8 bg-white border-2 border-black/5 hover:border-[#f0777b] transition-colors relative group">
                    <h4 className="font-headline text-xs uppercase mb-4 tracking-[0.2em] opacity-40">Onze Strategie</h4>
                    <p className="font-body text-lg leading-relaxed">{study.solution}</p>
                  </div>

                  <div className="p-8 bg-[#1A1A1A] text-white border-4 border-[#1A1A1A] relative shadow-[10px_10px_0px_#f0777b]">
                    <h4 className="font-headline text-xs uppercase mb-4 tracking-[0.2em] text-[#f0777b]">Het Resultaat</h4>
                    <p className="font-headline text-4xl">{study.result.split(',')[0]}</p>
                    <p className="font-body text-sm mt-2 opacity-60">{study.result.split(',').slice(1).join(',')}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Ripped Bottom Transition */}
      <section className="mt-40 bg-[#1A1A1A] py-32 px-6 text-center text-white relative">
        <RippedPaper position="top" color="#F9F7F2" />
        <h2 className="font-headline text-5xl md:text-8xl uppercase mb-12">Zelf een Viral Hit Worden?</h2>
        <motion.button 
          whileHover={{ scale: 1.1 }}
          className="font-headline text-3xl uppercase bg-[#f0777b] text-[#1A1A1A] px-12 py-4 shadow-[8px_8px_0px_white]"
        >
          Laten we praten
        </motion.button>
      </section>
    </div>
  );
};

export default Cases;
