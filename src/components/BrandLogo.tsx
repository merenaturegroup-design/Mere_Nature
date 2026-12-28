import { useApp } from '../context/AppContext';
import { sanitizeUrl } from '../lib/supabase';
import { OFFICIAL_LOGO_URL } from '../data/officialContent';

interface BrandLogoProps {
  variant?: 'light' | 'dark';
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
}

export function BrandLogo({ variant = 'dark', size = 'md', showText = true }: BrandLogoProps) {
  const { db } = useApp();
  const logoSrc = sanitizeUrl(db.settings.logo_url, true) || OFFICIAL_LOGO_URL;

  const dim =
    size === 'sm'
      ? 'h-10 w-10'
      : size === 'lg'
        ? 'h-24 w-24'
        : 'h-12 w-12';

  const textColor = variant === 'light' ? 'text-white' : 'text-[#143526]';
  const ringStyle =
    variant === 'light'
      ? 'bg-white ring-1 ring-white/25'
      : 'bg-white ring-1 ring-[#D8DDD4]';

  return (
    <span className="inline-flex items-center gap-3 shrink-0">
      <img
        src={logoSrc}
        alt={`Logo officiel — ${db.settings.organization_name}`}
        referrerPolicy="no-referrer"
        className={`${dim} rounded-full object-contain shrink-0 ${ringStyle}`}
      />
      {showText && (
        <span className={`font-editorial text-xl font-semibold tracking-tight whitespace-nowrap ${textColor}`}>
          {db.settings.organization_name}
        </span>
      )}
    </span>
  );
}
