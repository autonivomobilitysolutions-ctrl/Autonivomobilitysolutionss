import { useEffect, useState } from 'react';
import {
  BrowserRouter,
  Route,
  Routes,
  useLocation,
  useNavigate,
} from 'react-router-dom';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { ServiceDeskModal } from './components/ServiceDeskModal';
import { ServiceDetailDrawer } from './components/ServiceDetailDrawer';
import { AUTOMOTIVE_SERVICES, type AutomotiveServiceItem } from './data/services';
import type { ServiceMode } from './lib/bookingService';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { FleetPage } from './pages/FleetPage';
import { HomePage } from './pages/HomePage';
import { LegalPage } from './pages/LegalPage';
import { ServicesPage } from './pages/ServicesPage';

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const targetId = hash.replace('#', '');
      setTimeout(() => {
        document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
      }, 80);
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [pathname, hash]);
  return null;
}

function AppShell() {
  const [preselectedService, setPreselectedService] = useState(
    AUTOMOTIVE_SERVICES[0].title,
  );
  const [preselectedMode, setPreselectedMode] =
    useState<ServiceMode>('Workshop Drop-Off');
  const [activeDrawerService, setActiveDrawerService] =
    useState<AutomotiveServiceItem | null>(null);
  const [serviceDeskOpen, setServiceDeskOpen] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();

  const handleSelectServiceAndMode = (title: string, mode?: ServiceMode) => {
    setPreselectedService(title);
    if (mode) {
      setPreselectedMode(mode);
    }
  };

  const handleBookServiceFromAnywhere = (
    serviceTitle?: string,
    mode?: ServiceMode,
  ) => {
    if (serviceTitle) {
      setPreselectedService(serviceTitle);
    }
    if (mode) {
      setPreselectedMode(mode);
    }
    if (location.pathname === '/') {
      document.getElementById('book-service')?.scrollIntoView({ behavior: 'smooth' });
    } else if (location.pathname === '/services') {
      document
        .getElementById('services-booking-panel')
        ?.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate('/contact');
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F7FA] text-[#172033]">
      <ScrollToTop />
      <Navbar onBookServiceClick={() => handleBookServiceFromAnywhere()} />

      <main className="flex-1">
        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                preselectedService={preselectedService}
                preselectedMode={preselectedMode}
                onSelectServiceForBooking={handleSelectServiceAndMode}
                onLearnMoreService={(srv) => setActiveDrawerService(srv)}
                onOpenServiceDesk={() => setServiceDeskOpen(true)}
              />
            }
          />
          <Route path="/about" element={<AboutPage />} />
          <Route
            path="/services"
            element={
              <ServicesPage
                preselectedService={preselectedService}
                preselectedMode={preselectedMode}
                onSelectServiceForBooking={(title) => setPreselectedService(title)}
                onLearnMoreService={(srv) => setActiveDrawerService(srv)}
                onOpenServiceDesk={() => setServiceDeskOpen(true)}
              />
            }
          />
          <Route path="/fleet" element={<FleetPage />} />
          <Route
            path="/contact"
            element={
              <ContactPage
                preselectedService={preselectedService}
                preselectedMode={preselectedMode}
                onOpenServiceDesk={() => setServiceDeskOpen(true)}
              />
            }
          />
          <Route path="/privacy-policy" element={<LegalPage mode="privacy" />} />
          <Route path="/terms" element={<LegalPage mode="terms" />} />
          <Route
            path="*"
            element={
              <HomePage
                preselectedService={preselectedService}
                preselectedMode={preselectedMode}
                onSelectServiceForBooking={handleSelectServiceAndMode}
                onLearnMoreService={(srv) => setActiveDrawerService(srv)}
                onOpenServiceDesk={() => setServiceDeskOpen(true)}
              />
            }
          />
        </Routes>
      </main>

      <Footer
        onOpenServiceDesk={() => setServiceDeskOpen(true)}
        onSelectService={(title) => handleBookServiceFromAnywhere(title)}
      />

      <ServiceDetailDrawer
        service={activeDrawerService}
        onClose={() => setActiveDrawerService(null)}
        onBookService={(title) => handleBookServiceFromAnywhere(title)}
      />

      <ServiceDeskModal
        open={serviceDeskOpen}
        onClose={() => setServiceDeskOpen(false)}
      />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <AppShell />
      </BrowserRouter>
    </ErrorBoundary>
  );
}
