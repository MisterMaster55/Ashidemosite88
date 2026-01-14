
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CREATORS } from '../constants';
import Polaroid from '../components/Polaroid';

const CATEGORIES = ['All', 'TikTok', 'Instagram', 'Acteurs', 'Producers', 'Lifestyle', 'Tech'];

const Talent: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredCreators = activeFilter === 'All' 
    ? CREATORS 
    : CREATORS.filter(c => c.category === activeFilter || c.tags.some(t => t.toLowerCase().includes(activeFilter.toLowerCase())));

  return (
    <div className="min-h-screen bg-grid py-16 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <header className="mb-16">
          <h1 className="font-headline text-6xl md:text-8xl uppercase tracking-tighter mb-4">Onze Creators</h1>
          <p className="font-body text-lg max-w-xl opacity-70">
            Geen saaie pasfoto's, maar actie-shots. Ontmoet de makers die de cultuur van morgen vormgeven.
          </p>
        </header>

        {/* Filter Bar - Archive Tab Style */}
        <div className="flex flex-wrap gap-2 mb-16 border-b-2 border-[#1A1A1A]">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-8 py-3 font-headline text-xl uppercase transition-all relative top-[2px] ${
                activeFilter === cat 
                ? 'bg-[#1A1A1A] text-white border-2 border-[#1A1A1A] rounded-t-lg' 
                : 'hover:text-[#f0777b]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid of Creators */}
        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-12"
        >
          <AnimatePresence>
            {filteredCreators.map(creator => (
              <motion.div
                key={creator.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
              >
                <Polaroid creator={creator} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredCreators.length === 0 && (
          <div className="text-center py-24 font-body opacity-50">
            Geen creators gevonden in deze categorie. Probeer een andere filter!
          </div>
        )}
      </div>
    </div>
  );
};

export default Talent;
