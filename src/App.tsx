import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import TransitService from './pages/services/TransitService';
import ImportExportService from './pages/services/ImportExportService';
import LogisticsService from './pages/services/LogisticsService';
import ConsultingService from './pages/services/ConsultingService';
import News from './pages/News';
import NewsArticle from './pages/NewsArticle';
import Recruitment from './pages/Recruitment';
import Contact from './pages/Contact';
import Quote from './pages/Quote';
import PrivacyPolicy from './pages/PrivacyPolicy';
import Terms from './pages/Terms';
import FAQ from './pages/FAQ';
import ScrollToTop from './components/ScrollToTop';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <ScrollToTop />
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/a-propos" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/services/transit-douanier" element={<TransitService />} />
            <Route path="/services/import-export" element={<ImportExportService />} />
            <Route path="/services/logistique-transport" element={<LogisticsService />} />
            <Route path="/services/conseil-assistance" element={<ConsultingService />} />
            <Route path="/actualites" element={<News />} />
            <Route path="/actualites/:slug" element={<NewsArticle />} />
            <Route path="/recrutement" element={<Recruitment />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/devis" element={<Quote />} />
            <Route path="/mentions-legales" element={<Terms />} />
            <Route path="/politique-confidentialite" element={<PrivacyPolicy />} />
            <Route path="/faq" element={<FAQ />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;