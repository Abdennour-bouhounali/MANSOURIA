import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar, Users, Clock, Compass, Check, ArrowRight, Heart } from 'lucide-react';

export default function ReservationModal({ isOpen, onClose }) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    guests: '2',
    date: new Date().toISOString().split('T')[0],
    time: '19:30',
    room: 'Salon Chérifien',
    name: '',
    email: '',
    phone: '',
    notes: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setStep(2); // Show confirmation screen
  };

  const handleReset = () => {
    setFormData({
      guests: '2',
      date: new Date().toISOString().split('T')[0],
      time: '19:30',
      room: 'Salon Chérifien',
      name: '',
      email: '',
      phone: '',
      notes: ''
    });
    setStep(1);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 overflow-y-auto flex items-center justify-center p-4 font-sans">
      <AnimatePresence mode="wait">
        {step === 1 ? (
          <motion.div
            key="form"
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            className="bg-[#121110] border border-brand-gold/30 p-6 sm:p-8 rounded-none w-full max-w-lg shadow-2xl relative"
          >
            <button 
              onClick={onClose}
              className="absolute top-4 right-4 text-stone-400 hover:text-brand-gold transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="text-center mb-6">
              <span className="font-serif text-xs uppercase tracking-widest text-brand-gold">RÉSERVATION DIRECTE</span>
              <h3 className="font-serif text-2xl text-brand-cream mt-1">Réserver une Table</h3>
              <div className="h-[1px] w-12 bg-brand-gold/40 mx-auto mt-3" />
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 text-left">
              {/* Guests and Date */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] uppercase tracking-widest text-stone-400 flex items-center gap-1">
                    <Users className="w-3 h-3 text-brand-gold" />
                    Convives
                  </label>
                  <select 
                    value={formData.guests}
                    onChange={(e) => setFormData({...formData, guests: e.target.value})}
                    className="w-full bg-[#1c1a19] border border-white/10 rounded-none py-2 px-3 text-sm text-stone-200 focus:outline-none focus:border-brand-gold"
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8].map(n => (
                      <option key={n} value={n}>{n} personne{n > 1 ? 's' : ''}</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] uppercase tracking-widest text-stone-400 flex items-center gap-1">
                    <Calendar className="w-3 h-3 text-brand-gold" />
                    Date
                  </label>
                  <input 
                    type="date"
                    value={formData.date}
                    onChange={(e) => setFormData({...formData, date: e.target.value})}
                    required
                    className="w-full bg-[#1c1a19] border border-white/10 rounded-none py-2 px-3 text-sm text-stone-200 focus:outline-none focus:border-brand-gold [color-scheme:dark]"
                  />
                </div>
              </div>

              {/* Time and Room */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] uppercase tracking-widest text-stone-400 flex items-center gap-1">
                    <Clock className="w-3 h-3 text-brand-gold" />
                    Heure
                  </label>
                  <select 
                    value={formData.time}
                    onChange={(e) => setFormData({...formData, time: e.target.value})}
                    className="w-full bg-[#1c1a19] border border-white/10 rounded-none py-2 px-3 text-sm text-stone-200 focus:outline-none focus:border-brand-gold"
                  >
                    <optgroup label="Déjeuner">
                      <option value="12:00">12:00</option>
                      <option value="12:30">12:30</option>
                      <option value="13:00">13:00</option>
                    </optgroup>
                    <optgroup label="Dîner">
                      <option value="19:00">19:00</option>
                      <option value="19:30">19:30</option>
                      <option value="20:00">20:00</option>
                      <option value="20:30">20:30</option>
                      <option value="21:00">21:00</option>
                    </optgroup>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] uppercase tracking-widest text-stone-400 flex items-center gap-1">
                    <Compass className="w-3 h-3 text-brand-gold" />
                    Ambiance
                  </label>
                  <select 
                    value={formData.room}
                    onChange={(e) => setFormData({...formData, room: e.target.value})}
                    className="w-full bg-[#1c1a19] border border-white/10 rounded-none py-2 px-3 text-sm text-stone-200 focus:outline-none focus:border-brand-gold"
                  >
                    <option value="Salon Chérifien">Le Salon Chérifien (Traditionnel & Feutré)</option>
                    <option value="La verrière">La Verrière Lumineuse (Contemporain)</option>
                    <option value="Salon des Épices">Salon des Épices (Privatif & Intime)</option>
                  </select>
                </div>
              </div>

              {/* Personal Info */}
              <div className="space-y-3 pt-2">
                <div className="space-y-1">
                  <label className="text-[10px] uppercase tracking-widest text-stone-400">Nom Complet</label>
                  <input 
                    type="text"
                    required
                    placeholder="M. ou Mme. Dupont"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full bg-[#1c1a19] border border-white/10 rounded-none py-2 px-3 text-sm text-stone-200 focus:outline-none focus:border-brand-gold placeholder:text-stone-600"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase tracking-widest text-stone-400">Email</label>
                    <input 
                      type="email"
                      required
                      placeholder="client@luxe.fr"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      className="w-full bg-[#1c1a19] border border-white/10 rounded-none py-2 px-3 text-sm text-stone-200 focus:outline-none focus:border-brand-gold placeholder:text-stone-600"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] uppercase tracking-widest text-stone-400">Téléphone</label>
                    <input 
                      type="tel"
                      required
                      placeholder="06 00 00 00 00"
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      className="w-full bg-[#1c1a19] border border-white/10 rounded-none py-2 px-3 text-sm text-stone-200 focus:outline-none focus:border-brand-gold placeholder:text-stone-600"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] uppercase tracking-widest text-stone-400">Demandes Particulières (Allergies, anniversaire...)</label>
                  <textarea 
                    rows="2"
                    placeholder="Ex: Option végétarienne, allergie aux fruits à coque..."
                    value={formData.notes}
                    onChange={(e) => setFormData({...formData, notes: e.target.value})}
                    className="w-full bg-[#1c1a19] border border-white/10 rounded-none py-2 px-3 text-sm text-stone-200 focus:outline-none focus:border-brand-gold placeholder:text-stone-600 resize-none"
                  />
                </div>
              </div>

              {/* Submit CTA */}
              <button 
                type="submit"
                className="w-full bg-brand-gold hover:bg-brand-gold/90 text-brand-dark py-3.5 font-serif text-sm uppercase tracking-widest transition-all duration-300 flex items-center justify-center gap-2 mt-4"
              >
                <span>Confirmer ma demande de table</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              
              <p className="text-[10px] text-stone-500 font-light text-center">
                * Les réservations sont traitées instantanément. Une confirmation par SMS et e-mail vous sera adressée.
              </p>
            </form>
          </motion.div>
        ) : (
          <motion.div
            key="confirmation"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="bg-[#121110] border border-brand-gold/30 p-8 rounded-none w-full max-w-md shadow-2xl relative text-center space-y-6"
          >
            <div className="mx-auto w-16 h-16 rounded-full bg-brand-gold/10 border border-brand-gold/40 flex items-center justify-center text-brand-gold mb-2">
              <Check className="w-8 h-8" />
            </div>

            <div className="space-y-2">
              <span className="text-[10px] uppercase tracking-widest text-brand-gold font-medium">DEMANDE EFFECTUÉE</span>
              <h3 className="font-serif text-2xl text-brand-cream">Table Réservée</h3>
              <p className="text-xs text-stone-400">
                Merci {formData.name}, votre demande virtuelle a été enregistrée.
              </p>
            </div>

            <div className="bg-[#1c1a19] p-4 border border-white/5 rounded-none text-left space-y-2 text-xs">
              <p className="text-stone-500">Détails de la réservation :</p>
              <div className="grid grid-cols-2 gap-y-2 text-stone-300 font-light">
                <div><span>Convives:</span> <strong className="text-brand-cream">{formData.guests} pers.</strong></div>
                <div><span>Heure:</span> <strong className="text-brand-cream">{formData.time}</strong></div>
                <div><span>Date:</span> <strong className="text-brand-cream">{formData.date}</strong></div>
                <div><span>Ambiance:</span> <strong className="text-brand-cream">{formData.room}</strong></div>
              </div>
            </div>

            {/* Pitch Explanation */}
            <div className="bg-brand-gold/5 border border-brand-gold/20 p-4 text-xs text-brand-gold/90 rounded-none text-left leading-relaxed space-y-2">
              <p className="font-semibold uppercase tracking-wider flex items-center gap-1">
                <Heart className="w-3.5 h-3.5 fill-current" />
                Note pour Mansouria :
              </p>
              <p className="font-light">
                Cette étape démontre le tunnel de réservation d'un site de luxe. Dans la version finale, le client recevrait immédiatement un SMS de confirmation. Les données seraient injectées automatiquement dans <strong>Zenchef, Guestonline, TheFork</strong> ou un système de plan de table sur-mesure pour votre restaurant.
              </p>
            </div>

            <button 
              onClick={handleReset}
              className="w-full bg-brand-gold text-brand-dark py-3 font-serif text-xs uppercase tracking-widest hover:bg-brand-gold/90 transition-colors"
            >
              Retour au site
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
