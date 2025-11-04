import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { WhatsAppButton } from './components/WhatsAppButton';

// Pages
import { HomePage } from './pages/HomePage';
import { ArchbishopPage } from './pages/ArchbishopPage';
import { ParishesPage } from './pages/ParishesPage';
import { ServicesPage } from './pages/ServicesPage';
import DiscussionsPage from './pages/DiscussionsPage';

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-[rgba(249,250,253,1)]">
        <Header />
        
        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/archeveque" element={<ArchbishopPage />} />
            <Route path="/paroisses" element={<ParishesPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/communautes/discussions" element={<DiscussionsPage />} />
            {/* Catch all route - redirect to home */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>

        <Footer />
        
        {/* WhatsApp Support Button */}
        <WhatsAppButton />
      </div>
    </Router>
  );
}
