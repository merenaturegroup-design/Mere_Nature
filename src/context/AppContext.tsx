import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from 'react';
import { INITIAL_OFFICIAL_DB } from '../data/officialContent';
import { isSupabaseConfigured, supabase, validateImageFile } from '../lib/supabase';
import type {
  Language,
  CMSDatabase,
  SiteSettings,
  PageContent,
  TeamMember,
  Activity,
  ProjectItem,
  NewsItem,
  Partner,
  GalleryAlbum,
  GalleryImage,
  ContactMessage,
  PartnershipRequest,
  AdminProfile,
} from '../types/cms';

const LOCAL_DB_KEY = 'mere_nature_cms_preview_v1';
const LANG_KEY = 'mere_nature_lang';
const PREVIEW_ADMIN_KEY = 'mere_nature_preview_admin_cred_v1';

interface PreviewAdminCredential {
  email: string;
  fullName: string;
  saltHex: string;
  hashHex: string;
}

function loadLocalDB(): CMSDatabase {
  try {
    const raw = localStorage.getItem(LOCAL_DB_KEY);
    if (!raw) return structuredClone(INITIAL_OFFICIAL_DB);
    const parsed = JSON.parse(raw) as Partial<CMSDatabase>;
    return {
      ...structuredClone(INITIAL_OFFICIAL_DB),
      ...parsed,
      settings: {
        ...INITIAL_OFFICIAL_DB.settings,
        ...(parsed.settings ?? {}),
        logo_url: parsed.settings?.logo_url || INITIAL_OFFICIAL_DB.settings.logo_url,
        favicon_url: parsed.settings?.favicon_url || INITIAL_OFFICIAL_DB.settings.favicon_url,
      },
      team: Array.isArray(parsed.team) && parsed.team.length > 0 ? parsed.team : structuredClone(INITIAL_OFFICIAL_DB.team),
      pages: Array.isArray(parsed.pages) && parsed.pages.length > 0 ? parsed.pages : structuredClone(INITIAL_OFFICIAL_DB.pages),
      albums: Array.isArray(parsed.albums) ? parsed.albums : structuredClone(INITIAL_OFFICIAL_DB.albums),
      galleryImages: Array.isArray(parsed.galleryImages) ? parsed.galleryImages : structuredClone(INITIAL_OFFICIAL_DB.galleryImages),
      activities: Array.isArray(parsed.activities) ? parsed.activities : [],
      projects: Array.isArray(parsed.projects) ? parsed.projects : [],
      news: Array.isArray(parsed.news) ? parsed.news : [],
      partners: Array.isArray(parsed.partners) ? parsed.partners : [],
      messages: Array.isArray(parsed.messages) ? parsed.messages : [],
      partnershipRequests: Array.isArray(parsed.partnershipRequests) ? parsed.partnershipRequests : [],
    };
  } catch {
    return structuredClone(INITIAL_OFFICIAL_DB);
  }
}

