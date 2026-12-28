import { useState, useRef, useEffect, type ReactNode } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, Mail, Phone, ExternalLink } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { BrandLogo } from './BrandLogo';
import { OFFICIAL_DOMAINS } from '../data/officialContent';

export function PublicLayout({ children }: { children: ReactNode }) {
  const { lang, setLang, t, db } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
    setMoreOpen(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [location.pathname]);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setMoreOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

  const primaryLinks = [
    { to: '/a-propos', label: t('À propos', 'About') },
    { to: '/domaines', label: t('Domaines', 'Focus Areas') },
    { to: '/activites', label: t('Activités', 'Activities') },
    { to: '/equipe', label: t('Équipe', 'Team') },
  ];

  const secondaryLinks = [
    { to: '/projets', label: t('Nos projets', 'Projects') },
    { to: '/actualites', label: t('Actualités et publications', 'News & Publications') },
    { to: '/partenaires', label: t('Partenaires', 'Partners') },
    { to: '/galerie', label: t('Galerie', 'Gallery') },
    { to: '/partenariat', label: t('Devenir partenaire', 'Partner with us') },
  ];

  const isSecondaryActive = secondaryLinks.some((item) => location.pathname.startsWith(item.to));

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F5] text-[#222825]">
      <header className="sticky top-0 z-40 h-[72px] bg-[#FAF9F5]/95 backdrop-blur-md border-b border-[#D8DDD4]">
        <div className="max-w-[1280px] mx-auto h-full px-5 lg:px-8 flex items-center justify-between gap-8">
          {/* Zone 1: Official Logo + Organization Name */}
          <Link to="/" className="whitespace-nowrap shrink-0 focus-visible:outline-[#143526]" aria-label={db.settings.organization_name}>
            <BrandLogo variant="dark" size="sm" />
          </Link>

          {/* Zone 2: Clean single-line navigation */}
          <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#535E58]" aria-label="Navigation principale">
            {primaryLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `whitespace-nowrap shrink-0 py-1 border-b transition-colors ${
                    isActive
                      ? 'text-[#143526] border-[#143526]'
                      : 'border-transparent hover:text-[#143526] hover:border-[#2D5F43]/40'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}

            <div className="relative" ref={dropdownRef}>
              <button
                type="button"
                onClick={() => setMoreOpen((v) => !v)}
                aria-expanded={moreOpen}
                className={`inline-flex items-center gap-1 whitespace-nowrap shrink-0 py-1 border-b transition-colors cursor-pointer ${
                  isSecondaryActive
                    ? 'text-[#143526] border-[#143526]'
                    : 'border-transparent hover:text-[#143526]'
                }`}
              >
                {t('Actions & médias', 'More')}
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-150 ${moreOpen ? 'rotate-180' : ''}`} />
              </button>

              {moreOpen && (
                <div className="absolute left-0 top-full mt-3 w-64 bg-white border border-[#D8DDD4] rounded-lg shadow-sm py-2">
                  {secondaryLinks.map((item) => (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      className={({ isActive }) =>
                        `block px-4 py-2.5 text-sm transition-colors ${
                          isActive
                            ? 'bg-[#E8EFE9] text-[#143526] font-medium'
                            : 'text-[#222825] hover:bg-[#FAF9F5] hover:text-[#143526]'
                        }`
                      }
                    >
                      {item.label}
                    </NavLink>
                  ))}
                </div>
              )}
            </div>
          </nav>

          {/* Zone 3: Language selector + Primary Contact CTA */}
          <div className="hidden lg:flex items-center gap-4 shrink-0">
            <div
              className="inline-flex items-center text-xs font-medium text-[#535E58] border-r border-[#D8DDD4] pr-4"
              role="group"
              aria-label={t('Sélecteur de langue', 'Language switcher')}
            >
              <button
                type="button"
                onClick={() => setLang('fr')}
                className={`px-1.5 py-1 transition-colors cursor-pointer whitespace-nowrap ${
                  lang === 'fr' ? 'text-[#143526] font-semibold' : 'hover:text-[#143526]'
                }`}
              >
                FR
              </button>
              <span className="text-[#D8DDD4]" aria-hidden="true">/</span>
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`px-1.5 py-1 transition-colors cursor-pointer whitespace-nowrap ${
                  lang === 'en' ? 'text-[#143526] font-semibold' : 'hover:text-[#143526]'
                }`}
              >
                EN
              </button>
            </div>
            <Link
              to="/contact"
              className="px-4 py-2.5 text-sm font-medium text-white bg-[#143526] hover:bg-[#0E271C] rounded-md transition-colors whitespace-nowrap shrink-0"
            >
              {t('Nous contacter', 'Contact us')}
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex lg:hidden items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setLang(lang === 'fr' ? 'en' : 'fr')}
              className="min-h-[40px] px-2.5 text-xs font-semibold text-[#143526] border border-[#D8DDD4] rounded-md bg-white cursor-pointer"
              aria-label="Changer de langue"
            >
              {lang === 'fr' ? 'EN' : 'FR'}
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
              className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-md text-[#143526] hover:bg-[#E8EFE9] transition-colors cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden bg-white border-b border-[#D8DDD4] shadow-md max-h-[calc(100vh-72px)] overflow-y-auto">
            <nav className="px-5 py-4 space-y-1" aria-label="Navigation mobile">
              {[
                { to: '/', label: t('Accueil', 'Home') },
                ...primaryLinks,
                ...secondaryLinks,
                { to: '/contact', label: t('Contact', 'Contact') },
              ].map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === '/'}
                  className={({ isActive }) =>
                    `block min-h-[44px] px-3 py-2.5 rounded-md text-sm font-medium transition-colors ${
                      isActive ? 'bg-[#E8EFE9] text-[#143526]' : 'text-[#222825] hover:bg-[#FAF9F5]'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
              <div className="pt-3 mt-2 border-t border-[#D8DDD4]">
                <Link
                  to="/partenariat"
                  className="block w-full text-center min-h-[44px] py-3 px-4 rounded-md bg-[#143526] text-white text-sm font-medium"
                >
                  {t('Faire un partenariat', 'Partner with us')}
                </Link>
              </div>
            </nav>
          </div>
        )}
      </header>

      <main className="flex-1">{children}</main>

      <footer className="bg-[#143526] text-[#E8EFE9]">
        <div className="max-w-[1280px] mx-auto px-5 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
            {/* Brand Column */}
            <div className="space-y-5">
              <Link to="/" className="inline-block">
                <BrandLogo variant="light" size="md" />
              </Link>
              <p className="text-sm text-[#D1DED4] leading-relaxed">
                {t(db.settings.description_fr, db.settings.description_en)}
              </p>
              <p className="text-xs text-[#B7C9BC] leading-relaxed">
                {db.settings.country} · {t(`Fondée le ${db.settings.founded_date}`, 'Founded September 25, 2020')}
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-sm font-semibold text-white tracking-wide mb-4">
                {t('Liens rapides', 'Quick Links')}
              </h3>
              <ul className="space-y-2.5 text-sm text-[#D1DED4]">
                <li><Link to="/" className="hover:text-white transition-colors">{t('Accueil', 'Home')}</Link></li>
                <li><Link to="/a-propos" className="hover:text-white transition-colors">{t('À propos', 'About')}</Link></li>
                <li><Link to="/activites" className="hover:text-white transition-colors">{t('Nos activités', 'Activities')}</Link></li>
                <li><Link to="/projets" className="hover:text-white transition-colors">{t('Nos projets', 'Projects')}</Link></li>
                <li><Link to="/equipe" className="hover:text-white transition-colors">{t('Notre équipe', 'Our Team')}</Link></li>
                <li><Link to="/actualites" className="hover:text-white transition-colors">{t('Actualités & publications', 'News & Publications')}</Link></li>
                <li><Link to="/galerie" className="hover:text-white transition-colors">{t('Galerie', 'Gallery')}</Link></li>
                <li><Link to="/partenariat" className="hover:text-white transition-colors">{t('Devenir partenaire', 'Partner with us')}</Link></li>
              </ul>
            </div>

            {/* Intervention Domains */}
            <div>
              <h3 className="text-sm font-semibold text-white tracking-wide mb-4">
                {t("Domaines d'intervention", 'Focus Areas')}
              </h3>
              <ul className="space-y-2.5 text-sm text-[#D1DED4]">
                {OFFICIAL_DOMAINS.map((domain) => (
                  <li key={domain.key}>
                    <Link to={`/domaines#${domain.key}`} className="hover:text-white transition-colors leading-snug block">
                      {t(domain.title_fr, domain.title_en)}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Official Contact */}
            <div>
              <h3 className="text-sm font-semibold text-white tracking-wide mb-4">
                {t('Contact officiel', 'Official Contact')}
              </h3>
              <div className="space-y-3 text-sm text-[#D1DED4]">
                <a
                  href={`mailto:${db.settings.email}`}
                  className="flex items-start gap-2.5 hover:text-white transition-colors break-all"
                >
                  <Mail className="w-4 h-4 mt-0.5 shrink-0 text-[#B7C9BC]" />
                  <span>{db.settings.email}</span>
                </a>
                <a
                  href={`tel:${db.settings.phone_primary.replace(/\s+/g, '')}`}
                  className="flex items-center gap-2.5 hover:text-white transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4 shrink-0 text-[#B7C9BC]" />
                  <span>{db.settings.phone_primary}</span>
                </a>
                <a
                  href={`tel:${db.settings.phone_secondary.replace(/\s+/g, '')}`}
                  className="flex items-center gap-2.5 hover:text-white transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4 shrink-0 text-[#B7C9BC]" />
                  <span>{db.settings.phone_secondary}</span>
                </a>
                <a
                  href={db.settings.facebook_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 pt-1 text-[#E8EFE9] hover:text-white underline underline-offset-4 transition-colors"
                >
                  <span>Facebook : {db.settings.facebook_handle}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>

          <div className="mt-12 pt-8 border-t border-white/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#B7C9BC]">
            <p>
              © {new Date().getFullYear()} {db.settings.organization_name} — {db.settings.country}.{' '}
              {t('Tous droits réservés.', 'All rights reserved.')}
            </p>
            <div className="flex flex-wrap items-center gap-5">
              <Link to="/mentions-legales" className="hover:text-white transition-colors">
                {t('Mentions légales', 'Legal Notice')}
              </Link>
              <Link to="/confidentialite" className="hover:text-white transition-colors">
                {t('Politique de confidentialité', 'Privacy Policy')}
              </Link>
              <Link to="/admin" className="hover:text-white transition-colors">
                {t('Administration', 'Admin')}
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
