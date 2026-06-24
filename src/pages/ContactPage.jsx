import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, Mail, MapPin, Clock, Award, CheckCircle, ArrowRight, ShieldCheck } from 'lucide-react';

export default function ContactPage() {
  const [pitchSubmitted, setPitchSubmitted] = useState(false);
  const [pitchData, setPitchData] = useState({
    name: 'Soraya Lollis',
    email: 'lollisoraya@yahoo.fr',
    phone: '06 11 15 73 50',
    subject: 'Lancement de la refonte du site',
    message: 'Bonjour, j\'ai examiné cette démonstration de site web de luxe. J\'aimerais en savoir plus sur les modalités de personnalisation, les tarifs de développement et l\'intégration de notre système de réservation.'
  });

  const handlePitchSubmit = (e) => {
    e.preventDefault();
    setPitchSubmitted(true);
  };

  return (
    <div className="bg-[#0b0a09] pt-28 text-stone-200 min-h-screen font-sans">
      
      {/* 1. HERO */}
      <section className="relative py-20 px-6 bg-[#121110] border-b border-brand-gold/10 text-center">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(197,155,108,0.03)_0%,transparent_70%)]" />
        <div className="relative max-w-3xl mx-auto space-y-4 z-10">
          <span className="text-xs uppercase tracking-[0.3em] text-brand-gold font-light block">NOUS RENDRE VISITE</span>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-brand-cream font-light tracking-wide">
            Contact & Accès
          </h1>
          <p className="text-stone-400 font-light text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
            Situé dans le vibrant 11ème arrondissement de Paris, à deux pas de la Bastille. Rejoignez-nous pour une expérience culinaire inoubliable.
          </p>
        </div>
      </section>

      {/* 2. DUAL COLUMN DETAILS AND MAP */}
      <section className="py-20 px-6 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Info Column */}
        <div className="space-y-12">
          {/* Coordinates */}
          <div className="space-y-6">
            <h2 className="font-serif text-3xl text-brand-cream font-light">Coordonnées</h2>
            <div className="h-[1px] w-16 bg-brand-gold" />
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 text-sm font-light text-stone-400">
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-brand-gold flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-brand-cream font-medium">Adresse</h4>
                    <p className="mt-1 leading-relaxed">
                      60 Rue de Charonne<br />
                      75011 Paris, France
                    </p>
                    <p className="text-xs text-stone-500 mt-2">
                      Métros : Voltaire (L9), Ledru-Rollin (L8), Charonne (L9).<br />
                      Bus : 61, 46. (À 10 min à pied de Bastille & Nation).
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-brand-gold flex-shrink-0" />
                  <div>
                    <h4 className="text-brand-cream font-medium">Téléphone</h4>
                    <a href="tel:0611157350" className="hover:text-brand-gold transition-colors mt-0.5 block">
                      06 11 15 73 50
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-brand-gold flex-shrink-0" />
                  <div>
                    <h4 className="text-brand-cream font-medium">E-mail</h4>
                    <a href="mailto:lollisoraya@yahoo.fr" className="hover:text-brand-gold transition-colors mt-0.5 block">
                      lollisoraya@yahoo.fr
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Hours */}
          <div className="space-y-6">
            <h2 className="font-serif text-3xl text-brand-cream font-light flex items-center gap-2">
              <Clock className="w-6 h-6 text-brand-gold" />
              Horaires d'Ouverture
            </h2>
            <div className="h-[1px] w-16 bg-brand-gold" />
            
            <div className="bg-[#121110] border border-white/5 p-6 rounded-none max-w-lg">
              <ul className="space-y-3.5 text-xs text-stone-400 font-light">
                <li className="flex justify-between border-b border-white/5 pb-2">
                  <span>Mardi (Dîner uniquement)</span>
                  <strong className="text-brand-cream font-normal">19h00 – 21h45</strong>
                </li>
                <li className="flex justify-between border-b border-white/5 pb-2">
                  <span>Mercredi & Jeudi</span>
                  <strong className="text-brand-cream font-normal">12h00 – 14h00 | 19h00 – 21h45</strong>
                </li>
                <li className="flex justify-between border-b border-white/5 pb-2">
                  <span>Vendredi & Samedi</span>
                  <strong className="text-brand-cream font-normal">12h00 – 14h00 | 19h00 – 22h00</strong>
                </li>
                <li className="flex justify-between border-b border-white/5 pb-2">
                  <span>Dimanche (Midi uniquement)</span>
                  <strong className="text-brand-cream font-normal">12h00 – 14h30</strong>
                </li>
                <li className="text-brand-gold/80 italic text-[11px] pt-1">
                  * Fermé le dimanche soir, le lundi toute la journée et le mardi midi.
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Map / Visual Element Column */}
        <div className="space-y-6">
          <h2 className="font-serif text-3xl text-brand-cream font-light">Accès & Quartier</h2>
          <div className="h-[1px] w-16 bg-brand-gold" />
          
          <div className="relative border border-brand-gold/30 bg-[#121110] h-[350px] overflow-hidden flex flex-col justify-center items-center p-6 text-center space-y-4">
            {/* Styled Dark Map Mockup */}
            <div className="absolute inset-0 bg-[#0c0a09] opacity-40 mix-blend-overlay" style={{ backgroundImage: "radial-gradient(circle, #c59b6c 1px, transparent 1px)", backgroundSize: "16px 16px" }} />
            
            <div className="relative z-10 space-y-3 max-w-sm">
              <MapPin className="w-10 h-10 text-brand-gold mx-auto animate-bounce" />
              <h3 className="font-serif text-lg text-brand-cream font-medium">Bastille — Charonne</h3>
              <p className="text-xs text-stone-400 leading-relaxed font-light">
                Situé au 60 Rue de Charonne, dans une rue animée réputée pour ses artisans et ses tables d'auteurs.
              </p>
              
              <div className="bg-[#121110]/95 border border-white/5 p-4 rounded text-left text-[11px] text-stone-400 space-y-2 mt-4">
                <p className="flex justify-between"><strong className="text-brand-gold font-normal">Métro Ledru-Rollin :</strong> <span>Ligne 8 (6 min à pied)</span></p>
                <p className="flex justify-between"><strong className="text-brand-gold font-normal">Métro Voltaire :</strong> <span>Ligne 9 (5 min à pied)</span></p>
                <p className="flex justify-between"><strong className="text-brand-gold font-normal">Métro Bastille :</strong> <span>Ligne 1, 5, 8 (12 min à pied)</span></p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. BUSINESS PITCH CONTACT FORM (CONVERSION OBJECTIVE) */}
      <section className="bg-[#121110] border-t border-brand-gold/20 py-20 px-6 md:px-12">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <Award className="w-12 h-12 text-brand-gold mx-auto" />
          
          <div className="space-y-3">
            <span className="text-xs uppercase tracking-[0.35em] text-brand-gold font-semibold block">ESPACE DÉCIDEUR — PROPRIÉTAIRE</span>
            <h2 className="font-serif text-3xl sm:text-4xl text-brand-cream font-light">
              Donnez à Mansouria l'écrin numérique qu'il mérite
            </h2>
            <div className="h-[1px] w-12 bg-brand-gold/40 mx-auto" />
            <p className="text-stone-400 font-light text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
              Ce site web est un prototype interactif haut de gamme conçu pour illustrer le potentiel de votre marque. Convaincu(e) par cette direction artistique et ce plan de conversion ? Contactez le créateur de cette étude pour lancer le développement de votre nouveau site.
            </p>
          </div>

          <div className="bg-[#0b0a09] border border-brand-gold/30 p-8 sm:p-10 text-left max-w-2xl mx-auto relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-brand-gold/10 text-brand-gold border-l border-b border-brand-gold/20 px-3 py-1 text-[9px] uppercase tracking-wider font-semibold">
              Pitch Direct
            </div>

            <AnimatePresence mode="wait">
              {!pitchSubmitted ? (
                <motion.form 
                  key="pitch-form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handlePitchSubmit} 
                  className="space-y-4"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] uppercase tracking-widest text-stone-400">Votre Nom / Fonction</label>
                      <input 
                        type="text"
                        required
                        value={pitchData.name}
                        onChange={(e) => setPitchData({...pitchData, name: e.target.value})}
                        className="w-full bg-[#1c1a19] border border-white/10 rounded-none py-2.5 px-3 text-sm text-stone-200 focus:outline-none focus:border-brand-gold"
                      />
                    </div>
                    
                    <div className="space-y-1">
                      <label className="text-[10px] uppercase tracking-widest text-stone-400">Votre E-mail</label>
                      <input 
                        type="email"
                        required
                        value={pitchData.email}
                        onChange={(e) => setPitchData({...pitchData, email: e.target.value})}
                        className="w-full bg-[#1c1a19] border border-white/10 rounded-none py-2.5 px-3 text-sm text-stone-200 focus:outline-none focus:border-brand-gold"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] uppercase tracking-widest text-stone-400">Votre Téléphone</label>
                      <input 
                        type="tel"
                        required
                        value={pitchData.phone}
                        onChange={(e) => setPitchData({...pitchData, phone: e.target.value})}
                        className="w-full bg-[#1c1a19] border border-white/10 rounded-none py-2.5 px-3 text-sm text-stone-200 focus:outline-none focus:border-brand-gold"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] uppercase tracking-widest text-stone-400">Sujet de contact</label>
                      <select 
                        value={pitchData.subject}
                        onChange={(e) => setPitchData({...pitchData, subject: e.target.value})}
                        className="w-full bg-[#1c1a19] border border-white/10 rounded-none py-2.5 px-3 text-sm text-stone-200 focus:outline-none focus:border-brand-gold"
                      >
                        <option value="Lancement de la refonte du site">Lancer le projet de Refonte</option>
                        <option value="Personnalisation de la maquette">Personnaliser cette maquette</option>
                        <option value="Demande de devis developpement">Demander les tarifs détaillés</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] uppercase tracking-widest text-stone-400">Message pré-rédigé</label>
                    <textarea 
                      rows="4"
                      required
                      value={pitchData.message}
                      onChange={(e) => setPitchData({...pitchData, message: e.target.value})}
                      className="w-full bg-[#1c1a19] border border-white/10 rounded-none py-2.5 px-3 text-sm text-stone-200 focus:outline-none focus:border-brand-gold resize-none"
                    />
                  </div>

                  <button 
                    type="submit"
                    className="w-full bg-brand-gold hover:bg-brand-gold/90 text-brand-dark py-3.5 font-serif text-sm uppercase tracking-widest transition-colors font-semibold flex items-center justify-center gap-2"
                  >
                    <span>Valider ma demande de contact créatif</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </motion.form>
              ) : (
                <motion.div 
                  key="pitch-success"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-6 text-center py-6"
                >
                  <div className="mx-auto w-16 h-16 rounded-full bg-brand-gold/10 border border-brand-gold/40 flex items-center justify-center text-brand-gold">
                    <CheckCircle className="w-8 h-8" />
                  </div>
                  <div className="space-y-2">
                    <span className="text-[10px] uppercase tracking-widest text-brand-gold font-medium">DEMANDE TRANSMISSE AVEC SUCCÈS</span>
                    <h3 className="font-serif text-2xl text-brand-cream">Message Envoyé !</h3>
                    <p className="text-xs text-stone-400 font-light leading-relaxed max-w-sm mx-auto">
                      Votre demande de contact a été transmise de façon virtuelle. Dans la version finale de production, ce formulaire enverrait directement vos coordonnées au designer UX pour fixer un rendez-vous d'évaluation technique.
                    </p>
                  </div>
                  
                  <div className="bg-[#1c1a19] p-4 border border-white/5 text-[11px] text-stone-400 max-w-sm mx-auto rounded-none text-left space-y-1 font-light">
                    <p><strong>De:</strong> {pitchData.name}</p>
                    <p><strong>E-mail:</strong> {pitchData.email}</p>
                    <p><strong>Sujet:</strong> {pitchData.subject}</p>
                  </div>

                  <div className="flex gap-4 max-w-sm mx-auto pt-2">
                    <button 
                      onClick={handleReset}
                      className="flex-grow bg-brand-gold text-brand-dark py-2.5 font-serif text-xs uppercase tracking-widest hover:bg-brand-gold/90 transition-colors font-semibold"
                    >
                      Modifier le message
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

    </div>
  );
}
