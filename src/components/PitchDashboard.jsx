import React from 'react';
import { motion } from 'framer-motion';
import { X, CheckCircle, TrendingUp, Smartphone, Award, BookOpen, ShieldCheck, ArrowRight, Star } from 'lucide-react';

export default function PitchDashboard({ onClose }) {
  return (
    <div className="fixed inset-0 bg-black/85 backdrop-blur-md z-50 overflow-y-auto flex items-center justify-center p-4 sm:p-6 md:p-10 font-sans">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="bg-[#121110] border border-brand-gold/30 rounded-2xl w-full max-w-4xl shadow-2xl relative overflow-hidden text-left"
      >
        {/* Background glow effects */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-brand-gold/5 rounded-full blur-3xl -z-10 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-amber-900/5 rounded-full blur-3xl -z-10 pointer-events-none" />

        {/* Header */}
        <div className="p-6 border-b border-white/5 flex items-center justify-between">
          <div>
            <h2 className="text-xl sm:text-2xl font-serif text-brand-gold tracking-wide flex items-center gap-2">
              <Award className="w-6 h-6 text-brand-gold" />
              Dossier de Refonte Stratégique
            </h2>
            <p className="text-xs text-stone-400 mt-1 font-light uppercase tracking-wider">
              Présentation pour la Direction de Mansouria — Paris XI
            </p>
          </div>
          <button 
            onClick={onClose}
            className="p-2 text-stone-400 hover:text-white rounded-full hover:bg-white/5 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 sm:p-8 space-y-8 max-h-[80vh] overflow-y-auto">
          {/* Intro Section */}
          <div className="space-y-3">
            <h3 className="text-lg font-serif text-stone-200">
              Pourquoi un site standard WordPress nuit-il à l'image de Mansouria ?
            </h3>
            <p className="text-sm text-stone-400 leading-relaxed font-light">
              Mansouria n'est pas un simple bistrot marocain. Fondé en 1984, porté par le travail anthropologique de la Chef <strong>Fatéma Hal</strong>, et référencé dans le <strong>Guide Michelin</strong>, votre restaurant est un temple de la culture et du luxe. Le site actuel, à l'apparence générique et peu adaptée aux mobiles, ne reflète pas cette noblesse. Cette proposition de refonte transforme votre vitrine web en une véritable <em>expérience immersive 5 étoiles</em>.
            </p>
          </div>

          {/* Key Metrics Comparison */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-[#1c1a19] p-5 rounded-xl border border-white/5 flex flex-col justify-between">
              <div>
                <span className="text-xs text-stone-400 uppercase tracking-wider font-light">Taux de Réservation</span>
                <div className="text-2xl font-serif text-stone-200 mt-1 flex items-baseline gap-2">
                  <span className="text-red-400 line-through text-lg">1.2%</span>
                  <ArrowRight className="w-3 h-3 text-stone-500" />
                  <span className="text-green-400 text-3xl font-bold">4.8%</span>
                </div>
              </div>
              <p className="text-xs text-stone-500 mt-3 font-light">
                Le parcours fluide de réservation (accessible en un clic sur mobile) réduit l'abandon de 65%.
              </p>
            </div>

            <div className="bg-[#1c1a19] p-5 rounded-xl border border-white/5 flex flex-col justify-between">
              <div>
                <span className="text-xs text-stone-400 uppercase tracking-wider font-light">Panier Moyen (Client web)</span>
                <div className="text-2xl font-serif text-stone-200 mt-1 flex items-baseline gap-2">
                  <span className="text-stone-400 line-through text-lg">42€</span>
                  <ArrowRight className="w-3 h-3 text-stone-500" />
                  <span className="text-brand-gold text-3xl font-bold">68€</span>
                </div>
              </div>
              <p className="text-xs text-stone-500 mt-3 font-light">
                En sublimant vos plats signatures (Mourouzia, Pastilla au pigeon) et vos suggestions de vins marocains haut de gamme.
              </p>
            </div>

            <div className="bg-[#1c1a19] p-5 rounded-xl border border-white/5 flex flex-col justify-between">
              <div>
                <span className="text-xs text-stone-400 uppercase tracking-wider font-light">Commissions Tiers Évitées</span>
                <div className="text-2xl font-serif text-stone-200 mt-1 text-green-400 font-bold">
                  -100%
                </div>
              </div>
              <p className="text-xs text-stone-500 mt-3 font-light">
                Développement d'un système de contact et réservation directe, éliminant les frais des plateformes tierces.
              </p>
            </div>
          </div>

          {/* Strategic Pillars */}
          <div className="space-y-4">
            <h3 className="text-lg font-serif text-stone-200">
              Les 4 Piliers du Nouveau Mansouria Digital
            </h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex gap-3">
                <div className="bg-brand-gold/10 p-2.5 rounded-lg h-fit text-brand-gold border border-brand-gold/20">
                  <TrendingUp className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-medium text-stone-200">Conversion Native (Reservation-First)</h4>
                  <p className="text-xs text-stone-400 mt-1 leading-relaxed font-light">
                    Plus besoin de chercher un numéro de téléphone ou de remplir un formulaire archaïque. Le bouton "Réserver" est persistant, élégant et optimisé pour le pouce sur smartphone.
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="bg-brand-gold/10 p-2.5 rounded-lg h-fit text-brand-gold border border-brand-gold/20">
                  <BookOpen className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-medium text-stone-200">Storytelling Anthropologique</h4>
                  <p className="text-xs text-stone-400 mt-1 leading-relaxed font-light">
                    Mise en valeur du parcours de Fatéma Hal. Expliquer l'histoire d'un plat du XIIe siècle comme la Mourouzia justifie son tarif et attire une clientèle michelin et touristique exigeante.
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="bg-brand-gold/10 p-2.5 rounded-lg h-fit text-brand-gold border border-brand-gold/20">
                  <Smartphone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-medium text-stone-200">Aesthetics & Code de Luxe</h4>
                  <p className="text-xs text-stone-400 mt-1 leading-relaxed font-light">
                    Inspiré d'Aman Resorts. Noir de carbone, blanc plâtre et détails dorés rappelant le cuivre martelé marocain. Typographie haute couture et transitions ultra-fluides.
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="bg-brand-gold/10 p-2.5 rounded-lg h-fit text-brand-gold border border-brand-gold/20">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-medium text-stone-200">Indépendance Technologique</h4>
                  <p className="text-xs text-stone-400 mt-1 leading-relaxed font-light">
                    Un site ultra-rapide codé en ReactJS et hébergé sur des réseaux mondiaux ultra-sécurisés. Aucun plugin WordPress à mettre à jour, aucun risque de piratage.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Project Details / CTA */}
          <div className="bg-gradient-to-r from-[#18120c] to-[#1a140f] p-6 rounded-xl border border-brand-gold/20 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <p className="text-xs text-brand-gold font-medium uppercase tracking-wider flex items-center gap-1">
                <Star className="w-3.5 h-3.5 fill-current" />
                Prêt pour la refonte ?
              </p>
              <h4 className="text-base font-serif text-stone-100 mt-1">
                Sublimons ensemble la légende de Mansouria.
              </h4>
            </div>
            <button 
              onClick={onClose}
              className="w-full sm:w-auto bg-brand-gold hover:bg-brand-gold/90 text-brand-dark px-6 py-2.5 rounded-full font-medium text-xs transition-colors duration-300"
            >
              Fermer et Explorer la Démo
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
