import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  LayoutDashboard,
  CalendarDays,
  FolderKanban,
  Newspaper,
  Users,
  Handshake,
  Images,
  Mail,
  Briefcase,
  FileText,
  Settings,
  UserCircle,
  Menu,
  X,
  LogOut,
  ExternalLink,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { BrandLogo } from '../../components/BrandLogo';
import { PageMeta } from '../../components/PageMeta';
import { AdminLogin } from './AdminLogin';
import {
  AdminActivitiesPanel,
  AdminProjectsPanel,
  AdminNewsPanel,
  AdminPagesPanel,
} from './AdminContentPanels';
import {
  AdminTeamPanel,
  AdminPartnersPanel,
  AdminGalleryPanel,
  AdminMessagesPanel,
  AdminPartnershipRequestsPanel,
  AdminSettingsPanel,
  AdminProfilePanel,
} from './AdminDirectoryPanels';
import { formatDateLocalized } from '../../lib/supabase';

type AdminTab =
  | 'overview'
  | 'activities'
  | 'projects'
  | 'news'
  | 'team'
  | 'partners'
  | 'gallery'
  | 'messages'
  | 'requests'
  | 'pages'
  | 'settings'
  | 'profile';

const NAV_ITEMS: { key: AdminTab; label: string; icon: typeof LayoutDashboard }[] = [
  { key: 'overview', label: 'Vue générale', icon: LayoutDashboard },
  { key: 'activities', label: 'Activités', icon: CalendarDays },
  { key: 'projects', label: 'Projets', icon: FolderKanban },
  { key: 'news', label: 'Actualités', icon: Newspaper },
  { key: 'team', label: 'Équipe', icon: Users },
  { key: 'partners', label: 'Partenaires', icon: Handshake },
  { key: 'gallery', label: 'Galerie', icon: Images },
  { key: 'messages', label: 'Messages reçus', icon: Mail },
  { key: 'requests', label: 'Demandes partenariat', icon: Briefcase },
  { key: 'pages', label: 'Pages', icon: FileText },
  { key: 'settings', label: 'Paramètres', icon: Settings },
  { key: 'profile', label: 'Profil', icon: UserCircle },
];

