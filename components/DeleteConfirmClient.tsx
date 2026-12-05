'use client';

import { useState } from 'react';
import { confirmAccountDeletionAction, type ActionResult } from '@/app/account/actions';
import { useI18n } from './i18n/I18nProvider';

export default function DeleteConfirmClient({ token, email }: { token: string; email: string }) {
  const { t } = useI18n();
  const [result, setResult] = useState<ActionResult | null>(null);
  const [loading, setLoading] = useState(false);

  async function onConfirm() {
    if (!window.confirm(t('delete.finalWarning'))) {
      return;
    }
    setLoading(true);
    const r = await confirmAccountDeletionAction(token);
    setResult(r);
    setLoading(false);
  }

  if (result?.ok) {
    return (
      <>
        <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-fg/40">{t('delete.accountDeletion')}</p>
        <h1 className="mb-3 text-2xl font-black uppercase text-accent">{t('delete.done')}</h1>
        <p className="text-fg/60">{result.message}</p>
      </>
    );
  }

  return (
    <>
      <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-fg/40">{t('delete.accountDeletion')}</p>
      <h1 className="mb-3 text-2xl font-black uppercase text-red-400">{t('delete.deleteQuestion', { email })}</h1>
      <p className="mb-6 text-fg/60">{t('delete.description')}</p>
      <button
        type="button"
        onClick={onConfirm}
        disabled={loading}
        className="btn-outline border-red-500/40 px-6 py-3 text-sm text-red-400 hover:border-red-500/70 hover:bg-red-500/10 disabled:opacity-50"
      >
        {loading ? t('delete.deleting') : t('delete.confirmButton')}
      </button>
      {result && !result.ok && <p className="mt-4 text-sm text-red-400">{result.error}</p>}
    </>
  );
}
