import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { PublicLayout } from './components/PublicLayout';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { DomainsPage } from './pages/DomainsPage';
import { ActivitiesPage, ActivityDetailPage } from './pages/ActivitiesPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { TeamPage } from './pages/TeamPage';
import { NewsPage, NewsDetailPage } from './pages/NewsPage';
import { PartnersPage } from './pages/PartnersPage';
import { GalleryPage } from './pages/GalleryPage';
import { ContactPage } from './pages/ContactPage';
import { PartnershipPage } from './pages/PartnershipPage';
import { LegalNoticePage, PrivacyPolicyPage } from './pages/LegalPages';
import { AdminDashboard } from './pages/admin/AdminDashboard';

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          {/* Isolated Admin Space (no public header/footer) */}
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/*" element={<AdminDashboard />} />

          {/* Public Institutional Website */}
          <Route path="/" element={<PublicLayout><HomePage /></PublicLayout>} />
          <Route path="/a-propos" element={<PublicLayout><AboutPage /></PublicLayout>} />
          <Route path="/domaines" element={<PublicLayout><DomainsPage /></PublicLayout>} />
          <Route path="/activites" element={<PublicLayout><ActivitiesPage /></PublicLayout>} />
          <Route path="/activites/:slug" element={<PublicLayout><ActivityDetailPage /></PublicLayout>} />
          <Route path="/projets" element={<PublicLayout><ProjectsPage /></PublicLayout>} />
          <Route path="/equipe" element={<PublicLayout><TeamPage /></PublicLayout>} />
          <Route path="/actualites" element={<PublicLayout><NewsPage /></PublicLayout>} />
          <Route path="/actualites/:slug" element={<PublicLayout><NewsDetailPage /></PublicLayout>} />
          <Route path="/partenaires" element={<PublicLayout><PartnersPage /></PublicLayout>} />
          <Route path="/galerie" element={<PublicLayout><GalleryPage /></PublicLayout>} />
          <Route path="/contact" element={<PublicLayout><ContactPage /></PublicLayout>} />
          <Route path="/partenariat" element={<PublicLayout><PartnershipPage /></PublicLayout>} />
          <Route path="/mentions-legales" element={<PublicLayout><LegalNoticePage /></PublicLayout>} />
          <Route path="/confidentialite" element={<PublicLayout><PrivacyPolicyPage /></PublicLayout>} />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}
