
import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

interface StickerProps {
  children: React.ReactNode;
  className?: string;
  parallaxSpeed?: number;
  rotation?: number;
}

const Sticker: React.FC<StickerProps> = ({ children, className = '', parallaxSpeed = 0.2, rotation = 0 }) => {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [0, -500 * parallaxSpeed]);

  return (
    <motion.div
      style={{ y, rotate: rotation }}
      className={`inline-block drop-shadow-[8px_8px_0px_rgba(0,0,0,0.15)] ${className}`}
    >
      <div className="bg-white p-2 border border-black/10 overflow-hidden">
        {children}
      </div>
    </motion.div>
  );
};

export default Sticker;
