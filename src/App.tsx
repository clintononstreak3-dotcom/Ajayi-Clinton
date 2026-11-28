import { useState, useCallback } from 'react';
import { SPA_SERVICES, type SpaService } from './data/spaData';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ServicesSection } from './components/ServicesSection';
import { ThermalCycleSection } from './components/ThermalCycleSection';
import { PrivateSuitesSection } from './components/PrivateSuitesSection';
import { ContactSection } from './components/ContactSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { Footer } from './components/Footer';
import { BookingDrawer } from './components/BookingDrawer';
import type { BookingPrefill } from './components/BookingForm';

function getTomorrow(): string {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return d.toISOString().split('T')[0];
}

export default function App() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [prefill, setPrefill] = useState<BookingPrefill>({
    serviceId: SPA_SERVICES[0].id,
    date: getTomorrow(),
    time: '17:30',
    guests: 2,
    mode: 'booking',
  });

  const updatePrefill = useCallback((patch: Partial<BookingPrefill>) => {
    setPrefill((prev) => ({ ...prev, ...patch }));
  }, []);

  const openBookingWith = useCallback((patch: Partial<BookingPrefill>) => {
    setPrefill((prev) => ({ ...prev, ...patch }));
    setDrawerOpen(true);
  }, []);

  const handleSelectService = useCallback(
    (service: SpaService) => {
      openBookingWith({
        serviceId: service.id,
        mode: 'booking',
      });
    },
    [openBookingWith]
  );

  return (
    <div className="min-h-screen bg-[#F5F5F2] text-[#1A1D1B]">
      <Navbar
        onOpenBooking={() =>
          openBookingWith({
            mode: 'booking',
          })
        }
      />

      <main>
        <Hero onStartBooking={(patch) => openBookingWith(patch)} />

        <ServicesSection onSelectService={handleSelectService} />

        <ThermalCycleSection
          onReserveGuided={() =>
            openBookingWith({
              serviceId: 'glacial-contrast-circuit',
              mode: 'booking',
            })
          }
        />

        <PrivateSuitesSection
          onBookPrivateSuite={() =>
            openBookingWith({
              serviceId: 'private-cedar-sanctuary',
              guests: 4,
              mode: 'booking',
            })
          }
          onInquirePrivateSuite={() =>
            openBookingWith({
              serviceId: 'private-cedar-sanctuary',
              mode: 'inquiry',
            })
          }
        />

        <ContactSection prefill={prefill} onUpdatePrefill={updatePrefill} />

        <TestimonialsSection
          onBookRitual={(ritualId) =>
            openBookingWith({
              serviceId: ritualId,
              mode: 'booking',
            })
          }
        />
      </main>

      <Footer
        onOpenBooking={() => openBookingWith({ mode: 'booking' })}
        onOpenInquiry={() => openBookingWith({ mode: 'inquiry' })}
      />

      <BookingDrawer
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        prefill={prefill}
        onUpdatePrefill={updatePrefill}
      />
    </div>
  );
}
