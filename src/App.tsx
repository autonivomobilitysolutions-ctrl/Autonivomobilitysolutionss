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
import {
  SERVICE_CATEGORIES,
  type ServiceCategory,
  type VehicleSegment,
} from './data/services';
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
  const [vehicleSegment, setVehicleSegment] =
    useState<VehicleSegment>('Hatchback');
  const [activeCategoryId, setActiveCategoryId] = useState(
    SERVICE_CATEGORIES[0].id,
  );
  const [selectedServiceIds, setSelectedServiceIds] = useState<string[]>([
    'pm-standard',
  ]);
  const [preselectedMode, setPreselectedMode] =
    useState<ServiceMode>('Workshop Drop-Off');
  const [activeDrawerCategory, setActiveDrawerCategory] =
    useState<ServiceCategory | null>(null);
  const [serviceDeskOpen, setServiceDeskOpen] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();

  const toggleServiceId = (serviceId: string) => {
    setSelectedServiceIds((prev) =>
      prev.includes(serviceId)
        ? prev.filter((id) => id !== serviceId)
        : [...prev, serviceId],
    );
  };

  const clearSelectedServices = () => {
    setSelectedServiceIds([]);
  };

  const handleBookFromAnywhere = (categoryId?: string, mode?: ServiceMode) => {
    if (categoryId) {
      setActiveCategoryId(categoryId);
    }
    if (mode) {
      setPreselectedMode(mode);
    }
    if (location.pathname === '/') {
      document
        .getElementById('book-service')
        ?.scrollIntoView({ behavior: 'smooth' });
    } else if (location.pathname === '/services') {
      document
        .getElementById('services-booking-panel')
        ?.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate('/contact');
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F6F8] text-[#111114]">
      <ScrollToTop />
      <Navbar onBookServiceClick={() => handleBookFromAnywhere()} />

      <main className="flex-1">
        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                vehicleSegment={vehicleSegment}
                onChangeVehicleSegment={setVehicleSegment}
                activeCategoryId={activeCategoryId}
                onChangeActiveCategory={setActiveCategoryId}
                selectedServiceIds={selectedServiceIds}
                onToggleServiceId={toggleServiceId}
                onClearSelectedServices={clearSelectedServices}
                preselectedMode={preselectedMode}
                onSelectMode={setPreselectedMode}
                onViewRateCard={(cat) => setActiveDrawerCategory(cat)}
                onOpenServiceDesk={() => setServiceDeskOpen(true)}
              />
            }
          />
          <Route path="/about" element={<AboutPage />} />
          <Route
            path="/services"
            element={
              <ServicesPage
                vehicleSegment={vehicleSegment}
                onChangeVehicleSegment={setVehicleSegment}
                activeCategoryId={activeCategoryId}
                onChangeActiveCategory={setActiveCategoryId}
                selectedServiceIds={selectedServiceIds}
                onToggleServiceId={toggleServiceId}
                onClearSelectedServices={clearSelectedServices}
                preselectedMode={preselectedMode}
                onViewRateCard={(cat) => setActiveDrawerCategory(cat)}
                onOpenServiceDesk={() => setServiceDeskOpen(true)}
              />
            }
          />
          <Route path="/fleet" element={<FleetPage />} />
          <Route
            path="/contact"
            element={
              <ContactPage
                vehicleSegment={vehicleSegment}
                onChangeVehicleSegment={setVehicleSegment}
                activeCategoryId={activeCategoryId}
                onChangeActiveCategory={setActiveCategoryId}
                selectedServiceIds={selectedServiceIds}
                onToggleServiceId={toggleServiceId}
                onClearSelectedServices={clearSelectedServices}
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
                vehicleSegment={vehicleSegment}
                onChangeVehicleSegment={setVehicleSegment}
                activeCategoryId={activeCategoryId}
                onChangeActiveCategory={setActiveCategoryId}
                selectedServiceIds={selectedServiceIds}
                onToggleServiceId={toggleServiceId}
                onClearSelectedServices={clearSelectedServices}
                preselectedMode={preselectedMode}
                onSelectMode={setPreselectedMode}
                onViewRateCard={(cat) => setActiveDrawerCategory(cat)}
                onOpenServiceDesk={() => setServiceDeskOpen(true)}
              />
            }
          />
        </Routes>
      </main>

      <Footer
        onOpenServiceDesk={() => setServiceDeskOpen(true)}
        onSelectCategory={(catId) => handleBookFromAnywhere(catId)}
      />

      <ServiceDetailDrawer
        category={activeDrawerCategory}
        vehicleSegment={vehicleSegment}
        onChangeSegment={setVehicleSegment}
        selectedServiceIds={selectedServiceIds}
        onToggleServiceId={toggleServiceId}
        onClose={() => setActiveDrawerCategory(null)}
        onBookSelected={(catId) => handleBookFromAnywhere(catId)}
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
