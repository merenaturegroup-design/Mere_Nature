import { Scale, HeartHandshake, BookOpen, Users, Leaf } from 'lucide-react';
import type { DomainKey } from '../types/cms';

export function DomainIcon({ domain, className = 'w-5 h-5' }: { domain: DomainKey; className?: string }) {
  switch (domain) {
    case 'droits_humains':
      return <Scale className={className} strokeWidth={1.6} />;
    case 'sante_mentale':
      return <HeartHandshake className={className} strokeWidth={1.6} />;
    case 'documentation':
      return <BookOpen className={className} strokeWidth={1.6} />;
    case 'capacites':
      return <Users className={className} strokeWidth={1.6} />;
    case 'environnement':
      return <Leaf className={className} strokeWidth={1.6} />;
  }
}
