import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Users, Star, Award, ChevronRight } from 'lucide-react';

export default function Restaurant({ onOpenReserve }) {
  return (
    <div className="bg-[#0b0a09] pt-28 text-stone-200">
      
      {/* 1. HERO BANNER */}
      <section className="relative py-24 px-6 bg-[#121110] border-b border-brand-gold/10 text-center overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(197,155,108,0.04)_0%,transparent_70%)]" />
        <div className="relative max-w-3xl mx-auto space-y-4 z-10">
          <span className="text-xs uppercase tracking-[0.3em] text-brand-gold font-light block">NOTRE PASSION, NOTRE HÉRITAGE</span>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-brand-cream font-light tracking-wide">
            Le Restaurant & Son Histoire
          </h1>
          <p className="text-stone-400 font-light text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
            Plus qu'une table gastronomique, Mansouria est un pont culturel entre le Maroc traditionnel et le cœur de Paris.
          </p>
        </div>
      </section>

      {/* 2. CHEF PORTRAIT & ANTHROPOLOGY */}
      <section className="py-20 px-6 md:px-12 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Left Side: Chef Image */}
        <div className="relative order-2 lg:order-1">
          <div className="absolute inset-0 border border-brand-gold/25 translate-x-3 translate-y-3" />
          <img 
            src="/images/Pasted image (5).png" 
            alt="Chef Fatéma Hal - Fondatrice de Mansouria" 
            className="w-full h-[400px] sm:h-[500px] object-cover shadow-2xl filter brightness-90 contrast-105"
          />
          <div className="absolute top-4 left-4 bg-brand-gold text-brand-dark px-3 py-1 font-serif text-[10px] uppercase tracking-widest font-semibold">
            Chef Fondatrice
          </div>
        </div>

        {/* Right Side: Narrative */}
        <div className="space-y-6 order-1 lg:order-2">
          <div className="flex items-center gap-2 text-brand-gold">
            <BookOpen className="w-5 h-5" />
            <span className="text-xs uppercase tracking-[0.2em] font-light">Anthropologie & Transmission</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl text-brand-cream font-light leading-tight">
            Fatéma Hal, la voix des traditions oubliées
          </h2>
          <div className="h-[1px] w-20 bg-brand-gold" />
          <p className="text-stone-400 font-light text-sm sm:text-base leading-relaxed">
            Née à Oujda au Maroc, diplômée en littérature arabe et en ethnologie à l'École Pratique des Hautes Études (Paris), <strong>Fatéma Hal</strong> a mené sa vie comme un combat pour la reconnaissance des cultures populaires de son pays d'origine.
          </p>
          <p className="text-stone-400 font-light text-sm sm:text-base leading-relaxed">
            Constatant que la cuisine marocaine traditionnelle — complexe et raffinée — reposait uniquement sur une transmission orale de mère en fille menacée par le temps, elle a entrepris de la documenter de manière scientifique. À travers ses livres phares et ses recherches, elle a sauvé de l'oubli des recettes royales, citadines et rurales d'une valeur inestimable.
          </p>
          <p className="text-stone-400 font-light text-sm sm:text-base leading-relaxed">
            Elle a conçu Mansouria (portant le nom de sa propre mère, <em>Mansouria</em>) comme un laboratoire vivant de cette anthropologie culinaire, où chaque épice, chaque texture raconte l'histoire des Berbères, des Arabes et de l'Andalousie.
          </p>
        </div>
      </section>

      {/* 3. THE TONTINE STORY (Historical anecdote) */}
      <section className="bg-[#121110] py-20 px-6 md:px-12 border-y border-brand-gold/10">
        <div className="max-w-4xl mx-auto space-y-8 text-center">
          <Users className="w-10 h-10 text-brand-gold mx-auto" />
          <h2 className="font-serif text-3xl sm:text-4xl text-brand-cream font-light">
            L'Histoire Insolite de la Tontine (1984)
          </h2>
          <div className="h-[1px] w-12 bg-brand-gold/40 mx-auto" />
          <p className="text-stone-400 font-light text-sm sm:text-base leading-relaxed max-w-3xl mx-auto">
            Lorsqu'en 1984, Fatéma Hal décide d'ouvrir Mansouria au 11 Rue Faidherbe, elle se heurte au refus systématique des banques de lui prêter de l'argent. Femme, immigrée, avec des enfants à charge et aucun capital de départ : le projet semblait condamné.
          </p>
          <p className="text-stone-400 font-light text-sm sm:text-base leading-relaxed max-w-3xl mx-auto">
            C'est alors qu'elle rassemble un cercle d'amies et de soutiens. Ensemble, elles créent une <strong>"tontine"</strong> d'un genre nouveau : ses amies lui achètent des carnets de repas à l'avance. C'est grâce à cette confiance collective et à la solidarité des femmes que le premier restaurant a pu ouvrir ses portes. Mansouria est ainsi bâti sur des fondations d'amitié, de rires et de partage.
          </p>
          <div className="bg-[#0b0a09] border border-brand-gold/25 p-6 max-w-2xl mx-auto text-left rounded-none">
            <h4 className="font-serif text-sm text-brand-gold uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <Star className="w-4 h-4 fill-current" />
              Une Transmission Mère-Fille
            </h4>
            <p className="text-xs text-stone-500 font-light leading-relaxed">
              Aujourd'hui, l'histoire se poursuit au 60 Rue de Charonne. C'est sa fille, <strong>Soraya Lollis</strong>, qui gère le lieu avec dévouement. Elle conserve intact le menu patrimonial, tout en apportant une touche de modernité et de rigueur professionnelle digne des plus grandes adresses parisiennes.
            </p>
          </div>
        </div>
      </section>

      {/* 4. IMMERSIVE AESTHETICS (Moroccan Craftsmanship) */}
      <section className="py-20 px-6 md:px-12 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Left Side: Text */}
        <div className="space-y-6">
          <span className="text-xs uppercase tracking-[0.3em] text-brand-gold font-light block">ART DE VIVRE</span>
          <h2 className="font-serif text-3xl sm:text-4xl text-brand-cream font-light leading-tight">
            L'Atmosphère d'un Riad sous les toits de Paris
          </h2>
          <div className="h-[1px] w-20 bg-brand-gold" />
          <p className="text-stone-400 font-light text-sm sm:text-base leading-relaxed">
            Pénétrer dans le restaurant, c'est abandonner le tumulte parisien pour l'intimité tamisée d'une demeure noble de Marrakech ou de Fez. Les effluves d'ambre, de cannelle et de menthe fraîche vous accueillent dès l'entrée.
          </p>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 text-xs font-light text-stone-400">
            <div className="space-y-2">
              <h4 className="text-brand-gold font-serif text-sm">Lumière Ambrée</h4>
              <p className="leading-relaxed">Des lanternes en cuivre ciselées à la main projettent des dentelles de lumière chaude sur les murs en stuc.</p>
            </div>
            <div className="space-y-2">
              <h4 className="text-brand-gold font-serif text-sm">Cèdre et Velours</h4>
              <p className="leading-relaxed">Les boiseries sculptées se mêlent à la douceur des banquettes de velours, idéales pour de longs dîners de partage.</p>
            </div>
          </div>
        </div>

        {/* Right Side: Image Grid */}
        <div className="relative pl-6 pb-6">
          <div className="absolute top-0 left-0 w-full h-full border border-brand-gold/20 -z-10 translate-x-3 translate-y-3" />
          <img 
            src="/images/Pasted image (6).png" 
            alt="Détails intérieurs et artisanat Mansouria" 
            className="w-full h-[350px] sm:h-[450px] object-cover shadow-2xl filter brightness-90 contrast-105"
          />
        </div>
      </section>

      {/* 5. PERSISTENT BOOKING BANNER */}
      <section className="bg-gradient-to-r from-amber-950 via-[#18120c] to-amber-950 py-16 px-6 text-center border-t border-brand-gold/20">
        <div className="max-w-3xl mx-auto space-y-6">
          <Award className="w-10 h-10 text-brand-gold mx-auto" />
          <h3 className="font-serif text-2xl sm:text-3xl text-brand-cream font-light">Participez à la légende</h3>
          <p className="text-sm text-stone-400 font-light max-w-xl mx-auto leading-relaxed">
            Venez déguster des mets inchangés depuis des décennies, préparés avec amour, respect et rigueur ethnologique.
          </p>
          <button 
            onClick={onOpenReserve}
            className="bg-brand-gold text-brand-dark px-8 py-3.5 font-serif text-xs uppercase tracking-widest hover:bg-brand-gold/90 transition-colors font-medium"
          >
            Réserver ma table virtuelle
          </button>
        </div>
      </section>

    </div>
  );
}
