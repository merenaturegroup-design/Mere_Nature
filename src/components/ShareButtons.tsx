import { useState } from 'react';
import { Link2, Check, Share2 } from 'lucide-react';
import { useApp } from '../context/AppContext';

export function ShareButtons({ title }: { title: string }) {
  const { t } = useApp();
  const [copied, setCopied] = useState(false);

  const shareUrl = typeof window !== 'undefined' ? window.location.href : '';

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const facebookHref = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`;
  const linkedinHref = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`;
  const whatsappHref = `https://wa.me/?text=${encodeURIComponent(`${title} — ${shareUrl}`)}`;

  return (
    <div className="flex flex-wrap items-center gap-4 pt-6 border-t border-[#D8DDD4]">
      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#535E58]">
        <Share2 className="w-3.5 h-3.5" />
        {t('Partager', 'Share')}
      </span>
      <a
        href={facebookHref}
        target="_blank"
        rel="noopener noreferrer"
        className="text-xs font-medium text-[#143526] hover:text-[#2D5F43] underline underline-offset-4 transition-colors"
      >
        Facebook
      </a>
      <a
        href={linkedinHref}
        target="_blank"
        rel="noopener noreferrer"
        className="text-xs font-medium text-[#143526] hover:text-[#2D5F43] underline underline-offset-4 transition-colors"
      >
        LinkedIn
      </a>
      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        className="text-xs font-medium text-[#143526] hover:text-[#2D5F43] underline underline-offset-4 transition-colors"
      >
        WhatsApp
      </a>
      <button
        type="button"
        onClick={copyLink}
        className="inline-flex items-center gap-1 text-xs font-medium text-[#535E58] hover:text-[#143526] transition-colors cursor-pointer"
      >
        {copied ? <Check className="w-3.5 h-3.5 text-[#2D5F43]" /> : <Link2 className="w-3.5 h-3.5" />}
        {copied ? t('Lien copié', 'Link copied') : t('Copier le lien', 'Copy link')}
      </button>
    </div>
  );
}
