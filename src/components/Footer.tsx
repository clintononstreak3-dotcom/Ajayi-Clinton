interface FooterProps {
  onOpenBooking: () => void;
  onOpenInquiry: () => void;
}

export function Footer({ onOpenBooking, onOpenInquiry }: FooterProps) {
  return (
    <>
      <footer className="bg-[#141615] text-[#F5F5F2] pt-16 pb-24 md:pb-14 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
            <div className="md:col-span-5">
              <a
                href="#hero"
                className="font-editorial text-2xl font-medium tracking-tight text-[#F5F5F2]"
              >
                Kuru Thermal
              </a>
              <p className="mt-3 text-sm text-[#F5F5F2]/70 max-w-sm leading-relaxed">
                Architectural Nordic bathhouse, wood-fired Aufguss saunas, and
                restorative botanical sanctuary.
              </p>
            </div>

            <div className="md:col-span-3 text-sm space-y-2.5">
              <div className="text-xs uppercase tracking-[0.12em] text-[#F5F5F2]/50 font-medium mb-3">
                Sanctuary
              </div>
              <a
                href="#services"
                className="block text-[#F5F5F2]/80 hover:text-white transition-colors"
              >
                Ritual Menu
              </a>
              <a
                href="#thermal-cycle"
                className="block text-[#F5F5F2]/80 hover:text-white transition-colors"
              >
                Thermal Contrast Cycle
              </a>
              <a
                href="#suites"
                className="block text-[#F5F5F2]/80 hover:text-white transition-colors"
              >
                Private Cedar Suites
              </a>
              <a
                href="#reviews"
                className="block text-[#F5F5F2]/80 hover:text-white transition-colors"
              >
                Guest Reflections
              </a>
            </div>

            <div className="md:col-span-4 text-sm space-y-2.5">
              <div className="text-xs uppercase tracking-[0.12em] text-[#F5F5F2]/50 font-medium mb-3">
                Visit &amp; Reservations
              </div>
              <p className="text-[#F5F5F2]/80">
                412 Cedar Ridge Terrace, Forest Park District
              </p>
              <p className="text-[#F5F5F2]/70 tabular-nums">
                Open Daily · 07:00 – 22:00
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onOpenBooking}
                  className="text-sm font-medium text-[#C68B59] hover:text-[#D59C6C] underline underline-offset-4 cursor-pointer"
                >
                  Book Session
                </button>
                <button
                  type="button"
                  onClick={onOpenInquiry}
                  className="text-sm font-medium text-[#F5F5F2]/80 hover:text-white underline underline-offset-4 cursor-pointer"
                >
                  Direct Concierge
                </button>
              </div>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#F5F5F2]/50">
            <p>© 2026 Kuru Thermal Sanctuary. All rights reserved.</p>
            <div className="flex items-center gap-6">
              <a href="#contact" className="hover:text-[#F5F5F2]/80 transition-colors">
                Sauna Etiquette
              </a>
              <a href="#contact" className="hover:text-[#F5F5F2]/80 transition-colors">
                Cancellation Policy
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Slim Mobile-Only Persistent Booking Bar (<= 56px height, <15% viewport cap) */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-30 h-14 bg-[#141615]/95 backdrop-blur-md border-t border-white/15 px-4 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={onOpenInquiry}
          className="px-4 py-2 text-xs font-medium text-[#F5F5F2] border border-white/25 whitespace-nowrap cursor-pointer"
        >
          Contact Host
        </button>
        <button
          type="button"
          onClick={onOpenBooking}
          className="flex-1 py-2 px-4 bg-[#C68B59] text-[#141615] text-xs font-semibold text-center whitespace-nowrap cursor-pointer"
        >
          Reserve Ritual
        </button>
      </div>
    </>
  );
}
