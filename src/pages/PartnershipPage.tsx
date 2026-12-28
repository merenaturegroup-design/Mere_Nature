import { useState, type FormEvent } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PageMeta } from '../components/PageMeta';
import { PARTNER_TYPE_LABELS } from '../data/officialContent';

export function PartnershipPage() {
  const { t, submitPartnershipRequest } = useApp();
  const [form, setForm] = useState({
    full_name: '',
    organization: '',
    country: '',
    email: '',
    partnership_type: 'Partenariat institutionnel',
    proposal_summary: '',
    message: '',
    website: '', // honeypot
  });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (form.website.trim()) {
      setStatus('success');
      return;
    }

    if (
      form.full_name.trim().length < 2 ||
      form.organization.trim().length < 2 ||
      form.country.trim().length < 2 ||
      !form.email.includes('@') ||
      form.proposal_summary.trim().length < 10
    ) {
      setErrorMsg(
        t(
          'Veuillez renseigner tous les champs obligatoires (description min. 10 caractères).',
          'Please fill in all required fields (proposal summary min. 10 characters).'
        )
      );
      setStatus('error');
      return;
    }

    setStatus('submitting');
    const res = await submitPartnershipRequest({
      full_name: form.full_name.trim(),
      organization: form.organization.trim(),
      country: form.country.trim(),
      email: form.email.trim(),
      partnership_type: form.partnership_type,
      proposal_summary: form.proposal_summary.trim(),
      message: form.message.trim(),
    });

    if (res.error) {
      setErrorMsg(res.error);
      setStatus('error');
      return;
    }

    setStatus('success');
    setForm({
      full_name: '',
      organization: '',
      country: '',
      email: '',
      partnership_type: 'Partenariat institutionnel',
      proposal_summary: '',
      message: '',
      website: '',
    });
  };

  return (
    <>
      <PageMeta
        title={t('Devenir partenaire / Nous soutenir', 'Partner with us')}
        description={t(
          "Proposez un partenariat institutionnel, technique, financier ou environnemental à l'Association Mère Nature.",
          'Submit an institutional, technical, funding or environmental partnership proposal to Association Mère Nature.'
        )}
      />

      <section className="bg-[#143526] text-white py-16 lg:py-24">
        <div className="max-w-[1280px] mx-auto px-5 lg:px-8">
          <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#B7C9BC] mb-3">
            {t('Coopération internationale', 'International Cooperation')}
          </p>
          <h1 className="font-editorial text-4xl lg:text-6xl font-semibold max-w-3xl leading-[1.08]">
            {t('Faire un partenariat & nous soutenir', 'Partner With Us & Support Our Mission')}
          </h1>
          <p className="mt-5 text-base lg:text-lg text-[#D1DED4] max-w-2xl leading-relaxed">
            {t(
              'Fondations, ONG, institutions publiques, bailleurs et organisations de coopération : construisons ensemble des réponses durables au service des droits humains et de la nature au Bénin.',
              'Foundations, NGOs, public institutions, donors and cooperation bodies: let us co-create lasting responses for human rights and nature in Benin.'
            )}
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-[#FAF9F5]">
        <div className="max-w-[1280px] mx-auto px-5 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-5 space-y-10">
            <div>
              <h2 className="font-editorial text-3xl font-semibold text-[#143526] mb-4">
                {t('Pourquoi devenir partenaire ?', 'Why partner with us?')}
              </h2>
              <p className="text-sm text-[#535E58] leading-relaxed">
                {t(
                  'Créée en 2020 au Bénin, Mère Nature conjugue ancrage communautaire de terrain, respect absolu de la confidentialité des personnes accompagnées et vision transversale reliant droits humains, bien-être mental et protection du vivant.',
                  'Founded in 2020 in Benin, Mère Nature combines grassroots community presence, strict confidentiality for supported individuals, and a cross-cutting vision linking human rights, mental well-being and environmental stewardship.'
                )}
              </p>
            </div>

            <div className="space-y-4 pt-6 border-t border-[#D8DDD4]">
              <h3 className="text-xs font-semibold tracking-[0.08em] uppercase text-[#143526]">
                {t('Axes de collaboration ouverts', 'Open Collaboration Tracks')}
              </h3>
              <ul className="divide-y divide-[#E5E8E2] text-sm text-[#222825]">
                <li className="py-3">{t('Possibilités de financement de projets et programmes', 'Project and program funding opportunities')}</li>
                <li className="py-3">{t('Partenariats techniques et appui méthodologique', 'Technical partnerships and methodological support')}</li>
                <li className="py-3">{t('Collaborations institutionnelles et plaidoyer conjoint', 'Institutional collaboration and joint advocacy')}</li>
                <li className="py-3">{t('Soutien au renforcement des capacités et à la documentation', 'Support for capacity building and ethical documentation')}</li>
                <li className="py-3">{t('Actions environnementales et préservation de la biodiversité', 'Environmental initiatives and biodiversity preservation')}</li>
              </ul>
            </div>

            <p className="text-xs text-[#535E58] bg-[#F2EFE7] p-5 rounded-md border border-[#D8DDD4] leading-relaxed">
              {t(
                'Transparence financière : aucun mécanisme de don en ligne ni coordonnée bancaire n’est affiché publiquement. Toute modalité de soutien fait l’objet d’un échange officiel préalable avec le bureau exécutif.',
                'Financial transparency: no online donation portal or banking details are publicly listed. All support arrangements follow a formal prior exchange with our executive board.'
              )}
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="bg-white border border-[#D8DDD4] rounded-md p-8 lg:p-10">
              <h2 className="font-editorial text-3xl font-semibold text-[#143526] mb-2">
                {t('Soumettre une proposition de partenariat', 'Submit a partnership proposal')}
              </h2>
              <p className="text-sm text-[#535E58] mb-8">
                {t(
                  'Vos coordonnées professionnelles sont transmises de manière strictement confidentielle à notre direction.',
                  'Your professional contact details are delivered confidentially to our leadership team.'
                )}
              </p>

              {status === 'success' ? (
                <div className="p-6 bg-[#E8EFE9] border border-[#2D5F43]/30 rounded-md space-y-3">
                  <div className="flex items-center gap-2 text-[#143526] font-semibold">
                    <CheckCircle2 className="w-5 h-5 text-[#2D5F43]" />
                    {t('Demande de partenariat enregistrée', 'Partnership request received')}
                  </div>
                  <p className="text-sm text-[#222825]">
                    {t(
                      'Merci pour votre intérêt envers l’Association Mère Nature. Notre bureau exécutif examinera votre proposition et prendra contact avec vous.',
                      'Thank you for your interest in Association Mère Nature. Our executive board will review your proposal and follow up with you.'
                    )}
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus('idle')}
                    className="text-xs font-semibold text-[#143526] underline underline-offset-4 cursor-pointer"
                  >
                    {t('Soumettre une autre proposition', 'Submit another proposal')}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  <div className="hidden" aria-hidden="true">
                    <input
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={form.website}
                      onChange={(e) => setForm({ ...form, website: e.target.value })}
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="p-name" className="block text-sm font-medium text-[#222825] mb-1.5">
                        {t('Nom et prénom *', 'Full name *')}
                      </label>
                      <input
                        id="p-name"
                        type="text"
                        required
                        value={form.full_name}
                        onChange={(e) => setForm({ ...form, full_name: e.target.value })}
                        className="w-full px-3.5 py-2.5 text-sm border border-[#D8DDD4] rounded-md bg-white focus:border-[#143526] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="p-org" className="block text-sm font-medium text-[#222825] mb-1.5">
                        {t('Organisation *', 'Organization *')}
                      </label>
                      <input
                        id="p-org"
                        type="text"
                        required
                        value={form.organization}
                        onChange={(e) => setForm({ ...form, organization: e.target.value })}
                        className="w-full px-3.5 py-2.5 text-sm border border-[#D8DDD4] rounded-md bg-white focus:border-[#143526] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="p-country" className="block text-sm font-medium text-[#222825] mb-1.5">
                        {t('Pays *', 'Country *')}
                      </label>
                      <input
                        id="p-country"
                        type="text"
                        required
                        value={form.country}
                        onChange={(e) => setForm({ ...form, country: e.target.value })}
                        className="w-full px-3.5 py-2.5 text-sm border border-[#D8DDD4] rounded-md bg-white focus:border-[#143526] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="p-email" className="block text-sm font-medium text-[#222825] mb-1.5">
                        {t('E-mail professionnel *', 'Professional email *')}
                      </label>
                      <input
                        id="p-email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="w-full px-3.5 py-2.5 text-sm border border-[#D8DDD4] rounded-md bg-white focus:border-[#143526] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="p-type" className="block text-sm font-medium text-[#222825] mb-1.5">
                      {t('Type de partenariat souhaité *', 'Partnership type *')}
                    </label>
                    <select
                      id="p-type"
                      value={form.partnership_type}
                      onChange={(e) => setForm({ ...form, partnership_type: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-sm border border-[#D8DDD4] rounded-md bg-white focus:border-[#143526] focus:outline-none"
                    >
                      {Object.values(PARTNER_TYPE_LABELS).map((item) => (
                        <option key={item.fr} value={item.fr}>
                          {t(item.fr, item.en)}
                        </option>
                      ))}
                      <option value="Autre collaboration">
                        {t('Autre forme de collaboration', 'Other collaboration')}
                      </option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="p-summary" className="block text-sm font-medium text-[#222825] mb-1.5">
                      {t('Description de la proposition *', 'Proposal summary *')}
                    </label>
                    <textarea
                      id="p-summary"
                      required
                      rows={4}
                      value={form.proposal_summary}
                      onChange={(e) => setForm({ ...form, proposal_summary: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-sm border border-[#D8DDD4] rounded-md bg-white focus:border-[#143526] focus:outline-none resize-y"
                    />
                  </div>

                  <div>
                    <label htmlFor="p-message" className="block text-sm font-medium text-[#222825] mb-1.5">
                      {t('Message complémentaire', 'Additional message')}
                    </label>
                    <textarea
                      id="p-message"
                      rows={3}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-sm border border-[#D8DDD4] rounded-md bg-white focus:border-[#143526] focus:outline-none resize-y"
                    />
                  </div>

                  {status === 'error' && (
                    <p className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-md px-4 py-2.5" role="alert">
                      {errorMsg}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="px-6 py-3 text-sm font-medium bg-[#143526] text-white hover:bg-[#0E271C] rounded-md transition-colors disabled:opacity-60 cursor-pointer"
                  >
                    {status === 'submitting'
                      ? t('Transmission…', 'Submitting…')
                      : t('Transmettre la proposition', 'Submit proposal')}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
