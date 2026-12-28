import { useState, type FormEvent } from 'react';
import { Plus, Trash2, Edit2, Upload, Eye, EyeOff } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { RichTextEditor } from '../../components/RichTextEditor';
import { SafeImage } from '../../components/SafeImage';
import { slugify, formatDateLocalized } from '../../lib/supabase';
import {
  ACTIVITY_CATEGORY_LABELS,
  NEWS_CATEGORY_LABELS,
  PROJECT_STATE_LABELS,
  OFFICIAL_DOMAINS,
} from '../../data/officialContent';
import type {
  Activity,
  ActivityCategory,
  PublishStatus,
  ProjectItem,
  ProjectState,
  DomainKey,
  NewsItem,
  NewsCategory,
  PageContent,
} from '../../types/cms';

/* ============================================================================
   1. GESTION DES ACTIVITÉS
   ============================================================================ */
export function AdminActivitiesPanel() {
  const { db, upsertActivity, deleteActivity, uploadImage } = useApp();
  const [editing, setEditing] = useState<Activity | null>(null);
  const [openForm, setOpenForm] = useState(false);
  const [feedback, setFeedback] = useState('');

  const [form, setForm] = useState({
    title_fr: '',
    title_en: '',
    category: 'activite_communautaire' as ActivityCategory,
    activity_date: new Date().toISOString().slice(0, 10),
    location: 'République du Bénin',
    summary_fr: '',
    summary_en: '',
    content_fr: '',
    content_en: '',
    cover_image_url: '',
    video_url: '',
    status: 'draft' as PublishStatus,
  });

  const startNew = () => {
    setEditing(null);
    setForm({
      title_fr: '',
      title_en: '',
      category: 'activite_communautaire',
      activity_date: new Date().toISOString().slice(0, 10),
      location: 'République du Bénin',
      summary_fr: '',
      summary_en: '',
      content_fr: '',
      content_en: '',
      cover_image_url: '',
      video_url: '',
      status: 'draft',
    });
    setOpenForm(true);
    setFeedback('');
  };

  const startEdit = (a: Activity) => {
    setEditing(a);
    setForm({
      title_fr: a.title_fr,
      title_en: a.title_en,
      category: a.category,
      activity_date: a.activity_date,
      location: a.location,
      summary_fr: a.summary_fr,
      summary_en: a.summary_en,
      content_fr: a.content_fr,
      content_en: a.content_en,
      cover_image_url: a.cover_image_url,
      video_url: a.video_url,
      status: a.status,
    });
    setOpenForm(true);
    setFeedback('');
  };

  const handleUpload = async (file: File | undefined) => {
    if (!file) return;
    const res = await uploadImage(file, 'activities');
    if (res.error) setFeedback(res.error);
    else if (res.url) setForm((f) => ({ ...f, cover_image_url: res.url! }));
  };

  const handleSubmit = async (e: FormEvent, forcedStatus?: PublishStatus) => {
    e.preventDefault();
    if (!form.title_fr.trim()) return;
    const res = await upsertActivity({
      id: editing?.id,
      slug: editing?.slug || `${slugify(form.title_fr)}-${Date.now().toString(36).slice(-4)}`,
      ...form,
      status: forcedStatus ?? form.status,
    });
    if (res.error) setFeedback(res.error);
    else {
      setOpenForm(false);
      setEditing(null);
      setFeedback('Activité enregistrée.');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-editorial text-3xl font-semibold text-[#143526]">Gestion des activités</h2>
          <p className="text-sm text-[#535E58]">Créez, modifiez, publiez ou dépubliez vos comptes rendus d’activités.</p>
        </div>
        <button
          type="button"
          onClick={startNew}
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#143526] text-white text-sm font-medium rounded-md hover:bg-[#0E271C] cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          Nouvelle activité
        </button>
      </div>

      {feedback && <p className="text-sm text-[#143526] bg-[#E8EFE9] px-4 py-2.5 rounded-md">{feedback}</p>}

      {openForm && (
        <form onSubmit={handleSubmit} className="bg-white border border-[#D8DDD4] rounded-md p-6 space-y-5">
          <h3 className="font-editorial text-2xl font-semibold text-[#143526]">
            {editing ? 'Modifier l’activité' : 'Nouvelle activité'}
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Titre (FR) *</label>
              <input
                type="text"
                required
                value={form.title_fr}
                onChange={(e) => setForm({ ...form, title_fr: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-[#D8DDD4] rounded-md"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Title (EN)</label>
              <input
                type="text"
                value={form.title_en}
                onChange={(e) => setForm({ ...form, title_en: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-[#D8DDD4] rounded-md"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Catégorie</label>
              <select
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value as ActivityCategory })}
                className="w-full px-3 py-2 text-sm border border-[#D8DDD4] rounded-md bg-white"
              >
                {Object.entries(ACTIVITY_CATEGORY_LABELS).map(([k, v]) => (
                  <option key={k} value={k}>{v.fr}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Date de l’activité</label>
              <input
                type="date"
                value={form.activity_date}
                onChange={(e) => setForm({ ...form, activity_date: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-[#D8DDD4] rounded-md"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Lieu</label>
              <input
                type="text"
                value={form.location}
                onChange={(e) => setForm({ ...form, location: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-[#D8DDD4] rounded-md"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Lien vidéo (facultatif)</label>
              <input
                type="url"
                placeholder="https://..."
                value={form.video_url}
                onChange={(e) => setForm({ ...form, video_url: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-[#D8DDD4] rounded-md"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-medium">Image de couverture</label>
            <div className="flex flex-wrap items-center gap-3">
              <label className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium border border-[#D8DDD4] rounded-md bg-[#FAF9F5] hover:bg-[#E8EFE9] cursor-pointer">
                <Upload className="w-3.5 h-3.5" />
                Téléverser une image
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp,image/svg+xml"
                  className="hidden"
                  onChange={(e) => void handleUpload(e.target.files?.[0])}
                />
              </label>
              {form.cover_image_url && (
                <div className="h-12 w-20 rounded overflow-hidden border border-[#D8DDD4]">
                  <SafeImage src={form.cover_image_url} alt="Aperçu" className="w-full h-full object-cover" />
                </div>
              )}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Description courte (FR)</label>
            <textarea
              rows={2}
              value={form.summary_fr}
              onChange={(e) => setForm({ ...form, summary_fr: e.target.value })}
              className="w-full px-3 py-2 text-sm border border-[#D8DDD4] rounded-md"
            />
          </div>

          <RichTextEditor
            label="Contenu détaillé (FR)"
            value={form.content_fr}
            onChange={(val) => setForm({ ...form, content_fr: val })}
          />

          <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-[#E5E8E2]">
            <button
              type="button"
              onClick={(e) => void handleSubmit(e, 'published')}
              className="px-4 py-2 bg-[#143526] text-white text-sm font-medium rounded-md hover:bg-[#0E271C] cursor-pointer"
            >
              Publier immédiatement
            </button>
            <button
              type="button"
              onClick={(e) => void handleSubmit(e, 'draft')}
              className="px-4 py-2 border border-[#143526] text-[#143526] text-sm font-medium rounded-md hover:bg-[#E8EFE9] cursor-pointer"
            >
              Enregistrer en brouillon
            </button>
            <button
              type="button"
              onClick={() => setOpenForm(false)}
              className="px-4 py-2 text-sm text-[#535E58] hover:text-[#143526] cursor-pointer"
            >
              Annuler
            </button>
          </div>
        </form>
      )}

      <div className="bg-white border border-[#D8DDD4] rounded-md overflow-x-auto">
        {db.activities.length === 0 ? (
          <p className="p-8 text-sm text-[#535E58] text-center">Aucune activité enregistrée pour le moment.</p>
        ) : (
          <table className="w-full text-sm text-left">
            <thead className="bg-[#FAF9F5] border-b border-[#D8DDD4] text-xs text-[#535E58]">
              <tr>
                <th className="py-3 px-4 font-medium">Titre</th>
                <th className="py-3 px-4 font-medium">Catégorie</th>
                <th className="py-3 px-4 font-medium">Date</th>
                <th className="py-3 px-4 font-medium">Statut</th>
                <th className="py-3 px-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E8E2]">
              {db.activities.map((a) => (
                <tr key={a.id} className="hover:bg-[#FAF9F5]">
                  <td className="py-3 px-4 font-medium text-[#143526]">{a.title_fr}</td>
                  <td className="py-3 px-4 text-[#535E58]">{ACTIVITY_CATEGORY_LABELS[a.category]?.fr ?? a.category}</td>
                  <td className="py-3 px-4 text-[#535E58] tabular-nums">{formatDateLocalized(a.activity_date, 'fr')}</td>
                  <td className="py-3 px-4">{a.status === 'published' ? 'Publié' : 'Brouillon'}</td>
                  <td className="py-3 px-4">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        type="button"
                        title={a.status === 'published' ? 'Dépublier' : 'Publier'}
                        onClick={() =>
                          void upsertActivity({ ...a, status: a.status === 'published' ? 'draft' : 'published' })
                        }
                        className="p-1.5 rounded hover:bg-[#E8EFE9] text-[#535E58] hover:text-[#143526] cursor-pointer"
                      >
                        {a.status === 'published' ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                      <button
                        type="button"
                        title="Modifier"
                        onClick={() => startEdit(a)}
                        className="p-1.5 rounded hover:bg-[#E8EFE9] text-[#535E58] hover:text-[#143526] cursor-pointer"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        title="Supprimer"
                        onClick={() => void deleteActivity(a.id)}
                        className="p-1.5 rounded hover:bg-red-50 text-[#535E58] hover:text-red-700 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

/* ============================================================================
   2. GESTION DES PROJETS
   ============================================================================ */
export function AdminProjectsPanel() {
  const { db, upsertProject, deleteProject, uploadImage } = useApp();
  const [editing, setEditing] = useState<ProjectItem | null>(null);
  const [openForm, setOpenForm] = useState(false);
  const [form, setForm] = useState({
    title_fr: '',
    title_en: '',
    project_state: 'en_cours' as ProjectState,
    domain_key: 'droits_humains' as DomainKey,
    period_label: '',
    zone: '',
    summary_fr: '',
    summary_en: '',
    description_fr: '',
    description_en: '',
    objectives_fr: '',
    results_fr: '',
    partners_label: '',
    image_url: '',
    status: 'draft' as PublishStatus,
    display_order: 1,
  });

  const startNew = () => {
    setEditing(null);
    setForm({
      title_fr: '',
      title_en: '',
      project_state: 'en_cours',
      domain_key: 'droits_humains',
      period_label: '',
      zone: '',
      summary_fr: '',
      summary_en: '',
      description_fr: '',
      description_en: '',
      objectives_fr: '',
      results_fr: '',
      partners_label: '',
      image_url: '',
      status: 'draft',
      display_order: db.projects.length + 1,
    });
    setOpenForm(true);
  };

  const handleSubmit = async (e: FormEvent, status: PublishStatus) => {
    e.preventDefault();
    if (!form.title_fr.trim()) return;
    await upsertProject({
      id: editing?.id,
      slug: editing?.slug || `${slugify(form.title_fr)}-${Date.now().toString(36).slice(-4)}`,
      ...form,
      status,
    });
    setOpenForm(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-editorial text-3xl font-semibold text-[#143526]">Gestion des projets</h2>
          <p className="text-sm text-[#535E58]">Documentez uniquement vos projets réels, en cours, réalisés ou à venir.</p>
        </div>
        <button
          type="button"
          onClick={startNew}
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#143526] text-white text-sm font-medium rounded-md cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          Nouveau projet
        </button>
      </div>

      {openForm && (
        <form onSubmit={(e) => void handleSubmit(e, form.status)} className="bg-white border border-[#D8DDD4] rounded-md p-6 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              required
              placeholder="Titre du projet (FR) *"
              value={form.title_fr}
              onChange={(e) => setForm({ ...form, title_fr: e.target.value })}
              className="px-3 py-2 text-sm border border-[#D8DDD4] rounded-md"
            />
            <select
              value={form.project_state}
              onChange={(e) => setForm({ ...form, project_state: e.target.value as ProjectState })}
              className="px-3 py-2 text-sm border border-[#D8DDD4] rounded-md bg-white"
            >
              {Object.entries(PROJECT_STATE_LABELS).map(([k, v]) => (
                <option key={k} value={k}>{v.fr}</option>
              ))}
            </select>
            <select
              value={form.domain_key}
              onChange={(e) => setForm({ ...form, domain_key: e.target.value as DomainKey })}
              className="px-3 py-2 text-sm border border-[#D8DDD4] rounded-md bg-white"
            >
              {OFFICIAL_DOMAINS.map((d) => (
                <option key={d.key} value={d.key}>{d.title_fr}</option>
              ))}
            </select>
            <input
              type="text"
              placeholder="Période (ex. 2025–2026)"
              value={form.period_label}
              onChange={(e) => setForm({ ...form, period_label: e.target.value })}
              className="px-3 py-2 text-sm border border-[#D8DDD4] rounded-md"
            />
            <input
              type="text"
              placeholder="Zone géographique"
              value={form.zone}
              onChange={(e) => setForm({ ...form, zone: e.target.value })}
              className="px-3 py-2 text-sm border border-[#D8DDD4] rounded-md"
            />
            <input
              type="text"
              placeholder="Partenaires éventuels"
              value={form.partners_label}
              onChange={(e) => setForm({ ...form, partners_label: e.target.value })}
              className="px-3 py-2 text-sm border border-[#D8DDD4] rounded-md"
            />
          </div>
          <textarea
            rows={2}
            placeholder="Résumé du projet"
            value={form.summary_fr}
            onChange={(e) => setForm({ ...form, summary_fr: e.target.value })}
            className="w-full px-3 py-2 text-sm border border-[#D8DDD4] rounded-md"
          />
          <textarea
            rows={2}
            placeholder="Résultats documentés (laisser vide si non disponibles)"
            value={form.results_fr}
            onChange={(e) => setForm({ ...form, results_fr: e.target.value })}
            className="w-full px-3 py-2 text-sm border border-[#D8DDD4] rounded-md"
          />
          <label className="inline-flex items-center gap-2 px-3 py-2 text-xs border border-[#D8DDD4] rounded-md bg-[#FAF9F5] cursor-pointer">
            <Upload className="w-3.5 h-3.5" />
            Image du projet
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={async (e) => {
                const file = e.target.files?.[0];
                if (!file) return;
                const r = await uploadImage(file, 'projects');
                if (r.url) setForm((f) => ({ ...f, image_url: r.url! }));
              }}
            />
          </label>
          <div className="flex flex-wrap gap-3 pt-2">
            <button type="button" onClick={(e) => void handleSubmit(e, 'published')} className="px-4 py-2 bg-[#143526] text-white text-sm font-medium rounded-md cursor-pointer">
              Publier
            </button>
            <button type="button" onClick={(e) => void handleSubmit(e, 'draft')} className="px-4 py-2 border border-[#143526] text-[#143526] text-sm font-medium rounded-md cursor-pointer">
              Brouillon
            </button>
            <button type="button" onClick={() => setOpenForm(false)} className="px-4 py-2 text-sm text-[#535E58] cursor-pointer">
              Annuler
            </button>
          </div>
        </form>
      )}

      <div className="bg-white border border-[#D8DDD4] rounded-md divide-y divide-[#E5E8E2]">
        {db.projects.length === 0 ? (
          <p className="p-8 text-sm text-[#535E58] text-center">Aucun projet enregistré pour le moment.</p>
        ) : (
          db.projects.map((p) => (
            <div key={p.id} className="p-4 flex items-center justify-between gap-4">
              <div>
                <p className="font-medium text-[#143526]">{p.title_fr}</p>
                <p className="text-xs text-[#535E58]">
                  {PROJECT_STATE_LABELS[p.project_state]?.fr} · {p.status === 'published' ? 'Publié' : 'Brouillon'}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setEditing(p);
                    setForm({
                      title_fr: p.title_fr,
                      title_en: p.title_en,
                      project_state: p.project_state,
                      domain_key: p.domain_key,
                      period_label: p.period_label,
                      zone: p.zone,
                      summary_fr: p.summary_fr,
                      summary_en: p.summary_en,
                      description_fr: p.description_fr,
                      description_en: p.description_en,
                      objectives_fr: p.objectives_fr,
                      results_fr: p.results_fr,
                      partners_label: p.partners_label,
                      image_url: p.image_url,
                      status: p.status,
                      display_order: p.display_order,
                    });
                    setOpenForm(true);
                  }}
                  className="p-1.5 hover:bg-[#E8EFE9] rounded cursor-pointer"
                >
                  <Edit2 className="w-4 h-4 text-[#535E58]" />
                </button>
                <button
                  type="button"
                  onClick={() => void deleteProject(p.id)}
                  className="p-1.5 hover:bg-red-50 rounded cursor-pointer"
                >
                  <Trash2 className="w-4 h-4 text-red-700" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

/* ============================================================================
   3. GESTION DES ACTUALITÉS & PUBLICATIONS
   ============================================================================ */
export function AdminNewsPanel() {
  const { db, upsertNews, deleteNews, uploadImage } = useApp();
  const [editing, setEditing] = useState<NewsItem | null>(null);
  const [openForm, setOpenForm] = useState(false);
  const [form, setForm] = useState({
    title_fr: '',
    title_en: '',
    category: 'communique' as NewsCategory,
    published_date: new Date().toISOString().slice(0, 10),
    summary_fr: '',
    summary_en: '',
    content_fr: '',
    content_en: '',
    cover_image_url: '',
    document_url: '',
    status: 'draft' as PublishStatus,
  });

  const handleSave = async (e: FormEvent, status: PublishStatus) => {
    e.preventDefault();
    if (!form.title_fr.trim()) return;
    await upsertNews({
      id: editing?.id,
      slug: editing?.slug || `${slugify(form.title_fr)}-${Date.now().toString(36).slice(-4)}`,
      ...form,
      status,
    });
    setOpenForm(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-editorial text-3xl font-semibold text-[#143526]">Actualités & publications</h2>
          <p className="text-sm text-[#535E58]">Communiqués officiels, annonces, déclarations et rapports publics.</p>
        </div>
        <button
          type="button"
          onClick={() => {
            setEditing(null);
            setForm({
              title_fr: '',
              title_en: '',
              category: 'communique',
              published_date: new Date().toISOString().slice(0, 10),
              summary_fr: '',
              summary_en: '',
              content_fr: '',
              content_en: '',
              cover_image_url: '',
              document_url: '',
              status: 'draft',
            });
            setOpenForm(true);
          }}
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#143526] text-white text-sm font-medium rounded-md cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          Nouvelle publication
        </button>
      </div>

      {openForm && (
        <form onSubmit={(e) => void handleSave(e, form.status)} className="bg-white border border-[#D8DDD4] rounded-md p-6 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              required
              placeholder="Titre (FR) *"
              value={form.title_fr}
              onChange={(e) => setForm({ ...form, title_fr: e.target.value })}
              className="px-3 py-2 text-sm border border-[#D8DDD4] rounded-md"
            />
            <select
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value as NewsCategory })}
              className="px-3 py-2 text-sm border border-[#D8DDD4] rounded-md bg-white"
            >
              {Object.entries(NEWS_CATEGORY_LABELS).map(([k, v]) => (
                <option key={k} value={k}>{v.fr}</option>
              ))}
            </select>
            <input
              type="date"
              value={form.published_date}
              onChange={(e) => setForm({ ...form, published_date: e.target.value })}
              className="px-3 py-2 text-sm border border-[#D8DDD4] rounded-md"
            />
            <input
              type="url"
              placeholder="Lien vers document PDF (facultatif)"
              value={form.document_url}
              onChange={(e) => setForm({ ...form, document_url: e.target.value })}
              className="px-3 py-2 text-sm border border-[#D8DDD4] rounded-md"
            />
          </div>
          <textarea
            rows={2}
            placeholder="Résumé court"
            value={form.summary_fr}
            onChange={(e) => setForm({ ...form, summary_fr: e.target.value })}
            className="w-full px-3 py-2 text-sm border border-[#D8DDD4] rounded-md"
          />
          <RichTextEditor
            label="Contenu de la publication"
            value={form.content_fr}
            onChange={(val) => setForm({ ...form, content_fr: val })}
          />
          <label className="inline-flex items-center gap-2 px-3 py-2 text-xs border border-[#D8DDD4] rounded-md bg-[#FAF9F5] cursor-pointer">
            <Upload className="w-3.5 h-3.5" />
            Image de couverture
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={async (e) => {
                const f = e.target.files?.[0];
                if (!f) return;
                const r = await uploadImage(f, 'news');
                if (r.url) setForm((prev) => ({ ...prev, cover_image_url: r.url! }));
              }}
            />
          </label>
          <div className="flex flex-wrap gap-3 pt-2">
            <button type="button" onClick={(e) => void handleSave(e, 'published')} className="px-4 py-2 bg-[#143526] text-white text-sm font-medium rounded-md cursor-pointer">
              Publier
            </button>
            <button type="button" onClick={(e) => void handleSave(e, 'draft')} className="px-4 py-2 border border-[#143526] text-[#143526] text-sm font-medium rounded-md cursor-pointer">
              Brouillon
            </button>
            <button type="button" onClick={() => setOpenForm(false)} className="px-4 py-2 text-sm text-[#535E58] cursor-pointer">
              Annuler
            </button>
          </div>
        </form>
      )}

      <div className="bg-white border border-[#D8DDD4] rounded-md divide-y divide-[#E5E8E2]">
        {db.news.length === 0 ? (
          <p className="p-8 text-sm text-[#535E58] text-center">Aucune actualité enregistrée.</p>
        ) : (
          db.news.map((n) => (
            <div key={n.id} className="p-4 flex items-center justify-between gap-4">
              <div>
                <p className="font-medium text-[#143526]">{n.title_fr}</p>
                <p className="text-xs text-[#535E58]">
                  {NEWS_CATEGORY_LABELS[n.category]?.fr} · {formatDateLocalized(n.published_date, 'fr')} ·{' '}
                  {n.status === 'published' ? 'Publié' : 'Brouillon'}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setEditing(n);
                    setForm({
                      title_fr: n.title_fr,
                      title_en: n.title_en,
                      category: n.category,
                      published_date: n.published_date,
                      summary_fr: n.summary_fr,
                      summary_en: n.summary_en,
                      content_fr: n.content_fr,
                      content_en: n.content_en,
                      cover_image_url: n.cover_image_url,
                      document_url: n.document_url,
                      status: n.status,
                    });
                    setOpenForm(true);
                  }}
                  className="p-1.5 hover:bg-[#E8EFE9] rounded cursor-pointer"
                >
                  <Edit2 className="w-4 h-4 text-[#535E58]" />
                </button>
                <button
                  type="button"
                  onClick={() => void deleteNews(n.id)}
                  className="p-1.5 hover:bg-red-50 rounded cursor-pointer"
                >
                  <Trash2 className="w-4 h-4 text-red-700" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

/* ============================================================================
   4. GESTION DES PAGES INSTITUTIONNELLES
   ============================================================================ */
export function AdminPagesPanel() {
  const { db, savePageContent } = useApp();
  const [selectedKey, setSelectedKey] = useState(db.pages[0]?.page_key ?? 'a-propos');
  const active = db.pages.find((p) => p.page_key === selectedKey) ?? db.pages[0];
  const [draft, setDraft] = useState<PageContent | null>(active ?? null);
  const [saved, setSaved] = useState(false);

  const selectPage = (key: string) => {
    setSelectedKey(key);
    setDraft(db.pages.find((p) => p.page_key === key) ?? null);
    setSaved(false);
  };

  if (!draft) return null;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-editorial text-3xl font-semibold text-[#143526]">Gestion des pages</h2>
        <p className="text-sm text-[#535E58]">Mettez à jour les textes institutionnels bilingues (FR / EN).</p>
      </div>

      <div className="flex flex-wrap gap-2">
        {db.pages.map((p) => (
          <button
            key={p.page_key}
            type="button"
            onClick={() => selectPage(p.page_key)}
            className={`px-4 py-2 text-sm rounded-md cursor-pointer ${
              selectedKey === p.page_key
                ? 'bg-[#143526] text-white'
                : 'bg-white border border-[#D8DDD4] text-[#535E58]'
            }`}
          >
            {p.title_fr}
          </button>
        ))}
      </div>

      <form
        onSubmit={async (e) => {
          e.preventDefault();
          await savePageContent(draft);
          setSaved(true);
        }}
        className="bg-white border border-[#D8DDD4] rounded-md p-6 space-y-4"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Titre (FR)</label>
            <input
              type="text"
              value={draft.title_fr}
              onChange={(e) => setDraft({ ...draft, title_fr: e.target.value })}
              className="w-full px-3 py-2 text-sm border border-[#D8DDD4] rounded-md"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Title (EN)</label>
            <input
              type="text"
              value={draft.title_en}
              onChange={(e) => setDraft({ ...draft, title_en: e.target.value })}
              className="w-full px-3 py-2 text-sm border border-[#D8DDD4] rounded-md"
            />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Sous-titre (FR)</label>
          <input
            type="text"
            value={draft.subtitle_fr}
            onChange={(e) => setDraft({ ...draft, subtitle_fr: e.target.value })}
            className="w-full px-3 py-2 text-sm border border-[#D8DDD4] rounded-md"
          />
        </div>
        <RichTextEditor
          label="Contenu principal (FR)"
          value={draft.body_fr}
          onChange={(val) => setDraft({ ...draft, body_fr: val })}
          rows={6}
        />
        <RichTextEditor
          label="Main content (EN)"
          value={draft.body_en}
          onChange={(val) => setDraft({ ...draft, body_en: val })}
          rows={6}
        />
        <div className="flex items-center gap-4">
          <button
            type="submit"
            className="px-5 py-2.5 bg-[#143526] text-white text-sm font-medium rounded-md cursor-pointer"
          >
            Enregistrer les modifications
          </button>
          {saved && <span className="text-xs text-[#2D5F43] font-medium">Page sauvegardée.</span>}
        </div>
      </form>
    </div>
  );
}
