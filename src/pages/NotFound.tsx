import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export default function NotFound() {
  const { t } = useTranslation();
  return (
    <div className="container-x grid min-h-[60vh] place-items-center py-20 text-center">
      <div>
        <p className="font-display text-7xl font-bold text-accent">404</p>
        <h1 className="mt-4 text-3xl font-bold">{t('errors.notFoundTitle')}</h1>
        <p className="mt-2 text-muted">{t('errors.notFoundText')}</p>
        <Link to="/" className="btn-primary mt-7">
          {t('errors.goHome')}
        </Link>
      </div>
    </div>
  );
}
