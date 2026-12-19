import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Mail, MapPin, Phone } from 'lucide-react';
import { PageHeader } from '../components/Bits';
import Field from '../components/Field';
import { config } from '../config';
import { isEmail } from '../lib/utils';
import { submitForm } from '../lib/forms';

type Errors = Partial<Record<'name' | 'email' | 'message', string>>;

export default function Contact() {
  const { t } = useTranslation();
  const [errors, setErrors] = useState<Errors>({});
  const [state, setState] = useState<'idle' | 'sending' | 'done' | 'error'>('idle');

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    if (f.get('website')) return;
    const data = {
      name: String(f.get('name') ?? '').trim().slice(0, 100),
      email: String(f.get('email') ?? '').trim().slice(0, 200),
      message: String(f.get('message') ?? '').trim().slice(0, 2000),
    };
    const next: Errors = {};
    if (!data.name) next.name = t('common.required');
    if (!data.email) next.email = t('common.required');
    else if (!isEmail(data.email)) next.email = t('common.invalidEmail');
    if (!data.message) next.message = t('common.required');
    setErrors(next);
    if (Object.keys(next).length) return;

    setState('sending');
    try {
      await submitForm('contact', data);
      setState('done');
      e.currentTarget.reset();
    } catch {
      setState('error');
    }
  }

  return (
    <>
      <PageHeader title={t('contact.title')} sub={t('contact.subtitle')} />
      <div className="container-x grid gap-10 py-14 lg:grid-cols-2">
        <form onSubmit={onSubmit} noValidate className="card space-y-4 p-6 sm:p-7">
          <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
          <Field label={t('contact.name')} name="name" autoComplete="name" maxLength={100} error={errors.name} />
          <Field label={t('contact.email')} name="email" type="email" autoComplete="email" error={errors.email} />
          <Field label={t('contact.message')} name="message" multiline maxLength={2000} error={errors.message} />
          <button type="submit" disabled={state === 'sending'} className="btn-primary w-full !py-3">
            {state === 'sending' ? t('common.sending') : t('contact.send')}
          </button>
          <div aria-live="polite">
            {state === 'done' && (
              <p className="rounded-xl bg-emerald-500/15 p-3 text-sm font-semibold text-emerald-700 dark:text-emerald-300">
                {t('contact.success')}
                {!config.formsEndpoint && <span className="mt-1 block text-xs font-normal">{t('partner.demoSaved')}</span>}
              </p>
            )}
            {state === 'error' && (
              <p role="alert" className="rounded-xl bg-red-500/15 p-3 text-sm font-semibold text-red-700 dark:text-red-300">
                {t('common.error')}
              </p>
            )}
          </div>
        </form>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold">{t('contact.infoTitle')}</h2>
          <a href={`mailto:${config.contactEmail}`} className="card card-hover flex items-center gap-4 p-5">
            <Mail className="h-5 w-5 text-brand" aria-hidden />
            <span><b className="block text-sm">{t('contact.emailLabel')}</b>{config.contactEmail}</span>
          </a>
          <a href={`tel:${config.contactPhone.replace(/\s/g, '')}`} className="card card-hover flex items-center gap-4 p-5">
            <Phone className="h-5 w-5 text-brand" aria-hidden />
            <span><b className="block text-sm">{t('contact.phoneLabel')}</b>{config.contactPhone}</span>
          </a>
          <div className="card flex items-center gap-4 p-5">
            <MapPin className="h-5 w-5 text-brand" aria-hidden />
            <span><b className="block text-sm">{t('contact.addressLabel')}</b>{config.contactAddress}</span>
          </div>
          <p className="text-xs text-muted">{t('contact.placeholderNote')}</p>
        </section>
      </div>
    </>
  );
}
