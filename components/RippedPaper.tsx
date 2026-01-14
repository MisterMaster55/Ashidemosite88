
import React from 'react';

interface RippedPaperProps {
  position: 'top' | 'bottom';
  color?: string;
}

const RippedPaper: React.FC<RippedPaperProps> = ({ position, color = '#F9F7F2' }) => {
  return (
    <div 
      className={`absolute left-0 w-full h-12 z-10 pointer-events-none overflow-hidden ${position === 'top' ? 'top-0' : 'bottom-0'}`}
      style={{ transform: position === 'bottom' ? 'rotate(180deg)' : 'none' }}
    >
      <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="w-full h-full">
        <path 
          d="M0,0 L0,50 L25,45 L50,60 L75,35 L100,55 L125,40 L150,65 L175,30 L200,70 L225,35 L250,60 L275,45 L300,75 L325,40 L350,65 L375,30 L400,70 L425,35 L450,60 L475,45 L500,75 L525,40 L550,65 L575,30 L600,70 L625,35 L650,60 L675,45 L700,75 L725,40 L750,65 L775,30 L800,70 L825,35 L850,60 L875,45 L900,75 L925,40 L950,65 L975,30 L1000,70 L1025,35 L1050,60 L1075,45 L1100,75 L1125,40 L1150,65 L1175,30 L1200,70 L1200,0 Z" 
          fill={color} 
        />
      </svg>
    </div>
  );
};

export default RippedPaper;
