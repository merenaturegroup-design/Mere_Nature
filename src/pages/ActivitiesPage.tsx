import { useState, useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Search, Calendar, MapPin, ArrowLeft, ChevronLeft, ChevronRight, Video } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PageMeta } from '../components/PageMeta';
import { SafeImage } from '../components/SafeImage';
import { RichText } from '../components/RichText';
import { ShareButtons } from '../components/ShareButtons';
import { ACTIVITY_CATEGORY_LABELS } from '../data/officialContent';
import { formatDateLocalized, sanitizeUrl } from '../lib/supabase';

const ITEMS_PER_PAGE = 6;

export function ActivitiesPage() {
  const { lang, t, db } = useApp();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<string>('all');
  const [page, setPage] = useState(1);

  const published = useMemo(
    () =>
      db.activities
        .filter((a) => a.status === 'published')
        .sort((a, b) => b.activity_date.localeCompare(a.activity_date)),
    [db.activities]
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return published.filter((item) => {
      const catOk = category === 'all' || item.category === category;
      if (!catOk) return false;
      if (!q) return true;
      return (
        item.title_fr.toLowerCase().includes(q) ||
        item.title_en.toLowerCase().includes(q) ||
        item.summary_fr.toLowerCase().includes(q) ||
        item.location.toLowerCase().includes(q)
      );
    });
  }, [published, category, search]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE));
  const current = filtered.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE);

  const resetFilters = () => {
    setSearch('');
    setCategory('all');
    setPage(1);
  };

  return (
    <>
      <PageMeta
        title={t('Nos activités', 'Our Activities')}
        description={t(
          "Découvrez les activités communautaires, conférences, ateliers, formations et actions environnementales de l'Association Mère Nature.",
          'Explore community activities, conferences, workshops, trainings and environmental initiatives by Association Mère Nature.'
        )}
      />

      <section className="bg-[#F2EFE7] border-b border-[#D8DDD4] py-16 lg:py-24">
        <div className="max-w-[1280px] mx-auto px-5 lg:px-8">
          <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#2D5F43] mb-3">
            {t('Journal des actions', 'Field Journal')}
          </p>
          <h1 className="font-editorial text-4xl lg:text-6xl font-semibold text-[#143526] max-w-3xl leading-[1.08]">
            {t('Nos activités', 'Our Activities')}
          </h1>
          <p className="mt-5 text-base lg:text-lg text-[#535E58] max-w-2xl leading-relaxed">
            {t(
              'Conférences, ateliers, campagnes de sensibilisation, rencontres institutionnelles et actions écologiques publiés au fil de nos initiatives.',
              'Conferences, workshops, awareness campaigns, institutional meetings and ecological actions published as our work unfolds.'
            )}
          </p>
        </div>
      </section>

      <section className="py-12 lg:py-16 bg-[#FAF9F5]">
        <div className="max-w-[1280px] mx-auto px-5 lg:px-8">
          {/* Filters Toolbar */}
          <div className="flex flex-col md:flex-row gap-4 justify-between items-stretch md:items-center pb-8 border-b border-[#D8DDD4] mb-10">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-[#535E58] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(1);
                }}
                placeholder={t('Rechercher une activité, un lieu…', 'Search an activity, location…')}
                className="w-full pl-10 pr-4 py-2.5 text-sm bg-white border border-[#D8DDD4] rounded-md focus:border-[#143526] focus:outline-none"
              />
            </div>

            <div className="flex items-center gap-3">
              <select
                value={category}
                onChange={(e) => {
                  setCategory(e.target.value);
                  setPage(1);
                }}
                aria-label={t('Filtrer par catégorie', 'Filter by category')}
                className="px-3.5 py-2.5 text-sm bg-white border border-[#D8DDD4] rounded-md text-[#222825] focus:border-[#143526] focus:outline-none"
              >
                <option value="all">{t('Toutes les catégories', 'All categories')}</option>
                {Object.entries(ACTIVITY_CATEGORY_LABELS).map(([key, labels]) => (
                  <option key={key} value={key}>
                    {t(labels.fr, labels.en)}
                  </option>
                ))}
              </select>
              {(search || category !== 'all') && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="text-xs font-medium text-[#143526] underline underline-offset-4 whitespace-nowrap cursor-pointer"
                >
                  {t('Réinitialiser', 'Reset')}
                </button>
              )}
            </div>
          </div>

          {current.length > 0 ? (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {current.map((act) => (
                  <article
                    key={act.id}
                    className="flex flex-col bg-white border border-[#D8DDD4] rounded-md overflow-hidden"
                  >
                    <Link to={`/activites/${act.slug}`} className="aspect-[16/10] bg-[#E8EFE9] overflow-hidden block">
                      <SafeImage
                        src={act.cover_image_url}
                        alt={t(act.title_fr, act.title_en)}
                        fallbackLabel={t(act.title_fr, act.title_en)}
                        className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-500"
                      />
                    </Link>
                    <div className="p-6 flex-1 flex flex-col">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#535E58] mb-3">
                        <span>
                          {t(
                            ACTIVITY_CATEGORY_LABELS[act.category]?.fr ?? act.category,
                            ACTIVITY_CATEGORY_LABELS[act.category]?.en ?? act.category
                          )}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1 tabular-nums">
                          <Calendar className="w-3 h-3" />
                          {formatDateLocalized(act.activity_date, lang)}
                        </span>
                      </div>
                      <h2 className="font-editorial text-2xl font-semibold text-[#143526] leading-snug mb-2.5">
                        <Link to={`/activites/${act.slug}`} className="hover:text-[#2D5F43] transition-colors">
                          {t(act.title_fr, act.title_en)}
                        </Link>
                      </h2>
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

              {totalPages > 1 && (
                <div className="mt-12 flex items-center justify-center gap-3">
                  <button
                    type="button"
                    disabled={page === 1}
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                    className="inline-flex items-center gap-1 px-3.5 py-2 text-sm border border-[#D8DDD4] rounded-md bg-white disabled:opacity-40 cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    {t('Précédent', 'Previous')}
                  </button>
                  <span className="text-xs text-[#535E58] tabular-nums px-2">
                    {page} / {totalPages}
                  </span>
                  <button
                    type="button"
                    disabled={page === totalPages}
                    onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                    className="inline-flex items-center gap-1 px-3.5 py-2 text-sm border border-[#D8DDD4] rounded-md bg-white disabled:opacity-40 cursor-pointer"
                  >
                    {t('Suivant', 'Next')}
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="bg-white border border-[#D8DDD4] rounded-md p-12 text-center max-w-2xl mx-auto">
              <h2 className="font-editorial text-3xl font-semibold text-[#143526] mb-3">
                {published.length === 0
                  ? t('Aucune activité publiée pour le moment', 'No published activities yet')
                  : t('Aucun résultat pour votre recherche', 'No matching activities found')}
              </h2>
              <p className="text-sm text-[#535E58] leading-relaxed mb-6">
                {published.length === 0
                  ? t(
                      'Les activités officielles sont ajoutées directement depuis le tableau de bord administrateur dès validation éditoriale.',
                      'Official activities are published directly from the administrator dashboard upon editorial validation.'
                    )
                  : t(
                      'Essayez de modifier vos filtres ou votre terme de recherche.',
                      'Try adjusting your filters or search keyword.'
                    )}
              </p>
              {published.length > 0 && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="px-4 py-2 text-sm font-medium bg-[#143526] text-white rounded-md cursor-pointer"
                >
                  {t('Afficher toutes les activités', 'Show all activities')}
                </button>
              )}
            </div>
          )}
        </div>
      </section>
    </>
  );
}

export function ActivityDetailPage() {
  const { slug } = useParams();
  const { lang, t, db } = useApp();

  const activity = db.activities.find((a) => a.slug === slug && a.status === 'published');

  if (!activity) {
    return (
      <section className="py-24 px-5 text-center max-w-xl mx-auto">
        <PageMeta title={t('Activité introuvable', 'Activity not found')} />
        <h1 className="font-editorial text-4xl font-semibold text-[#143526] mb-4">
          {t('Activité introuvable', 'Activity not found')}
        </h1>
        <p className="text-sm text-[#535E58] mb-8">
          {t(
            'Cette publication n’est pas disponible ou a été retirée.',
            'This publication is unavailable or has been removed.'
          )}
        </p>
        <Link
          to="/activites"
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#143526] text-white text-sm font-medium rounded-md"
        >
          <ArrowLeft className="w-4 h-4" />
          {t('Retour aux activités', 'Back to activities')}
        </Link>
      </section>
    );
  }

  const title = t(activity.title_fr, activity.title_en);
  const safeVideo = sanitizeUrl(activity.video_url);

  return (
    <>
      <PageMeta title={title} description={t(activity.summary_fr, activity.summary_en)} />
      <article className="bg-[#FAF9F5] py-12 lg:py-20">
        <div className="max-w-4xl mx-auto px-5 lg:px-8">
          <Link
            to="/activites"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#535E58] hover:text-[#143526] mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            {t('Retour aux activités', 'Back to activities')}
          </Link>

          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#535E58] mb-4">
            <span>
              {t(
                ACTIVITY_CATEGORY_LABELS[activity.category]?.fr ?? activity.category,
                ACTIVITY_CATEGORY_LABELS[activity.category]?.en ?? activity.category
              )}
            </span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{formatDateLocalized(activity.activity_date, lang)}</span>
            <span aria-hidden="true">·</span>
            <span>{activity.location}</span>
          </div>

          <h1 className="font-editorial text-4xl lg:text-5xl font-semibold text-[#143526] leading-[1.1] mb-6">
            {title}
          </h1>

          {(activity.summary_fr || activity.summary_en) && (
            <p className="text-lg text-[#535E58] leading-relaxed mb-8">
              {t(activity.summary_fr, activity.summary_en)}
            </p>
          )}

          {activity.cover_image_url && (
            <div className="aspect-[16/9] rounded-md overflow-hidden bg-[#E8EFE9] border border-[#D8DDD4] mb-10">
              <SafeImage src={activity.cover_image_url} alt={title} className="w-full h-full object-cover" />
            </div>
          )}

          <div className="max-w-[70ch]">
            <RichText content={t(activity.content_fr, activity.content_en)} />
          </div>

          {safeVideo && (
            <div className="mt-8 p-5 bg-white border border-[#D8DDD4] rounded-md flex items-center justify-between gap-4">
              <span className="inline-flex items-center gap-2 text-sm font-medium text-[#143526]">
                <Video className="w-4 h-4" />
                {t('Ressource vidéo associée', 'Associated video resource')}
              </span>
              <a
                href={safeVideo}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-semibold text-[#2D5F43] underline underline-offset-4"
              >
                {t('Ouvrir la vidéo', 'Watch video')}
              </a>
            </div>
          )}

          {activity.additional_images && activity.additional_images.length > 0 && (
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {activity.additional_images.map((imgUrl, idx) => (
                <div key={idx} className="aspect-[4/3] rounded-md overflow-hidden border border-[#D8DDD4] bg-[#E8EFE9]">
                  <SafeImage src={imgUrl} alt={`${title} — ${idx + 1}`} className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
          )}

          <div className="mt-10">
            <ShareButtons title={title} />
          </div>
        </div>
      </article>
    </>
  );
}
