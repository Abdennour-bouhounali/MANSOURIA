import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, Compass, Eye, Heart, Calendar } from 'lucide-react';

export default function Carte({ onOpenReserve }) {
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedDish, setSelectedDish] = useState(null);

  const categories = [
    { id: 'all', name: 'Toute la Carte' },
    { id: 'entrees', name: 'Entrées & Kémias' },
    { id: 'tagines', name: 'Tajines' },
    { id: 'couscous', name: 'Couscous' },
    { id: 'desserts', name: 'Desserts & Boissons' }
  ];

  const menuItems = [
    // Entrees
    {
      id: 'pastilla-pigeon',
      category: 'entrees',
      name: 'Pastilla au Pigeon',
      price: '15 €',
      tag: 'Signature',
      description: 'Feuilleté croustillant de bricks garni de pigeon mijoté, d\'amandes concassées et d\'oignons caramélisés parfumés à la cannelle.',
      image: '/images/Pasted image (7).png',
      details: 'La pastilla (ou Bastella) est le joyau de la cuisine fassie. Réalisée dans les règles de l\'art avec des pigeons désossés et une cuisson longue.'
    },
    {
      id: 'kemias-chaudes',
      category: 'entrees',
      name: 'Kémias Chaudes de Briwattes',
      price: '15 €',
      description: 'Assortiment de 6 feuilles de bricks croustillantes : 2 au fromage de chèvre et menthe, 2 à la viande de bœuf épicée et 2 au poivron confit.',
      image: '/images/Pasted image.png',
      details: 'Les briwattes sont pliées en triangle et frites minute pour garantir un croustillant parfait.'
    },
    {
      id: 'kemias-froides',
      category: 'entrees',
      name: 'Kémias Froides à Partager',
      price: '25 €',
      tag: 'Populaire',
      description: 'Farandole de 6 salades marocaines traditionnelles : Zaalook d\'aubergine, poivrons grillés, pois chiches aux épices, carottes parfumées, salade aux herbes et confiture de tomate à la cannelle.',
      image: '/images/Pasted image (9).png',
      details: 'Un assortiment parfait pour débuter le repas à plusieurs et découvrir les contrastes de la cuisine marocaine.'
    },
    {
      id: 'pastilla-poulet',
      category: 'entrees',
      name: 'Pastilla au Poulet « Bastella »',
      price: '15 €',
      description: 'Feuilleté croustillant au poulet tendre effiloché, amandes dorées et oignons confits.',
      image: '/images/Pasted image (10).png'
    },
    // Tagines
    {
      id: 'mourouzia',
      category: 'tagines',
      name: 'La Mourouzia (Plat du XIIe Siècle)',
      price: '23 €',
      tag: 'Trésor Historique',
      description: 'Gigot d\'agneau fondant confit au Ras el Hanout, miel de fleurs, raisins secs et amandes grillées, accompagné de sa semoule fine parfumée.',
      image: '/images/Pasted image (3).png',
      details: 'Recette historique médiévale. Un équilibre parfait de saveurs sucrées-salées mijotées à feu doux pendant plusieurs heures.'
    },
    {
      id: 'tajine-poulet-olives',
      category: 'tagines',
      name: 'Tajine de Poulet aux Olives & Citron',
      price: '20 €',
      description: 'Poulet fermier mariné, olives vertes, pommes de terre fondantes et écorce de citron confit maison.',
      image: '/images/Pasted image (2).png',
      details: 'Le grand classique des familles marocaines, préparé avec des citrons confits au sel pendant 3 mois.'
    },
    {
      id: 'tajine-agneau-pruneaux',
      category: 'tagines',
      name: 'Tajine d\'Agneau aux Pruneaux & Abricots',
      price: '23 €',
      description: 'Morceaux d\'agneau braisés aux épices douces, pruneaux caramélisés, abricots moelleux et amandes entières.',
      image: '/images/Pasted image (8).png'
    },
    {
      id: 'tajine-berbere-veg',
      category: 'tagines',
      name: 'Tajine Berbère Végétarien',
      price: '18 €',
      description: 'Mijoté de légumes de saison (courgettes, carottes, navets, pommes de terre, tomates) parfumés au coriandre et cumin.',
      image: '/images/Pasted image (6).png'
    },
    // Couscous
    {
      id: 'couscous-mechoui',
      category: 'couscous',
      name: 'Kascsou Méchoui d\'Agneau',
      price: '26 €',
      tag: 'Le Choix du Chef',
      description: 'Morceaux d\'épaule d\'agneau rôtis au four (style Méchoui), semoule fine travaillée à la main, bouillon de légumes, raisins secs et pois chiches.',
      image: '/images/Pasted image (4).png',
      details: 'L\'agneau est d\'abord cuit à l\'étouffée puis doré au four avec du beurre clarifié pour obtenir une croûte croustillante et une chair fondante.'
    },
    {
      id: 'couscous-bidaoui',
      category: 'couscous',
      name: 'Kascsou Bidaoui de Casablanca',
      price: '20 € - 28 €',
      description: 'Semoule fine de blé cuite trois fois à la vapeur, servie avec légumes fondants, bouillon mijoté. Choix de garniture : Poulet (20€), Agneau (24€), Boulettes de bœuf (22€), Brochettes (24€) ou Royal 4 viandes (28€).',
      image: '/images/Pasted image (5).png',
      details: 'Le couscous aux sept légumes typique de la région de Casablanca.'
    },
    // Desserts & Boissons
    {
      id: 'assortiment-patisseries',
      category: 'desserts',
      name: 'Pâtisseries Maison & Thé des Gazelles',
      price: '8,5 €',
      description: 'Assortiment de 4 pâtisseries marocaines traditionnelles (Cornes de gazelle, baklava, ghriba...) confectionnées à base d\'amande et de miel, idéales avec notre thé.',
      image: '/images/Pasted image (7).png',
      details: 'Nos cornes de gazelle sont préparées de façon artisanale avec des amandes douces pilées et de l\'eau de fleur d\'oranger pure.'
    },
    {
      id: 'the-menthe',
      category: 'desserts',
      name: 'Théière de Thé à la Menthe Fraîche',
      price: '10 €',
      description: 'Thé vert de Chine (Gunpowder) infusé avec un généreux bouquet de menthe fraîche et servi selon le rituel traditionnel.',
      image: '/images/Pasted image.png'
    }
  ];

  const filteredItems = activeCategory === 'all' 
    ? menuItems 
    : menuItems.filter(item => item.category === activeCategory);

  return (
    <div className="bg-[#0b0a09] pt-28 text-stone-200 min-h-screen font-sans">
      
      {/* 1. HEADER */}
      <section className="relative py-20 px-6 bg-[#121110] border-b border-brand-gold/10 text-center">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(197,155,108,0.03)_0%,transparent_70%)]" />
        <div className="relative max-w-3xl mx-auto space-y-4 z-10">
          <span className="text-xs uppercase tracking-[0.3em] text-brand-gold font-light block">NOTRE OFFRE GASTRONOMIQUE</span>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-brand-cream font-light tracking-wide">La Carte de Mansouria</h1>
          <p className="text-stone-400 font-light text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
            Découvrez nos recettes ancestrales préservées, nos épices importées d'Oujda et notre semoule fine travaillée entièrement à la main.
          </p>
        </div>
      </section>

      {/* 2. THE DIFFA FEAST (Premium highlight block) */}
      <section className="py-16 px-6 max-w-7xl mx-auto">
        <div className="bg-[#181614] border border-brand-gold/30 p-8 sm:p-12 md:p-16 grid grid-cols-1 lg:grid-cols-3 gap-12 items-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-brand-gold/5 rounded-full blur-3xl" />
          
          <div className="lg:col-span-2 space-y-6">
            <div className="inline-flex items-center gap-2 border border-brand-gold/40 bg-brand-gold/5 px-3 py-1 rounded text-brand-gold text-[10px] uppercase tracking-wider font-semibold">
              <Award className="w-3.5 h-3.5" />
              L'Expérience Authentique
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl text-brand-cream font-light">Le Menu "Diffa" — 36 €</h2>
            <div className="h-[1px] w-20 bg-brand-gold" />
            <p className="text-stone-400 font-light text-sm leading-relaxed">
              La <em>Diffa</em> est la fête marocaine par excellence. Nous avons conçu ce menu pour vous faire vivre un voyage complet dans notre patrimoine. Laissez-vous guider à travers une farandole d'entrées fraîches, un plat de résistance mijoté et la douceur de nos pâtisseries.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4 text-xs font-light text-stone-300">
              <div className="space-y-1.5">
                <span className="text-brand-gold uppercase tracking-wider font-medium text-[10px]">1. Les Entrées</span>
                <p className="text-stone-400 leading-relaxed">Les 6 kémias froides à partager : Zaalook, confiture de tomate à la cannelle, carottes parfumées...</p>
              </div>
              <div className="space-y-1.5">
                <span className="text-brand-gold uppercase tracking-wider font-medium text-[10px]">2. Le Plat au choix</span>
                <p className="text-stone-400 leading-relaxed">Tajine d'agneau pruneaux-amandes OU Tajine de poulet olives-citron OU Couscous Bidaoui aux boulettes.</p>
              </div>
              <div className="space-y-1.5">
                <span className="text-brand-gold uppercase tracking-wider font-medium text-[10px]">3. Le Dessert</span>
                <p className="text-stone-400 leading-relaxed">Verre de thé à la menthe parfumée accompagné de deux cornes de gazelles maison.</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-1 text-center bg-[#0b0a09] border border-white/5 p-8 flex flex-col justify-between h-full space-y-6">
            <div className="space-y-2">
              <span className="text-[10px] uppercase tracking-widest text-stone-500 font-light">TARIF PAR PERSONNE</span>
              <div className="text-4xl font-serif text-brand-cream font-light">36 €</div>
              <p className="text-[10px] text-stone-500 font-light italic">Hors boissons — Servi pour l'ensemble de la table</p>
            </div>
            
            <button 
              onClick={onOpenReserve}
              className="w-full bg-brand-gold hover:bg-brand-gold/90 text-brand-dark py-3 font-serif text-xs uppercase tracking-widest transition-colors font-semibold"
            >
              Réserver pour ce menu
            </button>
          </div>
        </div>
      </section>

      {/* 3. CATEGORY SELECTOR TABS */}
      <section className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex flex-wrap items-center justify-center gap-2 border-b border-white/5 pb-6">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-5 py-2.5 font-sans text-xs uppercase tracking-widest transition-all duration-300 ${
                activeCategory === cat.id
                  ? 'border border-brand-gold text-brand-gold bg-brand-gold/5'
                  : 'text-stone-400 hover:text-brand-gold'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </section>

      {/* 4. DISHES GRID */}
      <section className="max-w-7xl mx-auto px-6 pb-24">
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 15 }}
                transition={{ duration: 0.4 }}
                className="bg-[#121110] border border-white/5 group hover:border-brand-gold/20 flex flex-col justify-between overflow-hidden"
              >
                <div className="overflow-hidden relative h-[220px]">
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 filter brightness-90"
                  />
                  {item.tag && (
                    <div className="absolute top-4 left-4 bg-brand-dark/90 border border-brand-gold/40 px-3 py-1 font-serif text-[9px] uppercase tracking-widest text-brand-gold">
                      {item.tag}
                    </div>
                  )}
                  <button 
                    onClick={() => setSelectedDish(item)}
                    className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity duration-300"
                  >
                    <span className="border border-brand-gold/60 text-brand-gold px-4 py-2 font-serif text-xs uppercase tracking-widest flex items-center gap-1.5 bg-brand-dark/80">
                      <Compass className="w-3.5 h-3.5" />
                      Secrets de recette
                    </span>
                  </button>
                </div>

                <div className="p-6 space-y-4 flex-grow flex flex-col justify-between">
                  <div className="space-y-2">
                    <div className="flex items-baseline justify-between gap-4">
                      <h3 className="font-serif text-lg text-stone-100 group-hover:text-brand-gold transition-colors font-medium">
                        {item.name}
                      </h3>
                      <span className="font-serif text-brand-gold flex-shrink-0">{item.price}</span>
                    </div>
                    <p className="text-xs text-stone-400 font-light leading-relaxed line-clamp-3">
                      {item.description}
                    </p>
                  </div>
                  
                  <button 
                    onClick={() => setSelectedDish(item)}
                    className="text-[10px] uppercase tracking-widest text-stone-500 group-hover:text-brand-gold transition-colors text-left flex items-center gap-1 font-light pt-2"
                  >
                    <span>En savoir plus</span>
                    <Eye className="w-3 h-3" />
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* 5. RECIPE DETAIL DIALOG OVERLAY */}
      <AnimatePresence>
        {selectedDish && (
          <div className="fixed inset-0 bg-black/85 backdrop-blur-sm z-50 overflow-y-auto flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-[#121110] border border-brand-gold/30 rounded-none w-full max-w-xl shadow-2xl relative overflow-hidden"
            >
              <button 
                onClick={() => setSelectedDish(null)}
                className="absolute top-4 right-4 text-stone-400 hover:text-brand-gold transition-colors z-10"
              >
                close
              </button>

              <div className="h-[250px] relative">
                <img 
                  src={selectedDish.image} 
                  alt={selectedDish.name} 
                  className="w-full h-full object-cover filter brightness-75"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#121110] to-transparent" />
                <div className="absolute bottom-4 left-6">
                  <span className="text-[10px] uppercase tracking-widest text-brand-gold font-light block">{categories.find(c => c.id === selectedDish.category)?.name}</span>
                  <h3 className="font-serif text-2xl text-brand-cream font-light mt-0.5">{selectedDish.name}</h3>
                </div>
              </div>

              <div className="p-6 sm:p-8 space-y-6 text-left">
                <div className="flex items-center justify-between border-b border-white/5 pb-4">
                  <span className="text-xs text-stone-500 font-light">Prix au restaurant</span>
                  <span className="text-2xl font-serif text-brand-gold font-medium">{selectedDish.price}</span>
                </div>

                <div className="space-y-4">
                  <div className="space-y-1">
                    <h4 className="text-[10px] uppercase tracking-widest text-stone-400 font-medium">Description</h4>
                    <p className="text-sm text-stone-300 font-light leading-relaxed">{selectedDish.description}</p>
                  </div>

                  {selectedDish.details && (
                    <div className="space-y-1 bg-[#0b0a09] p-4 border-l-2 border-brand-gold">
                      <h4 className="text-[10px] uppercase tracking-widest text-brand-gold font-medium">Le secret de Fatéma Hal</h4>
                      <p className="text-xs text-stone-400 font-light leading-relaxed italic">{selectedDish.details}</p>
                    </div>
                  )}
                </div>

                {/* Demonstration Alert */}
                <div className="bg-brand-gold/5 border border-brand-gold/10 p-3 rounded text-[10px] text-brand-gold/90 font-light leading-relaxed flex items-start gap-1.5">
                  <Heart className="w-3.5 h-3.5 flex-shrink-0 mt-0.5" />
                  <p>
                    <strong>DÉMO LUXE :</strong> Dans le site final, chaque plat disposera d'une fiche complète détaillant les allergènes, les vins marocains suggérés en accord, et l'histoire ethnologique rédigée par la Chef.
                  </p>
                </div>

                <div className="flex gap-4 pt-2">
                  <button 
                    onClick={() => {
                      setSelectedDish(null);
                      onOpenReserve();
                    }}
                    className="flex-grow bg-brand-gold hover:bg-brand-gold/90 text-brand-dark py-3 font-serif text-xs uppercase tracking-widest transition-colors font-semibold text-center"
                  >
                    Réserver pour goûter
                  </button>
                  <button 
                    onClick={() => setSelectedDish(null)}
                    className="px-6 border border-white/20 hover:border-brand-gold text-stone-400 hover:text-brand-gold py-3 font-serif text-xs uppercase tracking-widest transition-colors"
                  >
                    Fermer
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
