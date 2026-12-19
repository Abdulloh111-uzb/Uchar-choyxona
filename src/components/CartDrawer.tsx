import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { dishById, dishImages } from '../data/dishes';
import { restaurantById } from '../data/restaurants';
import { formatPrice } from '../lib/utils';
import Img from './Img';

export default function CartDrawer() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const cart = useCart();
  const restaurant = restaurantById(cart.restaurantId ?? undefined);

  useEffect(() => {
    if (!cart.open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && cart.setOpen(false);
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cart.open]);

  if (!cart.open) return null;
  const cur = t('common.currency');

  return (
    <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label={t('cart.title')}>
      <div className="absolute inset-0 bg-black/50" onClick={() => cart.setOpen(false)} />
      <aside className="absolute right-0 top-0 flex h-full w-full max-w-md animate-slideIn flex-col bg-page shadow-2xl">
        <div className="flex items-center justify-between border-b border-line px-5 py-4">
          <h2 className="text-xl font-bold">{t('cart.title')}</h2>
          <button
            type="button"
            onClick={() => cart.setOpen(false)}
            aria-label={t('common.close')}
            className="grid h-9 w-9 place-items-center rounded-full hover:bg-surface"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {cart.lines.length === 0 ? (
          <div className="grid flex-1 place-items-center p-8 text-center">
            <div>
              <ShoppingBag className="mx-auto h-12 w-12 text-muted/50" aria-hidden />
              <p className="mt-4 text-lg font-bold">{t('cart.empty')}</p>
              <p className="mt-1 text-sm text-muted">{t('cart.emptyHint')}</p>
              <Link to="/restaurants" onClick={() => cart.setOpen(false)} className="btn-primary mt-6">
                {t('common.viewAll')}
              </Link>
            </div>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-5 py-4">
              {restaurant && (
                <p className="mb-4 text-sm text-muted">
                  {t('cart.from')}{' '}
                  <Link
                    to={`/restaurants/${restaurant.id}`}
                    onClick={() => cart.setOpen(false)}
                    className="font-bold text-brand underline"
                  >
                    {restaurant.name}
                  </Link>
                </p>
              )}
              <ul className="space-y-4">
                {cart.lines.map((l) => {
                  const d = dishById(l.dishId);
                  if (!d) return null;
                  const price = cart.priceOf(l.dishId);
                  return (
                    <li key={l.dishId} className="flex gap-3">
                      <Img srcs={dishImages(d)} emoji={d.emoji} alt={d.name} className="h-16 w-16 shrink-0 rounded-xl text-2xl" />
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-semibold">{d.name}</p>
                        <p className="text-sm text-muted">
                          {formatPrice(price)} {cur}
                        </p>
                        <div className="mt-1.5 flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => cart.setQty(l.dishId, l.qty - 1)}
                            aria-label={`− ${d.name}`}
                            className="grid h-7 w-7 place-items-center rounded-full border border-line bg-surface"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="w-6 text-center text-sm font-bold" aria-label={t('common.quantity')}>
                            {l.qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => cart.setQty(l.dishId, l.qty + 1)}
                            aria-label={`+ ${d.name}`}
                            className="grid h-7 w-7 place-items-center rounded-full border border-line bg-surface"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => cart.remove(l.dishId)}
                            aria-label={`${t('common.remove')} ${d.name}`}
                            className="ml-auto text-muted hover:text-red-600"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                      <p className="shrink-0 text-sm font-bold">
                        {formatPrice(price * l.qty)}
                      </p>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="space-y-2 border-t border-line px-5 py-4 text-sm">
              <div className="flex justify-between text-muted">
                <span>{t('cart.subtotal')}</span>
                <span>{formatPrice(cart.subtotal)} {cur}</span>
              </div>
              <div className="flex justify-between text-muted">
                <span>{t('cart.delivery')}</span>
                <span>{formatPrice(cart.deliveryFee)} {cur}</span>
              </div>
              <div className="flex justify-between text-lg font-bold">
                <span>{t('cart.total')}</span>
                <span>{formatPrice(cart.total)} {cur}</span>
              </div>
              <button
                type="button"
                className="btn-accent mt-3 w-full !py-3"
                onClick={() => {
                  cart.setOpen(false);
                  navigate('/checkout');
                }}
              >
                {t('cart.checkout')}
              </button>
              <button type="button" onClick={cart.clear} className="w-full pt-1 text-center text-xs text-muted underline">
                {t('cart.clear')}
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
