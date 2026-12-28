import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PageMeta } from '../components/PageMeta';
import { SafeImage } from '../components/SafeImage';
import { OFFICIAL_DOMAINS, PROJECT_STATE_LABELS } from '../data/officialContent';

export function ProjectsPage() {
  const { t, db } = useApp();
  const [filter, setFilter] = useState<'all' | 'en_cours' | 'realise' | 'a_venir'>('all');

  const published = useMemo(
    () =>
      db.projects
        .filter((p) => p.status === 'published')
        .sort((a, b) => a.display_order - b.display_order),
    [db.projects]
  );

  const visible = useMemo(
    () => (filter === 'all' ? published : published.filter((p) => p.project_state === filter)),
    [published, filter]
  );

  const getDomainTitle = (key: string) => {
    const found = OFFICIAL_DOMAINS.find((d) => d.key === key);
    return found ? t(found.title_fr, found.title_en) : key;
  };

  return (
    <>
      <PageMeta
        title={t('Nos projets', 'Our Projects')}
        description={t(
          "Projets en cours, réalisés et à venir de l'Association Mère Nature en République du Bénin.",
          'Ongoing, completed and upcoming projects by Association Mère Nature in the Republic of Benin.'
        )}
      />

      <section className="bg-[#F2EFE7] border-b border-[#D8DDD4] py-16 lg:py-24">
        <div className="max-w-[1280px] mx-auto px-5 lg:px-8">
          <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#2D5F43] mb-3">
            {t('Programmes & initiatives', 'Programs & Initiatives')}
          </p>
          <h1 className="font-editorial text-4xl lg:text-6xl font-semibold text-[#143526] max-w-3xl leading-[1.08]">
            {t('Nos projets', 'Our Projects')}
          </h1>
          <p className="mt-5 text-base lg:text-lg text-[#535E58] max-w-2xl leading-relaxed">
            {t(
              'Suivez nos initiatives documentées, classées selon leur état d’avancement, sans chiffres ni résultats non vérifiés.',
              'Follow our documented initiatives organized by status, grounded strictly in verified data.'
            )}
          </p>
        </div>
      </section>

      <section className="py-12 lg:py-16 bg-[#FAF9F5]">
        <div className="max-w-[1280px] mx-auto px-5 lg:px-8">
          <div className="flex flex-wrap items-center gap-2 pb-8 border-b border-[#D8DDD4] mb-10">
            {[
              { key: 'all', label: t('Tous les projets', 'All projects') },
              { key: 'en_cours', label: t('Projets en cours', 'Ongoing') },
              { key: 'realise', label: t('Projets réalisés', 'Completed') },
              { key: 'a_venir', label: t('Projets à venir', 'Upcoming') },
            ].map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setFilter(tab.key as typeof filter)}
                className={`px-4 py-2 text-sm font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                  filter === tab.key
                    ? 'bg-[#143526] text-white'
                    : 'bg-white border border-[#D8DDD4] text-[#535E58] hover:text-[#143526]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {visible.length > 0 ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {visible.map((project) => (
                <article
                  key={project.id}
                  className="bg-white border border-[#D8DDD4] rounded-md overflow-hidden flex flex-col"
                >
                  {project.image_url && (
                    <div className="aspect-[16/9] bg-[#E8EFE9] overflow-hidden">
                      <SafeImage
                        src={project.image_url}
                        alt={t(project.title_fr, project.title_en)}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                  <div className="p-7 flex-1 flex flex-col space-y-4">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#535E58]">
                      <span>
                        {t(
                          PROJECT_STATE_LABELS[project.project_state]?.fr ?? project.project_state,
                          PROJECT_STATE_LABELS[project.project_state]?.en ?? project.project_state
                        )}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{getDomainTitle(project.domain_key)}</span>
                      {project.period_label && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">{project.period_label}</span>
                        </>
                      )}
                    </div>

                    <h2 className="font-editorial text-3xl font-semibold text-[#143526]">
                      {t(project.title_fr, project.title_en)}
                    </h2>
                    <p className="text-sm text-[#535E58] leading-relaxed">
                      {t(project.summary_fr, project.summary_en)}
                    </p>
                    {(project.zone || project.partners_label || project.results_fr) && (
                      <dl className="pt-4 border-t border-[#E5E8E2] space-y-2 text-xs text-[#222825]">
                        {project.zone && (
                          <div className="flex gap-2">
                            <dt className="text-[#535E58] min-w-[90px]">{t('Zone', 'Area')}</dt>
                            <dd>{project.zone}</dd>
                          </div>
                        )}
                        {project.partners_label && (
                          <div className="flex gap-2">
                            <dt className="text-[#535E58] min-w-[90px]">{t('Partenaires', 'Partners')}</dt>
                            <dd>{project.partners_label}</dd>
                          </div>
                        )}
                        {project.results_fr && (
                          <div className="flex gap-2">
                            <dt className="text-[#535E58] min-w-[90px]">{t('Résultats', 'Results')}</dt>
                            <dd>{project.results_fr}</dd>
                          </div>
                        )}
                      </dl>
                    )}
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="bg-white border border-[#D8DDD4] rounded-md p-12 text-center max-w-2xl mx-auto">
              <h2 className="font-editorial text-3xl font-semibold text-[#143526] mb-3">
                {t('Fiches projets en cours de documentation', 'Project records currently being documented')}
              </h2>
              <p className="text-sm text-[#535E58] leading-relaxed mb-6">
                {t(
                  'Par souci de transparence envers nos bailleurs et partenaires internationaux, aucun projet fictif, budget ou résultat non documenté n’est affiché. Les fiches officielles seront ajoutées via l’administration.',
                  'In keeping with transparency toward donors and international partners, no fictional projects, budgets or undocumented results are displayed. Official records will be added through the administration panel.'
                )}
              </p>
              <Link
                to="/partenariat"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#143526] text-white text-sm font-medium rounded-md hover:bg-[#0E271C] transition-colors"
              >
                {t('Discuter d’un projet commun', 'Discuss a joint project')}
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
