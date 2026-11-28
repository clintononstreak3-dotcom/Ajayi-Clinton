import { useState } from 'react';
import { ChevronLeft, ChevronRight, ArrowUpRight } from 'lucide-react';
import { TESTIMONIALS, type Testimonial } from '../data/spaData';

interface TestimonialsSectionProps {
  onBookRitual: (ritualId: string) => void;
}

type LayoutView = 'carousel' | 'grid';

export function TestimonialsSection({ onBookRitual }: TestimonialsSectionProps) {
  const [layout, setLayout] = useState<LayoutView>('carousel');
  const [activeIndex, setActiveIndex] = useState(0);

  const total = TESTIMONIALS.length;
  const visibleCount = 3;

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % total);
  };

  const carouselItems: Testimonial[] = Array.from({ length: visibleCount }, (_, offset) => {
    return TESTIMONIALS[(activeIndex + offset) % total];
  });

  const displayedItems = layout === 'grid' ? TESTIMONIALS : carouselItems;

  return (
    <section
      id="reviews"
      className="bg-[#F5F5F2] text-[#1A1D1B] py-20 md:py-28 border-t border-stone-200/80"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Header & Layout Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-stone-200">
          <div className="max-w-2xl">
            <p className="text-xs tracking-[0.14em] uppercase text-[#5A5F5B] font-medium mb-3">
              05. Guest Experiences
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl md:text-5xl leading-[1.1] tracking-tight text-balance">
              Sensory stillness, in their own words.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-4 self-start lg:self-end">
            {/* View Mode Switch */}
            <div
              className="flex items-center gap-1 p-1 bg-[#EBEBE6]"
              role="tablist"
              aria-label="Testimonials layout mode"
            >
              <button
                type="button"
                role="tab"
                aria-selected={layout === 'carousel'}
                onClick={() => setLayout('carousel')}
                className={`px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  layout === 'carousel'
                    ? 'bg-white text-[#1A1D1B] shadow-xs'
                    : 'text-[#5A5F5B] hover:text-[#1A1D1B]'
                }`}
              >
                Carousel
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={layout === 'grid'}
                onClick={() => setLayout('grid')}
                className={`px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  layout === 'grid'
                    ? 'bg-white text-[#1A1D1B] shadow-xs'
                    : 'text-[#5A5F5B] hover:text-[#1A1D1B]'
                }`}
              >
                All ({total})
              </button>
            </div>

            {/* Carousel Controls */}
            {layout === 'carousel' && (
              <div className="flex items-center gap-2">
                <span className="text-xs text-[#5A5F5B] tabular-nums mr-1">
                  {String(activeIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
                </span>
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous guest experience"
                  className="w-10 h-10 flex items-center justify-center border border-stone-300 bg-white text-[#1A1D1B] hover:border-[#243B31] hover:bg-[#EBEBE6] transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next guest experience"
                  className="w-10 h-10 flex items-center justify-center border border-stone-300 bg-white text-[#1A1D1B] hover:border-[#243B31] hover:bg-[#EBEBE6] transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Testimonials Grid / Carousel Track */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mt-12">
          {displayedItems.map((item) => (
            <blockquote
              key={item.id}
              className="bg-white border border-stone-200/90 p-7 sm:p-8 flex flex-col justify-between transition-colors hover:border-stone-300"
            >
              <div>
                <div className="flex items-center gap-2 text-xs text-[#5A5F5B] mb-4">
                  <span className="font-medium text-[#243B31]">{item.ritual}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{item.visitDate}</span>
                </div>
                <p className="font-editorial text-xl sm:text-[22px] leading-snug text-[#1A1D1B]">
                  “{item.quote}”
                </p>
              </div>

              <footer className="mt-7 pt-5 border-t border-stone-100 flex items-end justify-between gap-3">
                <div className="text-xs">
                  <div className="font-semibold text-[#1A1D1B]">{item.author}</div>
                  <div className="text-[#5A5F5B] mt-0.5">{item.role}</div>
                </div>

                <button
                  type="button"
                  onClick={() => onBookRitual(item.ritualId)}
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#243B31] hover:text-[#1A2C24] underline underline-offset-4 cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>Book</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </footer>
            </blockquote>
          ))}
        </div>

        {/* Carousel Pagination Indicators */}
        {layout === 'carousel' && (
          <div className="mt-8 flex items-center justify-center gap-2">
            {TESTIMONIALS.map((item, idx) => {
              const isCurrent = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`View guest reflection by ${item.author}`}
                  aria-current={isCurrent ? 'true' : 'false'}
                  className={`h-1.5 transition-all cursor-pointer ${
                    isCurrent
                      ? 'w-8 bg-[#243B31]'
                      : 'w-3 bg-stone-300 hover:bg-stone-400'
                  }`}
                />
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
