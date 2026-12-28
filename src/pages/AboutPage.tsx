import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PageMeta } from '../components/PageMeta';
import { OFFICIAL_OBJECTIVES_FR, OFFICIAL_OBJECTIVES_EN } from '../data/officialContent';

export function AboutPage() {
  const { lang, t, db } = useApp();
  const objectives = lang === 'en' ? OFFICIAL_OBJECTIVES_EN : OFFICIAL_OBJECTIVES_FR;

  return (
    <>
      <PageMeta
        title={t('À propos', 'About')}
        description={t(
          "Histoire, vision, mission, objectifs et informations institutionnelles officielles de l'Association Mère Nature au Bénin.",
          'History, vision, mission, objectives and official institutional information of Association Mère Nature in Benin.'
        )}
      />

      {/* Page Header */}
      <section className="bg-[#F2EFE7] border-b border-[#D8DDD4] py-16 lg:py-24">
        <div className="max-w-[1280px] mx-auto px-5 lg:px-8">
          <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#2D5F43] mb-3">
            {t('Présentation institutionnelle', 'Institutional Profile')}
          </p>
          <h1 className="font-editorial text-4xl lg:text-6xl font-semibold text-[#143526] max-w-3xl leading-[1.08]">
            {t('À propos de l’Association Mère Nature', 'About Association Mère Nature')}
          </h1>
          <p className="mt-5 text-base lg:text-lg text-[#535E58] max-w-2xl leading-relaxed">
            {t(
              'Fondée le 25 septembre 2020 en République du Bénin, notre association conjugue défense des droits humains, accompagnement communautaire et préservation du vivant.',
              'Founded on September 25, 2020 in the Republic of Benin, our association brings together human rights advocacy, community support and environmental preservation.'
            )}
          </p>
        </div>
      </section>

      {/* Main Content + Institutional Card */}
      <section className="py-16 lg:py-24 bg-[#FAF9F5]">
        <div className="max-w-[1280px] mx-auto px-5 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-8 space-y-14">
            {/* History */}
            <div className="space-y-4">
              <h2 className="font-editorial text-3xl lg:text-4xl font-semibold text-[#143526]">
                {t('Notre histoire', 'Our History')}
              </h2>
              <p className="text-base leading-[1.8] text-[#222825] max-w-[68ch]">
                {t(
                  "L'Association Mère Nature a été fondée le 25 septembre 2020 en République du Bénin. Elle est née d'une volonté collective d'offrir un cadre d'écoute, de solidarité et de défense des droits pour des communautés souvent confrontées à la marginalisation et à l'invisibilité.",
                  'Association Mère Nature was founded on September 25, 2020 in the Republic of Benin. It emerged from a collective determination to provide a space for listening, solidarity and rights protection for communities often facing marginalization and invisibility.'
                )}
              </p>
              <p className="text-base leading-[1.8] text-[#535E58] max-w-[68ch]">
                {t(
                  "Son action articule deux convictions indissociables : l'inclusion, l'égalité et la dignité des personnes — en particulier les minorités de sexe et de genre attachées aux religions traditionnelles et/ou endogènes — et la protection active de la vie humaine, de la flore, de la faune et des écosystèmes.",
                  'Its work rests on two inseparable convictions: inclusion, equality and human dignity — especially for sexual and gender minorities rooted in traditional and/or endogenous religions — alongside active protection of human life, flora, fauna and ecosystems.'
                )}
              </p>
            </div>

            {/* Vision */}
            <div className="space-y-5 pt-10 border-t border-[#D8DDD4]">
              <h2 className="font-editorial text-3xl lg:text-4xl font-semibold text-[#143526]">
                {t('Notre vision', 'Our Vision')}
              </h2>
              <blockquote className="font-editorial text-2xl lg:text-3xl italic leading-[1.35] text-[#143526] py-6 border-y border-[#D8DDD4]">
                «{' '}
                {t(
                  "Construire une société béninoise inclusive, équitable et respectueuse de la diversité, où les minorités de sexe et de genre vivant leur identité au sein des traditions culturelles et religieuses peuvent s'épanouir librement, dignement et sans discrimination.",
                  'To build an inclusive, equitable Beninese society respectful of diversity, where sexual and gender minorities living their identity within cultural and religious traditions can flourish freely, with dignity and without discrimination.'
                )}{' '}
                »
              </blockquote>
              <p className="text-base leading-[1.8] text-[#535E58] max-w-[68ch]">
                {t(
                  "Nous portons également l'ambition d'une société où la protection de la vie humaine et de l'environnement constitue un pilier du développement durable et communautaire.",
                  'We also uphold the ambition of a society in which the protection of human life and the environment stands as a core pillar of sustainable and community development.'
                )}
              </p>
            </div>

            {/* Mission */}
            <div className="space-y-4 pt-10 border-t border-[#D8DDD4]">
              <h2 className="font-editorial text-3xl lg:text-4xl font-semibold text-[#143526]">
                {t('Notre mission', 'Our Mission')}
              </h2>
              <p className="text-base leading-[1.8] text-[#222825] max-w-[68ch]">
                {t(
                  "L'Association Mère Nature a pour mission la promotion des droits humains, de la santé, de la dignité et du bien-être mental des minorités de sexe et de genre adeptes de religions traditionnelles et/ou endogènes au Bénin, à travers la sensibilisation, le plaidoyer, le soutien communautaire, la documentation et le renforcement des capacités, ainsi que la préservation de la nature végétale et animale.",
                  'Association Mère Nature’s mission is to promote the human rights, health, dignity and mental well-being of sexual and gender minorities practicing traditional and/or endogenous religions in Benin through awareness-raising, advocacy, community support, documentation and capacity building, as well as the preservation of plant and animal life.'
                )}
              </p>
            </div>

            {/* Objectives */}
            <div className="space-y-5 pt-10 border-t border-[#D8DDD4]">
              <h2 className="font-editorial text-3xl lg:text-4xl font-semibold text-[#143526]">
                {t('Nos objectifs officiels', 'Our Official Objectives')}
              </h2>
              <ul className="divide-y divide-[#D8DDD4] border-y border-[#D8DDD4]">
                {objectives.map((obj, idx) => (
                  <li key={idx} className="py-4 flex items-baseline gap-5">
                    <span className="font-mono text-xs tabular-nums text-[#2D5F43] shrink-0">
                      0{idx + 1}
                    </span>
                    <span className="text-base text-[#222825] leading-relaxed">{obj}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Institutional Facts Sidebar */}
          <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
            <div className="bg-white border border-[#D8DDD4] rounded-md p-7">
              <h3 className="font-editorial text-2xl font-semibold text-[#143526] mb-5">
                {t('Informations institutionnelles', 'Institutional Details')}
              </h3>
              <dl className="divide-y divide-[#E5E8E2] text-sm">
                <div className="py-3.5">
                  <dt className="text-xs text-[#535E58] mb-1">{t('Dénomination', 'Official Name')}</dt>
                  <dd className="font-medium text-[#143526]">{db.settings.organization_name}</dd>
                </div>
                <div className="py-3.5">
                  <dt className="text-xs text-[#535E58] mb-1">{t('Pays', 'Country')}</dt>
                  <dd className="font-medium text-[#143526]">{db.settings.country}</dd>
                </div>
                <div className="py-3.5">
                  <dt className="text-xs text-[#535E58] mb-1">{t('Date de fondation', 'Founding Date')}</dt>
                  <dd className="font-medium text-[#143526] tabular-nums">
                    {t(db.settings.founded_date, 'September 25, 2020')}
                  </dd>
                </div>
                <div className="py-3.5">
                  <dt className="text-xs text-[#535E58] mb-1">{t('Statut administratif', 'Administrative Status')}</dt>
                  <dd className="text-[#222825] leading-relaxed">
                    {t(db.settings.legal_status_fr, db.settings.legal_status_en)}
                  </dd>
                </div>
                <div className="py-3.5">
                  <dt className="text-xs text-[#535E58] mb-1">{t('Contact officiel', 'Official Email')}</dt>
                  <dd className="font-medium text-[#143526] break-all">{db.settings.email}</dd>
                </div>
              </dl>

              <div className="mt-6 pt-5 border-t border-[#E5E8E2] flex flex-col gap-3">
                <Link
                  to="/equipe"
                  className="inline-flex items-center justify-between text-sm font-medium text-[#143526] hover:text-[#2D5F43]"
                >
                  {t('Découvrir notre équipe', 'Meet our team')}
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/partenariat"
                  className="inline-flex items-center justify-center gap-2 w-full py-2.5 px-4 text-sm font-medium bg-[#143526] text-white hover:bg-[#0E271C] rounded-md transition-colors"
                >
                  {t('Proposer un partenariat', 'Propose a partnership')}
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