function saveLocalDB(db: CMSDatabase) {
  try {
    localStorage.setItem(LOCAL_DB_KEY, JSON.stringify(db));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

async function sha256Hex(input: string): Promise<string> {
  const bytes = new TextEncoder().encode(input);
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

function randomSaltHex(): string {
  const arr = new Uint8Array(16);
  crypto.getRandomValues(arr);
  return Array.from(arr)
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

export function getPreviewAdminSetup(): PreviewAdminCredential | null {
  try {
    const raw = localStorage.getItem(PREVIEW_ADMIN_KEY);
    return raw ? (JSON.parse(raw) as PreviewAdminCredential) : null;
  } catch {
    return null;
  }
}

interface AppContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  t: (fr: string, en: string) => string;
  db: CMSDatabase;
  loading: boolean;
  isSupabaseMode: boolean;
  refreshData: () => Promise<void>;

  // Auth
  adminUser: AdminProfile | null;
  authChecked: boolean;
  signIn: (email: string, password: string) => Promise<{ error?: string }>;
  setupPreviewAdmin: (email: string, fullName: string, password: string) => Promise<{ error?: string }>;
  signOut: () => Promise<void>;
  sendPasswordReset: (email: string) => Promise<{ error?: string }>;

  // Media upload
  uploadImage: (file: File, folder?: string) => Promise<{ url?: string; error?: string }>;

  // Mutations
  saveSettings: (settings: SiteSettings) => Promise<{ error?: string }>;
  savePageContent: (page: PageContent) => Promise<{ error?: string }>;
  upsertTeamMember: (member: Omit<TeamMember, 'id' | 'created_at'> & { id?: string }) => Promise<{ error?: string }>;
  deleteTeamMember: (id: string) => Promise<{ error?: string }>;
  reorderTeam: (orderedIds: string[]) => Promise<{ error?: string }>;

  upsertActivity: (item: Omit<Activity, 'id' | 'created_at' | 'updated_at'> & { id?: string }) => Promise<{ error?: string }>;
  deleteActivity: (id: string) => Promise<{ error?: string }>;

  upsertProject: (item: Omit<ProjectItem, 'id' | 'created_at'> & { id?: string }) => Promise<{ error?: string }>;
  deleteProject: (id: string) => Promise<{ error?: string }>;

  upsertNews: (item: Omit<NewsItem, 'id' | 'created_at'> & { id?: string }) => Promise<{ error?: string }>;
  deleteNews: (id: string) => Promise<{ error?: string }>;

  upsertPartner: (item: Omit<Partner, 'id' | 'created_at'> & { id?: string }) => Promise<{ error?: string }>;
  deletePartner: (id: string) => Promise<{ error?: string }>;

  upsertAlbum: (item: Omit<GalleryAlbum, 'id' | 'created_at'> & { id?: string }) => Promise<{ error?: string }>;
  deleteAlbum: (id: string) => Promise<{ error?: string }>;

  upsertGalleryImage: (item: Omit<GalleryImage, 'id' | 'created_at'> & { id?: string }) => Promise<{ error?: string }>;
  deleteGalleryImage: (id: string) => Promise<{ error?: string }>;

  submitContactMessage: (payload: Omit<ContactMessage, 'id' | 'is_read' | 'is_archived' | 'created_at'>) => Promise<{ error?: string }>;
  updateContactMessage: (id: string, patch: Partial<Pick<ContactMessage, 'is_read' | 'is_archived'>>) => Promise<{ error?: string }>;
  deleteContactMessage: (id: string) => Promise<{ error?: string }>;

  submitPartnershipRequest: (payload: Omit<PartnershipRequest, 'id' | 'status' | 'is_read' | 'created_at'>) => Promise<{ error?: string }>;
  updatePartnershipRequest: (id: string, patch: Partial<Pick<PartnershipRequest, 'status' | 'is_read'>>) => Promise<{ error?: string }>;
  deletePartnershipRequest: (id: string) => Promise<{ error?: string }>;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Language>(() => {
    const saved = localStorage.getItem(LANG_KEY);
    return saved === 'en' ? 'en' : 'fr';
  });

  const [db, setDb] = useState<CMSDatabase>(() => (isSupabaseConfigured ? structuredClone(INITIAL_OFFICIAL_DB) : loadLocalDB()));
  const [loading, setLoading] = useState<boolean>(isSupabaseConfigured);
  // Session stays strictly in JS memory for preview mode (no bearer tokens stored in localStorage)
  const [adminUser, setAdminUser] = useState<AdminProfile | null>(null);
  const [authChecked, setAuthChecked] = useState<boolean>(!isSupabaseConfigured);

  const setLang = useCallback((next: Language) => {
    setLangState(next);
    localStorage.setItem(LANG_KEY, next);
    document.documentElement.lang = next;
  }, []);

  const t = useCallback((fr: string, en: string) => (lang === 'en' && en.trim() ? en : fr), [lang]);

  const updateLocal = useCallback((updater: (prev: CMSDatabase) => CMSDatabase) => {
    setDb((prev) => {
      const next = updater(prev);
      if (!isSupabaseConfigured) saveLocalDB(next);
      return next;
    });
  }, []);

  const refreshData = useCallback(async () => {
    if (!supabase) {
      setDb(loadLocalDB());
      setLoading(false);
      return;
    }
    setLoading(true);
    try {
      const [settingsRes, pagesRes, teamRes, actRes, projRes, newsRes, partRes, albumRes, galRes] = await Promise.all([
        supabase.from('site_settings').select('*').limit(1).maybeSingle(),
        supabase.from('page_contents').select('*'),
        supabase.from('team_members').select('*').order('display_order', { ascending: true }),
        supabase.from('activities').select('*').order('activity_date', { ascending: false }),
        supabase.from('projects').select('*').order('display_order', { ascending: true }),
        supabase.from('news').select('*').order('published_date', { ascending: false }),
        supabase.from('partners').select('*').order('display_order', { ascending: true }),
        supabase.from('gallery_albums').select('*').order('display_order', { ascending: true }),
        supabase.from('gallery_images').select('*').order('display_order', { ascending: true }),
      ]);

      let messages: ContactMessage[] = [];
      let partnershipRequests: PartnershipRequest[] = [];

      const { data: sessionData } = await supabase.auth.getSession();
      if (sessionData.session) {
        const [msgRes, reqRes] = await Promise.all([
          supabase.from('contact_messages').select('*').order('created_at', { ascending: false }),
          supabase.from('partnership_requests').select('*').order('created_at', { ascending: false }),
        ]);
        if (msgRes.data) messages = msgRes.data as ContactMessage[];
        if (reqRes.data) partnershipRequests = reqRes.data as PartnershipRequest[];
      }

      setDb({
        settings: settingsRes.data
          ? {
              ...INITIAL_OFFICIAL_DB.settings,
              ...(settingsRes.data as Partial<SiteSettings>),
              logo_url: (settingsRes.data as Partial<SiteSettings>).logo_url || INITIAL_OFFICIAL_DB.settings.logo_url,
              favicon_url: (settingsRes.data as Partial<SiteSettings>).favicon_url || INITIAL_OFFICIAL_DB.settings.favicon_url,
            }
          : INITIAL_OFFICIAL_DB.settings,
        pages: pagesRes.data && pagesRes.data.length > 0 ? (pagesRes.data as PageContent[]) : INITIAL_OFFICIAL_DB.pages,
        team: (teamRes.data as TeamMember[]) ?? INITIAL_OFFICIAL_DB.team,
        activities: (actRes.data as Activity[]) ?? [],
        projects: (projRes.data as ProjectItem[]) ?? [],
        news: (newsRes.data as NewsItem[]) ?? [],
        partners: (partRes.data as Partner[]) ?? [],
        albums: (albumRes.data as GalleryAlbum[]) ?? [],
        galleryImages: (galRes.data as GalleryImage[]) ?? [],
        messages,
        partnershipRequests,
      });
    } catch {
      // Keep previous state cleanly on network hiccup
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    void refreshData();
  }, [refreshData]);

  // Dynamic favicon sync when admin uploads official logo/favicon
  useEffect(() => {
    const iconUrl = db.settings.favicon_url || db.settings.logo_url;
    if (!iconUrl) return;
    const link = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
    if (link) link.href = iconUrl;
  }, [db.settings.favicon_url, db.settings.logo_url]);

  // Supabase Auth watcher
  useEffect(() => {
    const client = supabase;
    if (!client) return;
    const loadProfile = async (userId: string, email: string) => {
      const { data } = await client
        .from('profiles')
        .select('id, email, full_name, role, is_active')
        .eq('id', userId)
        .maybeSingle();
      if (data && data.is_active && ['super_admin', 'admin', 'editor'].includes(data.role)) {
        setAdminUser(data as AdminProfile);
        void refreshData();
      } else {
        setAdminUser({
          id: userId,
          email,
          full_name: '',
          role: 'viewer',
          is_active: false,
        });
      }
      setAuthChecked(true);
    };

    client.auth.getSession().then(({ data }) => {
      if (data.session?.user) {
        void loadProfile(data.session.user.id, data.session.user.email ?? '');
      } else {
        setAuthChecked(true);
      }
    });

    const { data: sub } = client.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        void loadProfile(session.user.id, session.user.email ?? '');
      } else {
        setAdminUser(null);
        setAuthChecked(true);
      }
    });

    return () => sub.subscription.unsubscribe();
  }, [refreshData]);

  const signIn = useCallback(async (email: string, password: string): Promise<{ error?: string }> => {
    const cleanEmail = email.trim().toLowerCase();
    if (!cleanEmail || !password) return { error: 'Veuillez renseigner votre e-mail et votre mot de passe.' };

    if (supabase) {
      const { data, error } = await supabase.auth.signInWithPassword({ email: cleanEmail, password });
      if (error) return { error: 'Identifiants invalides ou compte inaccessible.' };
      if (data.user) {
        const { data: prof } = await supabase
          .from('profiles')
          .select('id, email, full_name, role, is_active')
          .eq('id', data.user.id)
          .maybeSingle();
        if (!prof || !prof.is_active || !['super_admin', 'admin', 'editor'].includes(prof.role)) {
          await supabase.auth.signOut();
          return { error: "Ce compte ne dispose pas des droits d'administration requis." };
        }
        setAdminUser(prof as AdminProfile);
        await refreshData();
      }
      return {};
    }

    // Preview mode verification against user-claimed local salted SHA-256 hash
    const cred = getPreviewAdminSetup();
    if (!cred) return { error: "Veuillez d'abord initialiser le compte administrateur de prévisualisation." };
    const candidateHash = await sha256Hex(`${cred.saltHex}:${password}`);
    if (cred.email !== cleanEmail || candidateHash !== cred.hashHex) {
      return { error: 'Adresse e-mail ou mot de passe incorrect.' };
    }
    setAdminUser({
      id: 'preview-admin',
      email: cred.email,
      full_name: cred.fullName,
      role: 'super_admin',
      is_active: true,
    });
    return {};
  }, [refreshData]);

  const setupPreviewAdmin = useCallback(async (email: string, fullName: string, password: string): Promise<{ error?: string }> => {
    if (isSupabaseConfigured) return { error: 'Utilisez Supabase Auth en mode production.' };
    const cleanEmail = email.trim().toLowerCase();
    if (!cleanEmail.includes('@')) return { error: 'Veuillez saisir une adresse e-mail valide.' };
    if (password.length < 8) return { error: 'Le mot de passe doit contenir au moins 8 caractères.' };
    if (getPreviewAdminSetup()) return { error: 'Le compte administrateur initial est déjà configuré.' };

    const saltHex = randomSaltHex();
    const hashHex = await sha256Hex(`${saltHex}:${password}`);
    const cred: PreviewAdminCredential = {
      email: cleanEmail,
      fullName: fullName.trim() || 'Administrateur',
      saltHex,
      hashHex,
    };
    localStorage.setItem(PREVIEW_ADMIN_KEY, JSON.stringify(cred));
    setAdminUser({
      id: 'preview-admin',
      email: cred.email,
      full_name: cred.fullName,
      role: 'super_admin',
      is_active: true,
    });
    return {};
  }, []);

  const signOut = useCallback(async () => {
    if (supabase) await supabase.auth.signOut();
    setAdminUser(null);
  }, []);

  const sendPasswordReset = useCallback(async (email: string): Promise<{ error?: string }> => {
    if (!supabase) {
      return { error: 'La réinitialisation par e-mail nécessite la connexion au projet Supabase.' };
    }
    const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), {
      redirectTo: `${window.location.origin}/admin`,
    });
    if (error) return { error: 'Impossible d’envoyer l’e-mail de réinitialisation.' };
    return {};
  }, []);

  const uploadImage = useCallback(async (file: File, folder = 'uploads'): Promise<{ url?: string; error?: string }> => {
    const err = validateImageFile(file);
    if (err) return { error: err };

    if (supabase) {
      const ext = file.name.split('.').pop()?.toLowerCase().replace(/[^a-z0-9]/g, '') || 'jpg';
      const safeFolder = folder.replace(/[^a-z0-9_-]/gi, '');
      const path = `${safeFolder}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
      const { error } = await supabase.storage.from('media').upload(path, file, {
        cacheControl: '3600',
        upsert: false,
      });
      if (error) return { error: 'Échec du téléversement dans Supabase Storage.' };
      const { data } = supabase.storage.from('media').getPublicUrl(path);
      return { url: data.publicUrl };
    }

    // Preview mode: read safe validated image as data URL for immediate display
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = () => resolve({ url: String(reader.result) });
      reader.onerror = () => resolve({ error: 'Impossible de lire le fichier sélectionné.' });
      reader.readAsDataURL(file);
    });
  }, []);

  const saveSettings = useCallback(async (settings: SiteSettings) => {
    if (supabase) {
      const { id: _id, ...payload } = settings;
      const { error } = await supabase.from('site_settings').update(payload).eq('singleton_key', 'official');
      if (error) return { error: error.message };
      await refreshData();
      return {};
    }
    updateLocal((prev) => ({ ...prev, settings }));
    return {};
  }, [refreshData, updateLocal]);

  const savePageContent = useCallback(async (page: PageContent) => {
    if (supabase) {
      const { error } = await supabase.from('page_contents').upsert(page, { onConflict: 'page_key' });
      if (error) return { error: error.message };
      await refreshData();
      return {};
    }
    updateLocal((prev) => ({
      ...prev,
      pages: prev.pages.some((p) => p.page_key === page.page_key)
        ? prev.pages.map((p) => (p.page_key === page.page_key ? page : p))
        : [...prev.pages, page],
    }));
    return {};
  }, [refreshData, updateLocal]);

  const upsertTeamMember = useCallback(async (member: Omit<TeamMember, 'id' | 'created_at'> & { id?: string }) => {
    if (supabase) {
      const { id, ...rest } = member;
      const res = id
        ? await supabase.from('team_members').update(rest).eq('id', id)
        : await supabase.from('team_members').insert(rest);
      if (res.error) return { error: res.error.message };
      await refreshData();
      return {};
    }
    updateLocal((prev) => {
      const nextList = member.id
        ? prev.team.map((m) => (m.id === member.id ? { ...m, ...member } : m))
        : [...prev.team, { ...member, id: crypto.randomUUID(), created_at: new Date().toISOString() }];
      nextList.sort((a, b) => a.display_order - b.display_order);
      return { ...prev, team: nextList };
    });
    return {};
  }, [refreshData, updateLocal]);

  const deleteTeamMember = useCallback(async (id: string) => {
    if (supabase) {
      const { error } = await supabase.from('team_members').delete().eq('id', id);
      if (error) return { error: error.message };
      await refreshData();
      return {};
    }
    updateLocal((prev) => ({ ...prev, team: prev.team.filter((m) => m.id !== id) }));
    return {};
  }, [refreshData, updateLocal]);

  const reorderTeam = useCallback(async (orderedIds: string[]) => {
    const client = supabase;
    if (client) {
      await Promise.all(
        orderedIds.map((id, idx) => client.from('team_members').update({ display_order: idx + 1 }).eq('id', id))
      );
      await refreshData();
      return {};
    }
    updateLocal((prev) => {
      const map = new Map(prev.team.map((m) => [m.id, m]));
      const reordered: TeamMember[] = [];
      orderedIds.forEach((id, idx) => {
        const m = map.get(id);
        if (m) reordered.push({ ...m, display_order: idx + 1 });
      });
      return { ...prev, team: reordered };
    });
    return {};
  }, [refreshData, updateLocal]);

  const upsertActivity = useCallback(async (item: Omit<Activity, 'id' | 'created_at' | 'updated_at'> & { id?: string }) => {
    if (supabase) {
      const { id, additional_images: _imgs, ...rest } = item;
      const res = id
        ? await supabase.from('activities').update(rest).eq('id', id)
        : await supabase.from('activities').insert(rest);
      if (res.error) return { error: res.error.message };
      await refreshData();
      return {};
    }
    const now = new Date().toISOString();
    updateLocal((prev) => {
      const list = item.id
        ? prev.activities.map((a) => (a.id === item.id ? { ...a, ...item, updated_at: now } : a))
        : [{ ...item, id: crypto.randomUUID(), created_at: now, updated_at: now }, ...prev.activities];
      list.sort((a, b) => b.activity_date.localeCompare(a.activity_date));
      return { ...prev, activities: list };
    });
    return {};
  }, [refreshData, updateLocal]);

  const deleteActivity = useCallback(async (id: string) => {
    if (supabase) {
      const { error } = await supabase.from('activities').delete().eq('id', id);
      if (error) return { error: error.message };
      await refreshData();
      return {};
    }
    updateLocal((prev) => ({ ...prev, activities: prev.activities.filter((a) => a.id !== id) }));
    return {};
  }, [refreshData, updateLocal]);

  const upsertProject = useCallback(async (item: Omit<ProjectItem, 'id' | 'created_at'> & { id?: string }) => {
    if (supabase) {
      const { id, ...rest } = item;
      const res = id
        ? await supabase.from('projects').update(rest).eq('id', id)
        : await supabase.from('projects').insert(rest);
      if (res.error) return { error: res.error.message };
      await refreshData();
      return {};
    }
    updateLocal((prev) => {
      const list = item.id
        ? prev.projects.map((p) => (p.id === item.id ? { ...p, ...item } : p))
        : [...prev.projects, { ...item, id: crypto.randomUUID(), created_at: new Date().toISOString() }];
      list.sort((a, b) => a.display_order - b.display_order);
      return { ...prev, projects: list };
    });
    return {};
  }, [refreshData, updateLocal]);

  const deleteProject = useCallback(async (id: string) => {
    if (supabase) {
      const { error } = await supabase.from('projects').delete().eq('id', id);
      if (error) return { error: error.message };
      await refreshData();
      return {};
    }
    updateLocal((prev) => ({ ...prev, projects: prev.projects.filter((p) => p.id !== id) }));
    return {};
  }, [refreshData, updateLocal]);

  const upsertNews = useCallback(async (item: Omit<NewsItem, 'id' | 'created_at'> & { id?: string }) => {
    if (supabase) {
      const { id, ...rest } = item;
      const res = id
        ? await supabase.from('news').update(rest).eq('id', id)
        : await supabase.from('news').insert(rest);
      if (res.error) return { error: res.error.message };
      await refreshData();
      return {};
    }
    updateLocal((prev) => {
      const list = item.id
        ? prev.news.map((n) => (n.id === item.id ? { ...n, ...item } : n))
        : [{ ...item, id: crypto.randomUUID(), created_at: new Date().toISOString() }, ...prev.news];
      list.sort((a, b) => b.published_date.localeCompare(a.published_date));
      return { ...prev, news: list };
    });
    return {};
  }, [refreshData, updateLocal]);

  const deleteNews = useCallback(async (id: string) => {
    if (supabase) {
      const { error } = await supabase.from('news').delete().eq('id', id);
      if (error) return { error: error.message };
      await refreshData();
      return {};
    }
    updateLocal((prev) => ({ ...prev, news: prev.news.filter((n) => n.id !== id) }));
    return {};
  }, [refreshData, updateLocal]);

  const upsertPartner = useCallback(async (item: Omit<Partner, 'id' | 'created_at'> & { id?: string }) => {
    if (supabase) {
      const { id, ...rest } = item;
      const res = id
        ? await supabase.from('partners').update(rest).eq('id', id)
        : await supabase.from('partners').insert(rest);
      if (res.error) return { error: res.error.message };
      await refreshData();
      return {};
    }
    updateLocal((prev) => {
      const list = item.id
        ? prev.partners.map((p) => (p.id === item.id ? { ...p, ...item } : p))
        : [...prev.partners, { ...item, id: crypto.randomUUID(), created_at: new Date().toISOString() }];
      list.sort((a, b) => a.display_order - b.display_order);
      return { ...prev, partners: list };
    });
    return {};
  }, [refreshData, updateLocal]);

  const deletePartner = useCallback(async (id: string) => {
    if (supabase) {
      const { error } = await supabase.from('partners').delete().eq('id', id);
      if (error) return { error: error.message };
      await refreshData();
      return {};
    }
    updateLocal((prev) => ({ ...prev, partners: prev.partners.filter((p) => p.id !== id) }));
    return {};
  }, [refreshData, updateLocal]);

  const upsertAlbum = useCallback(async (item: Omit<GalleryAlbum, 'id' | 'created_at'> & { id?: string }) => {
    if (supabase) {
      const { id, ...rest } = item;
      const res = id
        ? await supabase.from('gallery_albums').update(rest).eq('id', id)
        : await supabase.from('gallery_albums').insert(rest);
      if (res.error) return { error: res.error.message };
      await refreshData();
      return {};
    }
    updateLocal((prev) => ({
      ...prev,
      albums: item.id
        ? prev.albums.map((a) => (a.id === item.id ? { ...a, ...item } : a))
        : [...prev.albums, { ...item, id: crypto.randomUUID(), created_at: new Date().toISOString() }],
    }));
    return {};
  }, [refreshData, updateLocal]);

  const deleteAlbum = useCallback(async (id: string) => {
    if (supabase) {
      const { error } = await supabase.from('gallery_albums').delete().eq('id', id);
      if (error) return { error: error.message };
      await refreshData();
      return {};
    }
    updateLocal((prev) => ({
      ...prev,
      albums: prev.albums.filter((a) => a.id !== id),
      galleryImages: prev.galleryImages.map((img) => (img.album_id === id ? { ...img, album_id: null } : img)),
    }));
    return {};
  }, [refreshData, updateLocal]);

  const upsertGalleryImage = useCallback(async (item: Omit<GalleryImage, 'id' | 'created_at'> & { id?: string }) => {
    if (supabase) {
      const { id, ...rest } = item;
      const res = id
        ? await supabase.from('gallery_images').update(rest).eq('id', id)
        : await supabase.from('gallery_images').insert(rest);
      if (res.error) return { error: res.error.message };
      await refreshData();
      return {};
    }
    updateLocal((prev) => ({
      ...prev,
      galleryImages: item.id
        ? prev.galleryImages.map((g) => (g.id === item.id ? { ...g, ...item } : g))
        : [{ ...item, id: crypto.randomUUID(), created_at: new Date().toISOString() }, ...prev.galleryImages],
    }));
    return {};
  }, [refreshData, updateLocal]);

  const deleteGalleryImage = useCallback(async (id: string) => {
    if (supabase) {
      const { error } = await supabase.from('gallery_images').delete().eq('id', id);
      if (error) return { error: error.message };
      await refreshData();
      return {};
    }
    updateLocal((prev) => ({ ...prev, galleryImages: prev.galleryImages.filter((g) => g.id !== id) }));
    return {};
  }, [refreshData, updateLocal]);

  const submitContactMessage = useCallback(async (payload: Omit<ContactMessage, 'id' | 'is_read' | 'is_archived' | 'created_at'>) => {
    if (supabase) {
      const { error } = await supabase.from('contact_messages').insert(payload);
      if (error) return { error: 'Impossible d’enregistrer votre message pour le moment.' };
      return {};
    }
    updateLocal((prev) => ({
      ...prev,
      messages: [
        { ...payload, id: crypto.randomUUID(), is_read: false, is_archived: false, created_at: new Date().toISOString() },
        ...prev.messages,
      ],
    }));
    return {};
  }, [updateLocal]);

  const updateContactMessage = useCallback(async (id: string, patch: Partial<Pick<ContactMessage, 'is_read' | 'is_archived'>>) => {
    if (supabase) {
      const { error } = await supabase.from('contact_messages').update(patch).eq('id', id);
      if (error) return { error: error.message };
      await refreshData();
      return {};
    }
    updateLocal((prev) => ({
      ...prev,
      messages: prev.messages.map((m) => (m.id === id ? { ...m, ...patch } : m)),
    }));
    return {};
  }, [refreshData, updateLocal]);

  const deleteContactMessage = useCallback(async (id: string) => {
    if (supabase) {
      const { error } = await supabase.from('contact_messages').delete().eq('id', id);
      if (error) return { error: error.message };
      await refreshData();
      return {};
    }
    updateLocal((prev) => ({ ...prev, messages: prev.messages.filter((m) => m.id !== id) }));
    return {};
  }, [refreshData, updateLocal]);

  const submitPartnershipRequest = useCallback(async (payload: Omit<PartnershipRequest, 'id' | 'status' | 'is_read' | 'created_at'>) => {
    if (supabase) {
      const { error } = await supabase.from('partnership_requests').insert(payload);
      if (error) return { error: 'Impossible d’enregistrer votre demande pour le moment.' };
      return {};
    }
    updateLocal((prev) => ({
      ...prev,
      partnershipRequests: [
        { ...payload, id: crypto.randomUUID(), status: 'new', is_read: false, created_at: new Date().toISOString() },
        ...prev.partnershipRequests,
      ],
    }));
    return {};
  }, [updateLocal]);

  const updatePartnershipRequest = useCallback(async (id: string, patch: Partial<Pick<PartnershipRequest, 'status' | 'is_read'>>) => {
    if (supabase) {
      const { error } = await supabase.from('partnership_requests').update(patch).eq('id', id);
      if (error) return { error: error.message };
      await refreshData();
      return {};
    }
    updateLocal((prev) => ({
      ...prev,
      partnershipRequests: prev.partnershipRequests.map((r) => (r.id === id ? { ...r, ...patch } : r)),
    }));
    return {};
  }, [refreshData, updateLocal]);

  const deletePartnershipRequest = useCallback(async (id: string) => {
    if (supabase) {
      const { error } = await supabase.from('partnership_requests').delete().eq('id', id);
      if (error) return { error: error.message };
      await refreshData();
      return {};
    }
    updateLocal((prev) => ({ ...prev, partnershipRequests: prev.partnershipRequests.filter((r) => r.id !== id) }));
    return {};
  }, [refreshData, updateLocal]);

  return (
    <AppContext.Provider
      value={{
        lang,
        setLang,
        t,
        db,
        loading,
        isSupabaseMode: isSupabaseConfigured,
        refreshData,
        adminUser,
        authChecked,
        signIn,
        setupPreviewAdmin,
        signOut,
        sendPasswordReset,
        uploadImage,
        saveSettings,
        savePageContent,
        upsertTeamMember,
        deleteTeamMember,
        reorderTeam,
        upsertActivity,
        deleteActivity,
        upsertProject,
        deleteProject,
        upsertNews,
        deleteNews,
        upsertPartner,
        deletePartner,
        upsertAlbum,
        deleteAlbum,
        upsertGalleryImage,
        deleteGalleryImage,
        submitContactMessage,
        updateContactMessage,
        deleteContactMessage,
        submitPartnershipRequest,
        updatePartnershipRequest,
        deletePartnershipRequest,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
