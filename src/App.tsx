import { Routes, Route, Navigate } from 'react-router-dom';
import Nav from './components/Nav';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import ScrollToTop from './components/ScrollToTop';
import Home from './pages/Home';
import Services from './pages/Services';
import Homes from './pages/Homes';
import Workplaces from './pages/Workplaces';
import ReviewsPage from './pages/ReviewsPage';
import Faqs from './pages/Faqs';
import ContactPage from './pages/ContactPage';

export default function App() {
  return (
    <>
      <ScrollToTop />

      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-6 focus:top-6 focus:z-[70] focus:border focus:border-accent focus:bg-ink focus:px-5 focus:py-3 focus:text-sm focus:text-accent"
      >
        Skip to content
      </a>

      <Nav />

      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/homes" element={<Homes />} />
          <Route path="/workplaces" element={<Workplaces />} />
          <Route path="/reviews" element={<ReviewsPage />} />
          <Route path="/faqs" element={<Faqs />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <Footer />
      <WhatsAppButton />
    </>
  );
}
