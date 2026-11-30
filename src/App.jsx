import React, { useState, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ContactModal from './components/ContactModal';

import HomePage from './pages/HomePage';
import CoursesPage from './pages/CoursesPage';
import EquipmentPage from './pages/EquipmentPage';
import WorkshopsPage from './pages/WorkshopsPage';
import BranchesPage from './pages/BranchesPage';
import GalleryPage from './pages/GalleryPage';
import AboutUsPage from './pages/AboutUsPage';
import PaymentMethodPage from './pages/PaymentMethodPage';
import RegistrationPage from './pages/RegistrationPage';
import PayQrPage from './pages/PayQrPage';

function ScrollToTop() {
  const { pathname, search } = useLocation();
  useEffect(() => {
    if (!window.location.hash && !search.includes('item=')) {
      window.scrollTo(0, 0);
    }
  }, [pathname, search]);
  return null;
}

export default function App() {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const { pathname } = useLocation();

  // The QR payment page opens in its own tab, so it is shown without the site chrome.
  if (pathname === '/pay-qr') {
    return <PayQrPage />;
  }

  return (
    <div className="min-h-screen flex flex-col">
      <ScrollToTop />
      <Navbar onOpenContact={() => setIsContactOpen(true)} />

      <main className="flex-1 pt-[72px]">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/courses" element={<CoursesPage />} />
          <Route path="/equipment" element={<EquipmentPage />} />
          <Route path="/workshops" element={<WorkshopsPage />} />
          <Route path="/upcoming-workshops" element={<WorkshopsPage />} />
          <Route path="/branches" element={<BranchesPage />} />
          <Route path="/affiliated-institutes" element={<BranchesPage />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/about-us" element={<AboutUsPage />} />
          <Route path="/payment-method" element={<PaymentMethodPage />} />
          <Route path="/register" element={<RegistrationPage />} />
          <Route path="/student-registration" element={<RegistrationPage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </main>

      <Footer onOpenContact={() => setIsContactOpen(true)} />
      <ContactModal isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
    </div>
  );
}
