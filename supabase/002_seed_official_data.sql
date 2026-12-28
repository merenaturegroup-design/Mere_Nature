-- ============================================================================
-- ASSOCIATION MÈRE NATURE — DONNÉES OFFICIELLES INITIALES (SANS DONNÉES FICTIVES)
-- Fichier : supabase/002_seed_official_data.sql
-- À exécuter APRÈS 001_schema_and_rls.sql
-- ============================================================================

insert into public.site_settings (
  singleton_key,
  organization_name,
  tagline_fr,
  tagline_en,
  description_fr,
  description_en,
  country,
  founded_date,
  legal_status_fr,
  legal_status_en,
  email,
  phone_primary,
  phone_secondary,
  whatsapp_number,
  facebook_handle,
  facebook_url,
  logo_url,
  favicon_url
) values (
  'official',
  'Association Mère Nature',
  'Ensemble, construisons une société plus inclusive, solidaire et respectueuse du vivant.',
  'Together, let us build a more inclusive, supportive society respectful of all living things.',
  'Mère Nature œuvre pour la promotion des droits humains, la dignité, le bien-être communautaire et la protection de la nature au Bénin.',
  'Mère Nature works to promote human rights, dignity, community well-being and environmental protection in Benin.',
  'République du Bénin',
  '25 septembre 2020',
  'Association dont la procédure d''enregistrement administratif est en préparation.',
  'Association whose administrative registration process is currently in preparation.',
  'merenature022@gmail.com',
  '+229 01 96 24 94 56',
  '+229 01 97 60 40 98',
  '2290196249456',
  '@merenature',
  'https://www.facebook.com/merenature',
  '/assets/aistudio/WhatsApp_Image_2026-12-10_at_12.55.48_420883cb.jpeg',
  '/assets/aistudio/WhatsApp_Image_2026-12-10_at_12.55.48_420883cb.jpeg'
)
on conflict (singleton_key) do nothing;

-- Équipe dirigeante officielle (ordre 1 à 4)
insert into public.team_members (full_name, role_fr, role_en, category, display_order, is_published, consent_verified)
select * from (
  values
    ('AKPLONGBE Adébola Codjo', 'Présidente', 'President', 'direction', 1, true, true),
    ('HOUNKPATIN Alain', 'Secrétaire Général', 'Secretary General', 'bureau', 2, true, true),
    ('KOUASSI AKLOMGBE Ablavi Armandine', 'Trésorière', 'Treasurer', 'bureau', 3, true, true),
    ('ZANNOU Sigilbert', 'Suivi évaluation', 'Monitoring & Evaluation', 'bureau', 4, true, true)
) as v(full_name, role_fr, role_en, category, display_order, is_published, consent_verified)
where not exists (select 1 from public.team_members);
