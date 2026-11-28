import React, { useState, useEffect } from 'react';
import { Check, Calendar, Clock, Users, AlertCircle, ArrowRight } from 'lucide-react';
import {
  SPA_SERVICES,
  RITUAL_ADDONS,
  TIME_SLOTS,
  type SpaService,
} from '../data/spaData';

export type BookingMode = 'booking' | 'inquiry';

export interface BookingPrefill {
  serviceId: string;
  date: string;
  time: string;
  guests: number;
  mode: BookingMode;
}

interface BookingFormProps {
  prefill: BookingPrefill;
  onUpdatePrefill?: (patch: Partial<BookingPrefill>) => void;
  variant?: 'drawer' | 'embedded';
  onSuccessClose?: () => void;
}

interface ConfirmationRecord {
  reference: string;
  mode: BookingMode;
  name: string;
  email: string;
  serviceTitle: string;
  date: string;
  time: string;
  guests: number;
  total: number;
  topic?: string;
}

function getDefaultTomorrow(): string {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return d.toISOString().split('T')[0];
}

export function BookingForm({
  prefill,
  onUpdatePrefill,
  variant = 'embedded',
  onSuccessClose,
}: BookingFormProps) {
  const [mode, setMode] = useState<BookingMode>(prefill.mode);
  const [serviceId, setServiceId] = useState<string>(prefill.serviceId);
  const [date, setDate] = useState<string>(prefill.date || getDefaultTomorrow());
  const [time, setTime] = useState<string>(prefill.time || '17:30');
  const [guests, setGuests] = useState<number>(prefill.guests || 1);
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);

  const [inquiryTopic, setInquiryTopic] = useState<string>('Private Group Sanctuary');
  const [fullName, setFullName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [notes, setNotes] = useState<string>('');

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [confirmation, setConfirmation] = useState<ConfirmationRecord | null>(null);

  useEffect(() => {
    setMode(prefill.mode);
    setServiceId(prefill.serviceId);
    if (prefill.date) setDate(prefill.date);
    if (prefill.time) setTime(prefill.time);
    if (prefill.guests) setGuests(prefill.guests);
    setConfirmation(null);
  }, [prefill]);

  const activeService: SpaService =
    SPA_SERVICES.find((s) => s.id === serviceId) || SPA_SERVICES[0];

  const isFlatSuiteRate = activeService.id === 'private-cedar-sanctuary';
  const baseTotal = isFlatSuiteRate
    ? activeService.price
    : activeService.price * guests;
  const addonsTotal = selectedAddons.reduce((sum, id) => {
    const addon = RITUAL_ADDONS.find((a) => a.id === id);
    return sum + (addon ? addon.price * guests : 0);
  }, 0);
  const grandTotal = baseTotal + addonsTotal;

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleModeSwitch = (nextMode: BookingMode) => {
    setMode(nextMode);
    setErrors({});
    onUpdatePrefill?.({ mode: nextMode });
  };

  const validate = (): boolean => {
    const nextErrors: Record<string, string> = {};
    if (!fullName.trim() || fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 7) {
      nextErrors.phone = 'Please enter a valid contact phone number.';
    }
    if (mode === 'booking' && !date) {
      nextErrors.date = 'Please select a preferred date.';
    }
    if (mode === 'inquiry' && !notes.trim()) {
      nextErrors.notes = 'Please share a brief note about your request.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const refCode = `KR-${Math.floor(1000 + Math.random() * 9000)}`;
    setConfirmation({
      reference: refCode,
      mode,
      name: fullName.trim(),
      email: email.trim(),
      serviceTitle: activeService.title,
      date,
      time,
      guests,
      total: grandTotal,
      topic: inquiryTopic,
    });
  };

  const todayStr = new Date().toISOString().split('T')[0];

  if (confirmation) {
    return (
      <div
        className={`${
          variant === 'embedded'
            ? 'bg-white border border-stone-200/90 p-8 md:p-10'
            : 'p-1'
        }`}
      >
        <div className="flex items-start gap-4 pb-6 border-b border-stone-200">
          <div className="w-10 h-10 bg-[#243B31] text-[#F5F5F2] flex items-center justify-center shrink-0">
            <Check className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs tracking-wider uppercase text-[#5A5F5B] font-medium">
              {confirmation.mode === 'booking'
                ? 'Reservation Confirmed'
                : 'Concierge Request Received'}
            </p>
            <h3 className="font-editorial text-3xl text-[#1A1D1B] mt-1">
              {confirmation.mode === 'booking'
                ? 'Your sanctuary window is held.'
                : 'Our host will reply within two hours.'}
            </h3>
          </div>
        </div>

        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-6 border-b border-stone-200 text-sm">
          <div>
            <dt className="text-xs text-[#5A5F5B]">Reference</dt>
            <dd className="font-medium text-[#1A1D1B] tabular-nums mt-0.5">
              {confirmation.reference}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-[#5A5F5B]">Guest</dt>
            <dd className="font-medium text-[#1A1D1B] mt-0.5">
              {confirmation.name}
            </dd>
          </div>
          {confirmation.mode === 'booking' ? (
            <>
              <div>
                <dt className="text-xs text-[#5A5F5B]">Selected Ritual</dt>
                <dd className="font-medium text-[#1A1D1B] mt-0.5">
                  {confirmation.serviceTitle}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#5A5F5B]">Schedule &amp; Party</dt>
                <dd className="font-medium text-[#1A1D1B] tabular-nums mt-0.5">
                  {confirmation.date} · {confirmation.time} · {confirmation.guests}{' '}
                  {confirmation.guests === 1 ? 'Guest' : 'Guests'}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#5A5F5B]">Estimated Total</dt>
                <dd className="font-medium text-[#243B31] tabular-nums mt-0.5">
                  ${confirmation.total} (payable upon arrival)
                </dd>
              </div>
            </>
          ) : (
            <>
              <div>
                <dt className="text-xs text-[#5A5F5B]">Inquiry Subject</dt>
                <dd className="font-medium text-[#1A1D1B] mt-0.5">
                  {confirmation.topic}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#5A5F5B]">Reply Sent To</dt>
                <dd className="font-medium text-[#1A1D1B] mt-0.5">
                  {confirmation.email}
                </dd>
              </div>
            </>
          )}
        </dl>

        <p className="text-sm text-[#5A5F5B] leading-relaxed mt-5">
          A calendar invitation and pre-arrival preparation guide (including hydration
          and sauna etiquette notes) has been prepared for{' '}
          <span className="text-[#1A1D1B] font-medium">{confirmation.email}</span>.
        </p>

        <div className="flex flex-wrap items-center gap-3 mt-6">
          <button
            type="button"
            onClick={() => setConfirmation(null)}
            className="px-5 py-2.5 text-sm font-medium bg-[#243B31] text-[#F5F5F2] hover:bg-[#1A2C24] transition-colors whitespace-nowrap"
          >
            Make Another Booking
          </button>
          {onSuccessClose && (
            <button
              type="button"
              onClick={onSuccessClose}
              className="px-5 py-2.5 text-sm font-medium border border-stone-300 text-[#1A1D1B] hover:bg-stone-100 transition-colors whitespace-nowrap"
            >
              Return to Sanctuary
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div
      className={
        variant === 'embedded'
          ? 'bg-white border border-stone-200/90 p-6 sm:p-8 md:p-10'
          : ''
      }
    >
      {/* Mode Switcher */}
      <div
        className="grid grid-cols-2 p-1 bg-[#EBEBE6] mb-6"
        role="tablist"
        aria-label="Booking or Concierge Inquiry"
      >
        <button
          type="button"
          role="tab"
          aria-selected={mode === 'booking'}
          onClick={() => handleModeSwitch('booking')}
          className={`py-2.5 px-4 text-sm font-medium transition-colors whitespace-nowrap ${
            mode === 'booking'
              ? 'bg-white text-[#1A1D1B] shadow-xs'
              : 'text-[#5A5F5B] hover:text-[#1A1D1B]'
          }`}
        >
          Reserve Ritual
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mode === 'inquiry'}
          onClick={() => handleModeSwitch('inquiry')}
          className={`py-2.5 px-4 text-sm font-medium transition-colors whitespace-nowrap ${
            mode === 'inquiry'
              ? 'bg-white text-[#1A1D1B] shadow-xs'
              : 'text-[#5A5F5B] hover:text-[#1A1D1B]'
          }`}
        >
          Direct Concierge Contact
        </button>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        {mode === 'booking' ? (
          <>
            {/* Service Selection */}
            <div>
              <label
                htmlFor={`service-${variant}`}
                className="block text-xs font-medium text-[#5A5F5B] mb-1.5"
              >
                Ritual or Treatment
              </label>
              <select
                id={`service-${variant}`}
                value={serviceId}
                onChange={(e) => {
                  setServiceId(e.target.value);
                  onUpdatePrefill?.({ serviceId: e.target.value });
                }}
                className="w-full px-3.5 py-2.5 bg-[#F5F5F2] border border-stone-300 text-sm text-[#1A1D1B] focus:outline-none focus:border-[#243B31] transition-colors"
              >
                {SPA_SERVICES.map((service) => (
                  <option key={service.id} value={service.id}>
                    {service.title} — {service.duration} (${service.price})
                  </option>
                ))}
              </select>
            </div>

            {/* Date & Guests */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor={`date-${variant}`}
                  className="flex items-center gap-1.5 text-xs font-medium text-[#5A5F5B] mb-1.5"
                >
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Preferred Date</span>
                </label>
                <input
                  id={`date-${variant}`}
                  type="date"
                  min={todayStr}
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-[#F5F5F2] border border-stone-300 text-sm text-[#1A1D1B] tabular-nums focus:outline-none focus:border-[#243B31] transition-colors"
                />
                {errors.date && (
                  <p className="mt-1 flex items-center gap-1 text-xs text-red-700">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{errors.date}</span>
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor={`guests-${variant}`}
                  className="flex items-center gap-1.5 text-xs font-medium text-[#5A5F5B] mb-1.5"
                >
                  <Users className="w-3.5 h-3.5" />
                  <span>Guests</span>
                </label>
                <select
                  id={`guests-${variant}`}
                  value={guests}
                  onChange={(e) => setGuests(Number(e.target.value))}
                  className="w-full px-3.5 py-2.5 bg-[#F5F5F2] border border-stone-300 text-sm text-[#1A1D1B] tabular-nums focus:outline-none focus:border-[#243B31] transition-colors"
                >
                  {[1, 2, 3, 4, 5, 6].map((n) => (
                    <option key={n} value={n}>
                      {n} {n === 1 ? 'Guest' : 'Guests'}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Time Slot Selector */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <span className="flex items-center gap-1.5 text-xs font-medium text-[#5A5F5B]">
                  <Clock className="w-3.5 h-3.5" />
                  <span>Arrival Window</span>
                </span>
                <span className="text-xs text-[#5A5F5B] tabular-nums">
                  {activeService.duration} · {activeService.temperature}
                </span>
              </div>
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                {TIME_SLOTS.map((slot) => {
                  const isSelected = time === slot;
                  return (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setTime(slot)}
                      className={`py-2 px-2 text-xs font-medium tabular-nums border transition-colors whitespace-nowrap ${
                        isSelected
                          ? 'bg-[#243B31] text-[#F5F5F2] border-[#243B31]'
                          : 'bg-[#F5F5F2] text-[#1A1D1B] border-stone-300 hover:border-[#243B31]'
                      }`}
                    >
                      {slot}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Botanical Add-ons */}
            <div>
              <span className="block text-xs font-medium text-[#5A5F5B] mb-2">
                Optional Botanical Enhancements
              </span>
              <div className="space-y-2">
                {RITUAL_ADDONS.map((addon) => {
                  const checked = selectedAddons.includes(addon.id);
                  return (
                    <label
                      key={addon.id}
                      className={`flex items-start justify-between gap-3 p-3 border cursor-pointer transition-colors ${
                        checked
                          ? 'bg-[#F5F5F2] border-[#243B31]'
                          : 'bg-white border-stone-200 hover:border-stone-300'
                      }`}
                    >
                      <div className="flex items-start gap-2.5">
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleAddon(addon.id)}
                          className="mt-0.5 accent-[#243B31]"
                        />
                        <div>
                          <div className="text-sm font-medium text-[#1A1D1B]">
                            {addon.label}
                          </div>
                          <div className="text-xs text-[#5A5F5B]">
                            {addon.detail}
                          </div>
                        </div>
                      </div>
                      <span className="text-xs font-medium text-[#1A1D1B] tabular-nums whitespace-nowrap">
                        +${addon.price}
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>
          </>
        ) : (
          <div>
            <label
              htmlFor={`topic-${variant}`}
              className="block text-xs font-medium text-[#5A5F5B] mb-1.5"
            >
              Inquiry Subject
            </label>
            <select
              id={`topic-${variant}`}
              value={inquiryTopic}
              onChange={(e) => setInquiryTopic(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-[#F5F5F2] border border-stone-300 text-sm text-[#1A1D1B] focus:outline-none focus:border-[#243B31] transition-colors"
            >
              <option value="Private Group Sanctuary">
                Private Cedar Sanctuary (2–6 Guests)
              </option>
              <option value="Full Bathhouse Buyout">
                Corporate or Editorial Bathhouse Buyout
              </option>
              <option value="Therapeutic Consultation">
                Thermal Contrast &amp; Bodywork Consultation
              </option>
              <option value="Membership & Gift Cards">
                Monthly Bathhouse Membership &amp; Gifts
              </option>
            </select>
          </div>
        )}

        {/* Guest Contact Details */}
        <div className="pt-2 border-t border-stone-200 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor={`name-${variant}`}
                className="block text-xs font-medium text-[#5A5F5B] mb-1.5"
              >
                Full Name
              </label>
              <input
                id={`name-${variant}`}
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Astrid Lindholm"
                className="w-full px-3.5 py-2.5 bg-[#F5F5F2] border border-stone-300 text-sm text-[#1A1D1B] placeholder:text-[#8A908B] focus:outline-none focus:border-[#243B31] transition-colors"
              />
              {errors.fullName && (
                <p className="mt-1 flex items-center gap-1 text-xs text-red-700">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>{errors.fullName}</span>
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor={`phone-${variant}`}
                className="block text-xs font-medium text-[#5A5F5B] mb-1.5"
              >
                Phone Number
              </label>
              <input
                id={`phone-${variant}`}
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+1 (555) 234-8910"
                className="w-full px-3.5 py-2.5 bg-[#F5F5F2] border border-stone-300 text-sm text-[#1A1D1B] placeholder:text-[#8A908B] focus:outline-none focus:border-[#243B31] transition-colors"
              />
              {errors.phone && (
                <p className="mt-1 flex items-center gap-1 text-xs text-red-700">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>{errors.phone}</span>
                </p>
              )}
            </div>
          </div>

          <div>
            <label
              htmlFor={`email-${variant}`}
              className="block text-xs font-medium text-[#5A5F5B] mb-1.5"
            >
              Email Address
            </label>
            <input
              id={`email-${variant}`}
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="astrid@example.com"
              className="w-full px-3.5 py-2.5 bg-[#F5F5F2] border border-stone-300 text-sm text-[#1A1D1B] placeholder:text-[#8A908B] focus:outline-none focus:border-[#243B31] transition-colors"
            />
            {errors.email && (
              <p className="mt-1 flex items-center gap-1 text-xs text-red-700">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                <span>{errors.email}</span>
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor={`notes-${variant}`}
              className="block text-xs font-medium text-[#5A5F5B] mb-1.5"
            >
              {mode === 'booking'
                ? 'Preferences or Temperature Sensitivity (Optional)'
                : 'How can our bathhouse hosts assist you?'}
            </label>
            <textarea
              id={`notes-${variant}`}
              rows={mode === 'inquiry' ? 3 : 2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder={
                mode === 'booking'
                  ? 'E.g., quiet session preferred, celebrating an anniversary, botanical allergies...'
                  : 'Share preferred dates, group size, or bespoke thermal requests...'
              }
              className="w-full px-3.5 py-2.5 bg-[#F5F5F2] border border-stone-300 text-sm text-[#1A1D1B] placeholder:text-[#8A908B] focus:outline-none focus:border-[#243B31] transition-colors resize-none"
            />
            {errors.notes && (
              <p className="mt-1 flex items-center gap-1 text-xs text-red-700">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                <span>{errors.notes}</span>
              </p>
            )}
          </div>
        </div>

        {/* Summary & Submit */}
        <div className="pt-4 border-t border-stone-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          {mode === 'booking' ? (
            <div>
              <span className="block text-xs text-[#5A5F5B]">
                {isFlatSuiteRate
                  ? 'Private Sanctuary Flat Rate'
                  : `${guests} ${guests === 1 ? 'Guest' : 'Guests'} · No Deposit Required`}
              </span>
              <span className="font-editorial text-2xl text-[#1A1D1B] tabular-nums">
                ${grandTotal}
              </span>
            </div>
          ) : (
            <div className="text-xs text-[#5A5F5B]">
              Direct response from our bathhouse desk within 2 hours.
            </div>
          )}

          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#243B31] text-[#F5F5F2] text-sm font-medium hover:bg-[#1A2C24] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#243B31]"
          >
            <span>
              {mode === 'booking' ? 'Confirm Reservation' : 'Send Inquiry'}
            </span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </form>
    </div>
  );
}
