import { useEffect } from 'react';
import { X } from 'lucide-react';
import { BookingForm, type BookingPrefill } from './BookingForm';

interface BookingDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  prefill: BookingPrefill;
  onUpdatePrefill: (patch: Partial<BookingPrefill>) => void;
}

export function BookingDrawer({
  isOpen,
  onClose,
  prefill,
  onUpdatePrefill,
}: BookingDrawerProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-drawer-title"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#141615]/60 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />

      {/* Slide-over Panel */}
      <div className="relative z-10 w-full max-w-xl bg-white h-full overflow-y-auto shadow-2xl border-l border-stone-200 flex flex-col">
        <div className="flex items-center justify-between px-6 py-5 border-b border-stone-200 bg-[#F5F5F2] sticky top-0 z-10">
          <div>
            <p className="text-xs text-[#5A5F5B] tracking-wide">
              Kuru Thermal Sanctuary
            </p>
            <h2
              id="booking-drawer-title"
              className="font-editorial text-2xl text-[#1A1D1B]"
            >
              Reserve Your Window
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close booking panel"
            className="w-10 h-10 flex items-center justify-center border border-stone-300 text-[#1A1D1B] hover:bg-stone-200/70 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 flex-1">
          <BookingForm
            prefill={prefill}
            onUpdatePrefill={onUpdatePrefill}
            variant="drawer"
            onSuccessClose={onClose}
          />
        </div>
      </div>
    </div>
  );
}
