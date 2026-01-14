
import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import Sticker from '../components/Sticker';
import Polaroid from '../components/Polaroid';
import RippedPaper from '../components/RippedPaper';
import { CREATORS, COLORS } from '../constants';
import { Page } from '../types';
import { Search, Lightbulb, Camera, Bookmark, Check, ArrowRight, Zap, Target, Star, PlayCircle } from 'lucide-react';

const PULSE_IMAGES = [
  'photo-1539109136881-3be0616acf4b',
  'photo-1552058544-f2b08422138a',
  'photo-1503342217505-b0a15ec3261c',
  'photo-1483985988355-763728e1935b',
  'photo-1529139513462-5b0386925916',
  'photo-1488161628813-244a2ca14799',
  'photo-1524504388940-b1c1722653e1',
  'photo-1515886657613-9f3515b0c78f'
];

const SOCIAL_EXAMPLES = [
  {
    image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=600',
    caption: 'Mascara of eyeliner tutorial',
    creator: 'EVA'
  },
  {
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=600',
    caption: 'Ik heb morgen Koeman in de auto, man.',
    creator: 'MILAN'
  },
  {
    image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&q=80&w=600',
    caption: 'Nemen we de afslag?',
    creator: 'SOPHIE'
  }
];

const Home: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const heroRotate = useTransform(scrollYProgress, [0, 0.2], [0, -3]);
  const heroScale = useTransform(scrollYProgress, [0, 0.2], [1, 0.98]);

  return (
    <div className="overflow-hidden bg-[#F9F7F2]">
      {/* Hero Section - Fixed Alignment & Reduced Spacing */}
      <section className="relative min-h-[85vh] flex flex-col items-center justify-center text-center px-6 py-16 md:py-24 bg-grid">
        <motion.div style={{ rotate: heroRotate, scale: heroScale }} className="relative z-10 w-full max-w-7xl flex flex-col items-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8 inline-flex items-center gap-2 bg-[#1A1A1A] text-white px-4 py-1 font-body text-[10px] md:text-xs uppercase tracking-[0.2em]"
          >
            <Star className="w-3 h-3 text-[#f0777b] fill-current" />
            Leading Creator Agency
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-headline text-5xl md:text-7xl lg:text-[8.5rem] font-black uppercase tracking-tighter flex flex-col items-center"
          >
            <span className="block mb-2 leading-none">Geen Reclame,</span>
            
            <div className="flex items-center justify-center gap-4 md:gap-8 flex-wrap py-2 md:py-4">
               <span className="leading-none">maar</span>
               <span className="text-[#f0777b] inline-block -rotate-2 bg-white px-8 md:px-14 py-1 border-4 border-[#1A1A1A] shadow-[12px_12px_0px_#1A1A1A] leading-none transform">
                 Impact
               </span>
            </div>

            <span className="block mt-2 leading-none">die blijft.</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="font-body text-base md:text-xl max-w-3xl mx-auto mt-12 mb-12 font-medium leading-relaxed opacity-80"
          >
            House of Engagement bouwt de brug tussen <span className="underline decoration-[#f0777b] decoration-4 underline-offset-4">high-end merken</span> en de creators die de cultuur van morgen bepalen.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
            className="flex flex-col md:flex-row gap-4 items-center justify-center"
          >
            <Link 
              to={Page.Talent}
              className="group bg-[#f0777b] text-[#1A1A1A] font-headline text-2xl md:text-3xl uppercase px-12 py-5 border-2 md:border-4 border-[#1A1A1A] shadow-[8px_8px_0px_#1A1A1A] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all flex items-center gap-3"
            >
              Ontdek ons talent
              <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
            </Link>
          </motion.div>
        </motion.div>

        {/* Floating Background Stickers */}
        <Sticker className="absolute top-24 left-[8%] hidden lg:block scale-75" rotation={-15} parallaxSpeed={0.03}>
          <div className="bg-yellow-300 p-2 font-headline text-lg uppercase">#1 Agency</div>
        </Sticker>
        <Sticker className="absolute top-1/4 right-[10%] hidden lg:block scale-75" rotation={10} parallaxSpeed={0.1}>
          <Zap className="w-12 h-12 text-[#f0777b] fill-current" />
        </Sticker>
      </section>

      {/* Social Examples Section - Now bg-grid and with h2 header */}
      <section className="py-24 px-6 md:px-12 bg-grid border-t-2 border-black/5">
        <div className="max-w-7xl mx-auto">
          <header className="mb-16 text-center">
            <h2 className="font-headline text-5xl md:text-7xl uppercase tracking-tighter">
              Content die <span className="text-[#f0777b]">stopt</span> met scrollen
            </h2>
          </header>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {SOCIAL_EXAMPLES.map((item, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -10 }}
                className="relative aspect-[9/16] bg-gray-200 rounded-3xl overflow-hidden shadow-2xl border-4 border-black/5"
              >
                <img src={item.image} alt={item.creator} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/15 flex items-center justify-center group cursor-pointer">
                  <div className="bg-[#f0777b] p-5 rounded-full text-white shadow-xl group-hover:scale-110 transition-transform">
                    <PlayCircle className="w-14 h-14 fill-current" />
                  </div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black/90 to-transparent">
                  <p className="font-body text-white text-xs md:text-sm font-bold italic mb-3">"{item.caption}"</p>
                  <p className="font-headline text-white text-2xl uppercase tracking-widest">{item.creator}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-6 md:px-12 bg-grid flex justify-center overflow-visible relative">
        <RippedPaper position="top" color="#1A1A1A" />
        <motion.div 
          whileInView={{ rotate: -0.5, scale: 1.02 }}
          className="bg-white p-10 md:p-16 shadow-2xl border-2 border-black/10 max-w-4xl w-full relative -translate-y-8 z-20"
        >
          <div className="absolute top-0 right-0 p-6 opacity-5">
            <Target className="w-24 h-24" />
          </div>
          <h3 className="font-headline text-3xl uppercase mb-10 border-b-2 border-dashed border-black/20 pb-4 tracking-tight">Onze Impact in 2024</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 font-headline">
            <div>
              <div className="text-6xl text-[#f0777b]">120M+</div>
              <div className="text-lg uppercase opacity-60">Views Per Maand</div>
            </div>
            <div>
              <div className="text-6xl text-[#f0777b]">450+</div>
              <div className="text-lg uppercase opacity-60">Campagnes Live</div>
            </div>
            <div>
              <div className="text-6xl text-[#f0777b]">9.2%</div>
              <div className="text-lg uppercase opacity-60">Avg. Engagement</div>
            </div>
          </div>
          <div className="mt-10 pt-6 border-t-2 border-dashed border-black/20 font-body text-[10px] uppercase tracking-widest text-center opacity-40">
            Certified by House of Engagement
          </div>
        </motion.div>
      </section>

      {/* The Journey Section */}
      <section className="bg-[#1A1A1A] text-[#F9F7F2] py-24 px-6 md:px-12 relative">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-16 gap-6">
            <h2 className="font-headline text-4xl md:text-7xl uppercase tracking-tighter leading-none">Van Briefing <br /> Naar Viral.</h2>
            <p className="font-body text-base max-w-xs opacity-60">
              Wij beheren het volledige proces. Geen ruis, alleen resultaat.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 relative">
            {[
              { num: '01', title: 'Strategie', text: 'We duiken diep in de merk-DNA.' },
              { num: '02', title: 'Match', text: 'De perfecte creator wordt gekozen.' },
              { num: '03', title: 'Create', text: 'Scripting & High-end productie.' },
              { num: '04', title: 'Launch', text: 'Distributie & Optimalisatie.' }
            ].map((step, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ scale: 1.01 }}
                className="bg-white/5 border border-white/10 p-10 hover:bg-[#f0777b] hover:text-[#1A1A1A] transition-all cursor-default group"
              >
                <div className="font-headline text-3xl mb-4 opacity-30 group-hover:opacity-100">{step.num}</div>
                <h4 className="font-headline text-2xl uppercase mb-3">{step.title}</h4>
                <p className="font-body text-xs opacity-60 group-hover:opacity-100">{step.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Talent Roster */}
      <section className="py-24 px-6 md:px-12 bg-[#F9F7F2] relative">
        <RippedPaper position="top" color="#1A1A1A" />
        <div className="max-w-7xl mx-auto flex justify-between items-end mb-12">
          <div>
            <span className="font-body text-[#f0777b] font-bold uppercase tracking-widest text-xs mb-3 block">Our Roster</span>
            <h2 className="font-headline text-4xl md:text-7xl uppercase tracking-tighter leading-none">De Cultuur Bepalers</h2>
          </div>
          <Link to={Page.Talent} className="hidden md:flex items-center gap-2 font-headline text-xl uppercase hover:text-[#f0777b] transition-colors">
            Alle Makers <ArrowRight className="w-5 h-5" />
          </Link>
        </div>

        <div className="flex gap-10 overflow-x-auto pb-12 pt-6 scrollbar-hide px-4 -mx-4 mask-fade-edges">
          {CREATORS.map(creator => (
            <Polaroid key={creator.id} creator={creator} />
          ))}
        </div>
      </section>

      {/* Footer CTA */}
      <section className="py-32 px-6 md:px-12 bg-[#f0777b] text-[#1A1A1A] relative overflow-hidden border-t-4 border-black">
        <div className="absolute inset-0 opacity-5 flex items-center justify-center pointer-events-none">
          <span className="font-headline text-[20rem] font-black uppercase whitespace-nowrap -rotate-12 select-none">HOUSE</span>
        </div>
        
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <h2 className="font-headline text-5xl md:text-[10rem] font-black uppercase tracking-tighter leading-[0.85] mb-10">
            Klaar voor <br /> Impact?
          </h2>
          <Link 
            to={Page.Contact}
            className="inline-block bg-[#1A1A1A] text-white font-headline text-3xl md:text-4xl uppercase px-16 py-6 border-4 border-[#1A1A1A] shadow-[12px_12px_0px_white] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all"
          >
            Laten we praten
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
