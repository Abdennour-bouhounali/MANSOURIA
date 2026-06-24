import React from 'react';
import { motion } from 'framer-motion';
import { Award, ArrowRight, Clock, MapPin, Calendar, Heart, Users, Sparkles, Phone, Compass, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

// High-end Framer Motion configurations
const transitionPremium = { duration: 1.4, ease: [0.16, 1, 0.3, 1] };

const fUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-120px" },
  transition: transitionPremium
};

const fRight = {
  initial: { opacity: 0, x: -50 },
  whileInView: { opacity: 1, x: 0 },
  viewport: { once: true },
  transition: transitionPremium
};

const fLeft = {
  initial: { opacity: 0, x: 50 },
  whileInView: { opacity: 1, x: 0 },
  viewport: { once: true },
  transition: transitionPremium
};

const staggerChild = {
  initial: {},
  whileInView: {
    transition: {
      staggerChildren: 0.12
    }
  },
  viewport: { once: true, margin: "-80px" }
};

// 1. HERO SECTION (Staggered text reveal, luxury spacing, moucharabieh overlay)
export function HeroSection({ onOpenReserve }) {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden bg-[#070605]">
      {/* Cinematic Parallax Background */}
      <div className="absolute inset-0 z-0">
        <motion.div 
          initial={{ scale: 1.15, opacity: 0 }}
          animate={{ scale: 1.02, opacity: 0.8 }}
          transition={{ duration: 2.8, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/images/Pasted image (6).png')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0b0a09] via-black/55 to-black/35" />
      </div>

      {/* Luxury Gold Shimmering Radial Gradient & Fine Texture Overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(197,155,108,0.06)_0%,transparent_65%)] z-0" />
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none z-0" style={{ backgroundImage: "radial-gradient(circle, #c59b6c 1px, transparent 1px)", backgroundSize: "20px 20px" }} />

      {/* Arch-inspired Double Gold Border Frame */}
      <div className="absolute inset-x-8 inset-y-24 border border-brand-gold/10 pointer-events-none hidden md:block z-10" />
      <div className="absolute inset-x-9 inset-y-25 border border-brand-gold/5 pointer-events-none hidden md:block z-10" />

      {/* Hero Content */}
      <div className="relative max-w-4xl mx-auto text-center px-6 z-20 flex flex-col items-center justify-center h-full pt-16">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.2 }}
          className="mb-4"
        >
          <div className="inline-flex items-center gap-2 border border-brand-gold/45 bg-black/70 px-5 py-2 text-brand-gold text-[10px] sm:text-xs uppercase tracking-[0.25em] font-light backdrop-blur-md">
            <Award className="w-3.5 h-3.5 text-brand-gold" />
            <span>Sélection Officielle Guide Michelin</span>
          </div>
        </motion.div>

        <div className="space-y-4 max-w-3xl">
          <h1 className="overflow-hidden">
            <motion.span 
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
              className="block font-serif text-5xl sm:text-7xl lg:text-9xl text-brand-cream tracking-[0.03em] font-light leading-none"
            >
              Mansouria
            </motion.span>
          </h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.7 }}
            className="font-serif italic text-lg sm:text-2xl text-brand-gold/90 max-w-2xl mx-auto font-light leading-relaxed"
          >
            "Chaque plat raconte une histoire, chaque visite devient un souvenir."
          </motion.p>
        </div>

        <motion.div 
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 1.5, delay: 0.9 }}
          className="h-[1px] w-28 bg-gradient-to-r from-transparent via-brand-gold/50 to-transparent mx-auto my-6"
        />

        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 1.1 }}
          className="font-sans text-[10px] sm:text-xs tracking-[0.35em] text-stone-200 font-normal max-w-xl mx-auto uppercase"
        >
          Une cuisine ethnologique d'exception signée Chef Fatéma Hal
        </motion.p>

        {/* CTA Buttons with Elegant Hover */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1], delay: 1.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8 w-full sm:w-auto"
        >
          <motion.button 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onOpenReserve}
            className="w-full sm:w-auto bg-brand-gold hover:bg-brand-gold/90 text-brand-dark px-10 py-4.5 font-serif text-xs uppercase tracking-widest transition-all duration-300 font-semibold shadow-2xl rounded-none cursor-pointer border border-brand-gold"
          >
            Réserver une table
          </motion.button>
          <Link 
            to="/la-carte" 
            className="w-full sm:w-auto border border-white/20 hover:border-brand-gold hover:bg-white/5 text-white hover:text-brand-gold px-10 py-4.5 font-serif text-xs uppercase tracking-widest transition-all duration-300 backdrop-blur-sm rounded-none text-center"
          >
            Découvrir la carte
          </Link>
        </motion.div>
      </div>

      {/* Down Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2 text-stone-500 z-10 hidden sm:flex">
        <span className="text-[9px] uppercase tracking-[0.25em] font-light">Défiler</span>
        <motion.div 
          animate={{ y: [0, 8, 0] }} 
          transition={{ repeat: Infinity, duration: 1.8 }}
          className="w-1 h-1.5 rounded-full bg-brand-gold"
        />
      </div>
    </section>
  );
}

// 2. MICHELIN RECOGNITION BADGE SECTION (Atmospheric text card, crimson glow)
export function MichelinBadgeSection() {
  return (
    <section className="bg-[#0b0a09] py-20 border-b border-brand-gold/10 px-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(230,57,70,0.02)_0%,transparent_60%)] pointer-events-none" />
      
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16 relative z-10">
        <motion.div 
          variants={fUp}
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true, margin: "-80px" }}
          className="flex-shrink-0 relative group"
        >
          <div className="absolute inset-0 bg-[#e63946]/20 rounded-full blur-xl scale-90 group-hover:scale-110 transition-transform duration-700" />
          <div className="relative border border-[#e63946]/30 p-4 rounded-full bg-black/40">
            <Award className="w-14 h-14 text-[#e63946] filter drop-shadow-[0_0_10px_rgba(230,57,70,0.3)]" />
          </div>
        </motion.div>
        
        <motion.div 
          variants={fUp}
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true, margin: "-80px" }}
          className="space-y-4 text-center md:text-left max-w-2xl"
        >
          <span className="text-[10px] uppercase tracking-[0.25em] text-brand-gold font-light block">
            L'EXCELLENCE RECONNUE — GUIDE MICHELIN
          </span>
          <p className="font-serif italic text-lg sm:text-xl md:text-2xl text-stone-100 font-normal leading-relaxed">
            "Sous les lanternes de cuivre ciselé, la magie opère. La cuisine marocaine traditionnelle s'exprime avec un raffinement et une sincérité exemplaires. Un voyage inoubliable."
          </p>
          <div className="h-[1px] w-14 bg-gradient-to-r from-brand-gold/40 to-transparent mx-auto md:mx-0 mt-3" />
        </motion.div>
      </div>
    </section>
  );
}

// 3. STORY SECTION (Double border, staggered info, high contrast)
export function StorySection() {
  return (
    <section className="bg-[#0b0a09] py-28 px-6 md:px-12 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
      {/* Story Narrative */}
      <motion.div 
        variants={fRight}
        initial="initial"
        whileInView="whileInView"
        viewport={{ once: true }}
        className="space-y-6 lg:col-span-6"
      >
        <span className="text-xs uppercase tracking-[0.3em] text-brand-gold font-light block">
          L'HÉRITAGE DE LA CHEF FATÉMA HAL
        </span>
        <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-brand-cream leading-tight font-light">
          Sauvegarder l'âme des recettes oubliées
        </h2>
        <div className="h-[1px] w-20 bg-brand-gold/60" />
        
        <div className="space-y-4 text-stone-200 font-normal text-sm sm:text-base leading-relaxed">
          <p>
            Fondé en 1984 au cœur de Paris, Mansouria est né d’un rêve d'émancipation et de transmission. Devant les banques qui lui refusaient tout crédit, sa fondatrice la Chef ethnologue <strong>Fatéma Hal</strong> a réuni un cercle d’amies pour financer le restaurant sous forme de <strong>tontine solidaire</strong>.
          </p>
          <p>
            Diplômée de l'École Pratique des Hautes Études, elle a consacré sa vie à collecter les traditions orales de femmes cuisinières à travers tout le Maroc. Aujourd’hui, sa fille <strong>Soraya</strong> pérennise cette cuisine historique — comme la légendaire pastilla et la Mourouzia — pour offrir une table authentique et sincère.
          </p>
        </div>
        
        <div className="pt-4">
          <Link 
            to="/le-restaurant" 
            className="inline-flex items-center gap-2 group text-brand-gold hover:text-brand-cream transition-colors font-serif text-sm tracking-wider"
          >
            <span>Découvrir notre philosophie</span>
            <ArrowRight className="w-4 h-4 transform group-hover:translate-x-2 transition-transform duration-300" />
          </Link>
        </div>
      </motion.div>

      {/* Frame Visual Overlay */}
      <motion.div 
        variants={fLeft}
        initial="initial"
        whileInView="whileInView"
        viewport={{ once: true }}
        className="relative pl-6 pb-6 md:pl-10 md:pb-10 lg:col-span-6"
      >
        <div className="absolute top-0 left-0 w-full h-full border border-brand-gold/15 -z-10 translate-x-3 translate-y-3" />
        <div className="absolute top-1 left-1 w-full h-full border border-brand-gold/5 -z-10 translate-x-4 translate-y-4 hidden sm:block" />
        
        <div className="overflow-hidden shadow-2xl bg-black">
          <motion.img 
            initial={{ scale: 1.1, filter: "brightness(0.7) contrast(1)" }}
            whileInView={{ scale: 1, filter: "brightness(0.9) contrast(1.05)" }}
            viewport={{ once: true }}
            transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
            src="/images/Pasted image (2).png" 
            alt="Intérieur traditionnel marocain Le Mansouria" 
            className="w-full h-[350px] sm:h-[500px] object-cover"
          />
        </div>
        
        <div className="absolute bottom-6 right-6 bg-[#121110]/95 backdrop-blur-md border border-brand-gold/20 p-5 max-w-xs hidden sm:block">
          <span className="text-[9px] uppercase tracking-widest text-brand-gold font-light block mb-1">SALON CHÉRIFIEN</span>
          <p className="font-serif italic text-xs text-stone-300 leading-relaxed">
            "Un décor intime façon riad, sculpté de stuc et habillé de cèdre."
          </p>
        </div>
      </motion.div>
    </section>
  );
}

