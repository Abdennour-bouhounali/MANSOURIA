import React, { useState } from 'react';
import { Sparkles, BarChart2, ShieldCheck, Heart, Award, ArrowRight, X } from 'lucide-react';
import PitchDashboard from './PitchDashboard';

export default function PitchHeader() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <div className="bg-gradient-to-r from-amber-950 via-[#18120c] to-amber-950 border-b border-brand-gold/30 text-white px-4 sticky top-0 z-50 font-sans flex items-center justify-between shadow-lg h-12">
        <div className="flex items-center gap-2 overflow-hidden mr-2">
          <span className="bg-brand-gold/20 text-brand-gold border border-brand-gold/40 px-2 py-0.5 rounded text-[9px] sm:text-[10px] uppercase font-semibold tracking-wider flex-shrink-0">
            Concept Démo Luxe
          </span>
          <span className="hidden lg:inline text-amber-100/90 font-light text-xs sm:text-sm truncate">
            Une refonte stratégique pour sublimer l'histoire de Mansouria et doubler vos réservations directes.
          </span>
          <span className="hidden sm:inline lg:hidden text-amber-100/90 font-light text-xs truncate">
            Redesign Mansouria : Expérience de Luxe
          </span>
        </div>
        <button 
          onClick={() => setIsOpen(true)}
          className="flex items-center gap-1 bg-brand-gold hover:bg-brand-gold/95 text-brand-dark font-semibold py-1.5 px-3 rounded-full transition-all duration-300 transform hover:scale-105 shadow-md text-[10px] sm:text-xs flex-shrink-0 cursor-pointer"
        >
          <BarChart2 className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Pourquoi ce Redesign ? (Étude d'Impact)</span>
          <span className="inline sm:hidden">Étude d'Impact</span>
          <ArrowRight className="w-3 h-3 ml-0.5" />
        </button>
      </div>

      {isOpen && <PitchDashboard onClose={() => setIsOpen(false)} />}
    </>
  );
}
