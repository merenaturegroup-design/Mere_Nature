import { useApp } from '../context/AppContext';
import { PageMeta } from '../components/PageMeta';
import { SafeImage } from '../components/SafeImage';
import { sanitizeUrl } from '../lib/supabase';

function getInitials(name: string): string {
  const parts = name
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return 'MN';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function TeamPage() {
  const { t, db } = useApp();

  const members = db.team
    .filter((m) => m.is_published)
    .sort((a, b) => a.display_order - b.display_order);

  const leadership = members.filter((m) => m.category === 'direction' || m.category === 'bureau');
  const others = members.filter((m) => m.category === 'membre');

  const renderCard = (member: (typeof members)[number], index: number) => {
    const hasPhoto = Boolean(sanitizeUrl(member.photo_url, true));
    return (
      <article
        key={member.id}
        className="flex flex-col bg-white border border-[#D8DDD4] rounded-md overflow-hidden"
      >
        <div className="aspect-[4/4] bg-[#E8EFE9] relative overflow-hidden flex items-center justify-center">
          {hasPhoto ? (
            <SafeImage
              src={member.photo_url}
              alt={`${member.full_name} — ${t(member.role_fr, member.role_en)}`}
              className="w-full h-full object-cover object-top"
            />
          ) : (
            <div className="flex flex-col items-center justify-center text-center p-6">
              <div className="w-24 h-24 rounded-full bg-[#143526] text-[#E8EFE9] flex items-center justify-center font-editorial text-3xl font-semibold tracking-wider mb-3">
                {getInitials(member.full_name)}
              </div>
              <span className="text-[11px] tracking-[0.08em] uppercase text-[#535E58]">
                {t('Portrait à venir', 'Portrait pending')}
              </span>
            </div>
          )}
        </div>

        <div className="p-6 flex-1 flex flex-col">
          <p className="font-mono text-xs tabular-nums text-[#2D5F43] mb-2">
            {String(index + 1).padStart(2, '0')} ·{' '}
            {member.category === 'direction'
              ? t('Direction', 'Leadership')
              : member.category === 'bureau'
                ? t('Bureau exécutif', 'Executive Board')
                : t('Membre', 'Member')}
          </p>
          <h3 className="font-editorial text-2xl font-semibold text-[#143526] leading-snug">
            {member.full_name}
          </h3>
          <p className="text-sm font-medium text-[#2D5F43] mt-1">
            {t(member.role_fr, member.role_en)}
          </p>
          {(member.bio_fr || member.bio_en) && (
            <p className="text-sm text-[#535E58] leading-relaxed mt-3 pt-3 border-t border-[#E5E8E2]">
              {t(member.bio_fr, member.bio_en)}
            </p>
          )}
        </div>
      </article>
    );
  };

  return (
    <>
      <PageMeta
        title={t('Notre équipe', 'Our Team')}
        description={t(
          "Découvrez les responsables et membres du bureau de l'Association Mère Nature en République du Bénin.",
          'Meet the leadership and board members of Association Mère Nature in the Republic of Benin.'
        )}
      />

      <section className="bg-[#F2EFE7] border-b border-[#D8DDD4] py-16 lg:py-24">
        <div className="max-w-[1280px] mx-auto px-5 lg:px-8">
          <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#2D5F43] mb-3">
            {t('Gouvernance associative', 'Governance')}
          </p>
          <h1 className="font-editorial text-4xl lg:text-6xl font-semibold text-[#143526] max-w-3xl leading-[1.08]">
            {t('Notre équipe dirigeante', 'Our Leadership Team')}
          </h1>
          <p className="mt-5 text-base lg:text-lg text-[#535E58] max-w-2xl leading-relaxed">
            {t(
              'Des femmes et des hommes engagés pour porter avec intégrité, écoute et transparence la mission de l’Association Mère Nature.',
              'Dedicated leaders guiding the mission of Association Mère Nature with integrity, care and transparency.'
            )}
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-[#FAF9F5]">
        <div className="max-w-[1280px] mx-auto px-5 lg:px-8 space-y-16">
          <div>
            <div className="mb-8 pb-4 border-b border-[#D8DDD4]">
              <h2 className="font-editorial text-3xl font-semibold text-[#143526]">
                {t('Direction & bureau exécutif', 'Leadership & Executive Board')}
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
              {leadership.map((member, idx) => renderCard(member, idx))}
            </div>
          </div>

          {others.length > 0 && (
            <div>
              <div className="mb-8 pb-4 border-b border-[#D8DDD4]">
                <h2 className="font-editorial text-3xl font-semibold text-[#143526]">
                  {t('Autres membres engagés', 'Other Active Members')}
                </h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
                {others.map((member, idx) => renderCard(member, idx))}
              </div>
            </div>
          )}

          <p className="text-xs text-[#535E58] border-t border-[#D8DDD4] pt-6 max-w-3xl leading-relaxed">
            {t(
              'Note de confidentialité : seules les informations et photographies dont la publication a été explicitement autorisée par les personnes concernées sont affichées sur cet espace public.',
              'Privacy notice: only information and photographs explicitly authorized for public display by the individuals concerned appear on this page.'
            )}
          </p>
        </div>
      </section>
    </>
  );
}
