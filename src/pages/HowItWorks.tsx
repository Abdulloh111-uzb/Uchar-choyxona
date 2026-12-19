import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { CheckList, HowSteps, PageHeader } from '../components/Bits';
import { useTArray } from '../lib/useL';

export default function HowItWorks() {
  const { t } = useTranslation();
  const strings = useTArray();
  return (
    <>
      <PageHeader title={t('home.howTitle')} sub={t('home.howSub')} />
      <div className="container-x space-y-14 py-14">
        <HowSteps />
        <div className="grid gap-6 md:grid-cols-2">
          <div className="card p-7">
            <h2 className="mb-5 text-2xl font-bold">{t('home.custTitle')}</h2>
            <CheckList items={strings('home.cust')} />
            <Link to="/restaurants" className="btn-primary mt-7">
              {t('hero.explore')}
            </Link>
          </div>
          <div className="card border-brand/30 bg-brand/5 p-7">
            <h2 className="mb-5 text-2xl font-bold">{t('home.ownersTitle')}</h2>
            <CheckList items={strings('home.owners')} />
            <Link to="/partner" className="btn-accent mt-7">
              {t('home.partnerCta')}
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