// 4. SIGNATURE DISHES SECTION (Interactive overlay, gold highlights, hover slide)
export function SignatureDishesSection({ onOpenReserve }) {
  const signatures = [
    {
      name: "Pastilla au Pigeon",
      price: "15 €",
      tag: "Entrée d'Or",
      desc: "Feuilleté de brick extrêmement fin, garni de pigeon mijoté, d'amandes grillées et délicatement parfumé à la cannelle.",
      img: "/images/Pasted image (7).png"
    },
    {
      name: "La Mourouzia",
      price: "23 €",
      tag: "Plat Médiéval (XIIe Siècle)",
      desc: "Agneau fondant confit de longues heures dans les épices Ras el Hanout, miel de fleurs, raisins secs et amandes dorées.",
      img: "/images/Pasted image (3).png"
    },
    {
      name: "Couscous Bidaoui",
      price: "24 €",
      tag: "Tradition pure",
      desc: "Semoule de blé dur de qualité supérieure, roulée patiemment à la main et cuite 3 fois à la vapeur d'un bouillon riche.",
      img: "/images/Pasted image (8).png"
    }
  ];

  return (
    <section className="bg-[#121110] py-28 px-6 md:px-12 border-y border-brand-gold/10 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,rgba(197,155,108,0.03)_0%,transparent_60%)] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto space-y-20 relative z-10">
        <div className="text-center space-y-3">
          <span className="text-xs uppercase tracking-[0.35em] text-brand-gold font-light block">PATRIMOINE CULINAIRE</span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-brand-cream font-light">Nos Chef-d'œuvres</h2>
          <div className="h-[1px] w-14 bg-gradient-to-r from-transparent via-brand-gold/50 to-transparent mx-auto mt-3" />
        </div>

        <motion.div 
          variants={staggerChild}
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10"
        >
          {signatures.map((dish) => (
            <motion.div 
              key={dish.name}
              variants={fUp}
              className="bg-[#0b0a09] border border-white/5 group hover:border-brand-gold/30 transition-all duration-500 flex flex-col justify-between"
            >
              {/* Image with zoom and soft overlay */}
              <div className="overflow-hidden relative h-[260px] bg-black">
                <motion.img 
                  initial={{ scale: 1.05, filter: "brightness(0.7) contrast(1.05)" }}
                  whileHover={{ scale: 1.1, filter: "brightness(0.85) contrast(1.1)" }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  src={dish.img} 
                  alt={dish.name} 
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 left-4 bg-brand-dark/95 border border-brand-gold/40 px-3 py-1.5 font-serif text-[10px] uppercase tracking-widest text-brand-gold backdrop-blur-sm">
                  {dish.tag}
                </div>
              </div>

              {/* Details Content */}
              <div className="p-6 sm:p-8 space-y-4 flex-grow flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-serif text-lg sm:text-xl text-stone-100 group-hover:text-brand-gold transition-colors font-medium">
                      {dish.name}
                    </h3>
                    <span className="font-serif text-brand-gold text-lg flex-shrink-0">{dish.price}</span>
                  </div>
                  <p className="text-xs sm:text-sm text-stone-200 font-normal leading-relaxed">
                    {dish.desc}
                  </p>
                </div>
                
                <div className="pt-4 border-t border-white/5 flex items-center justify-between">
                  <button 
                    onClick={onOpenReserve}
                    className="text-brand-gold hover:text-brand-cream transition-colors text-[10px] uppercase tracking-widest font-medium flex items-center gap-1.5 cursor-pointer group/btn"
                  >
                    <span>Réserver une table</span>
                    <ArrowUpRight className="w-3.5 h-3.5 transform group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform duration-300" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <div className="text-center pt-4">
          <Link 
            to="/la-carte" 
            className="bg-transparent border border-brand-gold/40 text-brand-gold hover:bg-brand-gold hover:text-brand-dark px-10 py-4 font-serif text-xs uppercase tracking-widest transition-all duration-500 inline-block font-medium rounded-none"
          >
            Consulter toute la carte
          </Link>
        </div>
      </div>
    </section>
  );
}

// 5. GALLERY SECTION (Editorial layout, offset borders)
export function GallerySection() {
  const items = [
    { src: "/images/Pasted image (4).png", label: "Art du Couscous et de la Semoule", size: "md:col-span-2 row-span-1" },
    { src: "/images/Pasted image (6).png", label: "Mosaïques et Plâtre Artisanal", size: "col-span-1" },
    { src: "/images/Pasted image (9).png", label: "Sélection de Kémias Froides", size: "col-span-1" },
    { src: "/images/Pasted image (10).png", label: "Raffinement Culinaire", size: "md:col-span-2 row-span-1" }
  ];

  return (
    <section className="bg-[#0b0a09] py-28 px-6 md:px-12">
      <div className="max-w-7xl mx-auto space-y-16">
        <div className="text-center space-y-3">
          <span className="text-xs uppercase tracking-[0.35em] text-brand-gold font-light block">ATMOSPHÈRE TAMISÉE</span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-brand-cream font-light">L'Écrin Mansouria</h2>
          <div className="h-[1px] w-14 bg-gradient-to-r from-transparent via-brand-gold/50 to-transparent mx-auto mt-3" />
        </div>

        <motion.div 
          variants={staggerChild}
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[260px] sm:auto-rows-[320px]"
        >
          {items.map((img, idx) => (
            <motion.div 
              key={idx}
              variants={fUp}
              className={`${img.size} overflow-hidden relative group border border-white/5 bg-black`}
            >
              <motion.img 
                initial={{ scale: 1.05, filter: "brightness(0.7) contrast(1.02)" }}
                whileHover={{ scale: 1.08, filter: "brightness(0.85) contrast(1.08)" }}
                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                src={img.src} 
                alt={img.label} 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0b0a09] via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400 flex items-end p-6 z-10">
                <div className="space-y-1 transform translate-y-3 group-hover:translate-y-0 transition-transform duration-400">
                  <span className="text-[10px] uppercase tracking-widest text-brand-gold font-light block">MANSOURIA PARIS</span>
                  <p className="font-serif text-sm sm:text-base text-brand-cream font-light">{img.label}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

// 6. PRIVATE EVENTS PREVIEW SECTION (Editorial visual contrast)
export function EventsSection() {
  return (
    <section className="bg-[#121110] border-t border-brand-gold/15 grid grid-cols-1 lg:grid-cols-12 overflow-hidden">
      {/* Text column */}
      <motion.div 
        variants={fRight}
        initial="initial"
        whileInView="whileInView"
        viewport={{ once: true }}
        className="py-20 px-8 sm:p-24 flex flex-col justify-center space-y-6 lg:col-span-7"
      >
        <div className="flex items-center gap-2 text-brand-gold">
          <Sparkles className="w-4 h-4" />
          <span className="text-xs uppercase tracking-[0.25em] font-light">RÉCEPTIONS DE PRESTIGE</span>
        </div>
        <h2 className="font-serif text-3xl sm:text-4xl text-brand-cream font-light leading-tight">
          Privatisez nos salons pour vos plus beaux instants
        </h2>
        <div className="h-[1px] w-20 bg-brand-gold/60" />
        <p className="text-stone-200 font-normal text-sm sm:text-base leading-relaxed">
          Pour vos comités de direction, anniversaires, mariages ou dîners de relations publiques, le Mansouria s'adapte à vos désirs. Privatisez nos espaces tamisés et découvrez nos formules cocktails à partager, nos banquets gourmets et nos rituels de service traditionnels.
        </p>
        
        <ul className="space-y-3 pt-2 text-xs sm:text-sm text-stone-200 font-normal">
          <li className="flex items-center gap-3">
            <div className="w-1.5 h-1.5 rounded-full bg-brand-gold" />
            <span>Capacité de 15 à 60 convives assis ou debout.</span>
          </li>
          <li className="flex items-center gap-3">
            <div className="w-1.5 h-1.5 rounded-full bg-brand-gold" />
            <span>Menus personnalisés élaborés par notre Chef.</span>
          </li>
          <li className="flex items-center gap-3">
            <div className="w-1.5 h-1.5 rounded-full bg-brand-gold" />
            <span>Animations traditionnelles sur demande (luth, Gnawa).</span>
          </li>
        </ul>

        <div className="pt-4">
          <Link 
            to="/receptions-privatisation" 
            className="inline-flex items-center gap-2 group text-xs uppercase tracking-widest text-brand-gold hover:text-brand-cream transition-colors font-medium"
          >
            <span>Faire une demande de devis</span>
            <ArrowRight className="w-4 h-4 transform group-hover:translate-x-2 transition-transform duration-300" />
          </Link>
        </div>
      </motion.div>

      {/* Image column */}
      <motion.div 
        variants={fLeft}
        initial="initial"
        whileInView="whileInView"
        viewport={{ once: true }}
        className="relative h-[300px] sm:h-[450px] lg:h-auto overflow-hidden lg:col-span-5 bg-black"
      >
        <motion.img 
          initial={{ scale: 1.08 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.8 }}
          src="/images/Pasted image (4).png" 
          alt="Art de la table marocaine Mansouria" 
          className="absolute inset-0 w-full h-full object-cover filter brightness-75 contrast-105"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#121110]/95 via-transparent to-transparent hidden lg:block" />
      </motion.div>
    </section>
  );
}

// 7. CONTACT / RESERVATION CTA SECTION (High-end coordinates, dual paths)
export function ContactCTASection({ onOpenReserve }) {
  return (
    <section className="py-28 px-6 text-center bg-[#0b0a09] relative overflow-hidden border-t border-brand-gold/10">
      {/* Background soft light */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(197,155,108,0.03)_0%,transparent_75%)] pointer-events-none" />
      
      <div className="max-w-4xl mx-auto space-y-10 relative z-10">
        <span className="text-xs uppercase tracking-[0.35em] text-brand-gold font-light block">L'ART DU PARTAGE</span>
        <h2 className="font-serif text-3xl sm:text-5xl text-brand-cream font-light tracking-wide">
          Prendre Place à Notre Table
        </h2>
        <div className="h-[1px] w-14 bg-gradient-to-r from-transparent via-brand-gold/50 to-transparent mx-auto" />
        
        <p className="text-stone-200 font-normal text-sm sm:text-base leading-relaxed max-w-xl mx-auto">
          Pour garantir la fraîcheur de notre semoule roulée à la main et de notre pigeon confit, les places à notre table sont limitées. Confiez-nous votre table et vivez un moment d'exception.
        </p>

        {/* Coordinates grid (clean, elegant borders) */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-2xl mx-auto py-8 border-y border-white/5 text-xs sm:text-sm text-stone-200 font-normal">
          <div className="flex flex-col items-center gap-2">
            <div className="border border-brand-gold/25 p-2 rounded-full mb-1">
              <MapPin className="w-4 h-4 text-brand-gold" />
            </div>
            <span className="text-brand-cream font-medium">Adresse</span>
            <span>60 Rue de Charonne, 75011 Paris</span>
          </div>
          
          <div className="flex flex-col items-center gap-2">
            <div className="border border-brand-gold/25 p-2 rounded-full mb-1">
              <Phone className="w-4 h-4 text-brand-gold" />
            </div>
            <span className="text-brand-cream font-medium">Téléphone</span>
            <a href="tel:0611157350" className="hover:text-brand-gold transition-colors font-normal">06 11 15 73 50</a>
          </div>
          
          <div className="flex flex-col items-center gap-2">
            <div className="border border-brand-gold/25 p-2 rounded-full mb-1">
              <Clock className="w-4 h-4 text-brand-gold" />
            </div>
            <span className="text-brand-cream font-medium">Ouverture</span>
            <span>Dîner du Mardi au Samedi</span>
          </div>
        </div>

        {/* Action CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4 w-full sm:w-auto">
          <motion.button 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onOpenReserve}
            className="w-full sm:w-auto bg-brand-gold hover:bg-brand-gold/90 text-brand-dark px-12 py-4.5 font-serif text-xs uppercase tracking-widest transition-all duration-300 font-semibold shadow-2xl rounded-none cursor-pointer border border-brand-gold"
          >
            Réserver en ligne
          </motion.button>
          
          <Link 
            to="/contact"
            className="w-full sm:w-auto border border-white/20 hover:border-brand-gold hover:bg-white/5 text-white hover:text-brand-gold px-12 py-4.5 font-serif text-xs uppercase tracking-widest transition-all duration-300 rounded-none text-center"
          >
            Nous contacter
          </Link>
        </div>
      </div>
    </section>
  );
}

// MAIN ASSEMBLY
export default function Accueil({ onOpenReserve }) {
  return (
    <div className="bg-[#0b0a09] text-stone-200 overflow-x-hidden">
      <HeroSection onOpenReserve={onOpenReserve} />
      <MichelinBadgeSection />
      <StorySection />
      <SignatureDishesSection onOpenReserve={onOpenReserve} />
      <GallerySection />
      <EventsSection />
      <ContactCTASection onOpenReserve={onOpenReserve} />
    </div>
  );
}
