
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Creator } from '../types';

interface PolaroidProps {
  creator: Creator;
}

const Polaroid: React.FC<PolaroidProps> = ({ creator }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      className="relative flex-shrink-0 w-[260px] md:w-[300px] bg-white p-3 md:p-4 shadow-[10px_10px_0px_rgba(26,26,26,0.1)] md:shadow-[15px_15px_0px_rgba(26,26,26,0.1)] border border-black/5"
      whileHover={{ rotate: 1, scale: 1.01, y: -5 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
    >
      {/* Tape Effect */}
      <div className="absolute -top-3 left-1/4 -translate-x-1/2 w-12 md:w-16 h-5 md:h-6 bg-[#f0777b]/40 rotate-12 mix-blend-multiply pointer-events-none" />
      <div className="absolute -top-2 right-1/4 translate-x-1/2 w-10 md:w-12 h-5 md:h-6 bg-yellow-400/20 -rotate-6 mix-blend-multiply pointer-events-none" />
      
      <div className="aspect-[4/5] bg-gray-100 mb-3 md:mb-4 overflow-hidden relative">
        <motion.img 
          src={creator.image} 
          alt={creator.name} 
          animate={{ scale: isHovered ? 1.05 : 1 }}
          className="w-full h-full object-cover transition-all duration-500" 
        />
        {isHovered && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.1 }}
            className="absolute inset-0 bg-[#f0777b] mix-blend-overlay"
          />
        )}
      </div>

      <div className="space-y-1 font-body">
        <div className="flex justify-between items-baseline">
          <h3 className="font-headline text-xl md:text-2xl uppercase tracking-tight">{creator.name}</h3>
          <span className="text-[10px] font-bold opacity-30">#{creator.id.padStart(3, '0')}</span>
        </div>
        <div className="flex flex-wrap gap-1.5 pt-1.5 md:pt-2">
          {creator.tags.slice(0, 3).map(tag => (
            <span key={tag} className="text-[8px] md:text-[10px] font-bold tracking-widest uppercase bg-[#1A1A1A] text-white px-2 py-0.5">{tag}</span>
          ))}
        </div>
      </div>

      {/* Stamp */}
      {isHovered && (
        <motion.div
          initial={{ scale: 3, opacity: 0, rotate: 45 }}
          animate={{ scale: 1, opacity: 1, rotate: -15 }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 border-[4px] md:border-[6px] border-[#f0777b] text-[#f0777b] px-3 md:px-4 py-1.5 md:py-2 font-headline text-2xl md:text-4xl font-black rounded uppercase mix-blend-multiply bg-white/10"
        >
          Book Nu
        </motion.div>
      )}
    </motion.div>
  );
};

export default Polaroid;
