import { useState, type FormEvent } from 'react';
import {
  Plus,
  Trash2,
  Edit2,
  Upload,
  ArrowUp,
  ArrowDown,
  MailOpen,
  Archive,
  GripVertical,
  LogOut,
  CheckCircle2,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { SafeImage } from '../../components/SafeImage';
import { PARTNER_TYPE_LABELS } from '../../data/officialContent';
import { slugify, formatDateLocalized } from '../../lib/supabase';
import type { TeamMember, TeamCategory, Partner, PartnerType, SiteSettings } from '../../types/cms';

/* ============================================================================
   1. GESTION DYNAMIQUE DE L'ÉQUIPE (ORDRE NUMÉRIQUE + RÉORGANISATION)
   ============================================================================ */
export function AdminTeamPanel() {
  const { db, upsertTeamMember, deleteTeamMember, reorderTeam, uploadImage } = useApp();
  const [editing, setEditing] = useState<TeamMember | null>(null);
  const [openForm, setOpenForm] = useState(false);
  const [dragId, setDragId] = useState<string | null>(null);
  const [form, setForm] = useState({
    full_name: '',
    role_fr: '',
    role_en: '',
    category: 'bureau' as TeamCategory,
    bio_fr: '',
    bio_en: '',
    photo_url: '',
    consent_verified: true,
    display_order: 1,
    is_published: true,
  });

  const sorted = [...db.team].sort((a, b) => a.display_order - b.display_order);

  const moveItem = async (index: number, delta: -1 | 1) => {
    const target = index + delta;
    if (target < 0 || target >= sorted.length) return;
    const ids = sorted.map((m) => m.id);
    [ids[index], ids[target]] = [ids[target], ids[index]];
    await reorderTeam(ids);
  };

  const handleDrop = async (targetId: string) => {
    if (!dragId || dragId === targetId) return;
    const ids = sorted.map((m) => m.id);
    const fromIdx = ids.indexOf(dragId);
    const toIdx = ids.indexOf(targetId);
    if (fromIdx === -1 || toIdx === -1) return;
    ids.splice(fromIdx, 1);
    ids.splice(toIdx, 0, dragId);
    setDragId(null);
    await reorderTeam(ids);
  };

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();
    await upsertTeamMember({
      id: editing?.id,
      ...form,
      display_order: Math.max(1, Number(form.display_order) || 1),
    });
    setOpenForm(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-editorial text-3xl font-semibold text-[#143526]">Gestion de l’équipe</h2>
          <p className="text-sm text-[#535E58]">La position 1 apparaît toujours en premier sur le site public (glisser-déposer ou numéro).</p>
        </div>
        <button
          type="button"
          onClick={() => {
            setEditing(null);
            setForm({
              full_name: '',
              role_fr: '',
              role_en: '',
              category: 'bureau',
              bio_fr: '',
              bio_en: '',
              photo_url: '',
              consent_verified: true,
              display_order: sorted.length + 1,
              is_published: true,
            });
            setOpenForm(true);
          }}
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#143526] text-white text-sm font-medium rounded-md cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          Ajouter un membre
        </button>
      </div>

      {openForm && (
        <form onSubmit={handleSave} className="bg-white border border-[#D8DDD4] rounded-md p-6 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              required
              placeholder="Nom complet *"
              value={form.full_name}
              onChange={(e) => setForm({ ...form, full_name: e.target.value })}
              className="px-3 py-2 text-sm border border-[#D8DDD4] rounded-md"
            />
            <input
              type="text"
              required
              placeholder="Fonction (FR) *"
              value={form.role_fr}
              onChange={(e) => setForm({ ...form, role_fr: e.target.value })}
              className="px-3 py-2 text-sm border border-[#D8DDD4] rounded-md"
            />
            <input
              type="text"
              placeholder="Role (EN)"
              value={form.role_en}
              onChange={(e) => setForm({ ...form, role_en: e.target.value })}
              className="px-3 py-2 text-sm border border-[#D8DDD4] rounded-md"
            />
            <select
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value as TeamCategory })}
              className="px-3 py-2 text-sm border border-[#D8DDD4] rounded-md bg-white"
            >
              <option value="direction">Direction</option>
              <option value="bureau">Bureau exécutif</option>
              <option value="membre">Autre membre</option>
            </select>
            <div>
              <label className="block text-xs text-[#535E58] mb-1">Ordre d’affichage</label>
              <input
                type="number"
                min={1}
                value={form.display_order}
                onChange={(e) => setForm({ ...form, display_order: Number(e.target.value) })}
                className="w-full px-3 py-2 text-sm border border-[#D8DDD4] rounded-md tabular-nums"
              />
            </div>
            <div className="flex items-end gap-3">
              <label className="inline-flex items-center gap-2 px-3 py-2 text-xs border border-[#D8DDD4] rounded-md bg-[#FAF9F5] cursor-pointer">
                <Upload className="w-3.5 h-3.5" />
                Photo autorisée
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={async (e) => {
                    const f = e.target.files?.[0];
                    if (!f) return;
                    const r = await uploadImage(f, 'team');
                    if (r.url) setForm((prev) => ({ ...prev, photo_url: r.url! }));
                  }}
                />
              </label>
              {form.photo_url && (
                <div className="w-10 h-10 rounded-full overflow-hidden border border-[#D8DDD4]">
                  <SafeImage src={form.photo_url} alt="Portrait" className="w-full h-full object-cover" />
                </div>
              )}
            </div>
          </div>

          <textarea
            rows={2}
            placeholder="Courte biographie facultative (FR)"
            value={form.bio_fr}
            onChange={(e) => setForm({ ...form, bio_fr: e.target.value })}
            className="w-full px-3 py-2 text-sm border border-[#D8DDD4] rounded-md"
          />

          <div className="flex flex-wrap gap-6 text-sm">
            <label className="inline-flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={form.is_published}
                onChange={(e) => setForm({ ...form, is_published: e.target.checked })}
              />
              Afficher publiquement sur le site
            </label>
            <label className="inline-flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={form.consent_verified}
                onChange={(e) => setForm({ ...form, consent_verified: e.target.checked })}
              />
              Consentement public vérifié
            </label>
          </div>

          <div className="flex gap-3 pt-2">
            <button type="submit" className="px-4 py-2 bg-[#143526] text-white text-sm font-medium rounded-md cursor-pointer">
              Enregistrer
            </button>
            <button type="button" onClick={() => setOpenForm(false)} className="px-4 py-2 text-sm text-[#535E58] cursor-pointer">
              Annuler
            </button>
          </div>
        </form>
      )}

      <div className="bg-white border border-[#D8DDD4] rounded-md divide-y divide-[#E5E8E2]">
        {sorted.map((m, idx) => (
          <div
            key={m.id}
            draggable
            onDragStart={() => setDragId(m.id)}
            onDragOver={(e) => e.preventDefault()}
            onDrop={() => void handleDrop(m.id)}
            className="p-4 flex items-center gap-4 hover:bg-[#FAF9F5]"
          >
            <GripVertical className="w-4 h-4 text-[#535E58] shrink-0 cursor-grab" />
            <span className="font-mono text-xs tabular-nums text-[#2D5F43] w-6 shrink-0">#{idx + 1}</span>
            <div className="flex-1 min-w-0">
              <p className="font-medium text-[#143526] truncate">{m.full_name}</p>
              <p className="text-xs text-[#535E58]">
                {m.role_fr} · {m.is_published ? 'Visible' : 'Masqué'}
              </p>
            </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                disabled={idx === 0}
                onClick={() => void moveItem(idx, -1)}
                title="Monter"
                className="p-1.5 rounded hover:bg-[#E8EFE9] disabled:opacity-30 cursor-pointer"
              >
                <ArrowUp className="w-4 h-4" />
              </button>
              <button
                type="button"
                disabled={idx === sorted.length - 1}
                onClick={() => void moveItem(idx, 1)}
                title="Descendre"
                className="p-1.5 rounded hover:bg-[#E8EFE9] disabled:opacity-30 cursor-pointer"
              >
                <ArrowDown className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => {
                  setEditing(m);
                  setForm({
                    full_name: m.full_name,
                    role_fr: m.role_fr,
                    role_en: m.role_en,
                    category: m.category,
                    bio_fr: m.bio_fr,
                    bio_en: m.bio_en,
                    photo_url: m.photo_url,
                    consent_verified: m.consent_verified,
                    display_order: m.display_order,
                    is_published: m.is_published,
                  });
                  setOpenForm(true);
                }}
                className="p-1.5 rounded hover:bg-[#E8EFE9] cursor-pointer"
              >
                <Edit2 className="w-4 h-4 text-[#535E58]" />
              </button>
              <button
                type="button"
                onClick={() => void deleteTeamMember(m.id)}
                className="p-1.5 rounded hover:bg-red-50 cursor-pointer"
              >
                <Trash2 className="w-4 h-4 text-red-700" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ============================================================================
   2. GESTION DES PARTENAIRES
   ============================================================================ */
export function AdminPartnersPanel() {
  const { db, upsertPartner, deletePartner, uploadImage } = useApp();
  const [editing, setEditing] = useState<Partner | null>(null);
  const [openForm, setOpenForm] = useState(false);
  const [form, setForm] = useState({
    name: '',
    partner_type: 'institutionnel' as PartnerType,
    logo_url: '',
    website_url: '',
    description_fr: '',
    description_en: '',
    display_order: 1,
    is_published: true,
  });

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();
    await upsertPartner({ id: editing?.id, ...form });
    setOpenForm(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-editorial text-3xl font-semibold text-[#143526]">Gestion des partenaires</h2>
          <p className="text-sm text-[#535E58]">Ajoutez uniquement les partenaires officiels ayant donné leur accord.</p>
        </div>
        <button
          type="button"
          onClick={() => {
            setEditing(null);
            setForm({
              name: '',
              partner_type: 'institutionnel',
              logo_url: '',
              website_url: '',
              description_fr: '',
              description_en: '',
              display_order: db.partners.length + 1,
              is_published: true,
            });
            setOpenForm(true);
          }}
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#143526] text-white text-sm font-medium rounded-md cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          Ajouter un partenaire
        </button>
      </div>

      {openForm && (
        <form onSubmit={handleSave} className="bg-white border border-[#D8DDD4] rounded-md p-6 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              required
              placeholder="Nom de l’organisation *"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="px-3 py-2 text-sm border border-[#D8DDD4] rounded-md"
            />
            <select
              value={form.partner_type}
              onChange={(e) => setForm({ ...form, partner_type: e.target.value as PartnerType })}
              className="px-3 py-2 text-sm border border-[#D8DDD4] rounded-md bg-white"
            >
              {Object.entries(PARTNER_TYPE_LABELS).map(([k, v]) => (
                <option key={k} value={k}>{v.fr}</option>
              ))}
            </select>
            <input
              type="url"
              placeholder="Site web (https://...)"
              value={form.website_url}
              onChange={(e) => setForm({ ...form, website_url: e.target.value })}
              className="px-3 py-2 text-sm border border-[#D8DDD4] rounded-md"
            />
            <label className="inline-flex items-center gap-2 px-3 py-2 text-xs border border-[#D8DDD4] rounded-md bg-[#FAF9F5] cursor-pointer w-fit">
              <Upload className="w-3.5 h-3.5" />
              Logo du partenaire
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={async (e) => {
                  const f = e.target.files?.[0];
                  if (!f) return;
                  const r = await uploadImage(f, 'partners');
                  if (r.url) setForm((prev) => ({ ...prev, logo_url: r.url! }));
                }}
              />
            </label>
          </div>
          <textarea
            rows={2}
            placeholder="Présentation courte"
            value={form.description_fr}
            onChange={(e) => setForm({ ...form, description_fr: e.target.value })}
            className="w-full px-3 py-2 text-sm border border-[#D8DDD4] rounded-md"
          />
          <div className="flex gap-3">
            <button type="submit" className="px-4 py-2 bg-[#143526] text-white text-sm font-medium rounded-md cursor-pointer">
              Enregistrer
            </button>
            <button type="button" onClick={() => setOpenForm(false)} className="px-4 py-2 text-sm text-[#535E58] cursor-pointer">
              Annuler
            </button>
          </div>
        </form>
      )}

      <div className="bg-white border border-[#D8DDD4] rounded-md divide-y divide-[#E5E8E2]">
        {db.partners.length === 0 ? (
          <p className="p-8 text-sm text-[#535E58] text-center">Aucun partenaire enregistré pour le moment.</p>
        ) : (
          db.partners.map((p) => (
            <div key={p.id} className="p-4 flex items-center justify-between gap-4">
              <div>
                <p className="font-medium text-[#143526]">{p.name}</p>
                <p className="text-xs text-[#535E58]">{PARTNER_TYPE_LABELS[p.partner_type]?.fr}</p>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setEditing(p);
                    setForm({
                      name: p.name,
                      partner_type: p.partner_type,
                      logo_url: p.logo_url,
                      website_url: p.website_url,
                      description_fr: p.description_fr,
                      description_en: p.description_en,
                      display_order: p.display_order,
                      is_published: p.is_published,
                    });
                    setOpenForm(true);
                  }}
                  className="p-1.5 hover:bg-[#E8EFE9] rounded cursor-pointer"
                >
                  <Edit2 className="w-4 h-4 text-[#535E58]" />
                </button>
                <button type="button" onClick={() => void deletePartner(p.id)} className="p-1.5 hover:bg-red-50 rounded cursor-pointer">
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
   3. GALERIE & BIBLIOTHÈQUE MULTIMÉDIA
   ============================================================================ */
export function AdminGalleryPanel() {
  const { db, upsertAlbum, deleteAlbum, upsertGalleryImage, deleteGalleryImage, uploadImage } = useApp();
  const [albumName, setAlbumName] = useState('');
  const [photoTitle, setPhotoTitle] = useState('');
  const [photoCaption, setPhotoCaption] = useState('');
  const [selectedAlbum, setSelectedAlbum] = useState<string>(db.albums[0]?.id ?? '');
  const [consent, setConsent] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [msg, setMsg] = useState('');

  const handleAddAlbum = async (e: FormEvent) => {
    e.preventDefault();
    if (!albumName.trim()) return;
    await upsertAlbum({
      slug: slugify(albumName),
      title_fr: albumName.trim(),
      title_en: albumName.trim(),
      description_fr: '',
      description_en: '',
      cover_image_url: '',
      display_order: db.albums.length + 1,
      is_published: true,
    });
    setAlbumName('');
    setMsg('Album créé.');
  };

  const handleUploadPhoto = async (file: File | undefined) => {
    if (!file) return;
    setMsg('');
    if (!consent) {
      setMsg('Veuillez confirmer le consentement des personnes photographiées avant l’ajout.');
      return;
    }
    setUploading(true);
    const res = await uploadImage(file, 'gallery');
    setUploading(false);
    if (res.error) {
      setMsg(res.error);
      return;
    }
    if (res.url) {
      await upsertGalleryImage({
        album_id: selectedAlbum || null,
        title_fr: photoTitle.trim() || file.name.replace(/\.[^.]+$/, ''),
        title_en: '',
        caption_fr: photoCaption.trim(),
        caption_en: '',
        image_url: res.url,
        consent_verified: true,
        is_published: true,
        display_order: db.galleryImages.length + 1,
      });
      setPhotoTitle('');
      setPhotoCaption('');
      setConsent(false);
      setMsg('Photographie ajoutée à la galerie.');
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="font-editorial text-3xl font-semibold text-[#143526]">Galerie & bibliothèque multimédia</h2>
        <p className="text-sm text-[#535E58]">Créez des albums thématiques et téléversez des photographies autorisées (JPG, PNG, WebP, SVG · max 5 Mo).</p>
      </div>

      {msg && <p className="text-sm text-[#143526] bg-[#E8EFE9] px-4 py-2.5 rounded-md">{msg}</p>}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Create Album */}
        <form onSubmit={handleAddAlbum} className="bg-white border border-[#D8DDD4] rounded-md p-5 space-y-3">
          <h3 className="font-semibold text-sm text-[#143526]">Créer un album</h3>
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Nom de l’album (ex. Rencontres 2026)"
              value={albumName}
              onChange={(e) => setAlbumName(e.target.value)}
              className="flex-1 px-3 py-2 text-sm border border-[#D8DDD4] rounded-md"
            />
            <button type="submit" className="px-4 py-2 bg-[#143526] text-white text-sm rounded-md cursor-pointer">
              Ajouter
            </button>
          </div>
          <div className="divide-y divide-[#E5E8E2] pt-2">
            {db.albums.map((a) => (
              <div key={a.id} className="py-2 flex items-center justify-between text-sm">
                <span>{a.title_fr}</span>
                <button type="button" onClick={() => void deleteAlbum(a.id)} className="text-red-700 hover:underline text-xs cursor-pointer">
                  Supprimer
                </button>
              </div>
            ))}
          </div>
        </form>

        {/* Upload Photo */}
        <div className="bg-white border border-[#D8DDD4] rounded-md p-5 space-y-3">
          <h3 className="font-semibold text-sm text-[#143526]">Ajouter une photographie</h3>
          <input
            type="text"
            placeholder="Titre de la photo"
            value={photoTitle}
            onChange={(e) => setPhotoTitle(e.target.value)}
            className="w-full px-3 py-2 text-sm border border-[#D8DDD4] rounded-md"
          />
          <input
            type="text"
            placeholder="Légende (facultative)"
            value={photoCaption}
            onChange={(e) => setPhotoCaption(e.target.value)}
            className="w-full px-3 py-2 text-sm border border-[#D8DDD4] rounded-md"
          />
          <select
            value={selectedAlbum}
            onChange={(e) => setSelectedAlbum(e.target.value)}
            className="w-full px-3 py-2 text-sm border border-[#D8DDD4] rounded-md bg-white"
          >
            <option value="">Sans album spécifique</option>
            {db.albums.map((a) => (
              <option key={a.id} value={a.id}>{a.title_fr}</option>
            ))}
          </select>
          <label className="flex items-start gap-2 text-xs text-[#222825] cursor-pointer">
            <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-0.5" />
            <span>Je confirme que le consentement des personnes identifiables a été recueilli avant publication publique.</span>
          </label>
          <label className="inline-flex items-center gap-2 px-4 py-2 bg-[#143526] text-white text-sm rounded-md cursor-pointer">
            <Upload className="w-4 h-4" />
            {uploading ? 'Téléversement…' : 'Choisir et téléverser'}
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp,image/svg+xml"
              className="hidden"
              onChange={(e) => void handleUploadPhoto(e.target.files?.[0])}
            />
          </label>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {db.galleryImages.map((img) => (
          <div key={img.id} className="bg-white border border-[#D8DDD4] rounded-md overflow-hidden">
            <div className="aspect-[4/3] bg-[#E8EFE9]">
              <SafeImage src={img.image_url} alt={img.title_fr} className="w-full h-full object-cover" />
            </div>
            <div className="p-3 flex items-center justify-between gap-2">
              <span className="text-xs font-medium text-[#143526] truncate">{img.title_fr}</span>
              <button type="button" onClick={() => void deleteGalleryImage(img.id)} className="text-red-700 hover:bg-red-50 p-1 rounded cursor-pointer">
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ============================================================================
   4. MESSAGES REÇUS
   ============================================================================ */
export function AdminMessagesPanel() {
  const { db, updateContactMessage, deleteContactMessage } = useApp();

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-editorial text-3xl font-semibold text-[#143526]">Messages reçus</h2>
        <p className="text-sm text-[#535E58]">Accès strictement réservé aux administrateurs authentifiés.</p>
      </div>

      <div className="space-y-4">
        {db.messages.length === 0 ? (
          <div className="bg-white border border-[#D8DDD4] rounded-md p-10 text-center text-sm text-[#535E58]">
            Aucun message reçu pour le moment.
          </div>
        ) : (
          db.messages.map((m) => (
            <div key={m.id} className={`bg-white border rounded-md p-5 space-y-3 ${m.is_read ? 'border-[#D8DDD4]' : 'border-[#2D5F43]'}`}>
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="font-semibold text-[#143526]">
                    {m.subject} {!m.is_read && <span className="text-xs text-[#2D5F43] font-normal ml-2">· Non lu</span>}
                  </p>
                  <p className="text-xs text-[#535E58]">
                    {m.full_name} {m.organization ? `(${m.organization})` : ''} · {m.email} · {formatDateLocalized(m.created_at, 'fr')}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    title="Marquer lu / non lu"
                    onClick={() => void updateContactMessage(m.id, { is_read: !m.is_read })}
                    className="p-1.5 rounded hover:bg-[#E8EFE9] text-[#535E58] cursor-pointer"
                  >
                    <MailOpen className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    title="Archiver"
                    onClick={() => void updateContactMessage(m.id, { is_archived: !m.is_archived })}
                    className="p-1.5 rounded hover:bg-[#E8EFE9] text-[#535E58] cursor-pointer"
                  >
                    <Archive className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    title="Supprimer"
                    onClick={() => void deleteContactMessage(m.id)}
                    className="p-1.5 rounded hover:bg-red-50 text-red-700 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <p className="text-sm text-[#222825] whitespace-pre-wrap leading-relaxed">{m.message}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

/* ============================================================================
   5. DEMANDES DE PARTENARIAT
   ============================================================================ */
export function AdminPartnershipRequestsPanel() {
  const { db, updatePartnershipRequest, deletePartnershipRequest } = useApp();

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-editorial text-3xl font-semibold text-[#143526]">Demandes de partenariat</h2>
        <p className="text-sm text-[#535E58]">Propositions confidentielles transmises par des organisations et bailleurs potentiels.</p>
      </div>

      <div className="space-y-4">
        {db.partnershipRequests.length === 0 ? (
          <div className="bg-white border border-[#D8DDD4] rounded-md p-10 text-center text-sm text-[#535E58]">
            Aucune demande de partenariat enregistrée.
          </div>
        ) : (
          db.partnershipRequests.map((r) => (
            <div key={r.id} className="bg-white border border-[#D8DDD4] rounded-md p-5 space-y-3">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="font-semibold text-[#143526]">
                    {r.organization} — {r.country}
                  </p>
                  <p className="text-xs text-[#535E58]">
                    {r.full_name} · {r.email} · {r.partnership_type} · {formatDateLocalized(r.created_at, 'fr')}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <select
                    value={r.status}
                    onChange={(e) =>
                      void updatePartnershipRequest(r.id, { status: e.target.value as typeof r.status, is_read: true })
                    }
                    className="px-2.5 py-1 text-xs border border-[#D8DDD4] rounded bg-white"
                  >
                    <option value="new">Nouvelle</option>
                    <option value="reviewing">En étude</option>
                    <option value="contacted">Contactée</option>
                    <option value="archived">Archivée</option>
                  </select>
                  <button
                    type="button"
                    onClick={() => void deletePartnershipRequest(r.id)}
                    className="p-1.5 rounded hover:bg-red-50 text-red-700 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <p className="text-sm text-[#222825] leading-relaxed">{r.proposal_summary}</p>
              {r.message && <p className="text-xs text-[#535E58] pt-2 border-t border-[#E5E8E2]">{r.message}</p>}
            </div>
          ))
        )}
      </div>
    </div>
  );
}

/* ============================================================================
   6. PARAMÈTRES GÉNÉRAUX (LOGO, FAVICON, COORDONNÉES)
   ============================================================================ */
export function AdminSettingsPanel() {
  const { db, saveSettings, uploadImage } = useApp();
  const [form, setForm] = useState<SiteSettings>(db.settings);
  const [saved, setSaved] = useState(false);

  const uploadField = async (file: File | undefined, key: 'logo_url' | 'favicon_url' | 'hero_image_url') => {
    if (!file) return;
    const res = await uploadImage(file, 'branding');
    if (res.url) setForm((prev) => ({ ...prev, [key]: res.url! }));
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-editorial text-3xl font-semibold text-[#143526]">Paramètres du site</h2>
        <p className="text-sm text-[#535E58]">Téléversez ici votre logo officiel PNG/SVG et gérez vos coordonnées institutionnelles.</p>
      </div>

      <form
        onSubmit={async (e) => {
          e.preventDefault();
          await saveSettings(form);
          setSaved(true);
        }}
        className="bg-white border border-[#D8DDD4] rounded-md p-6 space-y-5"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Nom de l’association</label>
            <input
              type="text"
              value={form.organization_name}
              onChange={(e) => setForm({ ...form, organization_name: e.target.value })}
              className="w-full px-3 py-2 text-sm border border-[#D8DDD4] rounded-md"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Adresse e-mail officielle</label>
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full px-3 py-2 text-sm border border-[#D8DDD4] rounded-md"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Téléphone principal</label>
            <input
              type="text"
              value={form.phone_primary}
              onChange={(e) => setForm({ ...form, phone_primary: e.target.value })}
              className="w-full px-3 py-2 text-sm border border-[#D8DDD4] rounded-md tabular-nums"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Téléphone secondaire</label>
            <input
              type="text"
              value={form.phone_secondary}
              onChange={(e) => setForm({ ...form, phone_secondary: e.target.value })}
              className="w-full px-3 py-2 text-sm border border-[#D8DDD4] rounded-md tabular-nums"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Numéro WhatsApp (sans + ni espaces)</label>
            <input
              type="text"
              value={form.whatsapp_number}
              onChange={(e) => setForm({ ...form, whatsapp_number: e.target.value })}
              className="w-full px-3 py-2 text-sm border border-[#D8DDD4] rounded-md tabular-nums"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Page Facebook</label>
            <input
              type="text"
              value={form.facebook_handle}
              onChange={(e) => setForm({ ...form, facebook_handle: e.target.value })}
              className="w-full px-3 py-2 text-sm border border-[#D8DDD4] rounded-md"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-[#E5E8E2]">
          <div>
            <p className="text-xs font-medium text-[#535E58] mb-2">Logo officiel</p>
            <label className="inline-flex items-center gap-2 px-3 py-2 text-xs border border-[#D8DDD4] rounded-md bg-[#FAF9F5] cursor-pointer">
              <Upload className="w-3.5 h-3.5" />
              Importer le logo
              <input type="file" accept="image/*" className="hidden" onChange={(e) => void uploadField(e.target.files?.[0], 'logo_url')} />
            </label>
          </div>
          <div>
            <p className="text-xs font-medium text-[#535E58] mb-2">Favicon navigateur</p>
            <label className="inline-flex items-center gap-2 px-3 py-2 text-xs border border-[#D8DDD4] rounded-md bg-[#FAF9F5] cursor-pointer">
              <Upload className="w-3.5 h-3.5" />
              Importer le favicon
              <input type="file" accept="image/*" className="hidden" onChange={(e) => void uploadField(e.target.files?.[0], 'favicon_url')} />
            </label>
          </div>
          <div>
            <p className="text-xs font-medium text-[#535E58] mb-2">Photo d’accueil (Hero)</p>
            <label className="inline-flex items-center gap-2 px-3 py-2 text-xs border border-[#D8DDD4] rounded-md bg-[#FAF9F5] cursor-pointer">
              <Upload className="w-3.5 h-3.5" />
              Changer la photo Hero
              <input type="file" accept="image/*" className="hidden" onChange={(e) => void uploadField(e.target.files?.[0], 'hero_image_url')} />
            </label>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Description institutionnelle (FR)</label>
          <textarea
            rows={2}
            value={form.description_fr}
            onChange={(e) => setForm({ ...form, description_fr: e.target.value })}
            className="w-full px-3 py-2 text-sm border border-[#D8DDD4] rounded-md"
          />
        </div>

        <div className="flex items-center gap-4">
          <button type="submit" className="px-5 py-2.5 bg-[#143526] text-white text-sm font-medium rounded-md cursor-pointer">
            Enregistrer les paramètres
          </button>
          {saved && (
            <span className="inline-flex items-center gap-1 text-xs text-[#2D5F43] font-medium">
              <CheckCircle2 className="w-4 h-4" /> Paramètres mis à jour.
            </span>
          )}
        </div>
      </form>
    </div>
  );
}

/* ============================================================================
   7. PROFIL ADMINISTRATEUR
   ============================================================================ */
export function AdminProfilePanel() {
  const { adminUser, isSupabaseMode, signOut, sendPasswordReset } = useApp();
  const [notice, setNotice] = useState('');

  if (!adminUser) return null;

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h2 className="font-editorial text-3xl font-semibold text-[#143526]">Profil administrateur</h2>
        <p className="text-sm text-[#535E58]">Informations de session et sécurité du compte.</p>
      </div>

      <div className="bg-white border border-[#D8DDD4] rounded-md p-6 space-y-5">
        <dl className="divide-y divide-[#E5E8E2] text-sm">
          <div className="py-3 flex justify-between">
            <dt className="text-[#535E58]">Nom</dt>
            <dd className="font-medium text-[#143526]">{adminUser.full_name || 'Administrateur'}</dd>
          </div>
          <div className="py-3 flex justify-between">
            <dt className="text-[#535E58]">E-mail</dt>
            <dd className="font-medium text-[#143526]">{adminUser.email}</dd>
          </div>
          <div className="py-3 flex justify-between">
            <dt className="text-[#535E58]">Rôle</dt>
            <dd className="font-mono text-xs text-[#2D5F43]">{adminUser.role}</dd>
          </div>
          <div className="py-3 flex justify-between">
            <dt className="text-[#535E58]">Backend connecté</dt>
            <dd className="font-medium text-[#143526]">
              {isSupabaseMode ? 'Supabase (Production)' : 'Prévisualisation locale'}
            </dd>
          </div>
        </dl>

        <div className="flex flex-wrap gap-3 pt-2">
          <button
            type="button"
            onClick={async () => {
              const r = await sendPasswordReset(adminUser.email);
              setNotice(r.error ?? 'E-mail de réinitialisation envoyé.');
            }}
            className="px-4 py-2 border border-[#143526] text-[#143526] text-sm font-medium rounded-md cursor-pointer"
          >
            Réinitialiser le mot de passe
          </button>
          <button
            type="button"
            onClick={() => void signOut()}
            className="inline-flex items-center gap-2 px-4 py-2 bg-[#143526] text-white text-sm font-medium rounded-md cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            Se déconnecter
          </button>
        </div>
        {notice && <p className="text-xs text-[#535E58]">{notice}</p>}
      </div>
    </div>
  );
}
