import { useApp } from '../context/AppContext';
import { sanitizeUrl } from '../lib/supabase';

interface BrandLogoProps {
  variant?: 'light' | 'dark';
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
}

export function BrandLogo({ variant = 'dark', size = 'md', showText = true }: BrandLogoProps) {
  const { db } = useApp();
  const logoSrc = sanitizeUrl(db.settings.logo_url, true);

  const dim = size === 'sm' ? 'h-8 w-8' : size === 'lg' ? 'h-14 w-14' : 'h-10 w-10';
  const textColor = variant === 'light' ? 'text-white' : 'text-[#143526]';

  return (
    <span className="inline-flex items-center gap-3 shrink-0">
      {logoSrc ? (
        <img
          src={logoSrc}
          alt={db.settings.organization_name}
          referrerPolicy="no-referrer"
          className={`${dim} object-contain shrink-0`}
        />
      ) : (
        <svg
          viewBox="0 0 64 64"
          fill="none"
          aria-hidden="true"
          className={`${dim} shrink-0`}
        >
          <rect
            width="64"
            height="64"
            rx="14"
            fill={variant === 'light' ? '#E8EFE9' : '#143526'}
          />
          <path
            d="M32 14C22.5 21.5 18 30.5 18 38.5C18 46.5 24.3 51 32 51C39.7 51 46 46.5 46 38.5C46 30.5 41.5 21.5 32 14Z"
            stroke={variant === 'light' ? '#143526' : '#E8EFE9'}
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <path
            d="M32 23V50"
            stroke={variant === 'light' ? '#143526' : '#E8EFE9'}
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          <path
            d="M32 33L24 27.5"
            stroke={variant === 'light' ? '#2D5F43' : '#B7D2BF'}
            strokeWidth="1.9"
            strokeLinecap="round"
          />
          <path
            d="M32 38L40.5 31.5"
            stroke={variant === 'light' ? '#2D5F43' : '#B7D2BF'}
            strokeWidth="1.9"
            strokeLinecap="round"
          />
          <path
            d="M32 43.5L24.5 39"
            stroke={variant === 'light' ? '#2D5F43' : '#B7D2BF'}
            strokeWidth="1.9"
            strokeLinecap="round"
          />
        </svg>
      )}
      {showText && (
        <span className={`font-editorial text-xl font-semibold tracking-tight whitespace-nowrap ${textColor}`}>
          {db.settings.organization_name}
        </span>
      )}
    </span>
  );
}
