import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import PitchHeader from './components/PitchHeader';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ReservationModal from './components/ReservationModal';
import Accueil from './pages/Accueil';
import Restaurant from './pages/Restaurant';
import Carte from './pages/Carte';
import Privatisation from './pages/Privatisation';
import ContactPage from './pages/ContactPage';

// Scroll to top helper on page transition
function ScrollToTop() {
  const { pathname } = useLocation();
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export default function App() {
  const [isReserveOpen, setIsReserveOpen] = useState(false);

  const openReserve = () => setIsReserveOpen(true);
  const closeReserve = () => setIsReserveOpen(false);

  return (
    <HashRouter>
      <ScrollToTop />
      <div className="flex flex-col min-h-screen bg-[#0b0a09] text-[#e5e2dd]">
        {/* Pitch Sticky Header */}
        <PitchHeader />
        
        {/* Main Header Translucent Navbar */}
        <Navbar onOpenReserve={openReserve} />

        {/* Page Content Routes */}
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Accueil onOpenReserve={openReserve} />} />
            <Route path="/le-restaurant" element={<Restaurant onOpenReserve={openReserve} />} />
            <Route path="/la-carte" element={<Carte onOpenReserve={openReserve} />} />
            <Route path="/receptions-privatisation" element={<Privatisation />} />
            <Route path="/contact" element={<ContactPage />} />
          </Routes>
        </main>

        {/* Global Footer */}
        <Footer onOpenReserve={openReserve} />

        {/* Global Reservation Overlay */}
        <ReservationModal isOpen={isReserveOpen} onClose={closeReserve} />
      </div>
    </HashRouter>
  );
}
