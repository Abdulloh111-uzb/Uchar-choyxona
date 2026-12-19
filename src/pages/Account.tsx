import { Link, Navigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Info } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { PageHeader } from '../components/Bits';

export default function Account() {
  const { t } = useTranslation();
  const { user, logout } = useAuth();
  if (!user) return <Navigate to="/login" replace />;

  return (
    <>
      <PageHeader title={t('auth.accountTitle')} />
      <div className="container-x py-12">
        <div className="card max-w-xl space-y-4 p-7">
          <p className="text-2xl font-bold">{user.name}</p>
          <dl className="space-y-2 text-sm">
            <div className="flex justify-between gap-4"><dt className="text-muted">{t('auth.role')}</dt><dd className="font-semibold">{t(`auth.${user.role}`)}</dd></div>
            <div className="flex justify-between gap-4"><dt className="text-muted">{t('auth.emailOrPhone')}</dt><dd className="break-all font-semibold">{user.identifier}</dd></div>
            {user.restaurant && (
              <div className="flex justify-between gap-4"><dt className="text-muted">{t('auth.restaurantName')}</dt><dd className="font-semibold">{user.restaurant}</dd></div>
            )}
          </dl>
          <p className="flex items-start gap-2 rounded-xl border border-line bg-page p-3 text-sm text-muted">
            <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
            {user.role === 'partner' ? t('auth.partnerNote') : t('auth.customerNote')}
          </p>
          <div className="flex gap-3">
            <Link to="/restaurants" className="btn-primary">{t('nav.restaurants')}</Link>
            <button type="button" onClick={logout} className="btn-ghost">{t('nav.logout')}</button>
          </div>
        </div>
      </div>
    </>
  );
}
