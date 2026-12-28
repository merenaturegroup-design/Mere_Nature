# Association Mère Nature — Plateforme Institutionnelle Officielle

Plateforme web institutionnelle bilingue (**Français / English**) avec système d'administration sécurisé (`/admin`) connectée à **Supabase** et prête pour un déploiement sur **Render**.

## 1. Architecture du projet

- `src/pages/` — 11 pages publiques institutionnelles + Mentions légales + Confidentialité + Pages dynamiques de détail (`Activités`, `Actualités`).
- `src/pages/admin/` — Espace administrateur `/admin` (authentification sécurisée, vue générale, CRUD activités, projets, actualités, équipe réorganisable, partenaires, galerie & albums, messages reçus, demandes de partenariat, pages, paramètres et profil).
- `src/lib/supabase.ts` — Client Supabase typé (clé publique `VITE_SUPABASE_ANON_KEY` uniquement).
- `src/lib/cmsStore.ts` — Couche de données hybride : lit/écrit directement sur Supabase dès que `.env` est configuré, et propose un mode prévisualisation local fidèle avant connexion.
- `supabase/001_schema_and_rls.sql` — Script SQL complet (tables, relations, index, triggers, politiques RLS strictes, buckets Storage).
- `supabase/002_seed_official_data.sql` — Données officielles vérifiées uniquement (aucune donnée fictive).
- `render.yaml` & `public/_redirects` — Réécriture SPA pour Render afin que `/admin` et les pages individuelles fonctionnent après rechargement.

---

## 2. Déploiement étape par étape (GitHub -> Supabase -> Render)

### Étape 1 : Exporter et transférer vers GitHub
1. Téléchargez le code source du projet.
2. Initialisez Git et poussez sur un nouveau dépôt GitHub (vérifiez que `.env` est ignoré par `.gitignore`).
```bash
git init
git add .
git commit -m "Initial release: Association Mère Nature institutional platform"
git branch -M main
git remote add origin https://github.com/<VOTRE_COMPTE>/mere-nature-web.git
git push -u origin main
```

### Étape 2 : Créer le projet Supabase
1. Connectez-vous sur [supabase.com](https://supabase.com) et créez un nouveau projet (choisissez une région proche, ex. `eu-central-1` ou `eu-west-3`).
2. Notez l'**URL du projet** (`Project URL`) et la clé publique **anon public** (`Project Settings -> API`).
3. **Ne copiez jamais la clé `service_role` dans le frontend.**

### Étape 3 : Exécuter les scripts SQL
Dans **Supabase Dashboard -> SQL Editor** :
1. Ouvrez et exécutez l'intégralité de `supabase/001_schema_and_rls.sql`.
2. Ouvrez et exécutez l'intégralité de `supabase/002_seed_official_data.sql`.

### Étape 4 : Créer le premier compte administrateur en toute sécurité
1. Allez dans **Authentication -> Users -> Add user -> Create new user**.
2. Saisissez l'e-mail administrateur (ex. `merenature022@gmail.com`) et un mot de passe robuste.
3. Dans **SQL Editor**, exécutez :
```sql
update public.profiles
set role = 'super_admin', is_active = true
where email = 'merenature022@gmail.com';
```

### Étape 5 : Configurer les variables d'environnement locales (optionnel)
Copiez `.env.example` vers `.env` :
```env
VITE_SUPABASE_URL=https://votre-projet.supabase.co
VITE_SUPABASE_ANON_KEY=votre_cle_anon_publique
```

### Étape 6 : Déployer sur Render
1. Sur [render.com](https://render.com), cliquez sur **New + -> Static Site** (ou utilisez le Blueprint `render.yaml`).
2. Connectez votre dépôt GitHub.
3. Paramètres de build :
   - **Build Command** : `npm install && npm run build`
   - **Publish Directory** : `dist`
4. Dans **Environment**, ajoutez :
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
5. Dans **Redirects/Rewrites**, vérifiez la règle SPA :
   - Source : `/*` -> Destination : `/index.html` -> Action : `Rewrite`.
6. Lancez le déploiement (**Create Static Site**).

### Étape 7 : Nom de domaine & HTTPS
1. Dans Render -> **Settings -> Custom Domains**, ajoutez votre nom de domaine officiel.
2. Mettez à jour vos enregistrements DNS (`A` ou `CNAME`) selon les instructions affichées par Render.
3. Le certificat HTTPS (TLS) est généré et renouvelé automatiquement par Render.

### Étape 8 : Vérifier `/admin` et le logo officiel
1. Rendez-vous sur `https://VOTRE-DOMAINE.com/admin`.
2. Connectez-vous avec le compte créé à l'étape 4.
3. Dans **Paramètres**, téléversez le logo officiel PNG/SVG de l'association (ainsi que le favicon) et mettez à jour la photographie Hero si souhaité.
4. Dans **Équipe**, ajoutez les portraits officiels autorisés des 4 membres fondateurs et ajustez librement leur ordre d'affichage.
