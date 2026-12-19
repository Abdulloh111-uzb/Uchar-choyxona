import { lazy, Suspense, useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Clock, Info, Mail, MapPin, Minus, Phone, Plus, Star, X } from 'lucide-react';
import { restaurantById } from '../data/restaurants';
import { dishById, dishImages } from '../data/dishes';
import type { Dish, Section } from '../data/types';
import { useCart } from '../context/CartContext';
import { useL } from '../lib/useL';
import { formatPrice, isOpenNow } from '../lib/utils';
import Img from '../components/Img';
import { PriceLevel, distanceKm } from '../components/RestaurantCard';
import NotFound from './NotFound';

const MapView = lazy(() => import('../components/MapView'));
const ORDER: Section[] = ['mains', 'grill', 'soups', 'snacks', 'drinks', 'desserts'];

export default function RestaurantDetail() {
  const { id } = useParams();
  const r = restaurantById(id);
  const { t } = useTranslation();
  const l = useL();
  const cart = useCart();
  const [photo, setPhoto] = useState(0);
  const [section, setSection] = useState<Section | 'all'>('all');
  const [selected, setSelected] = useState<{ dish: Dish; price: number } | null>(null);
  const [qty, setQty] = useState(1);

  useEffect(() => {
    setPhoto(0);
    setSection('all');
  }, [id]);

  const items = useMemo(() => {
    if (!r) return [];
    return r.menu
      .map((m) => ({ ...m, dish: dishById(m.dishId) }))
      .filter((x): x is typeof x & { dish: Dish } => Boolean(x.dish));
  }, [r]);

  const sections = ORDER.filter((s) => items.some((i) => i.dish.section === s));

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setSelected(null);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [selected]);

  if (!r) return <NotFound />;

  const open = isOpenNow(r);
  const cur = t('common.currency');
  const gallery = [r.cover, ...r.gallery];

  function addToCart(dishId: string, n: number) {
    if (!r) return;
    if (!cart.add(r.id, dishId, n)) {
      if (window.confirm(t('cart.switchRestaurant'))) cart.forceAdd(r.id, dishId, n);
      else return;
    }
    setSelected(null);
    setQty(1);
    cart.setOpen(true);
  }

  return (
    <>
      {/* Cover */}
      <section className="relative">
        <Img srcs={r.cover} alt={r.name} eager className="h-64 w-full sm:h-80 lg:h-[26rem]" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />
        <div className="container-x absolute inset-x-0 bottom-0 pb-6 text-white sm:pb-8">
          <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
            <span className="rounded-full bg-black/50 px-3 py-1 backdrop-blur">{t('common.demoBadge')}</span>
            <span className={`rounded-full px-3 py-1 ${open ? 'bg-emerald-500' : 'bg-white/90 text-[#242424]'}`}>
              {open ? t('common.open') : t('common.closed')}
            </span>
          </div>
          <h1 className="mt-3 text-3xl font-bold sm:text-5xl">{r.name}</h1>
          <p className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-white/90">
            <span className="flex items-center gap-1 font-bold" title={t('common.ratingDemo')}>
              <Star className="h-4 w-4 fill-accent text-accent" aria-hidden /> {r.rating.toFixed(1)}
            </span>
            <span>{r.cuisine.map((c) => t(`cuisines.${c}`)).join(' · ')}</span>
            <span className="flex items-center gap-1"><MapPin className="h-4 w-4" aria-hidden /> ~{distanceKm(r).toFixed(1)} {t('common.km')}</span>
            <span className="[&_span]:!text-white"><PriceLevel level={r.price} /></span>
          </p>
        </div>
      </section>

      <div className="container-x grid gap-10 py-10 lg:grid-cols-[1fr_20rem]">
        <div className="min-w-0 space-y-12">
          {/* About */}
          <section>
            <h2 className="text-2xl font-bold">{t('detail.about')}</h2>
            <p className="mt-3 text-muted">{l(r.description)}</p>
            <p className="mt-4 flex items-start gap-2 rounded-xl border border-accent/40 bg-accent/10 p-3 text-sm">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden /> {t('detail.demoNotice')}
            </p>
          </section>

          {/* Gallery */}
          <section>
            <h2 className="mb-4 text-2xl font-bold">{t('detail.gallery')}</h2>
            <Img srcs={gallery[photo]} alt={`${r.name} — ${photo + 1}`} className="h-64 w-full rounded-2xl sm:h-96" />
            <div className="mt-3 grid grid-cols-4 gap-3">
              {gallery.map((g, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setPhoto(i)}
                  aria-label={`${t('detail.gallery')} ${i + 1}`}
                  aria-pressed={photo === i}
                  className={`overflow-hidden rounded-xl border-2 ${photo === i ? 'border-accent' : 'border-transparent'}`}
                >
                  <Img srcs={g} alt="" className="h-16 w-full sm:h-20" />
                </button>
              ))}
            </div>
          </section>

          {/* Menu */}
          <section>
            <h2 className="mb-4 text-2xl font-bold">{t('detail.menu')}</h2>
            <div className="mb-5 flex flex-wrap gap-2">
              <button type="button" onClick={() => setSection('all')} className={`chip ${section === 'all' ? 'chip-on' : ''}`}>
                {t('common.all')}
              </button>
              {sections.map((s) => (
                <button key={s} type="button" onClick={() => setSection(s)} className={`chip ${section === s ? 'chip-on' : ''}`}>
                  {t(`sections.${s}`)}
                </button>
              ))}
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {items
                .filter((i) => section === 'all' || i.dish.section === section)
                .map(({ dish, price, popular }) => (
                  <article key={dish.id} className="card card-hover flex overflow-hidden">
                    <button
                      type="button"
                      onClick={() => {
                        setSelected({ dish, price });
                        setQty(1);
                      }}
                      className="flex min-w-0 flex-1 text-left"
                      aria-label={dish.name}
                    >
                      <Img srcs={dishImages(dish)} emoji={dish.emoji} alt="" className="h-full min-h-28 w-28 shrink-0 text-4xl" />
                      <span className="flex min-w-0 flex-col gap-1 p-3">
                        <span className="font-bold leading-snug">{dish.name}</span>
                        {popular && (
                          <span className="w-fit rounded-full bg-accent/25 px-2 py-0.5 text-[11px] font-bold">{t('detail.popularDish')}</span>
                        )}
                        <span className="line-clamp-2 text-xs text-muted">{l(dish.desc)}</span>
                        <span className="mt-auto pt-1 text-sm font-bold text-brand">
                          {formatPrice(price)} {cur}
                        </span>
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => addToCart(dish.id, 1)}
                      aria-label={`${t('common.add')}: ${dish.name}`}
                      className="m-3 mt-auto grid h-9 w-9 shrink-0 place-items-center self-end rounded-full bg-accent text-[#242424] transition hover:brightness-105 active:scale-95"
                    >
                      <Plus className="h-5 w-5" />
                    </button>
                  </article>
                ))}
            </div>
          </section>

          {/* Map */}
          <section>
            <h2 className="mb-4 text-2xl font-bold">{t('detail.location')}</h2>
            <Suspense fallback={<div className="h-72 animate-pulse rounded-2xl bg-surface" />}>
              <MapView restaurants={[r]} height="320px" single />
            </Suspense>
          </section>
        </div>

        {/* Info sidebar */}
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="card space-y-4 p-6">
            <h2 className="text-xl font-bold">{t('detail.info')}</h2>
            <p className="flex gap-3 text-sm"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden /><span><b className="block">{t('detail.address')}</b>{l(r.address)}</span></p>
            <p className="flex gap-3 text-sm"><Clock className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden /><span><b className="block">{t('detail.hours')}</b>{r.open}–{r.close === '00:00' ? '24:00' : r.close}</span></p>
            <p className="flex gap-3 text-sm"><Phone className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden /><span><b className="block">{t('detail.phone')}</b>{r.phone}</span></p>
            <p className="flex gap-3 text-sm"><Mail className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden /><span className="min-w-0"><b className="block">{t('detail.email')}</b><span className="break-all">{r.email}</span></span></p>
            <p className="text-sm text-muted">{t('detail.delivery')}: {formatPrice(r.deliveryFee)} {cur}</p>
            <Link to="/restaurants" className="btn-ghost w-full">{t('common.back')}</Link>
          </div>
        </aside>
      </div>

      {/* Dish modal */}
      {selected && (
        <div className="fixed inset-0 z-50 grid place-items-end sm:place-items-center" role="dialog" aria-modal="true" aria-label={selected.dish.name}>
          <div className="absolute inset-0 bg-black/60" onClick={() => setSelected(null)} />
          <div className="relative w-full max-w-md animate-fadeUp overflow-hidden rounded-t-3xl bg-page sm:rounded-3xl">
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label={t('common.close')}
              className="absolute right-3 top-3 z-10 grid h-9 w-9 place-items-center rounded-full bg-black/55 text-white"
            >
              <X className="h-5 w-5" />
            </button>
            <Img srcs={dishImages(selected.dish)} emoji={selected.dish.emoji} alt={selected.dish.name} className="h-56 w-full text-7xl" />
            <div className="space-y-3 p-6">
              <h3 className="text-2xl font-bold">{selected.dish.name}</h3>
              <p className="text-sm text-muted">{l(selected.dish.desc)}</p>
              <p className="text-lg font-bold text-brand">{formatPrice(selected.price)} {cur}</p>
              <div className="flex items-center gap-4 pt-2">
                <div className="flex items-center gap-3 rounded-full border border-line bg-surface px-2 py-1">
                  <button type="button" onClick={() => setQty((n) => Math.max(1, n - 1))} aria-label="−" className="grid h-8 w-8 place-items-center rounded-full hover:bg-page"><Minus className="h-4 w-4" /></button>
                  <span className="w-5 text-center font-bold" aria-label={t('common.quantity')}>{qty}</span>
                  <button type="button" onClick={() => setQty((n) => Math.min(99, n + 1))} aria-label="+" className="grid h-8 w-8 place-items-center rounded-full hover:bg-page"><Plus className="h-4 w-4" /></button>
                </div>
                <button type="button" onClick={() => addToCart(selected.dish.id, qty)} className="btn-accent flex-1 !py-3">
                  {t('common.add')} · {formatPrice(selected.price * qty)}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
