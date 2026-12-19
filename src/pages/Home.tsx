import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowRight, MapPin, Search } from 'lucide-react';
import { restaurants } from '../data/restaurants';
import { dishById, dishImages } from '../data/dishes';
import type { Cuisine } from '../data/types';
import { CITY_IDS, useCity } from '../context/CityContext';
import RestaurantCard from '../components/RestaurantCard';
import Img from '../components/Img';
import { CheckList, HowSteps, SectionHeading } from '../components/Bits';
import { useTArray } from '../lib/useL';
import { config } from '../config';
import { formatPrice } from '../lib/utils';
import { Mail, Phone } from 'lucide-react';

const CATS: Array<{ id: Cuisine; emoji: string }> = [
  { id: 'national', emoji: '🍚' },
  { id: 'grill', emoji: '🍢' },
  { id: 'teahouse', emoji: '🍵' },
  { id: 'fastfood', emoji: '🍔' },
  { id: 'european', emoji: '🍝' },
  { id: 'dessert', emoji: '🍰' },
];

export default function Home() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { city, setCity } = useCity();
  const [q, setQ] = useState('');
  const strings = useTArray();

  const inCity = useMemo(() => restaurants.filter((r) => r.city === city), [city]);
  const popular = inCity.filter((r) => r.popular).slice(0, 3);
  const featured = restaurants.filter((r) => r.featured).slice(0, 3);
  const best = useMemo(
    () =>
      inCity
        .flatMap((r) => r.menu.filter((m) => m.popular).slice(0, 1).map((m) => ({ r, m })))
        .slice(0, 6),
    [inCity],
  );

  function onSearch(e: React.FormEvent) {
    e.preventDefault();
    navigate(q.trim() ? `/restaurants?q=${encodeURIComponent(q.trim())}` : '/restaurants');
  }

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-hero text-[#FFF8EE]">
        <div className="absolute inset-0 opacity-30" aria-hidden>
          <Img
            srcs={['/images/hero.jpg', 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1800&q=70']}
            alt=""
            eager
            className="h-full w-full"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-hero via-hero/90 to-hero/40" aria-hidden />
        <div className="container-x relative grid gap-10 py-16 sm:py-24 lg:grid-cols-[1.2fr_0.8fr] lg:py-28">
          <div className="animate-fadeUp">
            <span className="inline-block rounded-full bg-accent/20 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-accent">
              {t('hero.badge')}
            </span>
            <h1 className="mt-5 text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">{t('hero.title')}</h1>
            <p className="mt-5 max-w-xl text-lg text-[#FFF8EE]/85">{t('hero.desc')}</p>

            <form
              onSubmit={onSearch}
              role="search"
              className="mt-8 flex max-w-2xl flex-col gap-2 rounded-3xl bg-white p-2 text-[#242424] shadow-2xl sm:flex-row sm:items-center sm:rounded-full"
            >
              <label className="relative flex-1">
                <span className="sr-only">{t('hero.searchPlaceholder')}</span>
                <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#777]" aria-hidden />
                <input
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder={t('hero.searchPlaceholder')}
                  className="w-full rounded-full bg-transparent py-3 pl-11 pr-3 text-sm placeholder:text-[#888] focus:outline-none"
                />
              </label>
              <label className="relative sm:w-44">
                <span className="sr-only">{t('hero.location')}</span>
                <MapPin className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#174D38]" aria-hidden />
                <select
                  value={city}
                  onChange={(e) => setCity(e.target.value as typeof city)}
                  className="w-full appearance-none rounded-full border-t border-[#eee] bg-transparent py-3 pl-11 pr-3 text-sm font-semibold focus:outline-none sm:border-l sm:border-t-0"
                >
                  {CITY_IDS.map((c) => (
                    <option key={c} value={c}>
                      {t(`cities.${c}`)}
                    </option>
                  ))}
                </select>
              </label>
              <button type="submit" className="btn-accent !py-3">
                {t('hero.explore')} <ArrowRight className="h-4 w-4" aria-hidden />
              </button>
            </form>
          </div>

          <div className="hidden items-center justify-center lg:flex" aria-hidden>
            <div className="relative">
              <div className="absolute -inset-4 rounded-[2.5rem] bg-accent/25 blur-2xl" />
              <Img
                srcs={['/images/hero-plate.jpg', 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=70']}
                alt=""
                emoji="🍚"
                eager
                className="relative h-80 w-80 rounded-[2.5rem] border-4 border-white/20 shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="section">
        <div className="container-x">
          <SectionHeading title={t('home.categoriesTitle')} sub={t('home.categoriesSub')} />
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {CATS.map((c) => (
              <Link
                key={c.id}
                to={`/restaurants?cuisine=${c.id}`}
                className="card card-hover flex flex-col items-center gap-2 p-5 text-center"
              >
                <span className="text-4xl" aria-hidden>
                  {c.emoji}
                </span>
                <span className="text-sm font-bold">{t(`cuisines.${c.id}`)}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* POPULAR */}
      <section className="pb-4">
        <div className="container-x">
          <SectionHeading
            title={t('home.popularTitle')}
            sub={`${t('home.popularSub')} — ${t(`cities.${city}`)}`}
            action={
              <Link to="/restaurants" className="btn-ghost">
                {t('common.viewAll')} <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            }
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {popular.map((r) => (
              <RestaurantCard key={r.id} r={r} />
            ))}
          </div>
        </div>
      </section>

      {/* BEST SELLERS */}
      <section className="section">
        <div className="container-x">
          <SectionHeading title={t('home.bestTitle')} sub={t('home.bestSub')} />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {best.map(({ r, m }) => {
              const d = dishById(m.dishId);
              if (!d) return null;
              return (
                <Link key={`${r.id}-${d.id}`} to={`/restaurants/${r.id}`} className="card card-hover flex gap-4 p-3">
                  <Img srcs={dishImages(d)} emoji={d.emoji} alt={d.name} className="h-24 w-24 shrink-0 rounded-xl text-4xl" />
                  <div className="min-w-0 self-center">
                    <p className="font-bold">{d.name}</p>
                    <p className="truncate text-sm text-muted">{r.name}</p>
                    <p className="mt-1 text-sm font-bold text-brand">
                      {formatPrice(m.price)} {t('common.currency')}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* FEATURED */}
      <section className="bg-surface/60 py-14 sm:py-20">
        <div className="container-x">
          <SectionHeading title={t('home.featuredTitle')} sub={t('home.featuredSub')} />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((r) => (
              <RestaurantCard key={r.id} r={r} />
            ))}
          </div>
        </div>
      </section>

      {/* HOW */}
      <section className="section">
        <div className="container-x">
          <SectionHeading title={t('home.howTitle')} sub={t('home.howSub')} />
          <HowSteps />
        </div>
      </section>

      {/* BENEFITS */}
      <section className="pb-14 sm:pb-20">
        <div className="container-x grid gap-6 md:grid-cols-2">
          <div className="card p-7">
            <h2 className="mb-5 text-2xl font-bold">{t('home.custTitle')}</h2>
            <CheckList items={strings('home.cust')} />
          </div>
          <div className="card border-brand/30 bg-brand/5 p-7">
            <h2 className="mb-5 text-2xl font-bold">{t('home.ownersTitle')}</h2>
            <CheckList items={strings('home.owners')} />
          </div>
        </div>
      </section>

      {/* PARTNER CTA */}
      <section className="pb-14 sm:pb-20">
        <div className="container-x">
          <div className="relative overflow-hidden rounded-3xl bg-hero px-7 py-12 text-[#FFF8EE] sm:px-14">
            <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-accent/20 blur-3xl" aria-hidden />
            <h2 className="relative max-w-2xl text-3xl font-bold sm:text-4xl">{t('home.partnerTitle')}</h2>
            <p className="relative mt-3 max-w-2xl text-[#FFF8EE]/80">{t('home.partnerText')}</p>
            <Link to="/partner" className="btn-accent relative mt-7">
              {t('home.partnerCta')} <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="pb-14 sm:pb-20">
        <div className="container-x">
          <SectionHeading title={t('home.contactTitle')} sub={t('home.contactSub')} />
          <div className="grid gap-4 sm:grid-cols-3">
            <a href={`mailto:${config.contactEmail}`} className="card card-hover flex items-center gap-3 p-5">
              <Mail className="h-5 w-5 text-brand" aria-hidden /> <span className="break-all text-sm font-semibold">{config.contactEmail}</span>
            </a>
            <a href={`tel:${config.contactPhone.replace(/\s/g, '')}`} className="card card-hover flex items-center gap-3 p-5">
              <Phone className="h-5 w-5 text-brand" aria-hidden /> <span className="text-sm font-semibold">{config.contactPhone}</span>
            </a>
            <div className="card flex items-center gap-3 p-5">
              <MapPin className="h-5 w-5 text-brand" aria-hidden /> <span className="text-sm font-semibold">{config.contactAddress}</span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
