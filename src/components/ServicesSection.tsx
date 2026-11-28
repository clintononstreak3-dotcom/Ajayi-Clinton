import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  SPA_SERVICES,
  type ServiceCategory,
  type SpaService,
} from '../data/spaData';
import { ResilientImage } from './ResilientImage';

interface ServicesSectionProps {
  onSelectService: (service: SpaService) => void;
}

const FILTER_TABS: { id: ServiceCategory; label: string }[] = [
  { id: 'all', label: 'All Rituals' },
  { id: 'sauna', label: 'Sauna & Heat' },
  { id: 'contrast', label: 'Cold & Contrast' },
  { id: 'baths', label: 'Botanical Baths' },
  { id: 'bodywork', label: 'Bodywork' },
];

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const [activeFilter, setActiveFilter] = useState<ServiceCategory>('all');

  const filteredServices =
    activeFilter === 'all'
      ? SPA_SERVICES
      : SPA_SERVICES.filter((s) => s.category === activeFilter);

  const photographedServices = filteredServices.filter((s) => Boolean(s.image));
  const menuListServices = filteredServices.filter((s) => !s.image);

  return (
    <section
      id="services"
      className="bg-[#F5F5F2] text-[#1A1D1B] py-20 md:py-28 border-b border-stone-200/80"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Section Header + Interactive Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-stone-200">
          <div className="max-w-2xl">
            <p className="text-xs tracking-[0.14em] uppercase text-[#5A5F5B] font-medium mb-3">
              01. Curated Ritual Menu
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl md:text-5xl leading-[1.1] tracking-tight text-balance">
              Heat, glacial immersion, and tactile restoration.
            </h2>
          </div>

          <div
            className="flex flex-wrap items-center gap-1.5 p-1 bg-[#EBEBE6] self-start lg:self-end"
            role="tablist"
            aria-label="Filter spa services by category"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-white text-[#1A1D1B] shadow-xs'
                      : 'text-[#5A5F5B] hover:text-[#1A1D1B]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Featured Photographed Ritual Cards */}
        {photographedServices.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10 mt-12">
            {photographedServices.map((service) => (
              <article
                key={service.id}
                className="group bg-white border border-stone-200/90 flex flex-col justify-between transition-colors hover:border-stone-300"
              >
                <div>
                  <div className="aspect-[4/3] overflow-hidden bg-[#EBEBE6]">
                    <ResilientImage
                      src={service.image!}
                      alt={service.imageAlt || service.title}
                      aspectClassName="aspect-[4/3]"
                      className="transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>

                  <div className="p-6 sm:p-8">
                    {/* Clean unboxed metadata with typographic separators */}
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#5A5F5B] tabular-nums">
                      <span className="font-medium text-[#243B31]">
                        {service.outcome}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{service.categoryLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span>{service.duration}</span>
                      <span aria-hidden="true">·</span>
                      <span>{service.temperature}</span>
                    </div>

                    <div className="flex items-baseline justify-between gap-4 mt-3">
                      <h3 className="font-editorial text-2xl sm:text-3xl text-[#1A1D1B]">
                        {service.title}
                      </h3>
                      <span className="font-editorial text-2xl text-[#1A1D1B] tabular-nums shrink-0">
                        ${service.price}
                      </span>
                    </div>

                    <p className="mt-3 text-sm sm:text-base text-[#5A5F5B] leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </div>

                <div className="px-6 sm:px-8 pb-6 sm:pb-8 pt-4 border-t border-stone-100 flex items-center justify-between gap-4">
                  <span className="text-xs text-[#5A5F5B]">
                    {service.spotsRemaining
                      ? `${service.spotsRemaining} sessions remaining today`
                      : 'Private & guided appointments daily'}
                  </span>
                  <button
                    type="button"
                    onClick={() => onSelectService(service)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#243B31] text-[#F5F5F2] text-xs font-medium hover:bg-[#1A2C24] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <span>Reserve Ritual</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Extended Editorial Service Menu Rows */}
        {menuListServices.length > 0 && (
          <div className="mt-12 border-t border-stone-200">
            <div className="py-5 flex items-center justify-between">
              <h3 className="font-editorial text-2xl text-[#1A1D1B]">
                Extended Sanctuary Offerings
              </h3>
              <span className="text-xs text-[#5A5F5B] hidden sm:inline">
                All sessions include mineral water, birch towels, and herbal tea
              </span>
            </div>
            <div className="divide-y divide-stone-200 border-b border-stone-200">
              {menuListServices.map((service) => (
                <div
                  key={service.id}
                  className="py-6 flex flex-col md:flex-row md:items-center justify-between gap-5"
                >
                  <div className="max-w-2xl">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#5A5F5B] tabular-nums mb-1.5">
                      <span className="font-medium text-[#243B31]">
                        {service.outcome}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{service.categoryLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span>{service.duration}</span>
                      <span aria-hidden="true">·</span>
                      <span>{service.temperature}</span>
                    </div>
                    <h4 className="font-editorial text-2xl text-[#1A1D1B]">
                      {service.title}
                    </h4>
                    <p className="text-sm text-[#5A5F5B] mt-1.5 leading-relaxed">
                      {service.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between md:justify-end gap-6 shrink-0">
                    <span className="font-editorial text-2xl text-[#1A1D1B] tabular-nums">
                      ${service.price}
                    </span>
                    <button
                      type="button"
                      onClick={() => onSelectService(service)}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 border border-[#243B31] text-[#243B31] text-xs font-medium hover:bg-[#243B31] hover:text-[#F5F5F2] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <span>Book Session</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Adjacent Proof Metrics Strip */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-8 pt-10 border-t border-stone-200">
          <div>
            <div className="font-editorial text-3xl sm:text-4xl text-[#1A1D1B] tabular-nums">
              94% Guest Sleep Recovery
            </div>
            <p className="text-sm text-[#5A5F5B] mt-2 leading-relaxed">
              Surveyed bathers report measurably deeper slow-wave sleep within
              48 hours of completing a 90-minute thermal contrast cycle.
            </p>
          </div>
          <div>
            <div className="font-editorial text-3xl sm:text-4xl text-[#1A1D1B] tabular-nums">
              Max 12 Bathers / Window
            </div>
            <p className="text-sm text-[#5A5F5B] mt-2 leading-relaxed">
              Strict acoustic and capacity discipline ensures unbroken stillness
              across all saunas, cold plunges, and hearth lounges.
            </p>
          </div>
          <div>
            <div className="font-editorial text-3xl sm:text-4xl text-[#1A1D1B] tabular-nums">
              100% Mineral &amp; Timber
            </div>
            <p className="text-sm text-[#5A5F5B] mt-2 leading-relaxed">
              Untreated thermo-aspen interiors, spring-fed ozone-filtered cold
              water, and wild-harvested Nordic essential oils.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
