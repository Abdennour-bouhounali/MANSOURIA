import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Calendar, Users, Briefcase, Award, CheckCircle, Mail, MapPin } from 'lucide-react';

export default function Privatisation() {
  const [submitted, setSubmitted] = useState(false);
  const [eventData, setEventData] = useState({
    eventType: 'Repas d\'Affaires',
    guests: '30',
    date: '',
    name: '',
    company: '',
    email: '',
    phone: '',
    details: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleReset = () => {
    setEventData({
      eventType: 'Repas d\'Affaires',
      guests: '30',
      date: '',
      name: '',
      company: '',
      email: '',
      phone: '',
      details: ''
    });
    setSubmitted(false);
  };

  const services = [
    {
      title: 'Buffet Cocktail & Dînatoire',
      description: 'Idéal pour des soirées d\'entreprise ou des cocktails décontractés. Une farandole de briwattes chaudes croustillantes, pastillas miniatures, kémias froides en verrines et douceurs sucrées.',
      capacity: 'Jusqu\'à 60 personnes',
      features: ['Pièces cocktail salées & sucrées', 'Animations découpe et service du thé', 'Vins fins marocains sélectionnés']
    },
    {
      title: 'Repas Assis Traditionnel',
      description: 'Pour des célébrations familiales, mariages intimistes ou dîners d\'affaires prestigieux. Un repas servi à table dans le respect de l\'étiquette marocaine avec nos couscous et tajines signatures.',
      capacity: 'De 15 à 50 convives',
      features: ['Menu personnalisé sur-mesure', 'Lumière feutrée exclusive', 'Service attentionné de prestige']
    },
    {
      title: 'Animations Culturelles',
      description: 'Sublimez votre soirée avec des spectacles authentiques. Nous pouvons organiser des concerts de luth (Oud), de musique arabo-andalouse traditionnelle ou des rituels de service du thé.',
      capacity: 'Sur demande',
      features: ['Musiciens traditionnels en direct', 'Tatouage au henné traditionnel', 'Décors et lumières sur-mesure']
    }
  ];

  return (
    <div className="bg-[#0b0a09] pt-28 text-stone-200 min-h-screen font-sans">
      
      {/* 1. HERO */}
      <section className="relative py-20 px-6 bg-[#121110] border-b border-brand-gold/10 text-center">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(197,155,108,0.03)_0%,transparent_70%)]" />
        <div className="relative max-w-3xl mx-auto space-y-4 z-10">
          <span className="text-xs uppercase tracking-[0.3em] text-brand-gold font-light block">ÉVÉNEMENTS D'EXCEPTION</span>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-brand-cream font-light tracking-wide">
            Réceptions & Privatisation
          </h1>
          <p className="text-stone-400 font-light text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
            Mettez le Maroc à l'honneur pour vos événements privés ou professionnels. Privatisez nos salons chaleureux et offrez un voyage inoubliable à vos convives.
          </p>
        </div>
      </section>

      {/* 2. SERVICES LIST */}
      <section className="py-20 px-6 max-w-7xl mx-auto space-y-16">
        <div className="text-center space-y-2">
          <span className="text-xs uppercase tracking-[0.2em] text-brand-gold font-light">NOS FORMULES SUR-MESURE</span>
          <h2 className="font-serif text-3xl text-brand-cream font-light">Des Prestations Clés en Main</h2>
          <div className="h-[1px] w-12 bg-brand-gold/40 mx-auto mt-2" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((svc, idx) => (
            <motion.div
              viewport={{ once: true }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1, duration: 0.6 }}
              key={svc.title}
              className="bg-[#121110] border border-white/5 p-8 flex flex-col justify-between hover:border-brand-gold/20 transition-all duration-300"
            >
              <div className="space-y-4">
                <h3 className="font-serif text-xl text-brand-gold">{svc.title}</h3>
                <p className="text-xs text-stone-400 leading-relaxed font-light">{svc.description}</p>
                <div className="h-[1px] bg-white/5 my-4" />
                <ul className="space-y-2 text-xs text-stone-300 font-light">
                  {svc.features.map(f => (
                    <li key={f} className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-brand-gold" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-4 border-t border-white/5 flex items-center justify-between text-xs">
                <span className="text-stone-500 font-light">Capacité :</span>
                <strong className="text-brand-cream font-medium">{svc.capacity}</strong>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 3. DUAL GRID: STORY & INQUIRY FORM */}
      <section className="bg-[#121110] border-y border-brand-gold/10 py-20 px-6 md:px-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          
          {/* Left Column: Story & Case */}
          <div className="space-y-6 lg:sticky lg:top-36">
            <span className="text-xs uppercase tracking-[0.3em] text-brand-gold font-light block">MARIAGES, ANNIVERSAIRES & SÉMINAIRES</span>
            <h2 className="font-serif text-3xl sm:text-4xl text-brand-cream font-light leading-tight">
              Une Parenthèse Orientale Magique en plein Paris
            </h2>
            <div className="h-[1px] w-20 bg-brand-gold" />
            
            <p className="text-stone-400 font-light text-sm sm:text-base leading-relaxed">
              Qu'il s'agisse d'un anniversaire chaleureux, d'un séminaire d'entreprise haut de gamme ou d'un déjeuner de presse, nos salons s'adaptent à vos besoins. Nos équipes orchestrent le décor, la musique et le menu pour que la magie marocaine opère à chaque instant.
            </p>
            
            <div className="bg-[#0b0a09] border border-brand-gold/20 p-6 space-y-3">
              <span className="text-[10px] uppercase tracking-widest text-brand-gold font-medium block">
                NOTE DE CONCEPTION (B2B HAUTE CONVERSION)
              </span>
              <p className="text-xs text-stone-500 font-light leading-relaxed">
                Les privatisations complètes de restaurant représentent un levier de rentabilité majeur pour Mansouria (panier moyen élevé, commandes fermes). Ce formulaire haut de gamme remplace les simples liens e-mail pour capter les besoins des secrétariats de direction et organisateurs d'événements parisiens de façon structurée et professionnelle.
              </p>
            </div>
          </div>

          {/* Right Column: Form or Success */}
          <div className="bg-[#0b0a09] border border-white/5 p-6 sm:p-10 relative">
            <AnimatePresence mode="wait">
              {!submitted ? (
                <motion.form 
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit} 
                  className="space-y-4 text-left"
                >
                  <h3 className="font-serif text-2xl text-brand-cream border-b border-white/5 pb-4">Demande de Devis</h3>
                  
                  {/* Event Type & Guests */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] uppercase tracking-widest text-stone-400">Nature de l'événement</label>
                      <select 
                        value={eventData.eventType}
                        onChange={(e) => setEventData({...eventData, eventType: e.target.value})}
                        className="w-full bg-[#1c1a19] border border-white/10 rounded-none py-2 px-3 text-sm text-stone-200 focus:outline-none focus:border-brand-gold"
                      >
                        <option value="Repas d'Affaires">Repas d'Affaires / Séminaire</option>
                        <option value="Mariage Intime">Mariage Intime</option>
                        <option value="Anniversaire">Anniversaire / Fête Privée</option>
                        <option value="Cocktail Dinatoire">Cocktail Dînatoire d'Entreprise</option>
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] uppercase tracking-widest text-stone-400">Nombre estimé de convives</label>
                      <select 
                        value={eventData.guests}
                        onChange={(e) => setEventData({...eventData, guests: e.target.value})}
                        className="w-full bg-[#1c1a19] border border-white/10 rounded-none py-2 px-3 text-sm text-stone-200 focus:outline-none focus:border-brand-gold"
                      >
                        <option value="15-20">De 15 à 20 personnes</option>
                        <option value="20-40">De 20 à 40 personnes</option>
                        <option value="40-60">De 40 à 60 personnes</option>
                        <option value="60+">Plus de 60 personnes (Privatisation Totale)</option>
                      </select>
                    </div>
                  </div>

                  {/* Date & Name */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] uppercase tracking-widest text-stone-400 font-light flex items-center gap-1">
                        <Calendar className="w-3 h-3 text-brand-gold" />
                        Date souhaitée
                      </label>
                      <input 
                        type="date"
                        required
                        value={eventData.date}
                        onChange={(e) => setEventData({...eventData, date: e.target.value})}
                        className="w-full bg-[#1c1a19] border border-white/10 rounded-none py-2 px-3 text-sm text-stone-200 focus:outline-none focus:border-brand-gold [color-scheme:dark]"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] uppercase tracking-widest text-stone-400">Nom du Responsable</label>
                      <input 
                        type="text"
                        required
                        placeholder="M. Jean Martin"
                        value={eventData.name}
                        onChange={(e) => setEventData({...eventData, name: e.target.value})}
                        className="w-full bg-[#1c1a19] border border-white/10 rounded-none py-2 px-3 text-sm text-stone-200 focus:outline-none focus:border-brand-gold placeholder:text-stone-600"
                      />
                    </div>
                  </div>

                  {/* Company & Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] uppercase tracking-widest text-stone-400">Entreprise / Société (Optionnel)</label>
                      <input 
                        type="text"
                        placeholder="Société SARL"
                        value={eventData.company}
                        onChange={(e) => setEventData({...eventData, company: e.target.value})}
                        className="w-full bg-[#1c1a19] border border-white/10 rounded-none py-2 px-3 text-sm text-stone-200 focus:outline-none focus:border-brand-gold placeholder:text-stone-600"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] uppercase tracking-widest text-stone-400">Adresse E-mail</label>
                      <input 
                        type="email"
                        required
                        placeholder="contact@entreprise.fr"
                        value={eventData.email}
                        onChange={(e) => setEventData({...eventData, email: e.target.value})}
                        className="w-full bg-[#1c1a19] border border-white/10 rounded-none py-2 px-3 text-sm text-stone-200 focus:outline-none focus:border-brand-gold placeholder:text-stone-600"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] uppercase tracking-widest text-stone-400">Téléphone de contact</label>
                    <input 
                      type="tel"
                      required
                      placeholder="06 12 34 56 78"
                      value={eventData.phone}
                      onChange={(e) => setEventData({...eventData, phone: e.target.value})}
                      className="w-full bg-[#1c1a19] border border-white/10 rounded-none py-2 px-3 text-sm text-stone-200 focus:outline-none focus:border-brand-gold placeholder:text-stone-600"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] uppercase tracking-widest text-stone-400">Détails du projet (Menu souhaité, musique, discours...)</label>
                    <textarea 
                      rows="3"
                      placeholder="Ex: Nous souhaitons un repas assis avec formule vin compris pour 30 collaborateurs..."
                      value={eventData.details}
                      onChange={(e) => setEventData({...eventData, details: e.target.value})}
                      className="w-full bg-[#1c1a19] border border-white/10 rounded-none py-2 px-3 text-sm text-stone-200 focus:outline-none focus:border-brand-gold placeholder:text-stone-600 resize-none"
                    />
                  </div>

                  <button 
                    type="submit"
                    className="w-full bg-brand-gold hover:bg-brand-gold/90 text-brand-dark py-3.5 font-serif text-sm uppercase tracking-widest transition-colors font-semibold"
                  >
                    Envoyer ma demande de devis
                  </button>
                </motion.form>
              ) : (
                <motion.div 
                  key="success"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-6 text-center py-8"
                >
                  <div className="mx-auto w-16 h-16 rounded-full bg-brand-gold/10 border border-brand-gold/40 flex items-center justify-center text-brand-gold">
                    <CheckCircle className="w-8 h-8" />
                  </div>
                  <div className="space-y-2">
                    <span className="text-[10px] uppercase tracking-widest text-brand-gold font-medium">DEMANDE ENVOYÉE</span>
                    <h3 className="font-serif text-2xl text-brand-cream">Projet Enregistré</h3>
                    <p className="text-xs text-stone-400 font-light leading-relaxed max-w-sm mx-auto">
                      Merci <strong>{eventData.name}</strong>. Votre demande de privatisation virtuelle pour le <strong>{eventData.date}</strong> a bien été prise en compte par notre équipe événementielle.
                    </p>
                  </div>

                  <div className="bg-[#1c1a19] p-4 border border-white/5 text-left text-xs text-stone-300 font-light max-w-sm mx-auto space-y-1">
                    <p><strong className="text-brand-gold font-normal">Type :</strong> {eventData.eventType}</p>
                    <p><strong className="text-brand-gold font-normal">Convives :</strong> {eventData.guests} personnes</p>
                    <p><strong className="text-brand-gold font-normal">Email :</strong> {eventData.email}</p>
                  </div>

                  <div className="bg-brand-gold/5 border border-brand-gold/25 p-4 rounded text-left text-xs text-brand-gold/90 leading-relaxed max-w-sm mx-auto">
                    <p className="font-semibold uppercase tracking-wider mb-1">Concept Démo :</p>
                    <p className="font-light">
                      Cette soumission virtuelle valide la cinématique de capture B2B. Dans le site final, cela enverrait instantanément une notification Slack/Email aux gestionnaires et générerait un PDF de pré-devis automatique.
                    </p>
                  </div>

                  <button 
                    onClick={handleReset}
                    className="bg-brand-gold text-brand-dark px-6 py-2.5 font-serif text-xs uppercase tracking-widest hover:bg-brand-gold/90 transition-colors font-semibold"
                  >
                    Faire une autre demande
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>
      </section>

    </div>
  );
}
