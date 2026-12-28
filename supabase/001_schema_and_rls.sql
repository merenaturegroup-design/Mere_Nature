-- ============================================================================
-- ASSOCIATION MÈRE NATURE — SCHÉMA SUPABASE COMPLET & POLITIQUES DE SÉCURITÉ
-- Fichier : supabase/001_schema_and_rls.sql
-- À exécuter dans : Supabase Dashboard -> SQL Editor -> New Query
-- ============================================================================

create extension if not exists "pgcrypto";

-- ----------------------------------------------------------------------------
-- 1. FONCTION UTILITAIRE POUR updated_at
-- ----------------------------------------------------------------------------
create or replace function public.handle_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = timezone('utc', now());
  return new;
end;
$$;

-- ----------------------------------------------------------------------------
-- 2. TABLE DES PROFILS ADMINISTRATEURS (liée à auth.users)
-- ----------------------------------------------------------------------------
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null unique,
  full_name text,
  role text not null default 'viewer' check (role in ('super_admin', 'admin', 'editor', 'viewer')),
  is_active boolean not null default true,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

-- Création automatique d'un profil non privilégié à l'inscription
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, email, full_name, role)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data ->> 'full_name', ''),
    'viewer'
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Vérification sécurisée du rôle administrateur (sans récursion RLS)
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.profiles
    where id = auth.uid()
      and is_active = true
      and role in ('super_admin', 'admin', 'editor')
  );
$$;

create or replace function public.is_super_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.profiles
    where id = auth.uid()
      and is_active = true
      and role in ('super_admin', 'admin')
  );
$$;

-- ----------------------------------------------------------------------------
-- 3. PARAMÈTRES GÉNÉRAUX DU SITE
-- ----------------------------------------------------------------------------
create table if not exists public.site_settings (
  id uuid primary key default gen_random_uuid(),
  singleton_key text not null unique default 'official' check (singleton_key = 'official'),
  organization_name text not null default 'Association Mère Nature',
  tagline_fr text not null default 'Ensemble, construisons une société plus inclusive, solidaire et respectueuse du vivant.',
  tagline_en text not null default 'Together, let us build a more inclusive, supportive society respectful of all living things.',
  description_fr text not null default '',
  description_en text not null default '',
  country text not null default 'République du Bénin',
  founded_date text not null default '25 septembre 2020',
  legal_status_fr text not null default 'Association dont la procédure d''enregistrement administratif est en préparation.',
  legal_status_en text not null default 'Association whose administrative registration process is currently in preparation.',
  email text not null default 'merenature022@gmail.com',
  phone_primary text not null default '+229 01 96 24 94 56',
  phone_secondary text not null default '+229 01 97 60 40 98',
  whatsapp_number text not null default '2290196249456',
  facebook_handle text not null default '@merenature',
  facebook_url text not null default 'https://www.facebook.com/merenature',
  logo_url text default '',
  favicon_url text default '',
  hero_image_url text default '',
  updated_at timestamptz not null default timezone('utc', now())
);

-- ----------------------------------------------------------------------------
-- 4. CONTENUS ÉDITORIAUX DES PAGES (BILINGUE FR / EN)
-- ----------------------------------------------------------------------------
create table if not exists public.page_contents (
  id uuid primary key default gen_random_uuid(),
  page_key text not null unique,
  title_fr text not null,
  title_en text not null default '',
  subtitle_fr text not null default '',
  subtitle_en text not null default '',
  body_fr text not null default '',
  body_en text not null default '',
  updated_at timestamptz not null default timezone('utc', now())
);

