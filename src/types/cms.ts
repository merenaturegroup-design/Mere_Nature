export type Language = 'fr' | 'en';

export type PublishStatus = 'draft' | 'published' | 'archived';

export type ActivityCategory =
  | 'activite_communautaire'
  | 'conference'
  | 'atelier'
  | 'formation'
  | 'sensibilisation'
  | 'rencontre_institutionnelle'
  | 'seminaire'
  | 'action_environnementale'
  | 'evenement'
  | 'mission'
  | 'autre';

export type ProjectState = 'en_cours' | 'realise' | 'a_venir';

export type DomainKey =
  | 'droits_humains'
  | 'sante_mentale'
  | 'documentation'
  | 'capacites'
  | 'environnement';

export type NewsCategory =
  | 'communique'
  | 'annonce'
  | 'declaration'
  | 'rapport'
  | 'publication'
  | 'information'
  | 'article';

export type PartnerType =
  | 'institutionnel'
  | 'international'
  | 'technique'
  | 'financier'
  | 'associatif'
  | 'environnemental';

export type TeamCategory = 'direction' | 'bureau' | 'membre';

export interface SiteSettings {
  id: string;
  organization_name: string;
  tagline_fr: string;
  tagline_en: string;
  description_fr: string;
  description_en: string;
  country: string;
  founded_date: string;
  legal_status_fr: string;
  legal_status_en: string;
  email: string;
  phone_primary: string;
  phone_secondary: string;
  whatsapp_number: string;
  facebook_handle: string;
  facebook_url: string;
  logo_url: string;
  favicon_url: string;
  hero_image_url: string;
}

export interface PageContent {
  id: string;
  page_key: string;
  title_fr: string;
  title_en: string;
  subtitle_fr: string;
  subtitle_en: string;
  body_fr: string;
  body_en: string;
}

export interface TeamMember {
  id: string;
  full_name: string;
  role_fr: string;
  role_en: string;
  category: TeamCategory;
  bio_fr: string;
  bio_en: string;
  photo_url: string;
  consent_verified: boolean;
  display_order: number;
  is_published: boolean;
  created_at: string;
}

export interface Activity {
  id: string;
  slug: string;
  title_fr: string;
  title_en: string;
  category: ActivityCategory;
  activity_date: string;
  location: string;
  summary_fr: string;
  summary_en: string;
  content_fr: string;
  content_en: string;
  cover_image_url: string;
  video_url: string;
  additional_images?: string[];
  status: PublishStatus;
  created_at: string;
  updated_at: string;
}

export interface ProjectItem {
  id: string;
  slug: string;
  title_fr: string;
  title_en: string;
  project_state: ProjectState;
  domain_key: DomainKey;
  period_label: string;
  zone: string;
  summary_fr: string;
  summary_en: string;
  description_fr: string;
  description_en: string;
  objectives_fr: string;
  results_fr: string;
  partners_label: string;
  image_url: string;
  status: PublishStatus;
  display_order: number;
  created_at: string;
}

export interface NewsItem {
  id: string;
  slug: string;
  title_fr: string;
  title_en: string;
  category: NewsCategory;
  published_date: string;
  summary_fr: string;
  summary_en: string;
  content_fr: string;
  content_en: string;
  cover_image_url: string;
  document_url: string;
  status: PublishStatus;
  created_at: string;
}

export interface Partner {
  id: string;
  name: string;
  partner_type: PartnerType;
  logo_url: string;
  website_url: string;
  description_fr: string;
  description_en: string;
  display_order: number;
  is_published: boolean;
  created_at: string;
}

export interface GalleryAlbum {
  id: string;
  slug: string;
  title_fr: string;
  title_en: string;
  description_fr: string;
  description_en: string;
  cover_image_url: string;
  display_order: number;
  is_published: boolean;
  created_at: string;
}

export interface GalleryImage {
  id: string;
  album_id: string | null;
  title_fr: string;
  title_en: string;
  caption_fr: string;
  caption_en: string;
  image_url: string;
  consent_verified: boolean;
  is_published: boolean;
  display_order: number;
  created_at: string;
}

export interface ContactMessage {
  id: string;
  full_name: string;
  organization: string;
  email: string;
  subject: string;
  message: string;
  is_read: boolean;
  is_archived: boolean;
  created_at: string;
}

export interface PartnershipRequest {
  id: string;
  full_name: string;
  organization: string;
  country: string;
  email: string;
  partnership_type: string;
  proposal_summary: string;
  message: string;
  status: 'new' | 'reviewing' | 'contacted' | 'archived';
  is_read: boolean;
  created_at: string;
}

export interface AdminProfile {
  id: string;
  email: string;
  full_name: string;
  role: 'super_admin' | 'admin' | 'editor' | 'viewer';
  is_active: boolean;
}

export interface CMSDatabase {
  settings: SiteSettings;
  pages: PageContent[];
  team: TeamMember[];
  activities: Activity[];
  projects: ProjectItem[];
  news: NewsItem[];
  partners: Partner[];
  albums: GalleryAlbum[];
  galleryImages: GalleryImage[];
  messages: ContactMessage[];
  partnershipRequests: PartnershipRequest[];
}
