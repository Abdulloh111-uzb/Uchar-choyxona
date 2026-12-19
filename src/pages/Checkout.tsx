import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { CheckCircle2, ShieldAlert } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { dishById, dishImages } from '../data/dishes';
import { restaurantById } from '../data/restaurants';
import { formatPrice, isPhone } from '../lib/utils';
import { PageHeader } from '../components/Bits';
import Field from '../components/Field';
import Img from '../components/Img';

type Errors = Partial<Record<'name' | 'phone' | 'address', string>>;

export default function Checkout() {
  const { t } = useTranslation();
  const cart = useCart();
  const { user } = useAuth();
  const [errors, setErrors] = useState<Errors>({});
  const [pay, setPay] = useState<'cash' | 'card'>('cash');
  const [order, setOrder] = useState<{ no: string; total: number } | null>(null);
  const restaurant = restaurantById(cart.restaurantId ?? undefined);
  const cur = t('common.currency');

  if (order) {
    return (
      <div className="container-x grid min-h-[60vh] place-items-center py-16 text-center">
        <div className="card max-w-md p-8">
          <CheckCircle2 className="mx-auto h-14 w-14 text-emerald-500" aria-hidden />
          <h1 className="mt-4 text-3xl font-bold">{t('checkout.successTitle')}</h1>
          <p className="mt-2 text-muted">{t('checkout.successText')}</p>
          <p className="mt-5 rounded-xl bg-page p-3 text-sm">
            <span className="text-muted">{t('checkout.orderNo')}:</span> <b>{order.no}</b>
            <br />
            <span className="text-muted">{t('cart.total')}:</span> <b>{formatPrice(order.total)} {cur}</b>
          </p>
          <Link to="/restaurants" className="btn-primary mt-6">{t('checkout.browse')}</Link>
        </div>
      </div>
    );
  }

  if (!cart.lines.length || !restaurant) {
    return (
      <div className="container-x grid min-h-[60vh] place-items-center py-16 text-center">
        <div>
          <p className="text-xl font-bold">{t('checkout.emptyCart')}</p>
          <Link to="/restaurants" className="btn-primary mt-5">{t('checkout.browse')}</Link>
        </div>
      </div>
    );
  }

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const name = String(f.get('name') ?? '').trim();
    const phone = String(f.get('phone') ?? '').trim();
    const address = String(f.get('address') ?? '').trim();
    const next: Errors = {};
    if (!name) next.name = t('common.required');
    if (!phone) next.phone = t('common.required');
    else if (!isPhone(phone)) next.phone = t('common.invalidPhone');
    if (!address) next.address = t('common.required');
    setErrors(next);
    if (Object.keys(next).length) return;

    // DEMO ONLY: nothing is sent anywhere and no payment is processed.
    const no = `DEMO-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
    setOrder({ no, total: cart.total });
    cart.clear();
  }

  return (
    <>
      <PageHeader title={t('checkout.title')} />
      <div className="container-x py-10">
        <p className="mb-8 flex items-start gap-3 rounded-2xl border-2 border-accent bg-accent/15 p-4 text-sm font-semibold">
          <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden /> {t('checkout.demoBanner')}
        </p>

        <div className="grid gap-8 lg:grid-cols-[1fr_24rem]">
          <form onSubmit={onSubmit} noValidate className="card space-y-4 p-6 sm:p-7">
            <h2 className="text-2xl font-bold">{t('checkout.details')}</h2>
            <Field label={t('checkout.name')} name="name" autoComplete="name" defaultValue={user?.name ?? ''} maxLength={100} error={errors.name} />
            <Field label={t('checkout.phone')} name="phone" type="tel" autoComplete="tel" placeholder="+998 90 000 00 00" error={errors.phone} />
            <Field label={t('checkout.address')} name="address" autoComplete="street-address" maxLength={200} error={errors.address} />
            <Field label={t('checkout.notes')} hint={t('common.optional')} name="notes" multiline maxLength={500} />

            <fieldset>
              <legend className="mb-2 text-sm font-semibold">{t('checkout.payment')}</legend>
              <div className="space-y-2">
                {(['cash', 'card'] as const).map((p) => (
                  <label key={p} className={`flex cursor-pointer items-center gap-3 rounded-xl border p-3 text-sm ${pay === p ? 'border-brand bg-brand/5' : 'border-line'}`}>
                    <input type="radio" name="pay" checked={pay === p} onChange={() => setPay(p)} className="accent-[#174D38]" />
                    {t(p === 'cash' ? 'checkout.payCash' : 'checkout.payCard')}
                  </label>
                ))}
              </div>
            </fieldset>

            <button type="submit" className="btn-accent w-full !py-3">{t('checkout.place')}</button>
          </form>

          <aside className="card h-fit space-y-4 p-6">
            <h2 className="text-xl font-bold">{t('checkout.summary')}</h2>
            <p className="text-sm text-muted">{restaurant.name}</p>
            <ul className="space-y-3">
              {cart.lines.map((l) => {
                const d = dishById(l.dishId);
                if (!d) return null;
                return (
                  <li key={l.dishId} className="flex items-center gap-3 text-sm">
                    <Img srcs={dishImages(d)} emoji={d.emoji} alt="" className="h-12 w-12 shrink-0 rounded-lg text-xl" />
                    <span className="min-w-0 flex-1 truncate">{l.qty} × {d.name}</span>
                    <b>{formatPrice(cart.priceOf(l.dishId) * l.qty)}</b>
                  </li>
                );
              })}
            </ul>
            <div className="space-y-1.5 border-t border-line pt-4 text-sm">
              <div className="flex justify-between text-muted"><span>{t('cart.subtotal')}</span><span>{formatPrice(cart.subtotal)} {cur}</span></div>
              <div className="flex justify-between text-muted"><span>{t('cart.delivery')}</span><span>{formatPrice(cart.deliveryFee)} {cur}</span></div>
              <div className="flex justify-between text-lg font-bold"><span>{t('cart.total')}</span><span>{formatPrice(cart.total)} {cur}</span></div>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}
