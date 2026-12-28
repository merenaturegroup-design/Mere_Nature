import { useState, useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Search, ArrowLeft, FileText, Calendar } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PageMeta } from '../components/PageMeta';
import { SafeImage } from '../components/SafeImage';
import { RichText } from '../components/RichText';
import { ShareButtons } from '../components/ShareButtons';
import { NEWS_CATEGORY_LABELS } from '../data/officialContent';
import { formatDateLocalized, sanitizeUrl } from '../lib/supabase';

export function NewsPage() {
  const { lang, t, db } = useApp();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');

  const published = useMemo(
    () =>
      db.news
        .filter((n) => n.status === 'published')
        .sort((a, b) => b.published_date.localeCompare(a.published_date)),
    [db.news]
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return published.filter((item) => {
      if (category !== 'all' && item.category !== category) return false;
      if (!q) return true;
      return (
        item.title_fr.toLowerCase().includes(q) ||
        item.title_en.toLowerCase().includes(q) ||
        item.summary_fr.toLowerCase().includes(q)
      );
    });
  }, [published, search, category]);

  return (
    <>
      <PageMeta
        title={t('Actualités et publications', 'News & Publications')}
        description={t(
          "Communiqués officiels, déclarations, rapports publics et publications institutionnelles de l'Association Mère Nature.",
          'Official press releases, statements, public reports and institutional publications from Association Mère Nature.'
        )}
      />

      <section className="bg-[#F2EFE7] border-b border-[#D8DDD4] py-16 lg:py-24">
        <div className="max-w-[1280px] mx-auto px-5 lg:px-8">
          <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#2D5F43] mb-3">
            {t('Espace institutionnel', 'Institutional Room')}
          </p>
          <h1 className="font-editorial text-4xl lg:text-6xl font-semibold text-[#143526] max-w-3xl leading-[1.08]">
            {t('Actualités et publications', 'News & Publications')}
          </h1>
          <p className="mt-5 text-base lg:text-lg text-[#535E58] max-w-2xl leading-relaxed">
            {t(
              'Communiqués officiels, annonces, déclarations, rapports publics et notes de position de l’association.',
              'Official releases, announcements, statements, public reports and institutional notes.'
            )}
          </p>
        </div>
      </section>

      <section className="py-12 lg:py-16 bg-[#FAF9F5]">
        <div className="max-w-[1280px] mx-auto px-5 lg:px-8">
          <div className="flex flex-col md:flex-row gap-4 justify-between items-stretch md:items-center pb-8 border-b border-[#D8DDD4] mb-10">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-[#535E58] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={t('Rechercher une publication…', 'Search a publication…')}
                className="w-full pl-10 pr-4 py-2.5 text-sm bg-white border border-[#D8DDD4] rounded-md focus:border-[#143526] focus:outline-none"
              />
            </div>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              aria-label={t('Filtrer par catégorie', 'Filter by category')}
              className="px-3.5 py-2.5 text-sm bg-white border border-[#D8DDD4] rounded-md text-[#222825] focus:border-[#143526] focus:outline-none"
            >
              <option value="all">{t('Toutes les catégories', 'All categories')}</option>
              {Object.entries(NEWS_CATEGORY_LABELS).map(([k, labels]) => (
                <option key={k} value={k}>
                  {t(labels.fr, labels.en)}
                </option>
              ))}
            </select>
          </div>

          {filtered.length > 0 ? (
            <div className="divide-y divide-[#D8DDD4] border-y border-[#D8DDD4] bg-white rounded-md px-6 lg:px-8">
              {filtered.map((item) => (
                <article key={item.id} className="py-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div className="space-y-2 max-w-3xl">
                    <div className="flex flex-wrap items-center gap-x-2 text-xs text-[#535E58]">
                      <span>
                        {t(
                          NEWS_CATEGORY_LABELS[item.category]?.fr ?? item.category,
                          NEWS_CATEGORY_LABELS[item.category]?.en ?? item.category
                        )}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="inline-flex items-center gap-1 tabular-nums">
                        <Calendar className="w-3 h-3" />
                        {formatDateLocalized(item.published_date, lang)}
                      </span>
                    </div>
                    <h2 className="font-editorial text-2xl lg:text-3xl font-semibold text-[#143526]">
                      <Link to={`/actualites/${item.slug}`} className="hover:text-[#2D5F43] transition-colors">
                        {t(item.title_fr, item.title_en)}
                      </Link>
                    </h2>
                    <p className="text-sm text-[#535E58] leading-relaxed">{t(item.summary_fr, item.summary_en)}</p>
                  </div>
                  <Link
                    to={`/actualites/${item.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#143526] hover:text-[#2D5F43] whitespace-nowrap shrink-0"
                  >
                    {t('Consulter', 'Read')}
                  </Link>
                </article>
              ))}
            </div>
          ) : (
            <div className="bg-white border border-[#D8DDD4] rounded-md p-12 text-center max-w-2xl mx-auto">
              <FileText className="w-7 h-7 text-[#2D5F43] mx-auto mb-3 opacity-70" />
              <h2 className="font-editorial text-3xl font-semibold text-[#143526] mb-3">
                {t('Aucune publication officielle en ligne', 'No official publications yet')}
              </h2>
              <p className="text-sm text-[#535E58] leading-relaxed">
                {t(
                  'Les communiqués, déclarations et rapports publics seront publiés ici dès leur mise en ligne depuis le tableau de bord administrateur.',
                  'Press releases, statements and public reports will appear here as soon as they are published from the admin dashboard.'
                )}
              </p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}

export function NewsDetailPage() {
  const { slug } = useParams();
  const { lang, t, db } = useApp();

  const item = db.news.find((n) => n.slug === slug && n.status === 'published');

  if (!item) {
    return (
      <section className="py-24 px-5 text-center max-w-xl mx-auto">
        <PageMeta title={t('Publication introuvable', 'Publication not found')} />
        <h1 className="font-editorial text-4xl font-semibold text-[#143526] mb-4">
          {t('Publication introuvable', 'Publication not found')}
        </h1>
        <Link
          to="/actualites"
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#143526] text-white text-sm font-medium rounded-md"
        >
          <ArrowLeft className="w-4 h-4" />
          {t('Retour aux actualités', 'Back to news')}
        </Link>
      </section>
    );
  }

  const title = t(item.title_fr, item.title_en);
  const docHref = sanitizeUrl(item.document_url);

  return (
    <>
      <PageMeta title={title} description={t(item.summary_fr, item.summary_en)} />
      <article className="bg-[#FAF9F5] py-12 lg:py-20">
        <div className="max-w-4xl mx-auto px-5 lg:px-8">
          <Link
            to="/actualites"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#535E58] hover:text-[#143526] mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            {t('Retour aux actualités', 'Back to news')}
          </Link>

          <div className="flex flex-wrap items-center gap-x-2 text-xs text-[#535E58] mb-4">
            <span>
              {t(
                NEWS_CATEGORY_LABELS[item.category]?.fr ?? item.category,
                NEWS_CATEGORY_LABELS[item.category]?.en ?? item.category
              )}
            </span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{formatDateLocalized(item.published_date, lang)}</span>
          </div>

          <h1 className="font-editorial text-4xl lg:text-5xl font-semibold text-[#143526] leading-[1.1] mb-6">
            {title}
          </h1>

          {item.cover_image_url && (
            <div className="aspect-[16/9] rounded-md overflow-hidden border border-[#D8DDD4] bg-[#E8EFE9] mb-10">
              <SafeImage src={item.cover_image_url} alt={title} className="w-full h-full object-cover" />
            </div>
          )}

          <div className="max-w-[70ch]">
            <RichText content={t(item.content_fr, item.content_en)} />
          </div>

          {docHref && (
            <div className="mt-8">
              <a
                href={docHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#143526] text-white text-sm font-medium rounded-md hover:bg-[#0E271C]"
              >
                <FileText className="w-4 h-4" />
                {t('Télécharger le document associé', 'Download attached document')}
              </a>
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
