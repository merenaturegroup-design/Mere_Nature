import { useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PageMeta } from '../components/PageMeta';
import { SafeImage } from '../components/SafeImage';
import { DomainIcon } from '../components/DomainIcon';
import { OFFICIAL_DOMAINS } from '../data/officialContent';

export function DomainsPage() {
  const { lang, t } = useApp();
  const { hash } = useLocation();

  useEffect(() => {
    if (!hash) return;
    const target = document.getElementById(hash.replace('#', ''));
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [hash]);

  return (
    <>
      <PageMeta
        title={t("Domaines d'intervention", 'Focus Areas')}
        description={t(
          "Les cinq axes stratégiques de l'Association Mère Nature : droits humains, santé mentale, documentation, renforcement des capacités et protection de l'environnement.",
          'The five strategic pillars of Association Mère Nature: human rights, mental health, documentation, capacity building and environmental protection.'
        )}
      />

      <section className="bg-[#F2EFE7] border-b border-[#D8DDD4] py-16 lg:py-24">
        <div className="max-w-[1280px] mx-auto px-5 lg:px-8">
          <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#2D5F43] mb-3">
            {t('Axes stratégiques', 'Strategic Pillars')}
          </p>
          <h1 className="font-editorial text-4xl lg:text-6xl font-semibold text-[#143526] max-w-3xl leading-[1.08]">
            {t("Nos domaines d'intervention", 'Our Focus Areas')}
          </h1>
          <p className="mt-5 text-base lg:text-lg text-[#535E58] max-w-2xl leading-relaxed">
            {t(
              'Cinq piliers complémentaires guidant notre action communautaire, notre plaidoyer et notre engagement écologique en République du Bénin.',
              'Five complementary pillars guiding our community work, advocacy and ecological stewardship in the Republic of Benin.'
            )}
          </p>

          {/* Anchor navigation strip */}
          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 border-t border-[#D8DDD4] pt-6">
            {OFFICIAL_DOMAINS.map((d) => (
              <a
                key={d.key}
                href={`#${d.key}`}
                className="text-sm font-medium text-[#143526] hover:text-[#2D5F43] transition-colors whitespace-nowrap"
              >
                <span className="font-mono text-xs text-[#2D5F43] mr-1.5">{d.index}</span>
                {t(d.title_fr, d.title_en)}
              </a>
            ))}
          </div>
        </div>
      </section>

      <div className="divide-y divide-[#D8DDD4] bg-[#FAF9F5]">
        {OFFICIAL_DOMAINS.map((domain, idx) => {
          const reversed = idx % 2 === 1;
          const objectives = lang === 'en' ? domain.objectives_en : domain.objectives_fr;
          const actions = lang === 'en' ? domain.actions_en : domain.actions_fr;

          return (
            <section
              key={domain.key}
              id={domain.key}
              className="py-16 lg:py-24 scroll-mt-20"
            >
              <div className="max-w-[1280px] mx-auto px-5 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-stretch">
                <div className={`lg:col-span-5 ${reversed ? 'lg:order-2' : ''}`}>
                  <div className="aspect-[4/3] lg:aspect-auto lg:h-full min-h-[280px] overflow-hidden rounded-md bg-[#E8EFE9]">
                    <SafeImage
                      src={domain.image}
                      alt={t(domain.title_fr, domain.title_en)}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                <div className={`lg:col-span-7 flex flex-col justify-center space-y-6 ${reversed ? 'lg:order-1' : ''}`}>
                  <div className="flex items-center gap-3 text-[#2D5F43]">
                    <DomainIcon domain={domain.key} className="w-5 h-5" />
                    <span className="text-xs font-medium tracking-[0.12em] uppercase">
                      {t(`Axe ${domain.index}`, `Pillar ${domain.index}`)}
                    </span>
                  </div>
                  <h2 className="font-editorial text-3xl lg:text-4xl font-semibold text-[#143526] leading-tight">
                    {t(domain.title_fr, domain.title_en)}
                  </h2>
                  <p className="text-base text-[#222825] leading-[1.78] max-w-[65ch]">
                    {t(domain.overview_fr, domain.overview_en)}
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4 border-t border-[#D8DDD4]">
                    <div>
                      <h3 className="text-xs font-semibold tracking-[0.08em] uppercase text-[#143526] mb-3">
                        {t('Objectifs spécifiques', 'Specific Objectives')}
                      </h3>
                      <ul className="space-y-2.5 text-sm text-[#535E58] leading-relaxed list-disc pl-4">
                        {objectives.map((item, i) => (
                          <li key={i}>{item}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h3 className="text-xs font-semibold tracking-[0.08em] uppercase text-[#143526] mb-3">
                        {t("Types d'actions", 'Key Actions')}
                      </h3>
                      <ul className="space-y-2.5 text-sm text-[#535E58] leading-relaxed list-disc pl-4">
                        {actions.map((item, i) => (
                          <li key={i}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      <section className="py-16 bg-[#E8EFE9] border-t border-[#D8DDD4]">
        <div className="max-w-[1280px] mx-auto px-5 lg:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <h2 className="font-editorial text-3xl font-semibold text-[#143526]">
              {t('Collaborer autour d’un axe prioritaire', 'Collaborate around a priority area')}
            </h2>
            <p className="text-sm text-[#535E58] mt-1">
              {t(
                'Échangez avec notre équipe pour co-construire une initiative ou apporter un appui technique.',
                'Connect with our team to co-design an initiative or provide technical support.'
              )}
            </p>
          </div>
          <Link
            to="/partenariat"
            className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium bg-[#143526] text-white hover:bg-[#0E271C] rounded-md transition-colors whitespace-nowrap shrink-0"
          >
            {t('Nous soutenir', 'Support us')}
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
