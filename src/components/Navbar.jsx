import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Menu, X, Calendar, Phone } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar({ onOpenReserve }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const navLinks = [
    { name: 'Accueil', path: '/' },
    { name: 'Le Restaurant', path: '/le-restaurant' },
    { name: 'La Carte', path: '/la-carte' },
    { name: 'Réceptions', path: '/receptions-privatisation' },
    { name: 'Contact', path: '/contact' }
  ];

  return (
    <>
      <header 
        className={`fixed top-12 left-0 right-0 z-40 transition-all duration-500 px-4 md:px-8 ${
          isScrolled 
            ? 'py-3 bg-brand-dark/95 backdrop-blur-md border-b border-brand-gold/10 shadow-lg' 
            : 'py-6 bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex flex-col items-start group">
            <span className="font-serif text-xl sm:text-2xl tracking-[0.25em] text-brand-cream group-hover:text-brand-gold transition-colors duration-300">
              LE MANSOURIA
            </span>
            <span className="font-sans text-[8px] sm:text-[9px] tracking-[0.3em] text-brand-gold font-light mt-0.5 uppercase">
              Gastronomie Marocaine — Paris
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === '/'}
                className={({ isActive }) => 
                  `font-sans text-xs uppercase tracking-widest transition-all duration-300 hover:text-brand-gold relative py-1 ${
                    isActive 
                      ? 'text-brand-gold font-semibold' 
                      : 'text-white/90 font-normal'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {link.name}
                    {isActive && (
                      <motion.span 
                        layoutId="activeNavLine"
                        className="absolute bottom-0 left-0 right-0 h-[1px] bg-brand-gold"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* CTAs */}
          <div className="hidden sm:flex items-center gap-4">
            <a 
              href="tel:0611157350"
              className="text-white hover:text-brand-gold transition-colors p-2 text-xs flex items-center gap-1.5 font-sans font-normal tracking-wider"
            >
              <Phone className="w-3.5 h-3.5 text-brand-gold" />
              <span className="hidden md:inline">06 11 15 73 50</span>
            </a>
            
            <button 
              onClick={onOpenReserve}
              className="bg-transparent border border-white/30 text-white hover:bg-brand-gold hover:text-brand-dark hover:border-brand-gold px-5 py-2.5 rounded-none font-serif text-xs uppercase tracking-widest transition-all duration-500 cursor-pointer"
            >
              Réserver une table
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-3 lg:hidden">
            <button 
              onClick={onOpenReserve}
              className="sm:hidden bg-brand-gold/10 border border-brand-gold/30 text-brand-gold p-2 rounded-none hover:bg-brand-gold hover:text-brand-dark transition-all duration-300"
            >
              <Calendar className="w-4 h-4" />
            </button>

            <button 
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-stone-200 hover:text-brand-gold transition-colors"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-[#0b0a09]/98 backdrop-blur-lg z-30 pt-36 px-6 pb-12 flex flex-col justify-between overflow-y-auto lg:hidden"
          >
            <div className="absolute top-0 right-0 w-80 h-80 bg-brand-gold/5 rounded-full blur-3xl -z-10" />

            <div className="flex flex-col gap-6 text-center">
              {navLinks.map((link, idx) => (
                <motion.div
                  key={link.path}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 }}
                >
                  <NavLink
                    to={link.path}
                    end={link.path === '/'}
                    className={({ isActive }) => 
                      `font-serif text-2xl tracking-widest block transition-colors ${
                        isActive ? 'text-brand-gold font-semibold' : 'text-white hover:text-brand-gold'
                      }`
                    }
                  >
                    {link.name}
                  </NavLink>
                </motion.div>
              ))}
            </div>

            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="flex flex-col items-center gap-6 mt-12 border-t border-white/5 pt-8 text-center"
            >
              <div className="space-y-1">
                <p className="font-sans text-[10px] uppercase tracking-widest text-brand-gold">Adresse</p>
                <p className="text-sm font-light text-stone-400">60 Rue de Charonne, 75011 Paris</p>
              </div>

              <div className="space-y-1">
                <p className="font-sans text-[10px] uppercase tracking-widest text-brand-gold">Contact</p>
                <a href="tel:0611157350" className="text-sm font-normal text-white block hover:text-brand-gold transition-colors">
                  06 11 15 73 50
                </a>
              </div>

              <button 
                onClick={() => {
                  setIsOpen(false);
                  onOpenReserve();
                }}
                className="w-full max-w-xs bg-brand-gold text-brand-dark py-3.5 font-serif text-sm uppercase tracking-widest transition-all duration-300"
              >
                Réserver une table
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
