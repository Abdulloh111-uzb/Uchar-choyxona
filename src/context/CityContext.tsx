import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { CityId } from '../data/types';

interface CityCtx {
  city: CityId;
  setCity: (c: CityId) => void;
}

const Ctx = createContext<CityCtx | null>(null);
export const CITY_IDS: CityId[] = ['samarkand', 'tashkent', 'bukhara'];

function initialCity(): CityId {
  try {
    const v = localStorage.getItem('uc_city');
    if (v && (CITY_IDS as string[]).includes(v)) return v as CityId;
  } catch {
    /* ignore */
  }
  return 'samarkand';
}

export function CityProvider({ children }: { children: ReactNode }) {
  const [city, setCity] = useState<CityId>(initialCity);
  useEffect(() => {
    try {
      localStorage.setItem('uc_city', city);
    } catch {
      /* ignore */
    }
  }, [city]);
  const value = useMemo(() => ({ city, setCity }), [city]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useCity(): CityCtx {
  const v = useContext(Ctx);
  if (!v) throw new Error('useCity must be used inside CityProvider');
  return v;
}
