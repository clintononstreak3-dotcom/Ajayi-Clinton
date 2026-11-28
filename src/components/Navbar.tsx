import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onOpenBooking: () => void;
}

const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Thermal Cycle', href: '#thermal-cycle' },
  { label: 'Private Suites', href: '#suites' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar({ onOpenBooking }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'bg-[#F5F5F2]/95 backdrop-blur-md border-b border-stone-200/80 text-[#1A1D1B]'
          : 'bg-gradient-to-b from-[#141615]/80 to-transparent text-[#F5F5F2]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 h-16 md:h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#hero"
          className="font-editorial text-2xl md:text-[26px] font-medium tracking-tight whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C68B59]"
        >
          Kuru Thermal
        </a>

        {/* Zone 2: 5 concise single-line text links */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-7 text-sm font-medium"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`relative py-1 whitespace-nowrap shrink-0 transition-colors after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[1px] after:transition-all after:duration-200 hover:after:w-full ${
                scrolled
                  ? 'text-[#3B403C] hover:text-[#1A1D1B] after:bg-[#1A1D1B]'
                  : 'text-[#F5F5F2]/85 hover:text-[#F5F5F2] after:bg-[#F5F5F2]'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenBooking}
            className={`px-5 py-2.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 ${
              scrolled
                ? 'bg-[#243B31] text-[#F5F5F2] hover:bg-[#1A2C24] focus-visible:outline-[#243B31]'
                : 'bg-[#F5F5F2] text-[#141615] hover:bg-[#EBEBE6] focus-visible:outline-[#F5F5F2]'
            }`}
          >
            Book Session
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className={`md:hidden w-10 h-10 flex items-center justify-center border transition-colors cursor-pointer ${
              scrolled
                ? 'border-stone-300 text-[#1A1D1B]'
                : 'border-white/25 text-[#F5F5F2]'
            }`}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#F5F5F2] text-[#1A1D1B] border-b border-stone-200 px-6 py-5 space-y-1">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block py-3 text-base font-medium border-b border-stone-200/70 last:border-b-0"
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
