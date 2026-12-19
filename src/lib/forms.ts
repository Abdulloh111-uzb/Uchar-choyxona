import { config } from '../config';

export type FormKind = 'partner' | 'contact';

/**
 * Submits a form. If VITE_FORMS_ENDPOINT is configured the payload is POSTed there as JSON.
 * Otherwise (demo mode) it is stored only in the visitor's own browser, and the caller is told so.
 */
export async function submitForm(
  kind: FormKind,
  payload: Record<string, string>,
): Promise<{ stored: 'remote' | 'local' }> {
  const record = { kind, ...payload, submittedAt: new Date().toISOString() };

  if (config.formsEndpoint) {
    const res = await fetch(config.formsEndpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(record),
    });
    if (!res.ok) throw new Error(`Form endpoint responded with ${res.status}`);
    return { stored: 'remote' };
  }

  try {
    const key = 'uc_submissions';
    const list = JSON.parse(localStorage.getItem(key) ?? '[]') as unknown[];
    list.push(record);
    localStorage.setItem(key, JSON.stringify(list));
  } catch {
    /* storage unavailable — still report demo mode */
  }
  return { stored: 'local' };
}
