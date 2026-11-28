import { useState } from 'react';
import { ArrowRight, Calendar, Clock, Users } from 'lucide-react';
import { HERO_IMAGE, SPA_SERVICES, TIME_SLOTS } from '../data/spaData';
import { ResilientImage } from './ResilientImage';
import type { BookingPrefill } from './BookingForm';

interface HeroProps {
  onStartBooking: (prefill: Partial<BookingPrefill>) => void;
}

function getDefaultDate(): string {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return d.toISOString().split('T')[0];
}

export function Hero({ onStartBooking }: HeroProps) {
  const [selectedServiceId, setSelectedServiceId] = useState(SPA_SERVICES[0].id);
  const [selectedDate, setSelectedDate] = useState(getDefaultDate());
  const [selectedTime, setSelectedTime] = useState('17:30');
  const [selectedGuests, setSelectedGuests] = useState(2);

  const todayStr = new Date().toISOString().split('T')[0];

  const handleQuickReserve = (e: React.FormEvent) => {
    e.preventDefault();
    onStartBooking({
      serviceId: selectedServiceId,
      date: selectedDate,
      time: selectedTime,
      guests: selectedGuests,
      mode: 'booking',
    });
  };

  return (
    <section
      id="hero"
      className="relative min-h-[92vh] bg-[#141615] text-[#F5F5F2] flex flex-col justify-end pt-28"
    >
      {/* Full-bleed Architectural Photography */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <ResilientImage
          src={HERO_IMAGE}
          alt="Kuru Thermal architectural cedar sauna overlooking misty evergreen pine forest and dark reflecting pool"
          aspectClassName="w-full h-full"
          darkSurface
          priority
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#141615] via-[#141615]/55 to-[#141615]/35"
          aria-hidden="true"
        />
      </div>

      {/* Main Hero Copy */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-6 lg:px-10 pt-16 pb-10 md:pb-12">
        <div className="max-w-3xl">
          <p className="text-xs md:text-sm tracking-[0.14em] uppercase text-[#C68B59] font-medium mb-4">
            Nordic Bathhouse &amp; Botanical Sanctuary
          </p>
          <h1 className="font-editorial text-[clamp(2.5rem,4.8vw,4.5rem)] leading-[1.06] tracking-tight text-[#F5F5F2] text-balance">
            Stillness forged in cedar, steam, and glacier stone.
          </h1>
          <p className="mt-5 text-base md:text-lg text-[#F5F5F2]/85 leading-relaxed max-w-2xl">
            Wood-fired Aufguss saunas at 92°C, sunken 4°C basalt plunges, and
            restorative bodywork crafted to quiet the nervous system.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-6">
            <button
              type="button"
              onClick={() =>
                onStartBooking({
                  serviceId: SPA_SERVICES[0].id,
                  date: selectedDate,
                  time: selectedTime,
                  guests: selectedGuests,
                  mode: 'booking',
                })
              }
              className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#C68B59] text-[#141615] text-sm font-semibold hover:bg-[#D59C6C] transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C68B59]"
            >
              <span>Reserve Your Ritual</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <a
              href="#services"
              className="text-sm font-medium text-[#F5F5F2]/90 hover:text-white underline underline-offset-4 decoration-white/30 hover:decoration-white transition-colors whitespace-nowrap"
            >
              Explore Ritual Menu
            </a>
          </div>
        </div>

        {/* Full-Width 4-Column Instant Availability & Booking Strip */}
        <form
          onSubmit={handleQuickReserve}
          className="mt-12 md:mt-14 bg-[#1D201E]/92 backdrop-blur-md border border-white/12 p-4 md:p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-end"
          aria-label="Quick ritual availability booking bar"
        >
          <div>
            <label
              htmlFor="hero-ritual"
              className="block text-xs text-[#F5F5F2]/70 mb-1.5 font-medium"
            >
              Select Ritual
            </label>
            <select
              id="hero-ritual"
              value={selectedServiceId}
              onChange={(e) => setSelectedServiceId(e.target.value)}
              className="w-full px-3 py-2.5 bg-[#141615] border border-white/15 text-sm text-[#F5F5F2] focus:outline-none focus:border-[#C68B59]"
            >
              {SPA_SERVICES.map((service) => (
                <option key={service.id} value={service.id}>
                  {service.title} (${service.price})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="hero-date"
              className="flex items-center gap-1.5 text-xs text-[#F5F5F2]/70 mb-1.5 font-medium"
            >
              <Calendar className="w-3.5 h-3.5 text-[#C68B59]" />
              <span>Preferred Date</span>
            </label>
            <input
              id="hero-date"
              type="date"
              min={todayStr}
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="w-full px-3 py-2.5 bg-[#141615] border border-white/15 text-sm text-[#F5F5F2] tabular-nums focus:outline-none focus:border-[#C68B59] [color-scheme:dark]"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label
                htmlFor="hero-time"
                className="flex items-center gap-1.5 text-xs text-[#F5F5F2]/70 mb-1.5 font-medium"
              >
                <Clock className="w-3.5 h-3.5 text-[#C68B59]" />
                <span>Window</span>
              </label>
              <select
                id="hero-time"
                value={selectedTime}
                onChange={(e) => setSelectedTime(e.target.value)}
                className="w-full px-3 py-2.5 bg-[#141615] border border-white/15 text-sm text-[#F5F5F2] tabular-nums focus:outline-none focus:border-[#C68B59]"
              >
                {TIME_SLOTS.map((slot) => (
                  <option key={slot} value={slot}>
                    {slot}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label
                htmlFor="hero-guests"
                className="flex items-center gap-1.5 text-xs text-[#F5F5F2]/70 mb-1.5 font-medium"
              >
                <Users className="w-3.5 h-3.5 text-[#C68B59]" />
                <span>Guests</span>
              </label>
              <select
                id="hero-guests"
                value={selectedGuests}
                onChange={(e) => setSelectedGuests(Number(e.target.value))}
                className="w-full px-3 py-2.5 bg-[#141615] border border-white/15 text-sm text-[#F5F5F2] tabular-nums focus:outline-none focus:border-[#C68B59]"
              >
                {[1, 2, 3, 4, 5, 6].map((n) => (
                  <option key={n} value={n}>
                    {n} {n === 1 ? 'Guest' : 'Guests'}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-2.5 px-5 bg-[#F5F5F2] text-[#141615] text-sm font-semibold hover:bg-[#EBEBE6] transition-colors flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
          >
            <span>Check Availability &amp; Book</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>
      </div>
    </section>
  );
}
