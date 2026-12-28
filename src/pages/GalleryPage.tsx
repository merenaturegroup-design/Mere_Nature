import { useState, useMemo, useEffect } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PageMeta } from '../components/PageMeta';
import { SafeImage } from '../components/SafeImage';

export function GalleryPage() {
  const { t, db } = useApp();
  const [albumId, setAlbumId] = useState<string>('all');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const albums = useMemo(
    () => db.albums.filter((a) => a.is_published).sort((a, b) => a.display_order - b.display_order),
    [db.albums]
  );

  const images = useMemo(() => {
    const published = db.galleryImages
      .filter((img) => img.is_published && img.consent_verified)
      .sort((a, b) => a.display_order - b.display_order);
    return albumId === 'all' ? published : published.filter((img) => img.album_id === albumId);
  }, [db.galleryImages, albumId]);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight') setActiveIndex((i) => (i === null ? null : (i + 1) % images.length));
      if (e.key === 'ArrowLeft') setActiveIndex((i) => (i === null ? null : (i - 1 + images.length) % images.length));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeIndex, images.length]);

  const activePhoto = activeIndex !== null ? images[activeIndex] : null;

  return (
    <>
      <PageMeta
        title={t('Galerie', 'Gallery')}
        description={t(
          "Photographies et albums thématiques de l'Association Mère Nature au Bénin.",
          'Photographs and thematic albums of Association Mère Nature in Benin.'
        )}
      />

      <section className="bg-[#F2EFE7] border-b border-[#D8DDD4] py-16 lg:py-24">
        <div className="max-w-[1280px] mx-auto px-5 lg:px-8">
          <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#2D5F43] mb-3">
            {t('Mémoire visuelle', 'Visual Archive')}
          </p>
          <h1 className="font-editorial text-4xl lg:text-6xl font-semibold text-[#143526] max-w-3xl leading-[1.08]">
            {t('Galerie', 'Gallery')}
          </h1>
          <p className="mt-5 text-base lg:text-lg text-[#535E58] max-w-2xl leading-relaxed">
            {t(
              'Albums thématiques, repères visuels et photographies autorisées de nos activités et initiatives en République du Bénin.',
              'Thematic albums, visual references and authorized photographs from our activities and initiatives in Benin.'
            )}
          </p>
        </div>
      </section>

      <section className="py-12 lg:py-16 bg-[#FAF9F5]">
        <div className="max-w-[1280px] mx-auto px-5 lg:px-8">
          {/* Album filter bar */}
          <div className="flex flex-wrap items-center gap-2 pb-8 border-b border-[#D8DDD4] mb-10">
            <button
              type="button"
              onClick={() => {
                setAlbumId('all');
                setActiveIndex(null);
              }}
              className={`px-4 py-2 text-sm font-medium rounded-md transition-colors cursor-pointer ${
                albumId === 'all'
                  ? 'bg-[#143526] text-white'
                  : 'bg-white border border-[#D8DDD4] text-[#535E58] hover:text-[#143526]'
              }`}
            >
              {t('Tous les albums', 'All albums')}
            </button>
            {albums.map((album) => (
              <button
                key={album.id}
                type="button"
                onClick={() => {
                  setAlbumId(album.id);
                  setActiveIndex(null);
                }}
                className={`px-4 py-2 text-sm font-medium rounded-md transition-colors cursor-pointer ${
                  albumId === album.id
                    ? 'bg-[#143526] text-white'
                    : 'bg-white border border-[#D8DDD4] text-[#535E58] hover:text-[#143526]'
                }`}
              >
                {t(album.title_fr, album.title_en)}
              </button>
            ))}
          </div>

          {images.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {images.map((photo, idx) => (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className="group text-left bg-white border border-[#D8DDD4] rounded-md overflow-hidden cursor-pointer focus-visible:outline-[#143526]"
                >
                  <div className="aspect-[4/3] bg-[#E8EFE9] overflow-hidden">
                    <SafeImage
                      src={photo.image_url}
                      alt={t(photo.title_fr, photo.title_en)}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-4">
                    <h2 className="font-editorial text-xl font-semibold text-[#143526] leading-snug">
                      {t(photo.title_fr, photo.title_en)}
                    </h2>
                    {(photo.caption_fr || photo.caption_en) && (
                      <p className="text-xs text-[#535E58] mt-1 leading-relaxed">
                        {t(photo.caption_fr, photo.caption_en)}
                      </p>
                    )}
                  </div>
                </button>
              ))}
            </div>
          ) : (
            <div className="bg-white border border-[#D8DDD4] rounded-md p-12 text-center max-w-xl mx-auto">
              <p className="text-sm text-[#535E58]">
                {t('Aucune photographie publiée dans cet album pour le moment.', 'No published photographs in this album yet.')}
              </p>
            </div>
          )}

          <p className="text-xs text-[#535E58] border-t border-[#D8DDD4] mt-12 pt-6 max-w-3xl leading-relaxed">
            {t(
              'Engagement éthique : toute image susceptible d’identifier une personne n’est publiée qu’après validation explicite du consentement éclairé, afin de préserver la sécurité et la dignité des communautés.',
              'Ethical commitment: any image that could identify an individual is published only after explicit informed consent verification, safeguarding community dignity and safety.'
            )}
          </p>
        </div>
      </section>

      {/* Lightbox */}
      {activePhoto && activeIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-[#0B1C14]/95 flex items-center justify-center p-4 lg:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={t(activePhoto.title_fr, activePhoto.title_en)}
        >
          <button
            type="button"
            onClick={() => setActiveIndex(null)}
            aria-label={t('Fermer', 'Close')}
            className="absolute top-5 right-5 min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          {images.length > 1 && (
            <>
              <button
                type="button"
                onClick={() => setActiveIndex((activeIndex - 1 + images.length) % images.length)}
                aria-label={t('Photo précédente', 'Previous photo')}
                className="absolute left-4 top-1/2 -translate-y-1/2 min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 cursor-pointer"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                type="button"
                onClick={() => setActiveIndex((activeIndex + 1) % images.length)}
                aria-label={t('Photo suivante', 'Next photo')}
                className="absolute right-4 top-1/2 -translate-y-1/2 min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 cursor-pointer"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </>
          )}

          <figure className="max-w-5xl w-full flex flex-col items-center">
            <div className="max-h-[75vh] w-full flex items-center justify-center overflow-hidden rounded-md">
              <SafeImage
                src={activePhoto.image_url}
                alt={t(activePhoto.title_fr, activePhoto.title_en)}
                className="max-h-[75vh] w-auto object-contain rounded-md"
              />
            </div>
            <figcaption className="mt-4 text-center max-w-2xl">
              <p className="font-editorial text-2xl text-white">
                {t(activePhoto.title_fr, activePhoto.title_en)}
              </p>
              {(activePhoto.caption_fr || activePhoto.caption_en) && (
                <p className="text-sm text-[#DCE8DF] mt-1">
                  {t(activePhoto.caption_fr, activePhoto.caption_en)}
                </p>
              )}
              <p className="text-xs font-mono tabular-nums text-[#B7C9BC] mt-2">
                {activeIndex + 1} / {images.length}
              </p>
            </figcaption>
          </figure>
        </div>
      )}
    </>
  );
}
