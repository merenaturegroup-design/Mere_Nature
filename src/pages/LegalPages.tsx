import { useApp } from '../context/AppContext';
import { PageMeta } from '../components/PageMeta';

export function LegalNoticePage() {
  const { t, db } = useApp();

  return (
    <>
      <PageMeta title={t('Mentions légales', 'Legal Notice')} />
      <section className="bg-[#F2EFE7] border-b border-[#D8DDD4] py-14 lg:py-20">
        <div className="max-w-3xl mx-auto px-5">
          <h1 className="font-editorial text-4xl lg:text-5xl font-semibold text-[#143526]">
            {t('Mentions légales', 'Legal Notice')}
          </h1>
        </div>
      </section>

      <section className="py-14 lg:py-20 bg-[#FAF9F5]">
        <div className="max-w-3xl mx-auto px-5 space-y-8 text-base leading-[1.8] text-[#222825]">
          <div>
            <h2 className="font-editorial text-2xl font-semibold text-[#143526] mb-2">
              {t('Éditeur de la plateforme', 'Publisher')}
            </h2>
            <p>
              <strong>{db.settings.organization_name}</strong><br />
              {t('Pays', 'Country')} : {db.settings.country}<br />
              {t('Date de fondation', 'Founded')} : {t(db.settings.founded_date, 'September 25, 2020')}<br />
              {t('Statut', 'Status')} : {t(db.settings.legal_status_fr, db.settings.legal_status_en)}
            </p>
          </div>

          <div className="pt-6 border-t border-[#D8DDD4]">
            <h2 className="font-editorial text-2xl font-semibold text-[#143526] mb-2">
              {t('Coordonnées officielles', 'Official Contact')}
            </h2>
            <p>
              {t('Adresse e-mail', 'Email')} : {db.settings.email}<br />
              {t('Téléphones', 'Phones')} : {db.settings.phone_primary} / {db.settings.phone_secondary}<br />
              Facebook : {db.settings.facebook_handle}
            </p>
          </div>

          <div className="pt-6 border-t border-[#D8DDD4]">
            <h2 className="font-editorial text-2xl font-semibold text-[#143526] mb-2">
              {t('Direction de la publication', 'Publication Leadership')}
            </h2>
            <p>
              {t(
                'La responsabilité éditoriale est assurée par le bureau exécutif de l’Association Mère Nature, représenté par sa Présidente, AKPLONGBE Adébola Codjo.',
                'Editorial responsibility is held by the executive board of Association Mère Nature, represented by its President, AKPLONGBE Adébola Codjo.'
              )}
            </p>
          </div>

          <div className="pt-6 border-t border-[#D8DDD4]">
            <h2 className="font-editorial text-2xl font-semibold text-[#143526] mb-2">
              {t('Propriété intellectuelle', 'Intellectual Property')}
            </h2>
            <p>
              {t(
                'Les textes, visuels, logos et publications institutionnelles présentés sur cette plateforme demeurent la propriété de l’Association Mère Nature ou de leurs auteurs respectifs.',
                'All institutional texts, visuals, logos and publications displayed on this platform remain the property of Association Mère Nature or their respective authors.'
              )}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

export function PrivacyPolicyPage() {
  const { t, db } = useApp();

  return (
    <>
      <PageMeta title={t('Politique de confidentialité', 'Privacy Policy')} />
      <section className="bg-[#F2EFE7] border-b border-[#D8DDD4] py-14 lg:py-20">
        <div className="max-w-3xl mx-auto px-5">
          <h1 className="font-editorial text-4xl lg:text-5xl font-semibold text-[#143526]">
            {t('Politique de confidentialité', 'Privacy Policy')}
          </h1>
        </div>
      </section>

      <section className="py-14 lg:py-20 bg-[#FAF9F5]">
        <div className="max-w-3xl mx-auto px-5 space-y-8 text-base leading-[1.8] text-[#222825]">
          <div>
            <h2 className="font-editorial text-2xl font-semibold text-[#143526] mb-2">
              {t('Protection des communautés et des bénéficiaires', 'Community & Beneficiary Protection')}
            </h2>
            <p>
              {t(
                "Compte tenu de la sensibilité de nos domaines d'intervention, aucune donnée personnelle confidentielle relative aux personnes accompagnées n'est publiée automatiquement. Toute photographie, citation ou témoignage susceptible d'identifier une personne fait l'objet d'une vérification préalable de consentement.",
                'Given the sensitivity of our areas of intervention, no confidential personal data regarding supported individuals is ever published automatically. Every photograph, quote or testimony that could identify a person undergoes prior consent verification.'
              )}
            </p>
          </div>

          <div className="pt-6 border-t border-[#D8DDD4]">
            <h2 className="font-editorial text-2xl font-semibold text-[#143526] mb-2">
              {t('Données collectées via les formulaires', 'Data Collected Through Forms')}
            </h2>
            <p>
              {t(
                'Les informations transmises par les formulaires de contact et de demande de partenariat (nom, organisation, pays, e-mail, message) sont utilisées exclusivement pour répondre à votre demande et assurer le suivi institutionnel. Elles ne sont ni revendues ni cédées à des tiers.',
                'Information submitted via our contact and partnership forms (name, organization, country, email, message) is used exclusively to respond to your inquiry and ensure institutional follow-up. It is never sold or shared with third parties.'
              )}
            </p>
          </div>

          <div className="pt-6 border-t border-[#D8DDD4]">
            <h2 className="font-editorial text-2xl font-semibold text-[#143526] mb-2">
              {t('Accès restreint et sécurité', 'Restricted Access & Security')}
            </h2>
            <p>
              {t(
                'Les messages reçus et demandes de partenariat sont stockés dans un espace sécurisé accessible uniquement aux administrateurs autorisés et authentifiés de l’association.',
                'Received messages and partnership requests are stored in a restricted environment accessible strictly to authorized, authenticated administrators of the association.'
              )}
            </p>
          </div>

          <div className="pt-6 border-t border-[#D8DDD4]">
            <h2 className="font-editorial text-2xl font-semibold text-[#143526] mb-2">
              {t('Exercer vos droits', 'Your Rights')}
            </h2>
            <p>
              {t(
                'Pour toute demande de consultation, de rectification ou de suppression de vos informations personnelles, vous pouvez nous écrire directement à : ',
                'To request access, correction or deletion of your personal information, please contact us directly at: '
              )}
              <a href={`mailto:${db.settings.email}`} className="text-[#143526] font-semibold underline underline-offset-4">
                {db.settings.email}
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
