import { useState } from 'react';
import { Leaf } from 'lucide-react';
import { sanitizeUrl } from '../lib/supabase';

interface SafeImageProps {
  src?: string | null;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  allowDataUri?: boolean;
}

export function SafeImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackLabel,
  allowDataUri = true,
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);
  const safeSrc = sanitizeUrl(src, allowDataUri);

  if (!safeSrc || failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#E8EFE9] text-[#2D5F43] px-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Leaf className="w-7 h-7 opacity-60 mb-2" strokeWidth={1.5} />
        {fallbackLabel && (
          <span className="text-xs font-medium tracking-wide text-[#143526]/75 max-w-[200px] leading-snug">
            {fallbackLabel}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={safeSrc}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
      loading="lazy"
    />
  );
}
