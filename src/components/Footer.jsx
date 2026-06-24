import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Award, ArrowUpRight } from 'lucide-react';

export default function Footer({ onOpenReserve }) {
  return (
    <footer className="bg-[#090807] border-t border-brand-gold/10 pt-16 pb-8 px-4 md:px-8 text-stone-400 font-sans text-xs">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-6 mb-12">
        {/* Branding & Michelin */}
        <div className="space-y-4 md:col-span-1">
          <Link to="/" className="flex flex-col items-start group">
            <span className="font-serif text-xl tracking-[0.2em] text-brand-cream group-hover:text-brand-gold transition-colors">
              LE MANSOURIA
            </span>
            <span className="font-sans text-[8px] tracking-[0.35em] text-brand-gold font-light mt-0.5 uppercase">
              Gastronomie Marocaine
            </span>
          </Link>
          
          <p className="text-stone-500 font-light leading-relaxed mt-4">
            Depuis 1984, une institution culinaire au cœur du 11ème arrondissement de Paris, mêlant tradition gastronomique et ethnologie.
          </p>

          <div className="pt-2">
            <a 
              href="https://guide.michelin.com/fr/fr/ile-de-france/paris/restaurant/mansou" 
              target="_blank" 
              rel="noreferrer"
              className="inline-flex items-center gap-2 border border-brand-gold/30 bg-brand-gold/5 hover:bg-brand-gold/10 px-3 py-2 rounded transition-colors text-brand-gold text-[10px] uppercase tracking-wider"
            >
              <Award className="w-4 h-4" />
              <span>Sélection Guide Michelin</span>
              <ArrowUpRight className="w-3 h-3" />
            </a>
          </div>
        </div>

        {/* Navigation */}
        <div className="space-y-4">
          <h4 className="text-brand-gold font-serif text-sm tracking-wider uppercase">Navigation</h4>
          <ul className="space-y-2.5 font-light text-stone-400">
            <li><Link to="/" className="hover:text-brand-gold transition-colors">Accueil</Link></li>
            <li><Link to="/le-restaurant" className="hover:text-brand-gold transition-colors">Le Restaurant</Link></li>
            <li><Link to="/la-carte" className="hover:text-brand-gold transition-colors">La Carte & Menus</Link></li>
            <li><Link to="/receptions-privatisation" className="hover:text-brand-gold transition-colors">Réceptions & Événements</Link></li>
            <li><Link to="/contact" className="hover:text-brand-gold transition-colors">Nous Trouver & Contact</Link></li>
          </ul>
        </div>

        {/* Hours */}
        <div className="space-y-4">
          <h4 className="text-brand-gold font-serif text-sm tracking-wider uppercase">Horaires</h4>
          <ul className="space-y-2 font-light text-stone-500">
            <li>
              <strong className="text-stone-400 font-medium">Mardi :</strong> 19:00 – 21:45
            </li>
            <li>
              <strong className="text-stone-400 font-medium">Mercredi – Samedi :</strong><br />
              12:00 – 14:00 | 19:00 – 21:45
            </li>
            <li>
              <strong className="text-stone-400 font-medium">Dimanche midi :</strong> 12:00 – 14:30
            </li>
            <li className="text-brand-gold/70 text-[10px] italic pt-1">
              Fermé le dimanche soir, lundi complet et mardi midi.
            </li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="space-y-4">
          <h4 className="text-brand-gold font-serif text-sm tracking-wider uppercase">Contact</h4>
          <ul className="space-y-3 font-light text-stone-400">
            <li className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-brand-gold flex-shrink-0 mt-0.5" />
              <span>60 Rue de Charonne, 75011 Paris</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-brand-gold flex-shrink-0" />
              <a href="tel:0611157350" className="hover:text-brand-gold transition-colors">
                06 11 15 73 50
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-brand-gold flex-shrink-0" />
              <a href="mailto:lollisoraya@yahoo.fr" className="hover:text-brand-gold transition-colors">
                lollisoraya@yahoo.fr
              </a>
            </li>
          </ul>
          
          <div className="pt-2">
            <button 
              onClick={onOpenReserve}
              className="bg-brand-gold text-brand-dark px-4 py-2 font-serif text-[10px] uppercase tracking-widest hover:bg-brand-gold/90 transition-colors"
            >
              Réserver en ligne
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Copyright & Pitch Disclaimer */}
      <div className="max-w-7xl mx-auto pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4 text-stone-600 font-light text-[10px] text-center md:text-left">
        <p>© {new Date().getFullYear()} Le Mansouria. Tous droits réservés.</p>
        <p className="border border-brand-gold/20 bg-brand-gold/5 text-brand-gold/80 px-3 py-1 rounded max-w-md italic">
          MODE CONCEPTEUR : Ce site est une proposition de redesign haut de gamme réalisée pour démontrer l'impact du design d'exception sur les réservations.
        </p>
      </div>
    </footer>
  );
}
