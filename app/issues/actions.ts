'use server';

import { getSession } from '@/lib/auth';
import { accountsEnabled } from '@/lib/featureFlags';
import { createIssueReport, isTestMode } from '@/lib/db';
import { getServerT } from '@/lib/i18n/server';

export type ActionResult = { ok: true; message: string } | { ok: false; error: string };

const MIN_TITLE = 4;
const MAX_TITLE = 120;
const MIN_DESCRIPTION = 10;
const MAX_DESCRIPTION = 4000;
const MAX_REPORTER_NAME = 60;

export async function submitIssueReportAction(
  title: string,
  description: string,
  reporterName: string,
): Promise<ActionResult> {
  const t = getServerT();

  if (isTestMode()) {
    return { ok: false, error: t('issues.form.testModeError') };
  }

  const trimmedTitle = title.trim();
  const trimmedDescription = description.trim();
  const trimmedReporterName = reporterName.trim();

  if (trimmedTitle.length < MIN_TITLE) {
    return { ok: false, error: t('issues.form.titleTooShort', { min: MIN_TITLE }) };
  }
  if (trimmedTitle.length > MAX_TITLE) {
    return { ok: false, error: t('issues.form.titleTooLong', { max: MAX_TITLE }) };
  }
  if (trimmedDescription.length < MIN_DESCRIPTION) {
    return { ok: false, error: t('issues.form.descriptionTooShort', { min: MIN_DESCRIPTION }) };
  }
  if (trimmedDescription.length > MAX_DESCRIPTION) {
    return { ok: false, error: t('issues.form.descriptionTooLong', { max: MAX_DESCRIPTION }) };
  }

  // Signed-in reporters are always linked by their real account — the
  // free-text "contact" field is only stored for anonymous reports, and
  // is never trusted as a real identity either way. accountsEnabled()
  // mirrors the same check Navbar.tsx does, so this stays consistent
  // with the rest of the site while the account system is feature-flagged.
  const session = accountsEnabled() ? getSession() : null;
  const accountId = session?.accountId ?? null;
  const reporterNameToStore = accountId ? null : trimmedReporterName.slice(0, MAX_REPORTER_NAME) || null;

  await createIssueReport({
    accountId,
    reporterName: reporterNameToStore,
    title: trimmedTitle,
    description: trimmedDescription,
  });

  return { ok: true, message: t('issues.form.success') };
}
