import { ArrowRight } from 'lucide-react';
import { SUITE_IMAGE, TESTIMONIALS } from '../data/spaData';
import { ResilientImage } from './ResilientImage';

interface PrivateSuitesSectionProps {
  onBookPrivateSuite: () => void;
  onInquirePrivateSuite: () => void;
}

export function PrivateSuitesSection({
  onBookPrivateSuite,
  onInquirePrivateSuite,
}: PrivateSuitesSectionProps) {
  return (
    <section className="bg-[#F5F5F2] text-[#1A1D1B] py-20 md:py-28 border-b border-stone-200/80">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Private Suite Split Feature (items-stretch balanced 2-column) */}
        <div
          id="suites"
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch"
        >
          <div className="lg:col-span-7 overflow-hidden bg-[#EBEBE6] min-h-[320px]">
            <ResilientImage
              src={SUITE_IMAGE}
              alt="Private Cedar Sanctuary relaxation lounge with stone fireplace, linen daybeds, and tea service"
              aspectClassName="aspect-[16/9] lg:aspect-auto lg:h-full"
            />
          </div>

          <div className="lg:col-span-5 bg-white border border-stone-200/90 p-8 sm:p-10 flex flex-col justify-between">
            <div>
              <p className="text-xs tracking-[0.14em] uppercase text-[#5A5F5B] font-medium mb-3">
                03. Private Sanctuary
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl leading-[1.1] tracking-tight text-balance">
                The Cedar Pavilion, reserved exclusively for your party.
              </h2>
              <p className="mt-4 text-sm sm:text-base text-[#5A5F5B] leading-relaxed">
                Designed for two to six guests seeking complete solitude. Enjoy
                your own wood-fired sauna, private glacial basalt plunge,
                sculpted hearth lounge, and organic herbal tea service for 150
                unhurried minutes.
              </p>

              <dl className="grid grid-cols-2 gap-4 mt-8 pt-6 border-t border-stone-200 text-sm">
                <div>
                  <dt className="text-xs text-[#5A5F5B]">Duration</dt>
                  <dd className="font-medium text-[#1A1D1B] tabular-nums mt-0.5">
                    150 Minutes Private
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#5A5F5B]">Suite Rate</dt>
                  <dd className="font-medium text-[#1A1D1B] tabular-nums mt-0.5">
                    $490 (Up to 4 Guests)
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#5A5F5B]">Included</dt>
                  <dd className="font-medium text-[#1A1D1B] mt-0.5">
                    Birch Vihta &amp; Tea Flight
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#5A5F5B]">Availability</dt>
                  <dd className="font-medium text-[#243B31] mt-0.5">
                    1 Twilight Slot Left
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mt-8 pt-6 border-t border-stone-200 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onBookPrivateSuite}
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#243B31] text-[#F5F5F2] text-sm font-medium hover:bg-[#1A2C24] transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Reserve Private Suite</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={onInquirePrivateSuite}
                className="text-sm font-medium text-[#1A1D1B] underline underline-offset-4 hover:text-[#243B31] transition-colors cursor-pointer whitespace-nowrap"
              >
                Inquire for 5–12 Guests
              </button>
            </div>
          </div>
        </div>

        {/* Attributable Guest Reflections */}
        <div id="reviews" className="mt-20 pt-16 border-t border-stone-200">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs tracking-[0.14em] uppercase text-[#5A5F5B] font-medium mb-2">
                04. Guest Reflections
              </p>
              <h3 className="font-editorial text-3xl sm:text-4xl text-[#1A1D1B]">
                Sensory stillness, in their own words.
              </h3>
            </div>
            <span className="text-xs text-[#5A5F5B]">
              Verified bathhouse guests · 2026
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {TESTIMONIALS.map((item) => (
              <blockquote
                key={item.id}
                className="bg-white border border-stone-200/90 p-7 flex flex-col justify-between"
              >
                <p className="font-editorial text-xl sm:text-[22px] leading-snug text-[#1A1D1B]">
                  “{item.quote}”
                </p>
                <footer className="mt-6 pt-5 border-t border-stone-100 text-xs">
                  <div className="font-semibold text-[#1A1D1B]">{item.author}</div>
                  <div className="text-[#5A5F5B] mt-0.5">
                    {item.role} · {item.ritual}
                  </div>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
