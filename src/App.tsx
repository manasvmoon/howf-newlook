import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { BookingModal } from './components/ui/BookingModal';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { WorkPage } from './pages/WorkPage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { ProcessPage } from './pages/ProcessPage';
import { AboutPage } from './pages/AboutPage';
import { NotesPage } from './pages/NotesPage';
import { NoteDetailPage } from './pages/NoteDetailPage';
import { DemoPage } from './pages/DemoPage';
import { ContactPage } from './pages/ContactPage';

const ROUTE_TITLES: Record<string, string> = {
  '/': 'House of Workflow — Systems Behind Efficient Businesses',
  '/services': 'Services — House of Workflow',
  '/work': 'Work & Showcases — House of Workflow',
  '/process': 'Delivery Process — House of Workflow',
  '/about': 'About — House of Workflow',
  '/notes': 'Engineering Notes — House of Workflow',
  '/demo': 'AI Voice & Workflow Demo — House of Workflow',
  '/contact': 'Contact — House of Workflow',
};

function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    const exact = ROUTE_TITLES[pathname];
    if (exact) {
      document.title = exact;
    } else if (pathname.startsWith('/services/')) {
      document.title = 'Service Capability — House of Workflow';
    } else if (pathname.startsWith('/work/') || pathname.startsWith('/case-studies/')) {
      document.title = 'Case Study — House of Workflow';
    } else if (pathname.startsWith('/notes/') || pathname.startsWith('/insights/')) {
      document.title = 'Field Note — House of Workflow';
    }

    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);
  return null;
}

export function App() {
  const [bookingOpen, setBookingOpen] = useState(false);

  return (
    <BrowserRouter>
      <ScrollManager />
      <div className="flex min-h-screen flex-col bg-[#FAF9F6] text-[#071A3D]">
        <Navbar onOpenBooking={() => setBookingOpen(true)} />
        <main className="flex-1" id="main-content">
          <Routes>
            <Route path="/" element={<HomePage onOpenBooking={() => setBookingOpen(true)} />} />
            <Route
              path="/services"
              element={<ServicesPage onOpenBooking={() => setBookingOpen(true)} />}
            />
            <Route
              path="/services/:slug"
              element={<ServiceDetailPage onOpenBooking={() => setBookingOpen(true)} />}
            />
            <Route path="/work" element={<WorkPage onOpenBooking={() => setBookingOpen(true)} />} />
            <Route
              path="/work/:slug"
              element={<ProjectDetailPage onOpenBooking={() => setBookingOpen(true)} />}
            />
            {/* Backwards-compatible route aliases from live site */}
            <Route path="/case-studies" element={<Navigate to="/work" replace />} />
            <Route
              path="/case-studies/:slug"
              element={<ProjectDetailPage onOpenBooking={() => setBookingOpen(true)} />}
            />
            <Route
              path="/process"
              element={<ProcessPage onOpenBooking={() => setBookingOpen(true)} />}
            />
            <Route
              path="/about"
              element={<AboutPage onOpenBooking={() => setBookingOpen(true)} />}
            />
            <Route
              path="/notes"
              element={<NotesPage onOpenBooking={() => setBookingOpen(true)} />}
            />
            <Route
              path="/notes/:slug"
              element={<NoteDetailPage onOpenBooking={() => setBookingOpen(true)} />}
            />
            <Route path="/blogs" element={<Navigate to="/notes" replace />} />
            <Route path="/insights" element={<Navigate to="/notes" replace />} />
            <Route
              path="/insights/:slug"
              element={<NoteDetailPage onOpenBooking={() => setBookingOpen(true)} />}
            />
            <Route path="/demo" element={<DemoPage onOpenBooking={() => setBookingOpen(true)} />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <Footer onOpenBooking={() => setBookingOpen(true)} />
        <BookingModal open={bookingOpen} onClose={() => setBookingOpen(false)} />
      </div>
    </BrowserRouter>
  );
}

export default App;
