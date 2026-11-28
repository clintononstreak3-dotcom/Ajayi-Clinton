import { useState } from 'react';
import { Flame, Droplets } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  aspectClassName?: string;
  darkSurface?: boolean;
  priority?: boolean;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  aspectClassName = 'aspect-[4/3]',
  darkSurface = false,
  priority = false,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`relative overflow-hidden flex flex-col items-center justify-center p-6 text-center ${aspectClassName} ${
          darkSurface
            ? 'bg-gradient-to-br from-[#1D201E] via-[#141615] to-[#243B31]/40 text-[#F5F5F2]'
            : 'bg-gradient-to-br from-[#EBEBE6] via-[#F5F5F2] to-[#DCDCD4] text-[#1A1D1B]'
        } ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="flex items-center gap-2 mb-3 opacity-60">
          <Flame className="w-5 h-5" />
          <Droplets className="w-5 h-5" />
        </div>
        <p className="font-editorial text-lg tracking-wide max-w-xs opacity-80">
          {alt}
        </p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading={priority ? 'eager' : 'lazy'}
      onError={() => setHasError(true)}
      className={`w-full h-full object-cover ${className}`}
    />
  );
}