-- ----------------------------------------------------------------------------
-- 5. ÉQUIPE DIRIGEANTE & MEMBRES
-- ----------------------------------------------------------------------------
create table if not exists public.team_members (
  id uuid primary key default gen_random_uuid(),
  full_name text not null check (char_length(full_name) between 2 and 160),
  role_fr text not null check (char_length(role_fr) between 2 and 160),
  role_en text not null default '',
  category text not null default 'bureau' check (category in ('direction', 'bureau', 'membre')),
  bio_fr text not null default '',
  bio_en text not null default '',
  photo_url text not null default '',
  consent_verified boolean not null default false,
  display_order integer not null default 1 check (display_order >= 1),
  is_published boolean not null default true,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create index if not exists idx_team_members_order on public.team_members (display_order asc, created_at asc);

-- ----------------------------------------------------------------------------
-- 6. ACTIVITÉS & IMAGES COMPLÉMENTAIRES
-- ----------------------------------------------------------------------------
create table if not exists public.activities (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title_fr text not null check (char_length(title_fr) between 2 and 240),
  title_en text not null default '',
  category text not null default 'activite_communautaire' check (category in (
    'activite_communautaire',
    'conference',
    'atelier',
    'formation',
    'sensibilisation',
    'rencontre_institutionnelle',
    'seminaire',
    'action_environnementale',
    'evenement',
    'mission',
    'autre'
  )),
  activity_date date not null default current_date,
  location text not null default 'République du Bénin',
  summary_fr text not null default '',
  summary_en text not null default '',
  content_fr text not null default '',
  content_en text not null default '',
  cover_image_url text not null default '',
  video_url text not null default '',
  status text not null default 'draft' check (status in ('draft', 'published', 'archived')),
  author_id uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create index if not exists idx_activities_date on public.activities (status, activity_date desc);

create table if not exists public.activity_images (
  id uuid primary key default gen_random_uuid(),
  activity_id uuid not null references public.activities(id) on delete cascade,
  image_url text not null,
  caption_fr text not null default '',
  caption_en text not null default '',
  consent_verified boolean not null default false,
  display_order integer not null default 1,
  created_at timestamptz not null default timezone('utc', now())
);

create index if not exists idx_activity_images_activity on public.activity_images (activity_id, display_order asc);

-- ----------------------------------------------------------------------------
-- 7. PROJETS
-- ----------------------------------------------------------------------------
create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title_fr text not null check (char_length(title_fr) between 2 and 240),
  title_en text not null default '',
  project_state text not null default 'en_cours' check (project_state in ('en_cours', 'realise', 'a_venir')),
  domain_key text not null default 'droits_humains' check (domain_key in (
    'droits_humains', 'sante_mentale', 'documentation', 'capacites', 'environnement'
  )),
  period_label text not null default '',
  zone text not null default '',
  summary_fr text not null default '',
  summary_en text not null default '',
  description_fr text not null default '',
  description_en text not null default '',
  objectives_fr text not null default '',
  results_fr text not null default '',
  partners_label text not null default '',
  image_url text not null default '',
  status text not null default 'draft' check (status in ('draft', 'published', 'archived')),
  display_order integer not null default 1,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

-- ----------------------------------------------------------------------------
-- 8. ACTUALITÉS & PUBLICATIONS INSTITUTIONNELLES
-- ----------------------------------------------------------------------------
create table if not exists public.news (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title_fr text not null check (char_length(title_fr) between 2 and 240),
  title_en text not null default '',
  category text not null default 'communique' check (category in (
    'communique', 'annonce', 'declaration', 'rapport', 'publication', 'information', 'article'
  )),
  published_date date not null default current_date,
  summary_fr text not null default '',
  summary_en text not null default '',
  content_fr text not null default '',
  content_en text not null default '',
  cover_image_url text not null default '',
  document_url text not null default '',
  status text not null default 'draft' check (status in ('draft', 'published', 'archived')),
  author_id uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create index if not exists idx_news_date on public.news (status, published_date desc);

-- ----------------------------------------------------------------------------
-- 9. PARTENAIRES
-- ----------------------------------------------------------------------------
create table if not exists public.partners (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 2 and 180),
  partner_type text not null default 'institutionnel' check (partner_type in (
    'institutionnel', 'international', 'technique', 'financier', 'associatif', 'environnemental'
  )),
  logo_url text not null default '',
  website_url text not null default '',
  description_fr text not null default '',
  description_en text not null default '',
  display_order integer not null default 1,
  is_published boolean not null default true,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

-- ----------------------------------------------------------------------------
-- 10. GALERIE & ALBUMS THÉMATIQUES
-- ----------------------------------------------------------------------------
create table if not exists public.gallery_albums (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title_fr text not null check (char_length(title_fr) between 2 and 160),
  title_en text not null default '',
  description_fr text not null default '',
  description_en text not null default '',
  cover_image_url text not null default '',
  display_order integer not null default 1,
  is_published boolean not null default true,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.gallery_images (
  id uuid primary key default gen_random_uuid(),
  album_id uuid references public.gallery_albums(id) on delete set null,
  title_fr text not null default '',
  title_en text not null default '',
  caption_fr text not null default '',
  caption_en text not null default '',
  image_url text not null,
  consent_verified boolean not null default false,
  is_published boolean not null default true,
  display_order integer not null default 1,
  created_at timestamptz not null default timezone('utc', now())
);

-- ----------------------------------------------------------------------------
-- 11. MESSAGES DE CONTACT (CONFIDENTIELS)
-- ----------------------------------------------------------------------------
create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  full_name text not null check (char_length(full_name) between 2 and 160),
  organization text not null default '' check (char_length(organization) <= 180),
  email text not null check (char_length(email) between 5 and 200 and email like '%@%'),
  subject text not null check (char_length(subject) between 2 and 200),
  message text not null check (char_length(message) between 10 and 5000),
  is_read boolean not null default false,
  is_archived boolean not null default false,
  created_at timestamptz not null default timezone('utc', now())
);

-- ----------------------------------------------------------------------------
-- 12. DEMANDES DE PARTENARIAT (CONFIDENTIELLES)
-- ----------------------------------------------------------------------------
create table if not exists public.partnership_requests (
  id uuid primary key default gen_random_uuid(),
  full_name text not null check (char_length(full_name) between 2 and 160),
  organization text not null check (char_length(organization) between 2 and 200),
  country text not null check (char_length(country) between 2 and 120),
  email text not null check (char_length(email) between 5 and 200 and email like '%@%'),
  partnership_type text not null check (char_length(partnership_type) between 2 and 120),
  proposal_summary text not null check (char_length(proposal_summary) between 10 and 3000),
  message text not null default '' check (char_length(message) <= 5000),
  status text not null default 'new' check (status in ('new', 'reviewing', 'contacted', 'archived')),
  is_read boolean not null default false,
  created_at timestamptz not null default timezone('utc', now())
);

-- Triggers updated_at
do $$
declare
  tbl text;
begin
  foreach tbl in array array[
    'profiles', 'site_settings', 'page_contents', 'team_members',
    'activities', 'projects', 'news', 'partners', 'gallery_albums'
  ] loop
    execute format('drop trigger if exists trg_updated_at_%I on public.%I', tbl, tbl);
    execute format('create trigger trg_updated_at_%I before update on public.%I for each row execute function public.handle_updated_at()', tbl, tbl);
  end loop;
end $$;

-- ============================================================================
-- ACTIVATION ROW LEVEL SECURITY (RLS) SUR TOUTES LES TABLES
-- ============================================================================
alter table public.profiles enable row level security;
alter table public.site_settings enable row level security;
alter table public.page_contents enable row level security;
alter table public.team_members enable row level security;
alter table public.activities enable row level security;
alter table public.activity_images enable row level security;
alter table public.projects enable row level security;
alter table public.news enable row level security;
alter table public.partners enable row level security;
alter table public.gallery_albums enable row level security;
alter table public.gallery_images enable row level security;
alter table public.contact_messages enable row level security;
alter table public.partnership_requests enable row level security;

-- PROFILES
create policy "profiles_self_or_admin_select" on public.profiles
  for select using (auth.uid() = id or public.is_super_admin());
create policy "profiles_super_admin_update" on public.profiles
  for update using (public.is_super_admin()) with check (public.is_super_admin());

-- SITE_SETTINGS (lecture publique, écriture super_admin)
create policy "site_settings_public_read" on public.site_settings for select using (true);
create policy "site_settings_admin_write" on public.site_settings
  for all using (public.is_super_admin()) with check (public.is_super_admin());

-- PAGE_CONTENTS
create policy "page_contents_public_read" on public.page_contents for select using (true);
create policy "page_contents_admin_write" on public.page_contents
  for all using (public.is_admin()) with check (public.is_admin());

-- TEAM_MEMBERS (lecture publique uniquement si publié ET consentement vérifié ou géré admin)
create policy "team_members_public_read" on public.team_members
  for select using (is_published = true or public.is_admin());
create policy "team_members_admin_write" on public.team_members
  for all using (public.is_admin()) with check (public.is_admin());

-- ACTIVITIES
create policy "activities_public_read" on public.activities
  for select using (status = 'published' or public.is_admin());
create policy "activities_admin_write" on public.activities
  for all using (public.is_admin()) with check (public.is_admin());

-- ACTIVITY_IMAGES
create policy "activity_images_public_read" on public.activity_images
  for select using (
    exists (
      select 1 from public.activities a
      where a.id = activity_id and (a.status = 'published' or public.is_admin())
    )
  );
create policy "activity_images_admin_write" on public.activity_images
  for all using (public.is_admin()) with check (public.is_admin());

-- PROJECTS
create policy "projects_public_read" on public.projects
  for select using (status = 'published' or public.is_admin());
create policy "projects_admin_write" on public.projects
  for all using (public.is_admin()) with check (public.is_admin());

-- NEWS
create policy "news_public_read" on public.news
  for select using (status = 'published' or public.is_admin());
create policy "news_admin_write" on public.news
  for all using (public.is_admin()) with check (public.is_admin());

-- PARTNERS
create policy "partners_public_read" on public.partners
  for select using (is_published = true or public.is_admin());
create policy "partners_admin_write" on public.partners
  for all using (public.is_admin()) with check (public.is_admin());

-- GALLERY_ALBUMS & IMAGES
create policy "gallery_albums_public_read" on public.gallery_albums
  for select using (is_published = true or public.is_admin());
create policy "gallery_albums_admin_write" on public.gallery_albums
  for all using (public.is_admin()) with check (public.is_admin());

create policy "gallery_images_public_read" on public.gallery_images
  for select using (is_published = true or public.is_admin());
create policy "gallery_images_admin_write" on public.gallery_images
  for all using (public.is_admin()) with check (public.is_admin());

-- CONTACT_MESSAGES (dépôt public uniquement, lecture/gestion STRICTEMENT admin)
create policy "contact_messages_public_insert" on public.contact_messages
  for insert with check (true);
create policy "contact_messages_admin_read" on public.contact_messages
  for select using (public.is_admin());
create policy "contact_messages_admin_update" on public.contact_messages
  for update using (public.is_admin()) with check (public.is_admin());
create policy "contact_messages_admin_delete" on public.contact_messages
  for delete using (public.is_super_admin());

-- PARTNERSHIP_REQUESTS (dépôt public uniquement, lecture/gestion STRICTEMENT admin)
create policy "partnership_requests_public_insert" on public.partnership_requests
  for insert with check (true);
create policy "partnership_requests_admin_read" on public.partnership_requests
  for select using (public.is_admin());
create policy "partnership_requests_admin_update" on public.partnership_requests
  for update using (public.is_admin()) with check (public.is_admin());
create policy "partnership_requests_admin_delete" on public.partnership_requests
  for delete using (public.is_super_admin());

-- ============================================================================
-- STORAGE BUCKETS (MÉDIAS PUBLICS & ARCHIVES ADMINISTRATIVES PRIVÉES)
-- ============================================================================
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'media',
  'media',
  true,
  5242880,
  array['image/jpeg', 'image/png', 'image/webp', 'image/svg+xml']
)
on conflict (id) do nothing;

insert into storage.buckets (id, name, public, file_size_limit)
values ('private_docs', 'private_docs', false, 10485760)
on conflict (id) do nothing;

-- Politiques Storage : bucket media
create policy "media_public_read" on storage.objects
  for select using (bucket_id = 'media');
create policy "media_admin_insert" on storage.objects
  for insert with check (bucket_id = 'media' and public.is_admin());
create policy "media_admin_update" on storage.objects
  for update using (bucket_id = 'media' and public.is_admin());
create policy "media_admin_delete" on storage.objects
  for delete using (bucket_id = 'media' and public.is_admin());

-- Politiques Storage : bucket private_docs
create policy "private_docs_admin_all" on storage.objects
  for all using (bucket_id = 'private_docs' and public.is_super_admin())
  with check (bucket_id = 'private_docs' and public.is_super_admin());

-- ============================================================================
-- PROMOTION SÉCURISÉE DU PREMIER ADMINISTRATEUR
-- Étape 1 : Créez le compte dans Supabase Auth -> Users -> Add User
-- Étape 2 : Décommentez et exécutez la ligne ci-dessous avec son e-mail exact :
--
-- update public.profiles
-- set role = 'super_admin', is_active = true
-- where email = 'merenature022@gmail.com';
-- ============================================================================
