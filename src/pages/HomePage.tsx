import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, MapPin } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PageMeta } from '../components/PageMeta';
import { SafeImage } from '../components/SafeImage';
import { DomainIcon } from '../components/DomainIcon';
import {
  OFFICIAL_DOMAINS,
  OFFICIAL_COMMITMENTS_FR,
  OFFICIAL_COMMITMENTS_EN,
  ACTIVITY_CATEGORY_LABELS,
  HERO_IMAGE,
} from '../data/officialContent';
import { formatDateLocalized } from '../lib/supabase';

export function HomePage() {
  const { lang, t, db } = useApp();

  const recentActivities = db.activities
    .filter((a) => a.status === 'published')
    .sort((a, b) => b.activity_date.localeCompare(a.activity_date))
    .slice(0, 4);

  const heroSrc = db.settings.hero_image_url || HERO_IMAGE;
  const commitments = lang === 'en' ? OFFICIAL_COMMITMENTS_EN : OFFICIAL_COMMITMENTS_FR;

  return (
    <>
      <PageMeta
        title={t('Accueil', 'Home')}
        description={t(db.settings.description_fr, db.settings.description_en)}
      />

      {/* A. HERO INSTITUTIONNEL */}
      <section className="relative min-h-[600px] lg:min-h-[680px] flex items-end overflow-hidden bg-[#143526]">
        <div className="absolute inset-0">
          <SafeImage
            src={heroSrc}
            alt={t(
              'Forêt sacrée et biodiversité en République du Bénin',
              'Sacred forest and biodiversity in the Republic of Benin'
            )}
            className="w-full h-full object-cover object-center"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#0B2017]/92 via-[#0F2A1E]/55 to-[#0F2A1E]/25"
            aria-hidden="true"
          />
        </div>

        <div className="relative z-10 w-full max-w-[1280px] mx-auto px-5 lg:px-8 pt-28 pb-16 lg:pb-24">
          <div className="max-w-3xl space-y-6">
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#DCE8DF]">
              {db.settings.organization_name} · {db.settings.country}
            </p>
            <h1 className="font-editorial text-[clamp(2.35rem,4.6vw,4rem)] leading-[1.08] font-semibold text-white tracking-[-0.01em]">
              {t(db.settings.tagline_fr, db.settings.tagline_en)}
            </h1>
            <p className="text-base lg:text-lg text-[#E8EFE9]/90 leading-relaxed max-w-2xl">
              {t(db.settings.description_fr, db.settings.description_en)}
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                to="/a-propos"
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-medium bg-white text-[#143526] hover:bg-[#E8EFE9] rounded-md transition-colors whitespace-nowrap"
              >
                {t('Découvrir notre engagement', 'Discover our commitment')}
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/partenariat"
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-medium text-white border border-white/55 hover:bg-white/10 rounded-md transition-colors whitespace-nowrap"
              >
                {t('Devenir partenaire', 'Become a partner')}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* B. QUI SOMMES-NOUS ? */}
      <section className="py-20 lg:py-28 bg-[#FAF9F5]">
        <div className="max-w-[1280px] mx-auto px-5 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#2D5F43] mb-3">
                {t('Présentation', 'Overview')}
              </p>
              <h2 className="font-editorial text-4xl lg:text-[2.75rem] leading-[1.12] font-semibold text-[#143526]">
                {t('Qui sommes-nous ?', 'Who are we?')}
              </h2>
              <div className="mt-8 pt-6 border-t border-[#D8DDD4] grid grid-cols-2 gap-6">
                <div>
                  <p className="text-xs text-[#535E58] mb-1">{t('Fondation', 'Founded')}</p>
                  <p className="text-sm font-semibold text-[#143526] tabular-nums">
                    {t('25 septembre 2020', 'September 25, 2020')}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#535E58] mb-1">{t('Pays d’action', 'Country')}</p>
                  <p className="text-sm font-semibold text-[#143526]">
                    {t('République du Bénin', 'Republic of Benin')}
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-5 text-base leading-[1.78] text-[#222825] max-w-[68ch]">
              <p>
                {t(
                  "Fondée le 25 septembre 2020 en République du Bénin, l'Association Mère Nature est une initiative dédiée à la promotion de l'inclusion, de l'égalité et de la dignité des minorités de sexe et de genre, notamment les personnes LGBTQ+ et les personnes attachées aux religions traditionnelles et/ou endogènes.",
                  'Founded on September 25, 2020 in the Republic of Benin, Association Mère Nature is an initiative dedicated to promoting inclusion, equality and dignity for sexual and gender minorities, particularly LGBTQ+ individuals and people rooted in traditional and/or endogenous religions.'
                )}
              </p>
              <p className="text-[#535E58]">
                {t(
                  'Convaincue que la dignité humaine et la vitalité du vivant sont indissociables, l’association porte également un engagement résolu pour la protection de la vie humaine et la préservation de la nature végétale et animale.',
                  'Convinced that human dignity and the vitality of the living world are inseparable, the association also carries a resolute commitment to protecting human life and preserving plant and animal nature.'
                )}
              </p>
              <div className="pt-3">
                <Link
                  to="/a-propos"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#143526] hover:text-[#2D5F43] border-b border-[#143526] pb-1 transition-colors"
                >
                  {t('En savoir plus', 'Learn more')}
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* C. NOS DOMAINES D'INTERVENTION */}
      <section className="py-20 lg:py-28 bg-white border-y border-[#D8DDD4]">
        <div className="max-w-[1280px] mx-auto px-5 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#2D5F43] mb-3">
                {t('Axes stratégiques', 'Strategic Pillars')}
              </p>
              <h2 className="font-editorial text-4xl lg:text-[2.75rem] leading-[1.12] font-semibold text-[#143526]">
                {t("Nos domaines d'intervention", 'Our Focus Areas')}
              </h2>
            </div>
            <Link
              to="/domaines"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#143526] hover:text-[#2D5F43] whitespace-nowrap shrink-0"
            >
              {t('Voir tous les axes', 'Explore all areas')}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
            {OFFICIAL_DOMAINS.map((domain) => (
              <article
                key={domain.key}
                className="group flex flex-col border-b border-[#D8DDD4] pb-6"
              >
                <div className="aspect-[4/3] overflow-hidden rounded-md bg-[#E8EFE9] mb-5">
                  <SafeImage
                    src={domain.image}
                    alt={t(domain.title_fr, domain.title_en)}
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex items-center gap-2.5 text-[#2D5F43] mb-2.5">
                  <DomainIcon domain={domain.key} className="w-4 h-4 shrink-0" />
                  <span className="font-mono text-xs tabular-nums tracking-wider">
                    {domain.index}
                  </span>
                </div>
                <h3 className="font-editorial text-2xl font-semibold text-[#143526] leading-snug mb-2.5">
                  {t(domain.title_fr, domain.title_en)}
                </h3>
                <p className="text-sm text-[#535E58] leading-relaxed mb-5 flex-1">
                  {t(domain.short_fr, domain.short_en)}
                </p>
                <Link
                  to={`/domaines#${domain.key}`}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#143526] group-hover:text-[#2D5F43] transition-colors mt-auto"
                >
                  {t('Découvrir ce domaine', 'Explore this pillar')}
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </article>
            ))}

            {/* 6th slot in 3x2 grid: Direct Institutional Orientation Card (keeps grid balanced & functional) */}
            <div className="flex flex-col justify-between bg-[#E8EFE9] rounded-md p-8 border border-[#D8DDD4]">
              <div>
                <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#2D5F43] mb-4">
                  {t('Approche intégrée', 'Integrated Approach')}
                </p>
                <h3 className="font-editorial text-3xl font-semibold text-[#143526] leading-tight mb-4">
                  {t('Dignité humaine et respect du vivant', 'Human dignity and respect for life')}
                </h3>
                <p className="text-sm text-[#222825]/85 leading-relaxed">
                  {t(
                    'Nos cinq axes agissent de manière complémentaire pour répondre aux besoins communautaires et environnementaux en République du Bénin.',
                    'Our five strategic pillars work together to address community and environmental needs across the Republic of Benin.'
                  )}
                </p>
              </div>
              <div className="pt-8">
                <Link
                  to="/partenariat"
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium bg-[#143526] text-white hover:bg-[#0E271C] rounded-md transition-colors"
                >
                  {t('Soutenir nos actions', 'Support our work')}
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* D. NOTRE MISSION & NOS ENGAGEMENTS */}
      <section className="py-20 lg:py-28 bg-[#F2EFE7]">
        <div className="max-w-[1280px] mx-auto px-5 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16">
            {/* Mission */}
            <div className="lg:col-span-6 space-y-6">
              <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#2D5F43]">
                {t('Notre mission', 'Our Mission')}
              </p>
              <blockquote className="font-editorial text-3xl lg:text-[2.35rem] leading-[1.22] font-medium text-[#143526] py-6 border-y border-[#143526]/20">
                {t(
                  'La promotion des droits humains, de la santé, de la dignité et du bien-être mental des minorités de sexe et de genre adeptes de religions traditionnelles et/ou endogènes au Bénin.',
                  'Promoting the human rights, health, dignity and mental well-being of sexual and gender minorities practicing traditional and/or endogenous religions in Benin.'
                )}
              </blockquote>
              <p className="text-base text-[#535E58] leading-relaxed">
                {t(
                  'Cette mission s’incarne par des actions concrètes de sensibilisation, de plaidoyer, de soutien communautaire et de renforcement des capacités.',
                  'This mission is carried out through concrete actions of awareness-raising, advocacy, community support and capacity building.'
                )}
              </p>
            </div>

            {/* Commitments */}
            <div className="lg:col-span-6">
              <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#2D5F43] mb-6">
                {t('Nos engagements', 'Our Commitments')}
              </p>
              <ul className="divide-y divide-[#D8DDD4] border-y border-[#D8DDD4]">
                {commitments.map((item, idx) => (
                  <li key={idx} className="py-5 flex items-baseline gap-5">
                    <span className="font-mono text-xs tabular-nums text-[#2D5F43] shrink-0">
                      0{idx + 1}
                    </span>
                    <span className="text-base text-[#222825] leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* E. ACTIVITÉS RÉCENTES (DYNAMIQUE CMS) */}
      <section className="py-20 lg:py-28 bg-[#FAF9F5]">
        <div className="max-w-[1280px] mx-auto px-5 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#2D5F43] mb-3">
                {t('Sur le terrain', 'In the Field')}
              </p>
              <h2 className="font-editorial text-4xl lg:text-[2.75rem] leading-[1.12] font-semibold text-[#143526]">
                {t('Activités récentes', 'Recent Activities')}
              </h2>
            </div>
            <Link
              to="/activites"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#143526] hover:text-[#2D5F43] whitespace-nowrap shrink-0"
            >
              {t('Toutes nos activités', 'All activities')}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {recentActivities.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {recentActivities.map((act) => (
                <article key={act.id} className="flex flex-col bg-white border border-[#D8DDD4] rounded-md overflow-hidden">
                  <Link to={`/activites/${act.slug}`} className="aspect-[16/10] overflow-hidden bg-[#E8EFE9] block">
                    <SafeImage
                      src={act.cover_image_url}
                      alt={t(act.title_fr, act.title_en)}
                      fallbackLabel={t(act.title_fr, act.title_en)}
                      className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-500"
                    />
                  </Link>
                  <div className="p-6 flex-1 flex flex-col">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#535E58] mb-3">
                      <span>{t(ACTIVITY_CATEGORY_LABELS[act.category]?.fr ?? act.category, ACTIVITY_CATEGORY_LABELS[act.category]?.en ?? act.category)}</span>
                      <span aria-hidden="true">·</span>
                      <span className="inline-flex items-center gap-1 tabular-nums">
                        <Calendar className="w-3 h-3" />
                        {formatDateLocalized(act.activity_date, lang)}
                      </span>
                    </div>
                    <h3 className="font-editorial text-2xl font-semibold text-[#143526] leading-snug mb-2.5">
                      <Link to={`/activites/${act.slug}`} className="hover:text-[#2D5F43] transition-colors">
                        {t(act.title_fr, act.title_en)}
                      </Link>
                    </h3>
                    <p className="text-sm text-[#535E58] leading-relaxed line-clamp-3 mb-5 flex-1">
                      {t(act.summary_fr, act.summary_en)}
                    </p>
                    <div className="flex items-center justify-between pt-4 border-t border-[#E5E8E2] text-xs">
                      <span className="inline-flex items-center gap-1 text-[#535E58] truncate max-w-[60%]">
                        <MapPin className="w-3.5 h-3.5 shrink-0" />
                        <span className="truncate">{act.location}</span>
                      </span>
                      <Link
                        to={`/activites/${act.slug}`}
                        className="font-semibold text-[#143526] hover:text-[#2D5F43] whitespace-nowrap"
                      >
                        {t('Lire la suite', 'Read more')}
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="bg-white border border-[#D8DDD4] rounded-md p-10 lg:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="max-w-xl space-y-2">
                <h3 className="font-editorial text-2xl font-semibold text-[#143526]">
                  {t(
                    'Journal des activités en cours de publication',
                    'Activity journal awaiting initial publications'
                  )}
                </h3>
                <p className="text-sm text-[#535E58] leading-relaxed">
                  {t(
                    'Afin de garantir une information exclusivement vérifiée, les comptes rendus d’activités, ateliers et rencontres sont publiés directement depuis l’espace d’administration.',
                    'To ensure exclusively verified reporting, activity summaries, workshops and meetings are published directly from the administration panel.'
                  )}
                </p>
              </div>
              <Link
                to="/activites"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium border border-[#143526] text-[#143526] hover:bg-[#E8EFE9] rounded-md transition-colors whitespace-nowrap"
              >
                {t('Consulter la rubrique', 'Visit activities')}
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* F. APPEL AU PARTENARIAT */}
      <section className="py-20 lg:py-24 bg-[#143526] text-white">
        <div className="max-w-[1280px] mx-auto px-5 lg:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-10">
          <div className="max-w-2xl space-y-4">
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#B7C9BC]">
              {t('Coopération & partenariats', 'Cooperation & Partnerships')}
            </p>
            <h2 className="font-editorial text-4xl lg:text-5xl leading-[1.1] font-semibold">
              {t(
                'Construisons ensemble un avenir plus inclusif et durable.',
                'Let us build a more inclusive and sustainable future together.'
              )}
            </h2>
            <p className="text-base text-[#D1DED4] leading-relaxed">
              {t(
                'Institutions publiques, ONG, fondations, bailleurs et organisations de coopération internationale : découvrez nos modalités de collaboration.',
                'Public institutions, NGOs, foundations, donors and international cooperation organizations: explore how to collaborate with Mère Nature.'
              )}
            </p>
          </div>
          <div className="shrink-0 flex flex-wrap gap-4">
            <Link
              to="/partenariat"
              className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-medium bg-white text-[#143526] hover:bg-[#E8EFE9] rounded-md transition-colors whitespace-nowrap"
            >
              {t('Collaborer avec nous', 'Collaborate with us')}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
