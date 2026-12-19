import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ShieldAlert } from 'lucide-react';
import { useAuth, type Role } from '../context/AuthContext';
import Field from '../components/Field';
import { isEmail, isPhone } from '../lib/utils';

export default function Auth({ mode }: { mode: 'login' | 'signup' }) {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { user, login, signUp, loginDemo } = useAuth();
  const [role, setRole] = useState<Role>('customer');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState('');
  const [busy, setBusy] = useState(false);

  if (user) return <Navigate to="/account" replace />;

  const isSignup = mode === 'signup';

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const v = (k: string) => String(f.get(k) ?? '').trim().slice(0, 200);
    const password = String(f.get('password') ?? '');
    const next: Record<string, string> = {};
    const req = t('common.required');

    let result;
    setFormError('');

    if (!isSignup) {
      const identifier = v('identifier');
      if (!identifier) next.identifier = req;
      if (!password) next.password = req;
      setErrors(next);
      if (Object.keys(next).length) return;
      setBusy(true);
      result = await login(identifier, password);
    } else if (role === 'customer') {
      const name = v('name');
      const identifier = v('identifier');
      if (!name) next.name = req;
      if (!identifier) next.identifier = req;
      else if (!isEmail(identifier) && !isPhone(identifier)) next.identifier = t('common.invalidEmail');
      if (!password) next.password = req;
      setErrors(next);
      if (Object.keys(next).length) return;
      setBusy(true);
      result = await signUp({ role, name, identifier, password });
    } else {
      const name = v('name');
      const restaurant = v('restaurant');
      const email = v('email');
      const phone = v('phone');
      if (!name) next.name = req;
      if (!restaurant) next.restaurant = req;
      if (!email) next.email = req;
      else if (!isEmail(email)) next.email = t('common.invalidEmail');
      if (!phone) next.phone = req;
      else if (!isPhone(phone)) next.phone = t('common.invalidPhone');
      if (!password) next.password = req;
      setErrors(next);
      if (Object.keys(next).length) return;
      setBusy(true);
      result = await signUp({ role, name, identifier: email, email, phone, password, restaurant });
    }

    setBusy(false);
    if (result.ok) navigate('/account');
    else setFormError(t(`auth.${result.error}`));
  }

  return (
    <div className="container-x grid place-items-center py-12 sm:py-16">
      <div className="w-full max-w-md">
        <div className="card p-6 sm:p-8">
          <h1 className="text-3xl font-bold">{t(isSignup ? 'auth.signupTitle' : 'auth.loginTitle')}</h1>

          {isSignup && (
            <div className="mt-5 grid grid-cols-2 gap-1 rounded-full border border-line bg-page p-1" role="group">
              {(['customer', 'partner'] as const).map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => {
                    setRole(r);
                    setErrors({});
                  }}
                  aria-pressed={role === r}
                  className={`rounded-full px-3 py-2 text-sm font-semibold ${role === r ? 'bg-brand text-onbrand' : 'text-muted'}`}
                >
                  {t(`auth.${r}`)}
                </button>
              ))}
            </div>
          )}

          <form onSubmit={onSubmit} noValidate className="mt-6 space-y-4">
            {!isSignup && (
              <Field label={t('auth.emailOrPhone')} name="identifier" autoComplete="username" error={errors.identifier} />
            )}
            {isSignup && role === 'customer' && (
              <>
                <Field label={t('auth.fullName')} name="name" autoComplete="name" error={errors.name} />
                <Field label={t('auth.emailOrPhone')} name="identifier" autoComplete="username" error={errors.identifier} />
              </>
            )}
            {isSignup && role === 'partner' && (
              <>
                <Field label={t('auth.ownerName')} name="name" autoComplete="name" error={errors.name} />
                <Field label={t('auth.restaurantName')} name="restaurant" error={errors.restaurant} />
                <Field label={t('auth.email')} name="email" type="email" autoComplete="email" error={errors.email} />
                <Field label={t('auth.phone')} name="phone" type="tel" autoComplete="tel" error={errors.phone} />
              </>
            )}
            <Field
              label={t('auth.password')}
              name="password"
              type="password"
              autoComplete={isSignup ? 'new-password' : 'current-password'}
              minLength={isSignup ? 8 : undefined}
              error={errors.password}
            />
            {formError && (
              <p role="alert" className="rounded-xl bg-red-500/15 p-3 text-sm font-semibold text-red-700 dark:text-red-300">
                {formError}
              </p>
            )}
            <button type="submit" disabled={busy} className="btn-primary w-full !py-3">
              {t(isSignup ? 'auth.signupBtn' : 'auth.loginBtn')}
            </button>
          </form>

          <p className="mt-5 text-center text-sm text-muted">
            {t(isSignup ? 'auth.haveAccount' : 'auth.noAccount')}{' '}
            <Link to={isSignup ? '/login' : '/signup'} className="font-bold text-brand underline">
              {t(isSignup ? 'nav.login' : 'nav.signup')}
            </Link>
          </p>
        </div>

        <div className="card mt-5 space-y-3 p-5">
          <h2 className="font-sans text-sm font-bold">{t('auth.demoTitle')}</h2>
          <div className="flex flex-col gap-2 sm:flex-row">
            <button type="button" className="btn-ghost flex-1" onClick={() => { loginDemo('customer'); navigate('/account'); }}>
              {t('auth.demoCustomer')}
            </button>
            <button type="button" className="btn-ghost flex-1" onClick={() => { loginDemo('partner'); navigate('/account'); }}>
              {t('auth.demoPartner')}
            </button>
          </div>
          <p className="flex items-start gap-2 text-xs text-muted">
            <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden /> {t('auth.disclaimer')}
          </p>
        </div>
      </div>
    </div>
  );
}
