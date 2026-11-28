import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { THERMAL_STAGES } from '../data/spaData';

interface ThermalCycleSectionProps {
  onReserveGuided: () => void;
}

export function ThermalCycleSection({ onReserveGuided }: ThermalCycleSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const currentStage = THERMAL_STAGES[activeIndex];

  return (
    <section
      id="thermal-cycle"
      className="bg-[#141615] text-[#F5F5F2] py-20 md:py-28"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-white/12">
          <div className="max-w-2xl">
            <p className="text-xs tracking-[0.14em] uppercase text-[#C68B59] font-medium mb-3">
              02. The Contrast Protocol
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl md:text-5xl leading-[1.1] tracking-tight text-balance">
              Three deliberate temperatures, repeated three times.
            </h2>
          </div>

          <button
            type="button"
            onClick={onReserveGuided}
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#C68B59] text-[#141615] text-sm font-semibold hover:bg-[#D59C6C] transition-colors cursor-pointer self-start lg:self-end whitespace-nowrap shrink-0"
          >
            <span>Reserve Guided Contrast</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mt-12 items-stretch">
          {/* Interactive Stage Selector */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-3">
            {THERMAL_STAGES.map((stage, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={stage.step}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`text-left p-6 border transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#1D201E] border-[#C68B59]'
                      : 'bg-transparent border-white/10 hover:border-white/25 hover:bg-[#1D201E]/50'
                  }`}
                >
                  <div className="flex items-center justify-between gap-4 text-xs tabular-nums mb-2">
                    <span
                      className={
                        isActive ? 'text-[#C68B59] font-medium' : 'text-[#F5F5F2]/60'
                      }
                    >
                      Stage {stage.step}
                    </span>
                    <span className="text-[#F5F5F2]/75">
                      {stage.temp} · {stage.duration}
                    </span>
                  </div>
                  <div className="font-editorial text-2xl text-[#F5F5F2]">
                    {stage.title}
                  </div>
                  <div className="text-sm text-[#F5F5F2]/70 mt-1">
                    {stage.subtitle}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Stage Physiological & Guidance Detail */}
          <div className="lg:col-span-7 bg-[#1D201E] border border-white/10 p-8 sm:p-10 md:p-12 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/10">
                <div>
                  <span className="text-xs uppercase tracking-[0.14em] text-[#C68B59] font-medium">
                    Stage {currentStage.step} Protocol
                  </span>
                  <h3 className="font-editorial text-3xl sm:text-4xl text-[#F5F5F2] mt-1">
                    {currentStage.title}
                  </h3>
                </div>
                <div className="text-right tabular-nums">
                  <div className="font-editorial text-3xl text-[#C68B59]">
                    {currentStage.temp}
                  </div>
                  <div className="text-xs text-[#F5F5F2]/65">
                    Recommended: {currentStage.duration}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mt-8">
                <div>
                  <h4 className="text-xs uppercase tracking-[0.12em] text-[#F5F5F2]/60 font-medium mb-2.5">
                    Physiological Response
                  </h4>
                  <p className="text-sm sm:text-base text-[#F5F5F2]/85 leading-relaxed tracking-[0.01em]">
                    {currentStage.physiology}
                  </p>
                </div>

                <div>
                  <h4 className="text-xs uppercase tracking-[0.12em] text-[#F5F5F2]/60 font-medium mb-2.5">
                    Bathhouse Guidance
                  </h4>
                  <p className="text-sm sm:text-base text-[#F5F5F2]/85 leading-relaxed tracking-[0.01em]">
                    {currentStage.guidance}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-xs text-[#F5F5F2]/65">
                First-time guests receive a 10-minute host orientation upon arrival.
              </p>
              <button
                type="button"
                onClick={onReserveGuided}
                className="text-sm font-medium text-[#C68B59] hover:text-[#D59C6C] underline underline-offset-4 cursor-pointer whitespace-nowrap self-start sm:self-auto"
              >
                Book this 90-minute circuit
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
