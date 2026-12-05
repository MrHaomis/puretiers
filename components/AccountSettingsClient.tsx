'use client';

import { useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import {
  changeEmailAction,
  changePasswordAction,
  deactivateAccountAction,
  requestAccountDeletionAction,
  type ActionResult,
} from '@/app/account/actions';
import { useI18n } from './i18n/I18nProvider';

const INPUT_CLASS =
  'w-full rounded-xl border border-fg/10 bg-fg/[0.04] px-3.5 py-2.5 text-sm text-fg placeholder:text-fg/30 outline-none transition-colors focus:border-accent/50 focus:bg-fg/[0.06]';

/** One inline success/error line under a form, styled off the same green
 *  accent / red-400 the rest of the site already uses for this.
 *  Note: result.message/result.error come straight from the server
 *  action (app/account/actions.ts), which is English-only — this is a
 *  deliberate scoping decision, not an oversight (see project notes). */
function StatusLine({ result }: { result: ActionResult | null }) {
  if (!result) return null;
  return (
    <p className={`mt-3 text-sm ${result.ok ? 'text-accent' : 'text-red-400'}`}>
      {result.ok ? result.message : result.error}
    </p>
  );
}

export default function AccountSettingsClient({ currentEmail }: { currentEmail: string }) {
  const router = useRouter();
  const { t } = useI18n();

  // ---- Change email ----
  const [emailPassword, setEmailPassword] = useState('');
  const [newEmail, setNewEmail] = useState(currentEmail);
  const [emailResult, setEmailResult] = useState<ActionResult | null>(null);
  const [emailLoading, setEmailLoading] = useState(false);

  async function onChangeEmail(e: FormEvent) {
    e.preventDefault();
    setEmailLoading(true);
    setEmailResult(null);
    const result = await changeEmailAction(emailPassword, newEmail);
    setEmailResult(result);
    setEmailLoading(false);
    if (result.ok) setEmailPassword('');
  }

  // ---- Change password ----
  const [currentPwForPw, setCurrentPwForPw] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmNewPassword, setConfirmNewPassword] = useState('');
  const [pwResult, setPwResult] = useState<ActionResult | null>(null);
  const [pwLoading, setPwLoading] = useState(false);

  async function onChangePassword(e: FormEvent) {
    e.preventDefault();
    if (newPassword !== confirmNewPassword) {
      setPwResult({ ok: false, error: t('account.newPasswordsNoMatch') });
      return;
    }
    setPwLoading(true);
    setPwResult(null);
    const result = await changePasswordAction(currentPwForPw, newPassword);
    setPwResult(result);
    setPwLoading(false);
    if (result.ok) {
      setCurrentPwForPw('');
      setNewPassword('');
      setConfirmNewPassword('');
    }
  }

  // ---- Deactivate ----
  const [deactivatePw, setDeactivatePw] = useState('');
  const [deactivateResult, setDeactivateResult] = useState<ActionResult | null>(null);
  const [deactivateLoading, setDeactivateLoading] = useState(false);

  async function onDeactivate(e: FormEvent) {
    e.preventDefault();
    if (!window.confirm(t('account.deactivateConfirm'))) {
      return;
    }
    setDeactivateLoading(true);
    setDeactivateResult(null);
    const result = await deactivateAccountAction(deactivatePw);
    setDeactivateResult(result);
    setDeactivateLoading(false);
    if (result.ok) {
      setTimeout(() => router.push('/'), 1500);
    }
  }

  // ---- Delete (request) ----
  const [deletePw, setDeletePw] = useState('');
  const [deleteResult, setDeleteResult] = useState<ActionResult | null>(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

  async function onRequestDeletion(e: FormEvent) {
    e.preventDefault();
    if (!window.confirm(t('account.deleteConfirm'))) {
      return;
    }
    setDeleteLoading(true);
    setDeleteResult(null);
    const result = await requestAccountDeletionAction(deletePw);
    setDeleteResult(result);
    setDeleteLoading(false);
    if (result.ok) setDeletePw('');
  }

  return (
    <div className="flex flex-col gap-6">
      {/* ---------- Change email ---------- */}
      <form onSubmit={onChangeEmail} className="glass-card p-6">
        <h2 className="mb-1 text-lg font-bold">{t('account.changeEmail')}</h2>
        <p className="mb-4 text-sm text-fg/50">{t('account.changeEmailDesc')}</p>
        <div className="flex flex-col gap-3">
          <input
            type="email"
            required
            value={newEmail}
            onChange={(e) => setNewEmail(e.target.value)}
            placeholder={t('account.newEmailPlaceholder')}
            className={INPUT_CLASS}
          />
          <input
            type="password"
            required
            value={emailPassword}
            onChange={(e) => setEmailPassword(e.target.value)}
            placeholder={t('account.currentPasswordPlaceholder')}
            className={INPUT_CLASS}
          />
          <button type="submit" disabled={emailLoading} className="btn-primary self-start px-5 py-2.5 text-sm disabled:opacity-50">
            {emailLoading ? t('account.saving') : t('account.updateEmail')}
          </button>
        </div>
        <StatusLine result={emailResult} />
      </form>

      {/* ---------- Change password ---------- */}
      <form onSubmit={onChangePassword} className="glass-card p-6">
        <h2 className="mb-1 text-lg font-bold">{t('account.changePassword')}</h2>
        <p className="mb-4 text-sm text-fg/50">{t('account.changePasswordDesc')}</p>
        <div className="flex flex-col gap-3">
          <input
            type="password"
            required
            value={currentPwForPw}
            onChange={(e) => setCurrentPwForPw(e.target.value)}
            placeholder={t('account.currentPasswordPlaceholder')}
            className={INPUT_CLASS}
          />
          <input
            type="password"
            required
            minLength={8}
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            placeholder={t('account.newPasswordPlaceholder')}
            className={INPUT_CLASS}
          />
          <input
            type="password"
            required
            minLength={8}
            value={confirmNewPassword}
            onChange={(e) => setConfirmNewPassword(e.target.value)}
            placeholder={t('account.confirmNewPasswordPlaceholder')}
            className={INPUT_CLASS}
          />
          <button type="submit" disabled={pwLoading} className="btn-primary self-start px-5 py-2.5 text-sm disabled:opacity-50">
            {pwLoading ? t('account.saving') : t('account.updatePassword')}
          </button>
        </div>
        <StatusLine result={pwResult} />
      </form>

      {/* ---------- Deactivate ---------- */}
      <form onSubmit={onDeactivate} className="glass-card p-6 border-amber-400/20">
        <h2 className="mb-1 text-lg font-bold text-amber-300">{t('account.deactivate')}</h2>
        <p className="mb-4 text-sm text-fg/50">{t('account.deactivateDesc')}</p>
        <div className="flex flex-col gap-3">
          <input
            type="password"
            required
            value={deactivatePw}
            onChange={(e) => setDeactivatePw(e.target.value)}
            placeholder={t('account.currentPasswordPlaceholder')}
            className={INPUT_CLASS}
          />
          <button
            type="submit"
            disabled={deactivateLoading}
            className="btn-outline self-start border-amber-400/40 px-5 py-2.5 text-sm text-amber-300 hover:border-amber-400/70 hover:bg-amber-400/10 disabled:opacity-50"
          >
            {deactivateLoading ? t('account.deactivating') : t('account.deactivateButton')}
          </button>
        </div>
        <StatusLine result={deactivateResult} />
      </form>

      {/* ---------- Delete ---------- */}
      <form onSubmit={onRequestDeletion} className="glass-card p-6 border-red-500/20">
        <h2 className="mb-1 text-lg font-bold text-red-400">{t('account.delete')}</h2>
        <p className="mb-4 text-sm text-fg/50">{t('account.deleteDesc')}</p>
        <div className="flex flex-col gap-3">
          <input
            type="password"
            required
            value={deletePw}
            onChange={(e) => setDeletePw(e.target.value)}
            placeholder={t('account.currentPasswordPlaceholder')}
            className={INPUT_CLASS}
          />
          <button
            type="submit"
            disabled={deleteLoading}
            className="btn-outline self-start border-red-500/40 px-5 py-2.5 text-sm text-red-400 hover:border-red-500/70 hover:bg-red-500/10 disabled:opacity-50"
          >
            {deleteLoading ? t('account.sending') : t('account.emailDeletionLink')}
          </button>
        </div>
        <StatusLine result={deleteResult} />
      </form>
    </div>
  );
}
