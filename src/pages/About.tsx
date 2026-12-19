import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Compass, Eye, Info, Target, Users, Utensils, Workflow } from 'lucide-react';
import { PageHeader } from '../components/Bits';

export default function About() {
  const { t } = useTranslation();
  const blocks = [
    { icon: Utensils, k: 'what' },
    { icon: Compass, k: 'problem' },
    { icon: Workflow, k: 'how' },
    { icon: Users, k: 'who' },
  ] as const;

  return (
    <>
      <PageHeader title={t('about.title')} />
      <div className="container-x space-y-14 py-14">
        <blockquote className="mx-auto max-w-3xl text-center font-display text-2xl font-semibold leading-snug sm:text-3xl">
          “{t('about.positioning')}”
        </blockquote>

        <div className="grid gap-6 md:grid-cols-2">
          {blocks.map(({ icon: Icon, k }) => (
            <section key={k} className="card p-7">
              <span className="grid h-11 w-11 place-items-center rounded-2xl bg-brand text-onbrand">
                <Icon className="h-5 w-5" aria-hidden />
              </span>
              <h2 className="mt-4 text-2xl font-bold">{t(`about.${k}Title`)}</h2>
              <p className="mt-2 text-muted">{t(`about.${k}Text`)}</p>
            </section>
          ))}
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <section className="rounded-3xl bg-hero p-8 text-[#FFF8EE]">
            <Target className="h-7 w-7 text-accent" aria-hidden />
            <h2 className="mt-3 text-2xl font-bold">{t('about.missionTitle')}</h2>
            <p className="mt-2 text-[#FFF8EE]/85">{t('about.missionText')}</p>
          </section>
          <section className="rounded-3xl bg-accent p-8 text-[#242424]">
            <Eye className="h-7 w-7" aria-hidden />
            <h2 className="mt-3 text-2xl font-bold">{t('about.visionTitle')}</h2>
            <p className="mt-2">{t('about.visionText')}</p>
          </section>
        </div>

        <p className="mx-auto flex max-w-3xl items-start gap-2 rounded-xl border border-line bg-surface p-4 text-sm text-muted">
          <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden /> {t('about.stage')}
        </p>

        <div className="text-center">
          <Link to="/partner" className="btn-primary">
            {t('home.partnerCta')}
          </Link>
        </div>
      </div>
    </>
  );
}
