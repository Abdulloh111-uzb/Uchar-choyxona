import { lazy, Suspense, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { List, Map as MapIcon, Search } from 'lucide-react';
import { restaurants } from '../data/restaurants';
import { dishById } from '../data/dishes';
import type { Cuisine } from '../data/types';
import { CITY_IDS, useCity } from '../context/CityContext';
import RestaurantCard, { distanceKm } from '../components/RestaurantCard';
import { PageHeader } from '../components/Bits';
import { isOpenNow } from '../lib/utils';

const MapView = lazy(() => import('../components/MapView'));
const CUISINES: Cuisine[] = ['national', 'teahouse', 'grill', 'fastfood', 'european', 'dessert'];

export default function Restaurants() {
  const { t } = useTranslation();
  const { city, setCity } = useCity();
  const [params, setParams] = useSearchParams();

  const q = params.get('q') ?? '';
  const cuisine = (params.get('cuisine') ?? '') as Cuisine | '';
  const [price, setPrice] = useState(0);
  const [minRating, setMinRating] = useState(0);
  const [openNow, setOpenNow] = useState(false);
  const [sort, setSort] = useState<'distance' | 'rating'>('distance');
  const [view, setView] = useState<'list' | 'map'>('list');

  function setParam(key: string, value: string) {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true });
  }

  const list = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return restaurants
      .filter((r) => r.city === city)
      .filter((r) => !cuisine || r.cuisine.includes(cuisine))
      .filter((r) => !price || r.price === price)
      .filter((r) => r.rating >= minRating)
      .filter((r) => !openNow || isOpenNow(r))
      .filter((r) => {
        if (!needle) return true;
        const hay = [
          r.name,
          ...r.cuisine.map((c) => t(`cuisines.${c}`)),
          ...r.menu.map((m) => dishById(m.dishId)?.name ?? ''),
        ]
          .join(' ')
          .toLowerCase();
        return hay.includes(needle);
      })
      .sort((a, b) => (sort === 'rating' ? b.rating - a.rating : distanceKm(a) - distanceKm(b)));
  }, [q, cuisine, price, minRating, openNow, sort, city, t]);

  const reset = () => {
    setParams({}, { replace: true });
    setPrice(0);
    setMinRating(0);
    setOpenNow(false);
  };

  return (
    <>
      <PageHeader title={t('restaurants.title')} sub={t('restaurants.subtitle')} />

      <div className="container-x py-8">
        {/* Search + city */}
        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" aria-hidden />
            <input
              type="search"
              value={q}
              onChange={(e) => setParam('q', e.target.value)}
              placeholder={t('restaurants.searchPlaceholder')}
              aria-label={t('restaurants.searchPlaceholder')}
              className="input pl-10"
            />
          </div>
          <select
            value={city}
            onChange={(e) => setCity(e.target.value as typeof city)}
            aria-label={t('hero.location')}
            className="input sm:w-48"
          >
            {CITY_IDS.map((c) => (
              <option key={c} value={c}>
                {t(`cities.${c}`)}
              </option>
            ))}
          </select>
        </div>

        {/* Cuisine chips */}
        <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label={t('restaurants.cuisine')}>
          <button type="button" onClick={() => setParam('cuisine', '')} className={`chip ${!cuisine ? 'chip-on' : ''}`}>
            {t('common.all')}
          </button>
          {CUISINES.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setParam('cuisine', cuisine === c ? '' : c)}
              aria-pressed={cuisine === c}
              className={`chip ${cuisine === c ? 'chip-on' : ''}`}
            >
              {t(`cuisines.${c}`)}
            </button>
          ))}
        </div>

        {/* Filters */}
        <div className="mt-4 flex flex-wrap items-center gap-3 text-sm">
          <select value={price} onChange={(e) => setPrice(Number(e.target.value))} aria-label={t('restaurants.price')} className="input !w-auto">
            <option value={0}>{t('restaurants.anyPrice')}</option>
            <option value={1}>$</option>
            <option value={2}>$$</option>
            <option value={3}>$$$</option>
          </select>
          <select value={minRating} onChange={(e) => setMinRating(Number(e.target.value))} aria-label={t('restaurants.minRating')} className="input !w-auto">
            <option value={0}>{t('restaurants.anyRating')}</option>
            <option value={4}>4.0+</option>
            <option value={4.5}>4.5+</option>
          </select>
          <select value={sort} onChange={(e) => setSort(e.target.value as 'distance' | 'rating')} aria-label={t('restaurants.sort')} className="input !w-auto">
            <option value="distance">{t('restaurants.sortDistance')}</option>
            <option value="rating">{t('restaurants.sortRating')}</option>
          </select>
          <label className="flex cursor-pointer items-center gap-2 font-semibold">
            <input type="checkbox" checked={openNow} onChange={(e) => setOpenNow(e.target.checked)} className="h-4 w-4 accent-[#174D38]" />
            {t('restaurants.openNow')}
          </label>
          <button type="button" onClick={reset} className="text-muted underline">
            {t('common.reset')}
          </button>

          <div className="ml-auto flex rounded-full border border-line bg-surface p-0.5" role="group">
            <button type="button" onClick={() => setView('list')} aria-pressed={view === 'list'} className={`flex items-center gap-1.5 rounded-full px-4 py-1.5 text-sm font-semibold ${view === 'list' ? 'bg-brand text-onbrand' : 'text-muted'}`}>
              <List className="h-4 w-4" aria-hidden /> {t('restaurants.list')}
            </button>
            <button type="button" onClick={() => setView('map')} aria-pressed={view === 'map'} className={`flex items-center gap-1.5 rounded-full px-4 py-1.5 text-sm font-semibold ${view === 'map' ? 'bg-brand text-onbrand' : 'text-muted'}`}>
              <MapIcon className="h-4 w-4" aria-hidden /> {t('restaurants.map')}
            </button>
          </div>
        </div>

        <p className="mt-6 text-sm font-semibold text-muted" aria-live="polite">
          {t('restaurants.results', { count: list.length })}
        </p>

        <div className="mt-4">
          {view === 'map' ? (
            <Suspense fallback={<div className="h-[480px] animate-pulse rounded-2xl bg-surface" />}>
              <MapView restaurants={list} />
            </Suspense>
          ) : list.length ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {list.map((r) => (
                <RestaurantCard key={r.id} r={r} />
              ))}
            </div>
          ) : (
            <div className="card p-10 text-center">
              <p className="font-semibold">{t('restaurants.none')}</p>
              <button type="button" onClick={reset} className="btn-primary mt-4">
                {t('common.reset')}
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
