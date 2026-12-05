'use client';

import { useEffect, useState, type FormEvent, type ReactNode } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { COUNTRY_OPTIONS } from '@/lib/countries';
import { flagEmoji } from '@/lib/flags';
import { useI18n } from './i18n/I18nProvider';

type Tab = 'login' | 'register';

const INPUT_CLASS =
  'w-full rounded-xl border border-fg/10 bg-fg/[0.04] px-3.5 py-2.5 text-sm text-fg placeholder:text-fg/30 outline-none transition-colors focus:border-accent/50 focus:bg-fg/[0.06]';

async function postJson(url: string, body: unknown, genericError: string) {
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || genericError);
  }
  return data;
}

export default function AuthTabs() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { t } = useI18n();
  const [tab, setTab] = useState<Tab>('login');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  // Set once registration succeeds — holds the email a verification link
  // was just sent to, so the form gets swapped for a "check your inbox"
  // message instead of redirecting as if already logged in.
  const [verificationSentTo, setVerificationSentTo] = useState<string | null>(null);
  const [verifiedBanner, setVerifiedBanner] = useState<string | null>(null);

  const VERIFY_ERROR_MESSAGES: Record<string, string> = {
    expired: t('auth.verifyErrorExpired'),
    invalid: t('auth.verifyErrorInvalid'),
    missing: t('auth.verifyErrorMissing'),
  };

  useEffect(() => {
    const verified = searchParams.get('verified');
    if (verified === '1') {
      setVerifiedBanner(t('auth.verifiedBanner'));
      setTab('login');
    } else if (verified === '0') {
      const reason = searchParams.get('reason') || '';
      setError(VERIFY_ERROR_MESSAGES[reason] || t('auth.verifyErrorGeneric'));
    }
    // Only ever needs to run once, off whatever the URL was on first load.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Login fields
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  // Register fields
  const [email, setEmail] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [minecraftUsername, setMinecraftUsername] = useState('');
  const [countryCode, setCountryCode] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  function switchTab(next: Tab) {
    setTab(next);
    setError(null);
    setVerificationSentTo(null);
  }

  async function onLogin(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      await postJson('/api/auth/login', { email: loginEmail, password: loginPassword }, t('auth.genericError'));
      router.push('/');
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : t('auth.loginFailed'));
    } finally {
      setLoading(false);
    }
  }

  async function onRegister(e: FormEvent) {
    e.preventDefault();
    setError(null);

    if (password !== confirmPassword) {
      setError(t('auth.passwordsNoMatch'));
      return;
    }

    setLoading(true);
    try {
      await postJson(
        '/api/auth/register',
        {
          email,
          displayName,
          minecraftUsername: minecraftUsername || null,
          countryCode: countryCode || null,
          password,
          confirmPassword,
        },
        t('auth.genericError')
      );
      // Not logged in yet — the account only works once that email is
      // verified, so show that instead of redirecting to the homepage.
      setVerificationSentTo(email);
    } catch (err) {
      setError(err instanceof Error ? err.message : t('auth.registerFailed'));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="glass-card mx-auto w-full max-w-md p-2 shadow-2xl">
      {/* ---------- Tab toggle ---------- */}
      <div className="flex gap-1 p-1.5">
        <button
          type="button"
          onClick={() => switchTab('login')}
          className={`flex-1 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            tab === 'login' ? 'bg-accent/15 text-accent shadow-glow-sm' : 'text-fg/50 hover:bg-fg/5 hover:text-fg'
          }`}
        >
          {t('auth.login')}
        </button>
        <button
          type="button"
          onClick={() => switchTab('register')}
          className={`flex-1 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            tab === 'register' ? 'bg-accent/15 text-accent shadow-glow-sm' : 'text-fg/50 hover:bg-fg/5 hover:text-fg'
          }`}
        >
          {t('auth.createAccount')}
        </button>
      </div>

      <div className="px-6 pb-8 pt-4 sm:px-8">
        <h1 className="mb-1 text-center text-2xl font-black uppercase tracking-tight">
          {tab === 'login' ? t('auth.welcomeBack') : t('auth.joinPurePixz')}
        </h1>
        <p className="mb-6 text-center text-sm text-fg/50">
          {tab === 'login' ? t('auth.signInSubtitle') : t('auth.registerSubtitle')}
        </p>

        {verifiedBanner && (
          <div className="mb-5 rounded-xl border border-accent/30 bg-accent/10 px-4 py-3 text-sm text-accent">
            {verifiedBanner}
          </div>
        )}

        {error && (
          <div className="mb-5 rounded-xl border border-red-400/30 bg-red-400/10 px-4 py-3 text-sm text-red-300">
            {error}
          </div>
        )}

        {tab === 'register' && verificationSentTo ? (
          <div className="rounded-xl border border-accent/30 bg-accent/10 px-4 py-5 text-sm leading-relaxed text-fg/80">
            {t('auth.verifySent', { email: verificationSentTo })
              .split(verificationSentTo)
              .map((part, i, arr) => (
                <span key={i}>
                  {part}
                  {i < arr.length - 1 && <strong className="text-fg">{verificationSentTo}</strong>}
                </span>
              ))}
          </div>
        ) : tab === 'login' ? (
          <form onSubmit={onLogin} className="flex flex-col gap-4">
            <Field label={t('auth.email')}>
              <input
                type="email"
                required
                autoComplete="email"
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                className={INPUT_CLASS}
                placeholder={t('auth.emailPlaceholder')}
              />
            </Field>
            <Field label={t('auth.password')}>
              <input
                type="password"
                required
                autoComplete="current-password"
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                className={INPUT_CLASS}
                placeholder="••••••••"
              />
            </Field>
            <button type="submit" disabled={loading} className="btn-primary mt-2 w-full disabled:opacity-50">
              {loading ? t('auth.signingIn') : t('auth.login')}
            </button>
          </form>
        ) : (
          <form onSubmit={onRegister} className="flex flex-col gap-4">
            <Field label={t('auth.email')}>
              <input
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={INPUT_CLASS}
                placeholder={t('auth.emailPlaceholder')}
              />
            </Field>
            <Field label={t('auth.displayName')}>
              <input
                type="text"
                required
                minLength={2}
                maxLength={32}
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                className={INPUT_CLASS}
                placeholder={t('auth.displayNamePlaceholder')}
              />
            </Field>
            <Field label={t('auth.minecraftUsername')} hint={t('auth.minecraftUsernameHint')}>
              <input
                type="text"
                value={minecraftUsername}
                onChange={(e) => setMinecraftUsername(e.target.value)}
                className={INPUT_CLASS}
                placeholder={t('auth.minecraftUsernamePlaceholder')}
              />
            </Field>
            <Field label={t('auth.country')} hint={t('auth.countryHint')}>
              <select
                value={countryCode}
                onChange={(e) => setCountryCode(e.target.value)}
                className={`${INPUT_CLASS} appearance-none`}
              >
                <option value="" className="bg-panel">
                  {t('auth.selectCountry')}
                </option>
                {COUNTRY_OPTIONS.map((c) => (
                  <option key={c.code} value={c.code} className="bg-panel">
                    {flagEmoji(c.code)} {c.name}
                  </option>
                ))}
              </select>
            </Field>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field label={t('auth.password')}>
                <input
                  type="password"
                  required
                  minLength={8}
                  autoComplete="new-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className={INPUT_CLASS}
                  placeholder="••••••••"
                />
              </Field>
              <Field label={t('auth.confirmPassword')}>
                <input
                  type="password"
                  required
                  minLength={8}
                  autoComplete="new-password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className={INPUT_CLASS}
                  placeholder="••••••••"
                />
              </Field>
            </div>
            <button type="submit" disabled={loading} className="btn-primary mt-2 w-full disabled:opacity-50">
              {loading ? t('auth.creatingAccount') : t('auth.createPurePixzAccount')}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

function Field({ label, hint, children }: { label: string; hint?: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 flex items-baseline justify-between text-xs font-bold uppercase tracking-wide text-fg/40">
        {label}
        {hint && <span className="text-[10px] font-medium normal-case text-fg/25">{hint}</span>}
      </span>
      {children}
    </label>
  );
}
