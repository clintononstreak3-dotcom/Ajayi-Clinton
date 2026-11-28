import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { BookingForm, type BookingPrefill } from './BookingForm';

interface ContactSectionProps {
  prefill: BookingPrefill;
  onUpdatePrefill: (patch: Partial<BookingPrefill>) => void;
}

export function ContactSection({
  prefill,
  onUpdatePrefill,
}: ContactSectionProps) {
  return (
    <section
      id="contact"
      className="bg-[#EBEBE6] text-[#1A1D1B] py-20 md:py-28"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Sanctuary Details & Direct Guidance */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <p className="text-xs tracking-[0.14em] uppercase text-[#5A5F5B] font-medium mb-3">
                05. Reservations &amp; Concierge
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl md:text-5xl leading-[1.1] tracking-tight text-balance">
                Reserve your window or speak with our hosts.
              </h2>
              <p className="mt-4 text-sm sm:text-base text-[#5A5F5B] leading-relaxed">
                Whether booking an individual 90-minute contrast cycle, a
                restorative bodywork session, or a private cedar pavilion for
                your group, confirm directly below with zero booking fees.
              </p>
            </div>

            <div className="space-y-5 pt-6 border-t border-stone-300/80 text-sm">
              <div className="flex items-start gap-3.5">
                <MapPin className="w-4 h-4 text-[#243B31] mt-1 shrink-0" />
                <div>
                  <div className="font-medium text-[#1A1D1B]">
                    Kuru Thermal Sanctuary
                  </div>
                  <div className="text-[#5A5F5B] mt-0.5">
                    412 Cedar Ridge Terrace, Forest Park District
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Clock className="w-4 h-4 text-[#243B31] mt-1 shrink-0" />
                <div>
                  <div className="font-medium text-[#1A1D1B]">
                    Sanctuary Hours
                  </div>
                  <div className="text-[#5A5F5B] tabular-nums mt-0.5">
                    Monday – Sunday · 07:00 – 22:00 (Silent Morning Windows 07:00–10:00)
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone className="w-4 h-4 text-[#243B31] mt-1 shrink-0" />
                <div>
                  <div className="font-medium text-[#1A1D1B]">
                    Direct Reception Desk
                  </div>
                  <a
                    href="tel:+15035550194"
                    className="text-[#5A5F5B] hover:text-[#1A1D1B] tabular-nums mt-0.5 inline-block"
                  >
                    +1 (503) 555-0194
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Mail className="w-4 h-4 text-[#243B31] mt-1 shrink-0" />
                <div>
                  <div className="font-medium text-[#1A1D1B]">
                    Private Events &amp; Concierge
                  </div>
                  <a
                    href="mailto:concierge@kuruthermal.com"
                    className="text-[#5A5F5B] hover:text-[#1A1D1B] mt-0.5 inline-block"
                  >
                    concierge@kuruthermal.com
                  </a>
                </div>
              </div>
            </div>

            <div className="p-6 bg-[#F5F5F2] border border-stone-300/70">
              <p className="text-xs font-medium text-[#243B31] uppercase tracking-wider mb-1.5">
                Included With Every Visit
              </p>
              <p className="text-sm text-[#5A5F5B] leading-relaxed">
                Heated heavy-weave linen towels, birch botanical shower care,
                chilled spring mineral water, and unlimited wild-harvested herbal
                tea in the hearth lounge.
              </p>
            </div>
          </div>

          {/* Right Column: Embedded Booking & Contact Form */}
          <div className="lg:col-span-7">
            <BookingForm
              prefill={prefill}
              onUpdatePrefill={onUpdatePrefill}
              variant="embedded"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
