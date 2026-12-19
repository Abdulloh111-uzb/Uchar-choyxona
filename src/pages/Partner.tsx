import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { BarChart3, Eye, LayoutDashboard, Megaphone, ShoppingBag, UserPlus, Utensils } from 'lucide-react';
import { PageHeader } from '../components/Bits';
import Field from '../components/Field';
import { useTArray } from '../lib/useL';
import { isEmail, isPhone } from '../lib/utils';
import { submitForm } from '../lib/forms';

const icons = [Eye, UserPlus, Utensils, ShoppingBag, LayoutDashboard, Megaphone, BarChart3];
type Errors = Partial<Record<'owner' | 'restaurant' | 'phone' | 'email' | 'address', string>>;

export default function Partner() {
  const { t } = useTranslation();
  const benefits = useTArray<{ title: string; text: string }>()('partner.benefits');
  const [errors, setErrors] = useState<Errors>({});
  const [state, setState] = useState<'idle' | 'sending' | 'done-remote' | 'done-local' | 'error'>('idle');

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    if (f.get('website')) return; // honeypot: bots fill hidden fields
    const v = (k: string) => String(f.get(k) ?? '').trim().slice(0, 300);
    const data = { owner: v('owner'), restaurant: v('restaurant'), phone: v('phone'), email: v('email'), address: v('address') };

    const next: Errors = {};
    (['owner', 'restaurant', 'address'] as const).forEach((k) => !data[k] && (next[k] = t('common.required')));
    if (!data.phone) next.phone = t('common.required');
    else if (!isPhone(data.phone)) next.phone = t('common.invalidPhone');
    if (!data.email) next.email = t('common.required');
    else if (!isEmail(data.email)) next.email = t('common.invalidEmail');
    setErrors(next);
    if (Object.keys(next).length) return;

    setState('sending');
    try {
      const res = await submitForm('partner', data);
      setState(res.stored === 'remote' ? 'done-remote' : 'done-local');
      e.currentTarget.reset();
    } catch {
      setState('error');
    }
  }

  return (
    <>
      <PageHeader title={t('partner.title')} sub={t('partner.subtitle')} />
      <div className="container-x grid gap-12 py-14 lg:grid-cols-[1.1fr_0.9fr]">
        <section>
          <h2 className="mb-6 text-3xl font-bold">{t('partner.whyTitle')}</h2>
          <ul className="grid gap-4 sm:grid-cols-2">
            {benefits.map((b, i) => {
              const Icon = icons[i] ?? Eye;
              return (
                <li key={b.title} className="card flex gap-4 p-5">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-brand text-onbrand">
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <div>
                    <h3 className="font-sans font-bold">{b.title}</h3>
                    <p className="mt-0.5 text-sm text-muted">{b.text}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>

        <section className="lg:sticky lg:top-24 lg:self-start">
          <form onSubmit={onSubmit} noValidate className="card space-y-4 p-6 sm:p-7">
            <h2 className="text-2xl font-bold">{t('partner.formTitle')}</h2>
            <p className="text-sm text-muted">{t('partner.formSub')}</p>
            {/* Honeypot field — hidden from people */}
            <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
            <Field label={t('partner.owner')} name="owner" autoComplete="name" maxLength={100} error={errors.owner} />
            <Field label={t('partner.restaurant')} name="restaurant" maxLength={120} error={errors.restaurant} />
            <Field label={t('partner.phone')} name="phone" type="tel" autoComplete="tel" placeholder="+998 90 000 00 00" error={errors.phone} />
            <Field label={t('partner.email')} name="email" type="email" autoComplete="email" error={errors.email} />
            <Field label={t('partner.address')} name="address" autoComplete="street-address" maxLength={200} error={errors.address} />
            <button type="submit" disabled={state === 'sending'} className="btn-accent w-full !py-3">
              {state === 'sending' ? t('common.sending') : t('partner.submit')}
            </button>

            <div aria-live="polite">
              {(state === 'done-remote' || state === 'done-local') && (
                <p className="rounded-xl bg-emerald-500/15 p-3 text-sm font-semibold text-emerald-700 dark:text-emerald-300">
                  {t('partner.success')}
                  {state === 'done-local' && <span className="mt-1 block text-xs font-normal">{t('partner.demoSaved')}</span>}
                </p>
              )}
              {state === 'error' && (
                <p role="alert" className="rounded-xl bg-red-500/15 p-3 text-sm font-semibold text-red-700 dark:text-red-300">
                  {t('common.error')}
                </p>
              )}
            </div>
          </form>
        </section>
      </div>
    </>
  );
}