export function AdminDashboard() {
  const { db, adminUser, authChecked, signOut, isSupabaseMode } = useApp();
  const [tab, setTab] = useState<AdminTab>('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  if (!authChecked) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#FAF9F5] text-sm text-[#535E58]">
        Vérification de session…
      </div>
    );
  }

  if (!adminUser || !adminUser.is_active) {
    return <AdminLogin />;
  }

  const publishedActivities = db.activities.filter((a) => a.status === 'published').length;
  const unreadMessages = db.messages.filter((m) => !m.is_read).length;
  const openRequests = db.partnershipRequests.filter((r) => r.status === 'new').length;

  const stats = [
    { label: 'Activités publiées', value: publishedActivities, target: 'activities' as AdminTab },
    { label: 'Projets', value: db.projects.length, target: 'projects' as AdminTab },
    { label: 'Membres équipe', value: db.team.length, target: 'team' as AdminTab },
    { label: 'Actualités', value: db.news.length, target: 'news' as AdminTab },
    { label: 'Partenaires', value: db.partners.length, target: 'partners' as AdminTab },
    { label: 'Messages reçus', value: db.messages.length, target: 'messages' as AdminTab },
    { label: 'Demandes partenariat', value: db.partnershipRequests.length, target: 'requests' as AdminTab },
  ];

  const selectTab = (next: AdminTab) => {
    setTab(next);
    setSidebarOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#FAF9F5] flex">
      <PageMeta title="Administration" />

      {/* Mobile Backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:sticky top-0 left-0 z-40 h-screen w-64 bg-[#143526] text-[#E8EFE9] flex flex-col transition-transform duration-200 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="h-16 px-5 flex items-center justify-between border-b border-white/15">
          <BrandLogo variant="light" size="sm" showText={false} />
          <span className="font-editorial text-lg font-semibold text-white">Mère Nature</span>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden p-1 text-white cursor-pointer"
            aria-label="Fermer le menu"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
          {NAV_ITEMS.map(({ key, label, icon: Icon }) => (
            <button
              key={key}
              type="button"
              onClick={() => selectTab(key)}
              className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-md text-sm transition-colors cursor-pointer ${
                tab === key
                  ? 'bg-white/15 text-white font-medium'
                  : 'text-[#D1DED4] hover:bg-white/10 hover:text-white'
              }`}
            >
              <span className="flex items-center gap-3 truncate">
                <Icon className="w-4 h-4 shrink-0" />
                <span className="truncate">{label}</span>
              </span>
              {key === 'messages' && unreadMessages > 0 && (
                <span className="font-mono text-[11px] tabular-nums text-[#E8EFE9]">{unreadMessages}</span>
              )}
              {key === 'requests' && openRequests > 0 && (
                <span className="font-mono text-[11px] tabular-nums text-[#E8EFE9]">{openRequests}</span>
              )}
            </button>
          ))}
        </nav>

        <div className="p-3 border-t border-white/15 space-y-1">
          <Link
            to="/"
            className="w-full flex items-center gap-2.5 px-3 py-2 text-xs text-[#D1DED4] hover:text-white rounded-md hover:bg-white/10"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            Voir le site public
          </Link>
          <button
            type="button"
            onClick={() => void signOut()}
            className="w-full flex items-center gap-2.5 px-3 py-2 text-xs text-[#D1DED4] hover:text-white rounded-md hover:bg-white/10 cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            Déconnexion
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="h-16 bg-white border-b border-[#D8DDD4] px-5 lg:px-8 flex items-center justify-between gap-4 sticky top-0 z-20">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 -ml-2 text-[#143526] cursor-pointer"
              aria-label="Ouvrir le menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            <span className="text-sm font-medium text-[#143526]">
              Administration / {NAV_ITEMS.find((i) => i.key === tab)?.label}
            </span>
          </div>
          <div className="text-xs text-[#535E58] whitespace-nowrap truncate">
            {adminUser.email} {!isSupabaseMode && '· Mode local'}
          </div>
        </header>

        <main className="flex-1 p-5 lg:p-8 max-w-6xl w-full">
          {tab === 'overview' && (
            <div className="space-y-8">
              <div>
                <h1 className="font-editorial text-4xl font-semibold text-[#143526]">Vue générale</h1>
                <p className="text-sm text-[#535E58] mt-1">
                  Indicateurs dynamiques issus en temps réel de la base de données ({isSupabaseMode ? 'Supabase' : 'prévisualisation locale'}).
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                {stats.map((s) => (
                  <button
                    key={s.label}
                    type="button"
                    onClick={() => selectTab(s.target)}
                    className="text-left bg-white border border-[#D8DDD4] rounded-md p-5 hover:border-[#143526] transition-colors cursor-pointer"
                  >
                    <p className="text-xs text-[#535E58] mb-2">{s.label}</p>
                    <p className="font-editorial text-4xl font-semibold text-[#143526] tabular-nums">{s.value}</p>
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white border border-[#D8DDD4] rounded-md p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="font-editorial text-2xl font-semibold text-[#143526]">Dernières activités</h2>
                    <button type="button" onClick={() => selectTab('activities')} className="text-xs font-medium text-[#2D5F43] hover:underline cursor-pointer">
                      Gérer
                    </button>
                  </div>
                  {db.activities.length === 0 ? (
                    <p className="text-sm text-[#535E58]">Aucune activité publiée.</p>
                  ) : (
                    <ul className="divide-y divide-[#E5E8E2] text-sm">
                      {db.activities.slice(0, 4).map((a) => (
                        <li key={a.id} className="py-2.5 flex justify-between gap-3">
                          <span className="truncate font-medium text-[#143526]">{a.title_fr}</span>
                          <span className="text-xs text-[#535E58] tabular-nums shrink-0">{formatDateLocalized(a.activity_date, 'fr')}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="bg-white border border-[#D8DDD4] rounded-md p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="font-editorial text-2xl font-semibold text-[#143526]">Derniers messages</h2>
                    <button type="button" onClick={() => selectTab('messages')} className="text-xs font-medium text-[#2D5F43] hover:underline cursor-pointer">
                      Ouvrir
                    </button>
                  </div>
                  {db.messages.length === 0 ? (
                    <p className="text-sm text-[#535E58]">Aucun message reçu.</p>
                  ) : (
                    <ul className="divide-y divide-[#E5E8E2] text-sm">
                      {db.messages.slice(0, 4).map((m) => (
                        <li key={m.id} className="py-2.5 flex justify-between gap-3">
                          <span className="truncate font-medium text-[#143526]">{m.subject}</span>
                          <span className="text-xs text-[#535E58] shrink-0">{m.full_name}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </div>
          )}

          {tab === 'activities' && <AdminActivitiesPanel />}
          {tab === 'projects' && <AdminProjectsPanel />}
          {tab === 'news' && <AdminNewsPanel />}
          {tab === 'team' && <AdminTeamPanel />}
          {tab === 'partners' && <AdminPartnersPanel />}
          {tab === 'gallery' && <AdminGalleryPanel />}
          {tab === 'messages' && <AdminMessagesPanel />}
          {tab === 'requests' && <AdminPartnershipRequestsPanel />}
          {tab === 'pages' && <AdminPagesPanel />}
          {tab === 'settings' && <AdminSettingsPanel />}
          {tab === 'profile' && <AdminProfilePanel />}
        </main>
      </div>
    </div>
  );
}
