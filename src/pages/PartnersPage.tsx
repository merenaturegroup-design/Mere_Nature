import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PageMeta } from '../components/PageMeta';
import { SafeImage } from '../components/SafeImage';
import { PARTNER_TYPE_LABELS } from '../data/officialContent';
import { sanitizeUrl } from '../lib/supabase';

const COLLABORATION_AVENUES = [
  {
    fr: 'Partenariats institutionnels',
    en: 'Institutional Partnerships',
    desc_fr: 'Dialogue et coopération avec les institutions publiques et organes de gouvernance.',
    desc_en: 'Dialogue and cooperation with public institutions and governance bodies.',
  },
  {
    fr: 'Coopération internationale',
    en: 'International Cooperation',
    desc_fr: 'Échanges et programmes conjoints avec des organisations étrangères et réseaux régionaux.',
    desc_en: 'Joint exchanges and programs with international organizations and regional networks.',
  },
  {
    fr: 'Financement de projets',
    en: 'Project Funding',
    desc_fr: 'Soutien ciblé aux initiatives communautaires, de santé mentale et d’environnement.',
    desc_en: 'Targeted support for community, mental health and environmental initiatives.',
  },
  {
    fr: 'Appui technique',
    en: 'Technical Support',
    desc_fr: 'Partage d’expertise méthodologique, juridique, numérique ou écologique.',
    desc_en: 'Sharing methodological, legal, digital or ecological expertise.',
  },
  {
    fr: 'Renforcement des capacités',
    en: 'Capacity Building',
    desc_fr: 'Co-animation d’ateliers, formations et transfert de compétences associatives.',
    desc_en: 'Co-leading workshops, training sessions and organizational skills transfer.',
  },
  {
    fr: 'Partenariats associatifs',
    en: 'Associative Partnerships',
    desc_fr: 'Alliances solidaires avec les ONG et collectifs engagés au Bénin et en Afrique de l’Ouest.',
    desc_en: 'Solidarity alliances with NGOs and collectives active in Benin and West Africa.',
  },
  {
    fr: 'Soutien aux initiatives communautaires',
    en: 'Community Initiative Support',
    desc_fr: 'Accompagnement d’espaces sûrs d’écoute, de création culturelle et de résilience.',
    desc_en: 'Supporting safe listening spaces, cultural expression and community resilience.',
  },
  {
    fr: 'Collaboration environnementale',
    en: 'Environmental Collaboration',
    desc_fr: 'Actions communes pour la biodiversité, la flore, la faune et les savoirs écologiques endogènes.',
    desc_en: 'Joint efforts for biodiversity, flora, fauna and endogenous ecological knowledge.',
  },
];

