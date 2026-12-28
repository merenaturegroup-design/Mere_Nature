import { useState, type FormEvent } from 'react';
import { Mail, Phone, MapPin, MessageCircle, ExternalLink, CheckCircle2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PageMeta } from '../components/PageMeta';

export function ContactPage() {
  const { t, db, submitContactMessage } = useApp();
  const [form, setForm] = useState({
    full_name: '',
    organization: '',
    email: '',
    subject: '',
    message: '',
    website: '', // honeypot anti-spam
  });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const [lastSubmitAt, setLastSubmitAt] = useState(0);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    // Silent honeypot check
    if (form.website.trim()) {
      setStatus('success');
      return;
    }

    const now = Date.now();
    if (now - lastSubmitAt < 10000) {
      setErrorMsg(t('Veuillez patienter quelques secondes avant de renvoyer un message.', 'Please wait a few seconds before sending another message.'));
      setStatus('error');
      return;
    }

    if (form.full_name.trim().length < 2 || !form.email.includes('@') || form.message.trim().length < 10) {
      setErrorMsg(t('Veuillez remplir correctement les champs obligatoires (message min. 10 caractères).', 'Please complete the required fields properly (message min. 10 characters).'));
      setStatus('error');
      return;
    }

    setStatus('submitting');
    const res = await submitContactMessage({
      full_name: form.full_name.trim(),
      organization: form.organization.trim(),
      email: form.email.trim(),
      subject: form.subject.trim() || t('Demande de contact', 'Contact inquiry'),
      message: form.message.trim(),
    });

    if (res.error) {
      setErrorMsg(res.error);
      setStatus('error');
      return;
    }

    setLastSubmitAt(now);
    setStatus('success');
    setForm({ full_name: '', organization: '', email: '', subject: '', message: '', website: '' });
  };

  const whatsappUrl = `https://wa.me/${db.settings.whatsapp_number.replace(/\D/g, '')}`;

  return (
    <>
      <PageMeta
        title={t('Contact', 'Contact')}
        description={t(
          "Contactez l'Association Mère Nature en République du Bénin par e-mail, téléphone, WhatsApp ou via notre formulaire sécurisé.",
          'Contact Association Mère Nature in Benin via email, phone, WhatsApp or our secure form.'
        )}
      />

      <section className="bg-[#F2EFE7] border-b border-[#D8DDD4] py-16 lg:py-24">
        <div className="max-w-[1280px] mx-auto px-5 lg:px-8">
          <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#2D5F43] mb-3">
            {t('Nous écrire', 'Get in Touch')}
          </p>
          <h1 className="font-editorial text-4xl lg:text-6xl font-semibold text-[#143526] max-w-3xl leading-[1.08]">
            {t('Contact', 'Contact')}
          </h1>
          <p className="mt-5 text-base lg:text-lg text-[#535E58] max-w-2xl leading-relaxed">
            {t(
              'Notre équipe reste à votre écoute pour toute demande d’information institutionnelle, de dialogue communautaire ou de mise en relation.',
              'Our team is available for any institutional inquiry, community dialogue or request for connection.'
            )}
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-[#FAF9F5]">
        <div className="max-w-[1280px] mx-auto px-5 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Official contact details */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-white border border-[#D8DDD4] rounded-md p-8 space-y-6">
              <h2 className="font-editorial text-3xl font-semibold text-[#143526]">
                {db.settings.organization_name}
              </h2>

              <dl className="space-y-5 text-sm">
                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#2D5F43] mt-1 shrink-0" />
                  <div>
                    <dt className="text-xs text-[#535E58] mb-0.5">{t('Adresse e-mail', 'Email')}</dt>
                    <dd>
                      <a href={`mailto:${db.settings.email}`} className="font-medium text-[#143526] hover:underline break-all">
                        {db.settings.email}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#2D5F43] mt-1 shrink-0" />
                  <div>
                    <dt className="text-xs text-[#535E58] mb-0.5">{t('Téléphones', 'Phones')}</dt>
                    <dd className="space-y-1 tabular-nums">
                      <a href={`tel:${db.settings.phone_primary.replace(/\s+/g, '')}`} className="block font-medium text-[#143526] hover:underline">
                        {db.settings.phone_primary}
                      </a>
                      <a href={`tel:${db.settings.phone_secondary.replace(/\s+/g, '')}`} className="block font-medium text-[#143526] hover:underline">
                        {db.settings.phone_secondary}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#2D5F43] mt-1 shrink-0" />
                  <div>
                    <dt className="text-xs text-[#535E58] mb-0.5">{t('Pays', 'Country')}</dt>
                    <dd className="font-medium text-[#143526]">{db.settings.country}</dd>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#E5E8E2]">
                  <a
                    href={db.settings.facebook_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#143526] hover:text-[#2D5F43] underline underline-offset-4"
                  >
                    Facebook : {db.settings.facebook_handle}
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </dl>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium bg-[#2D5F43] text-white hover:bg-[#143526] rounded-md transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                {t('Ouvrir une conversation WhatsApp', 'Start a WhatsApp conversation')}
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <div className="bg-white border border-[#D8DDD4] rounded-md p-8 lg:p-10">
              <h2 className="font-editorial text-3xl font-semibold text-[#143526] mb-2">
                {t('Envoyer un message', 'Send a message')}
              </h2>
              <p className="text-sm text-[#535E58] mb-8">
                {t(
                  'Tous les messages sont transmis de manière confidentielle au bureau de l’association.',
                  'All messages are delivered confidentially to the association’s board.'
                )}
              </p>

              {status === 'success' ? (
                <div className="p-6 bg-[#E8EFE9] border border-[#2D5F43]/30 rounded-md space-y-3">
                  <div className="flex items-center gap-2 text-[#143526] font-semibold">
                    <CheckCircle2 className="w-5 h-5 text-[#2D5F43]" />
                    {t('Message bien enregistré', 'Message received')}
                  </div>
                  <p className="text-sm text-[#222825]">
                    {t(
                      'Merci pour votre prise de contact. L’équipe de l’Association Mère Nature vous répondra dans les meilleurs délais.',
                      'Thank you for reaching out. The Association Mère Nature team will respond as soon as possible.'
                    )}
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus('idle')}
                    className="text-xs font-semibold text-[#143526] underline underline-offset-4 cursor-pointer"
                  >
                    {t('Envoyer un autre message', 'Send another message')}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  {/* Honeypot field hidden from human users */}
                  <div className="hidden" aria-hidden="true">
                    <label>
                      Ne pas remplir
                      <input
                        type="text"
                        tabIndex={-1}
                        autoComplete="off"
                        value={form.website}
                        onChange={(e) => setForm({ ...form, website: e.target.value })}
                      />
                    </label>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="c-name" className="block text-sm font-medium text-[#222825] mb-1.5">
                        {t('Nom complet *', 'Full name *')}
                      </label>
                      <input
                        id="c-name"
                        type="text"
                        required
                        maxLength={160}
                        value={form.full_name}
                        onChange={(e) => setForm({ ...form, full_name: e.target.value })}
                        className="w-full px-3.5 py-2.5 text-sm border border-[#D8DDD4] rounded-md bg-white focus:border-[#143526] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="c-org" className="block text-sm font-medium text-[#222825] mb-1.5">
                        {t('Organisation', 'Organization')}
                      </label>
                      <input
                        id="c-org"
                        type="text"
                        maxLength={180}
                        value={form.organization}
                        onChange={(e) => setForm({ ...form, organization: e.target.value })}
                        className="w-full px-3.5 py-2.5 text-sm border border-[#D8DDD4] rounded-md bg-white focus:border-[#143526] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="c-email" className="block text-sm font-medium text-[#222825] mb-1.5">
                        {t('Adresse e-mail *', 'Email address *')}
                      </label>
                      <input
                        id="c-email"
                        type="email"
                        required
                        maxLength={200}
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="w-full px-3.5 py-2.5 text-sm border border-[#D8DDD4] rounded-md bg-white focus:border-[#143526] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="c-subject" className="block text-sm font-medium text-[#222825] mb-1.5">
                        {t('Sujet *', 'Subject *')}
                      </label>
                      <input
                        id="c-subject"
                        type="text"
                        required
                        maxLength={200}
                        value={form.subject}
                        onChange={(e) => setForm({ ...form, subject: e.target.value })}
                        className="w-full px-3.5 py-2.5 text-sm border border-[#D8DDD4] rounded-md bg-white focus:border-[#143526] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="c-message" className="block text-sm font-medium text-[#222825] mb-1.5">
                      {t('Message *', 'Message *')}
                    </label>
                    <textarea
                      id="c-message"
                      required
                      rows={5}
                      maxLength={5000}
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
                    {status === 'submitting' ? t('Envoi en cours…', 'Sending…') : t('Envoyer le message', 'Send message')}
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
