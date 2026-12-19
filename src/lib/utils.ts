import type { Restaurant } from '../data/types';

export const cn = (...parts: Array<string | false | null | undefined>): string =>
  parts.filter(Boolean).join(' ');

/** Great-circle distance in kilometres. */
export function haversineKm(a: { lat: number; lng: number }, b: { lat: number; lng: number }): number {
  const R = 6371;
  const rad = (d: number) => (d * Math.PI) / 180;
  const dLat = rad(b.lat - a.lat);
  const dLng = rad(b.lng - a.lng);
  const h =
    Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

const toMinutes = (hhmm: string): number => {
  const [h, m] = hhmm.split(':').map(Number);
  return (h % 24) * 60 + (m || 0);
};

/** Current minutes since midnight in Uzbekistan time, regardless of the visitor's own timezone. */
function nowMinutesTashkent(): number {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Tashkent',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).formatToParts(new Date());
  const h = Number(parts.find((p) => p.type === 'hour')?.value ?? 0) % 24;
  const m = Number(parts.find((p) => p.type === 'minute')?.value ?? 0);
  return h * 60 + m;
}

export function isOpenNow(r: Pick<Restaurant, 'open' | 'close'>): boolean {
  const now = nowMinutesTashkent();
  const o = toMinutes(r.open);
  const c = toMinutes(r.close);
  if (o === c) return true;
  return c > o ? now >= o && now < c : now >= o || now < c;
}

export function formatPrice(n: number): string {
  return new Intl.NumberFormat('ru-RU').format(n).replace(/\u00a0|\u202f/g, ' ');
}

export const isEmail = (v: string): boolean => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());
export const isPhone = (v: string): boolean => /^\+?[0-9\s()-]{7,18}$/.test(v.trim());