export function PartnersPage() {
  const { t, db } = useApp();

  const partners = db.partners
    .filter((p) => p.is_published)
    .sort((a, b) => a.display_order - b.display_order);

  return (
    <>
      <PageMeta
        title={t('Partenaires', 'Partners')}
        description={t(
          "Découvrez les possibilités de coopération et les organisations partenaires de l'Association Mère Nature.",
          'Explore collaboration pathways and partner organizations of Association Mère Nature.'
        )}
      />

      <section className="bg-[#F2EFE7] border-b border-[#D8DDD4] py-16 lg:py-24">
        <div className="max-w-[1280px] mx-auto px-5 lg:px-8">
          <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#2D5F43] mb-3">
            {t('Alliances & coopération', 'Alliances & Cooperation')}
          </p>
          <h1 className="font-editorial text-4xl lg:text-6xl font-semibold text-[#143526] max-w-3xl leading-[1.08]">
            {t('Partenaires', 'Partners')}
          </h1>
          <p className="mt-5 text-base lg:text-lg text-[#535E58] max-w-2xl leading-relaxed">
            {t(
              'Nous construisons des relations durables, transparentes et respectueuses avec les acteurs nationaux et internationaux engagés pour la dignité humaine et la nature.',
              'We build lasting, transparent and respectful partnerships with national and international stakeholders committed to human dignity and nature.'
            )}
          </p>
        </div>
      </section>

      {/* Active Partners Grid (zero fake logos) */}
      <section className="py-16 lg:py-20 bg-[#FAF9F5]">
        <div className="max-w-[1280px] mx-auto px-5 lg:px-8">
          <div className="mb-10 pb-4 border-b border-[#D8DDD4]">
            <h2 className="font-editorial text-3xl font-semibold text-[#143526]">
              {t('Organisations partenaires', 'Partner Organizations')}
            </h2>
          </div>

          {partners.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {partners.map((partner) => {
                const siteUrl = sanitizeUrl(partner.website_url);
                return (
                  <article key={partner.id} className="bg-white border border-[#D8DDD4] rounded-md p-6 flex flex-col">
                    <div className="h-20 flex items-center justify-start mb-4">
                      {partner.logo_url ? (
                        <SafeImage
                          src={partner.logo_url}
                          alt={partner.name}
                          className="max-h-16 max-w-[180px] object-contain"
                        />
                      ) : (
                        <span className="font-editorial text-2xl font-semibold text-[#143526]">
                          {partner.name}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-[#2D5F43] mb-2">
                      {t(
                        PARTNER_TYPE_LABELS[partner.partner_type]?.fr ?? partner.partner_type,
                        PARTNER_TYPE_LABELS[partner.partner_type]?.en ?? partner.partner_type
                      )}
                    </p>
                    <h3 className="font-semibold text-base text-[#143526] mb-2">{partner.name}</h3>
                    <p className="text-sm text-[#535E58] leading-relaxed flex-1">
                      {t(partner.description_fr, partner.description_en)}
                    </p>
                    {siteUrl && (
                      <a
                        href={siteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#143526] hover:text-[#2D5F43]"
                      >
                        {t('Visiter le site', 'Visit website')}
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="bg-white border border-[#D8DDD4] rounded-md p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="max-w-xl">
                <h3 className="font-editorial text-2xl font-semibold text-[#143526] mb-2">
                  {t('Espace dédié à nos futurs et actuels partenaires officiels', 'Dedicated space for official partners')}
                </h3>
                <p className="text-sm text-[#535E58] leading-relaxed">
                  {t(
                    'Aucun faux logo ni partenaire fictif n’est affiché sur cette plateforme. Les logos des organisations partenaires sont ajoutés uniquement après accord formel via l’espace d’administration.',
                    'No placeholder logos or fictional partners are displayed on this platform. Partner organization logos are added exclusively following formal agreement via the admin panel.'
                  )}
                </p>
              </div>
              <Link
                to="/partenariat"
                className="inline-flex items-center gap-2 px-5 py-3 bg-[#143526] text-white text-sm font-medium rounded-md hover:bg-[#0E271C] whitespace-nowrap shrink-0"
              >
                {t('Devenir partenaire', 'Become a partner')}
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Collaboration Modalities */}
      <section className="py-16 lg:py-20 bg-white border-t border-[#D8DDD4]">
        <div className="max-w-[1280px] mx-auto px-5 lg:px-8">
          <div className="max-w-2xl mb-12">
            <h2 className="font-editorial text-3xl lg:text-4xl font-semibold text-[#143526]">
              {t('Formes de collaboration', 'Collaboration Modalities')}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10">
            {COLLABORATION_AVENUES.map((item, idx) => (
              <div key={idx} className="pt-5 border-t border-[#D8DDD4]">
                <span className="font-mono text-xs tabular-nums text-[#2D5F43]">
                  0{idx + 1}
                </span>
                <h3 className="font-editorial text-2xl font-semibold text-[#143526] mt-2 mb-2 leading-snug">
                  {t(item.fr, item.en)}
                </h3>
                <p className="text-sm text-[#535E58] leading-relaxed">
                  {t(item.desc_fr, item.desc_en)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
