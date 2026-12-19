import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { restaurantById } from '../data/restaurants';

export interface CartLine {
  dishId: string;
  qty: number;
}

interface CartState {
  restaurantId: string | null;
  lines: CartLine[];
}

interface CartCtx {
  restaurantId: string | null;
  lines: CartLine[];
  count: number;
  subtotal: number;
  deliveryFee: number;
  total: number;
  open: boolean;
  setOpen: (v: boolean) => void;
  /** Returns false when the cart holds another restaurant's items and the caller must confirm a switch. */
  add: (restaurantId: string, dishId: string, qty?: number) => boolean;
  forceAdd: (restaurantId: string, dishId: string, qty?: number) => void;
  setQty: (dishId: string, qty: number) => void;
  remove: (dishId: string) => void;
  clear: () => void;
  priceOf: (dishId: string) => number;
}

const Ctx = createContext<CartCtx | null>(null);
const KEY = 'uc_cart';
const EMPTY: CartState = { restaurantId: null, lines: [] };

function load(): CartState {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return EMPTY;
    const parsed = JSON.parse(raw) as CartState;
    if (!parsed || !Array.isArray(parsed.lines)) return EMPTY;
    // Drop anything that no longer exists in the catalogue.
    if (parsed.restaurantId && !restaurantById(parsed.restaurantId)) return EMPTY;
    return parsed;
  } catch {
    return EMPTY;
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<CartState>(load);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
    } catch {
      /* ignore */
    }
  }, [state]);

  const restaurant = restaurantById(state.restaurantId ?? undefined);

  const priceOf = useCallback(
    (dishId: string) => restaurant?.menu.find((m) => m.dishId === dishId)?.price ?? 0,
    [restaurant],
  );

  const forceAdd = useCallback((restaurantId: string, dishId: string, qty = 1) => {
    setState((s) => {
      const base = s.restaurantId === restaurantId ? s.lines : [];
      const existing = base.find((l) => l.dishId === dishId);
      const lines = existing
        ? base.map((l) => (l.dishId === dishId ? { ...l, qty: Math.min(99, l.qty + qty) } : l))
        : [...base, { dishId, qty: Math.min(99, qty) }];
      return { restaurantId, lines };
    });
  }, []);

  const add = useCallback(
    (restaurantId: string, dishId: string, qty = 1) => {
      if (state.restaurantId && state.restaurantId !== restaurantId && state.lines.length > 0) return false;
      forceAdd(restaurantId, dishId, qty);
      return true;
    },
    [state, forceAdd],
  );

  const setQty = useCallback((dishId: string, qty: number) => {
    setState((s) => {
      const lines = s.lines
        .map((l) => (l.dishId === dishId ? { ...l, qty: Math.min(99, qty) } : l))
        .filter((l) => l.qty > 0);
      return lines.length ? { ...s, lines } : EMPTY;
    });
  }, []);

  const remove = useCallback((dishId: string) => setQty(dishId, 0), [setQty]);
  const clear = useCallback(() => setState(EMPTY), []);

  const value = useMemo<CartCtx>(() => {
    const count = state.lines.reduce((n, l) => n + l.qty, 0);
    const subtotal = state.lines.reduce((n, l) => n + l.qty * priceOf(l.dishId), 0);
    const deliveryFee = state.lines.length ? (restaurant?.deliveryFee ?? 0) : 0;
    return {
      restaurantId: state.restaurantId,
      lines: state.lines,
      count,
      subtotal,
      deliveryFee,
      total: subtotal + deliveryFee,
      open,
      setOpen,
      add,
      forceAdd,
      setQty,
      remove,
      clear,
      priceOf,
    };
  }, [state, restaurant, open, add, forceAdd, setQty, remove, clear, priceOf]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useCart(): CartCtx {
  const v = useContext(Ctx);
  if (!v) throw new Error('useCart must be used inside CartProvider');
  return v;
}
