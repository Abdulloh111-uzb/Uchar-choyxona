import { Link } from 'react-router-dom';
import { Clock, MapPin, Star } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import type { Restaurant } from '../data/types';
import { CITIES } from '../data/restaurants';
import { haversineKm, isOpenNow } from '../lib/utils';
import Img from './Img';

export function PriceLevel({ level }: { level: 1 | 2 | 3 }) {
  return (
    <span className="font-semibold tracking-tight" aria-label={`${level}/3`}>
      {[1, 2, 3].map((n) => (
        <span key={n} className={n <= level ? 'text-ink' : 'text-muted/40'}>
          $
        </span>
      ))}
    </span>
  );
}

export function distanceKm(r: Restaurant): number {
  return haversineKm(CITIES[r.city], r);
}

export default function RestaurantCard({ r }: { r: Restaurant }) {
  const { t } = useTranslation();
  const open = isOpenNow(r);
  const km = distanceKm(r);

  return (
    <Link
      to={`/restaurants/${r.id}`}
      className="card card-hover group flex flex-col overflow-hidden"
      aria-label={r.name}
    >
      <div className="relative">
        <Img
          srcs={r.cover}
          alt={r.name}
          emoji="🍽️"
          className="h-44 w-full transition duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-x-0 top-0 flex items-start justify-between p-3">
          <span className="rounded-full bg-black/55 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur">
            {t('common.demoBadge')}
          </span>
          <span
            className={`rounded-full px-2.5 py-1 text-[11px] font-bold ${
              open ? 'bg-emerald-500 text-white' : 'bg-white/90 text-[#242424]'
            }`}
          >
            {open ? t('common.open') : t('common.closed')}
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-lg font-bold leading-snug">{r.name}</h3>
          <span
            className="flex shrink-0 items-center gap-1 rounded-full bg-accent/20 px-2 py-0.5 text-sm font-bold"
            title={t('common.ratingDemo')}
          >
            <Star className="h-3.5 w-3.5 fill-accent text-accent" aria-hidden />
            {r.rating.toFixed(1)}
          </span>
        </div>

        <p className="text-sm text-muted">{r.cuisine.map((c) => t(`cuisines.${c}`)).join(' · ')}</p>

        <div className="mt-auto flex items-center justify-between pt-2 text-sm text-muted">
          <span className="flex items-center gap-1" title={t('common.fromCentre')}>
            <MapPin className="h-4 w-4" aria-hidden /> ~{km.toFixed(1)} {t('common.km')}
          </span>
          <span className="flex items-center gap-1">
            <Clock className="h-4 w-4" aria-hidden /> {r.open}–{r.close === '00:00' ? '24:00' : r.close}
          </span>
          <PriceLevel level={r.price} />
        </div>
      </div>
    </Link>
  );
}
