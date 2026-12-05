import { Routes, Route, Navigate } from 'react-router-dom';
import Nav from './components/Nav';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import ScrollToTop from './components/ScrollToTop';
import { useSeo } from './lib/seo';
import Home from './pages/Home';
import Services from './pages/Services';
import Homes from './pages/Homes';
import Workplaces from './pages/Workplaces';
import FeedPage from './pages/FeedPage';
import Faqs from './pages/Faqs';
import ContactPage from './pages/ContactPage';
import Privacy from './pages/Privacy';
import Terms from './pages/Terms';

export default function App() {
  useSeo();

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
          <Route path="/feed" element={<FeedPage />} />
          {/* The Google reviews carousel is out for now; keep the old path alive. */}
          <Route path="/reviews" element={<Navigate to="/feed" replace />} />
          <Route path="/faqs" element={<Faqs />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <Footer />
      <WhatsAppButton />
    </>
  );
}
