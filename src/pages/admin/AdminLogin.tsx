import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { Eye, EyeOff, ArrowLeft, ShieldCheck } from 'lucide-react';
import { useApp, getPreviewAdminSetup } from '../../context/AppContext';
import { BrandLogo } from '../../components/BrandLogo';
import { PageMeta } from '../../components/PageMeta';

export function AdminLogin() {
  const { isSupabaseMode, signIn, setupPreviewAdmin, sendPasswordReset } = useApp();
  const hasPreviewAccount = Boolean(getPreviewAdminSetup());
  const needsFirstSetup = !isSupabaseMode && !hasPreviewAccount;

  const [mode, setMode] = useState<'login' | 'setup' | 'reset'>(needsFirstSetup ? 'setup' : 'login');
  const [email, setEmail] = useState('');
  const [fullName, setFullName] = useState('');
  const [password, setPassword] = useState('');
  const [showPwd, setShowPwd] = useState(false);
  const [error, setError] = useState('');
  const [info, setInfo] = useState('');
  const [busy, setBusy] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [lockedUntil, setLockedUntil] = useState(0);

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setInfo('');

    const now = Date.now();
    if (now < lockedUntil) {
      setError('Trop de tentatives récentes. Veuillez patienter avant de réessayer.');
      return;
    }

    setBusy(true);
    const res = await signIn(email, password);
    setBusy(false);

    if (res.error) {
      const nextAttempts = attempts + 1;
      setAttempts(nextAttempts);
      if (nextAttempts >= 5) {
        setLockedUntil(Date.now() + 30000);
        setAttempts(0);
      }
      setError(res.error);
    }
  };

  const handleSetup = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setInfo('');
    setBusy(true);
    const res = await setupPreviewAdmin(email, fullName, password);
    setBusy(false);
    if (res.error) setError(res.error);
  };

  const handleReset = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setInfo('');
    if (!email.includes('@')) {
      setError('Veuillez saisir une adresse e-mail valide.');
      return;
    }
    setBusy(true);
    const res = await sendPasswordReset(email);
    setBusy(false);
    if (res.error) {
      setError(res.error);
    } else {
      setInfo('Un lien de réinitialisation vous a été envoyé si ce compte existe.');
    }
  };

  return (
    <div className="min-h-screen bg-[#F2EFE7] flex flex-col justify-center px-5 py-12">
      <PageMeta title="Administration" />

      <div className="w-full max-w-md mx-auto">
        <div className="mb-6">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs font-medium text-[#535E58] hover:text-[#143526]"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Retour au site public
          </Link>
        </div>

        <div className="bg-white border border-[#D8DDD4] rounded-lg p-8 shadow-xs">
          <div className="flex flex-col items-center text-center mb-8">
            <BrandLogo variant="dark" size="lg" showText={false} />
            <h1 className="font-editorial text-3xl font-semibold text-[#143526] mt-4">
              Administration
            </h1>
            <p className="text-sm text-[#535E58] mt-1">Association Mère Nature</p>
          </div>

          {!isSupabaseMode && (
            <div className="mb-6 p-3.5 rounded-md bg-[#E8EFE9] border border-[#2D5F43]/25 text-xs text-[#143526] leading-relaxed">
              <div className="flex items-center gap-1.5 font-semibold mb-1">
                <ShieldCheck className="w-4 h-4 shrink-0" />
                Mode prévisualisation local
              </div>
              <p>
                {needsFirstSetup
                  ? 'Supabase n’est pas encore connecté. Créez votre identifiant administrateur local pour tester le tableau de bord.'
                  : 'Connectez-vous avec votre compte administrateur local. Pour la production multi-utilisateurs, renseignez VITE_SUPABASE_URL et VITE_SUPABASE_ANON_KEY.'}
              </p>
            </div>
          )}

          {mode === 'setup' && (
            <form onSubmit={handleSetup} className="space-y-4">
              <div>
                <label htmlFor="s-name" className="block text-sm font-medium text-[#222825] mb-1">
                  Nom complet
                </label>
                <input
                  id="s-name"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm border border-[#D8DDD4] rounded-md focus:border-[#143526] focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="s-email" className="block text-sm font-medium text-[#222825] mb-1">
                  Adresse e-mail administrateur
                </label>
                <input
                  id="s-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm border border-[#D8DDD4] rounded-md focus:border-[#143526] focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="s-pwd" className="block text-sm font-medium text-[#222825] mb-1">
                  Mot de passe (min. 8 caractères)
                </label>
                <div className="relative">
                  <input
                    id="s-pwd"
                    type={showPwd ? 'text' : 'password'}
                    required
                    minLength={8}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-3.5 pr-10 py-2.5 text-sm border border-[#D8DDD4] rounded-md focus:border-[#143526] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPwd((v) => !v)}
                    aria-label={showPwd ? 'Masquer le mot de passe' : 'Afficher le mot de passe'}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#535E58] hover:text-[#143526] p-1 cursor-pointer"
                  >
                    {showPwd ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {error && <p className="text-xs text-red-700 bg-red-50 border border-red-200 rounded p-2.5">{error}</p>}

              <button
                type="submit"
                disabled={busy}
                className="w-full py-2.5 px-4 bg-[#143526] text-white text-sm font-medium rounded-md hover:bg-[#0E271C] transition-colors cursor-pointer"
              >
                {busy ? 'Configuration…' : 'Initialiser mon accès administrateur'}
              </button>
            </form>
          )}

          {mode === 'login' && (
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label htmlFor="l-email" className="block text-sm font-medium text-[#222825] mb-1">
                  Adresse e-mail
                </label>
                <input
                  id="l-email"
                  type="email"
                  required
                  autoComplete="username"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm border border-[#D8DDD4] rounded-md focus:border-[#143526] focus:outline-none"
                />
              </div>
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label htmlFor="l-pwd" className="text-sm font-medium text-[#222825]">
                    Mot de passe
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      setError('');
                      setInfo('');
                      setMode('reset');
                    }}
                    className="text-xs text-[#2D5F43] hover:underline cursor-pointer"
                  >
                    Mot de passe oublié ?
                  </button>
                </div>
                <div className="relative">
                  <input
                    id="l-pwd"
                    type={showPwd ? 'text' : 'password'}
                    required
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-3.5 pr-10 py-2.5 text-sm border border-[#D8DDD4] rounded-md focus:border-[#143526] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPwd((v) => !v)}
                    aria-label={showPwd ? 'Masquer le mot de passe' : 'Afficher le mot de passe'}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#535E58] hover:text-[#143526] p-1 cursor-pointer"
                  >
                    {showPwd ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {error && <p className="text-xs text-red-700 bg-red-50 border border-red-200 rounded p-2.5">{error}</p>}

              <button
                type="submit"
                disabled={busy}
                className="w-full py-2.5 px-4 bg-[#143526] text-white text-sm font-medium rounded-md hover:bg-[#0E271C] transition-colors disabled:opacity-60 cursor-pointer"
              >
                {busy ? 'Connexion…' : 'Se connecter'}
              </button>
            </form>
          )}

          {mode === 'reset' && (
            <form onSubmit={handleReset} className="space-y-4">
              <p className="text-xs text-[#535E58] leading-relaxed">
                Saisissez votre adresse e-mail administrateur pour recevoir un lien de réinitialisation via Supabase Auth.
              </p>
              <div>
                <label htmlFor="r-email" className="block text-sm font-medium text-[#222825] mb-1">
                  Adresse e-mail
                </label>
                <input
                  id="r-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm border border-[#D8DDD4] rounded-md focus:border-[#143526] focus:outline-none"
                />
              </div>

              {error && <p className="text-xs text-red-700 bg-red-50 border border-red-200 rounded p-2.5">{error}</p>}
              {info && <p className="text-xs text-[#143526] bg-[#E8EFE9] border border-[#2D5F43]/30 rounded p-2.5">{info}</p>}

              <button
                type="submit"
                disabled={busy}
                className="w-full py-2.5 px-4 bg-[#143526] text-white text-sm font-medium rounded-md hover:bg-[#0E271C] transition-colors cursor-pointer"
              >
                Envoyer le lien
              </button>
              <button
                type="button"
                onClick={() => {
                  setError('');
                  setInfo('');
                  setMode('login');
                }}
                className="w-full text-xs text-[#535E58] hover:text-[#143526] cursor-pointer"
              >
                Retour à la connexion
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
