'use client';

import { useState, type FormEvent } from 'react';
import { submitIssueReportAction, type ActionResult } from '@/app/issues/actions';
import { useI18n } from './i18n/I18nProvider';

const INPUT_CLASS =
  'w-full rounded-xl border border-fg/10 bg-fg/[0.04] px-3.5 py-2.5 text-sm text-fg placeholder:text-fg/30 outline-none transition-colors focus:border-accent/50 focus:bg-fg/[0.06]';

function StatusLine({ result }: { result: ActionResult | null }) {
  if (!result) return null;
  return (
    <p className={`mt-3 text-sm ${result.ok ? 'text-accent' : 'text-red-400'}`}>
      {result.ok ? result.message : result.error}
    </p>
  );
}

/** isSignedIn controls whether the "who should we contact" field shows
 *  at all — a signed-in reporter is already identified by their account,
 *  so asking them to re-type a name would just be noise. */
export default function IssueReportForm({ isSignedIn }: { isSignedIn: boolean }) {
  const { t } = useI18n();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [reporterName, setReporterName] = useState('');
  const [result, setResult] = useState<ActionResult | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    setResult(null);
    const outcome = await submitIssueReportAction(title, description, reporterName);
    setResult(outcome);
    setLoading(false);
    if (outcome.ok) {
      setTitle('');
      setDescription('');
      setReporterName('');
    }
  }

  return (
    <form onSubmit={onSubmit} className="glass-card flex flex-col gap-4 p-6 sm:p-8">
      <div>
        <label htmlFor="issue-title" className="mb-1.5 block text-sm font-semibold text-fg/80">
          {t('issues.form.titleLabel')}
        </label>
        <input
          id="issue-title"
          type="text"
          required
          maxLength={120}
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder={t('issues.form.titlePlaceholder')}
          className={INPUT_CLASS}
        />
      </div>

      <div>
        <label htmlFor="issue-description" className="mb-1.5 block text-sm font-semibold text-fg/80">
          {t('issues.form.descriptionLabel')}
        </label>
        <textarea
          id="issue-description"
          required
          rows={6}
          maxLength={4000}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder={t('issues.form.descriptionPlaceholder')}
          className={`${INPUT_CLASS} resize-y`}
        />
      </div>

      {!isSignedIn && (
        <div>
          <label htmlFor="issue-reporter" className="mb-1.5 block text-sm font-semibold text-fg/80">
            {t('issues.form.reporterLabel')} <span className="font-normal text-fg/40">{t('issues.form.reporterOptional')}</span>
          </label>
          <input
            id="issue-reporter"
            type="text"
            maxLength={60}
            value={reporterName}
            onChange={(e) => setReporterName(e.target.value)}
            placeholder={t('issues.form.reporterPlaceholder')}
            className={INPUT_CLASS}
          />
        </div>
      )}

      <button type="submit" disabled={loading} className="btn-primary self-start px-8 py-3 disabled:opacity-50">
        {loading ? t('issues.form.sending') : t('issues.form.submit')}
      </button>

      <StatusLine result={result} />
    </form>
  );
}
