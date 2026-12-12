import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import { IconPhone, IconWhatsApp, whatsappLink } from './components/ui';
import content from './data/content';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Gallery from './pages/Gallery';
import Faq from './pages/Faq';
import Contact from './pages/Contact';

const { clinic } = content;

/* Scroll to top on page change, or to a #section when the link has one */
function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) { el.scrollIntoView(); return; }
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, hash]);
  return null;
}

export default function App() {
  return (
    <Router>
      <ScrollManager />
      <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <Navbar />
        <main style={{ flex: 1 }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/treatments" element={<Services />} />
            <Route path="/services" element={<Navigate to="/treatments" replace />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/faq" element={<Faq />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <Footer />
      </div>

      <div className="fab-group">
        <a href={`tel:${clinic.phoneLink}`} className="fab fab-call" aria-label={`Call ${clinic.name}`}>
          <IconPhone width={22} height={22} />
        </a>
        <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="fab fab-wa" aria-label="Chat on WhatsApp">
          <IconWhatsApp size={26} />
        </a>
      </div>
    </Router>
  );
}
