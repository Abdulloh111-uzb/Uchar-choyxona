import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Search } from 'lucide-react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import type { Restaurant } from '../data/types';
import { CITIES } from '../data/restaurants';
import { config } from '../config';
import { useCity } from '../context/CityContext';
import { isOpenNow } from '../lib/utils';

/**
 * Interactive map.
 *  - With VITE_GOOGLE_MAPS_API_KEY set: Google Maps JavaScript API.
 *  - Otherwise: Leaflet + OpenStreetMap tiles (no key required).
 * Markers are clickable and show restaurant information with a link to its page.
 */

interface Props {
  restaurants: Restaurant[];
  height?: string;
  single?: boolean;
}

interface Adapter {
  setMarkers: (rs: Restaurant[]) => void;
  focus: (lat: number, lng: number, zoom?: number) => void;
  destroy: () => void;
}

// Minimal typing for the Google Maps globals we touch.
/* eslint-disable @typescript-eslint/no-explicit-any */
declare global {
  interface Window {
    google?: any;
  }
}

function loadGoogle(key: string): Promise<any> {
  if (window.google?.maps) return Promise.resolve(window.google);
  return new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(key)}&v=weekly`;
    s.async = true;
    s.onload = () => (window.google?.maps ? resolve(window.google) : reject(new Error('maps')));
    s.onerror = () => reject(new Error('maps'));
    document.head.appendChild(s);
  });
}

function popupNode(
  r: Restaurant,
  labels: { open: string; closed: string; cta: string; cuisine: string },
  onOpen: (id: string) => void,
): HTMLElement {
  const el = document.createElement('div');
  el.style.cssText = 'font-family:Manrope,system-ui,sans-serif;min-width:170px;color:#242424';
  const title = document.createElement('strong');
  title.textContent = r.name;
  title.style.cssText = 'display:block;font-size:14px;margin-bottom:2px';
  const meta = document.createElement('div');
  meta.textContent = `${labels.cuisine} · ★ ${r.rating.toFixed(1)} · ${isOpenNow(r) ? labels.open : labels.closed}`;
  meta.style.cssText = 'font-size:12px;color:#555;margin-bottom:6px';
  const a = document.createElement('a');
  a.href = `/restaurants/${r.id}`;
  a.textContent = labels.cta;
  a.style.cssText = 'font-size:12px;font-weight:700;color:#174D38;text-decoration:underline';
  a.addEventListener('click', (e) => {
    e.preventDefault();
    onOpen(r.id);
  });
  el.append(title, meta, a);
  return el;
}

function leafletAdapter(
  node: HTMLElement,
  center: { lat: number; lng: number },
  build: (r: Restaurant) => HTMLElement,
): Adapter {
  const map = L.map(node, { scrollWheelZoom: false }).setView([center.lat, center.lng], 13);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
  }).addTo(map);
  const layer = L.layerGroup().addTo(map);
  const icon = L.divIcon({
    className: 'uc-pin',
    html: '<div style="width:32px;height:32px;border-radius:50% 50% 50% 0;background:#F29A38;border:3px solid #174D38;transform:rotate(-45deg);box-shadow:0 3px 8px rgba(0,0,0,.35)"></div>',
    iconSize: [32, 32],
    iconAnchor: [16, 32],
    popupAnchor: [0, -30],
  });
  return {
    setMarkers(rs) {
      layer.clearLayers();
      rs.forEach((r) => {
        L.marker([r.lat, r.lng], { icon, title: r.name }).bindPopup(build(r)).addTo(layer);
      });
    },
    focus(lat, lng, zoom = 14) {
      map.setView([lat, lng], zoom);
    },
    destroy() {
      map.remove();
    },
  };
}

async function googleAdapter(
  node: HTMLElement,
  center: { lat: number; lng: number },
  build: (r: Restaurant) => HTMLElement,
): Promise<Adapter> {
  const google = await loadGoogle(config.googleMapsKey);
  const map = new google.maps.Map(node, {
    center,
    zoom: 13,
    mapTypeControl: false,
    streetViewControl: false,
    fullscreenControl: true,
  });
  const info = new google.maps.InfoWindow();
  let markers: any[] = [];
  return {
    setMarkers(rs) {
      markers.forEach((m) => m.setMap(null));
      markers = rs.map((r) => {
        const m = new google.maps.Marker({ position: { lat: r.lat, lng: r.lng }, map, title: r.name });
        m.addListener('click', () => {
          info.setContent(build(r));
          info.open({ map, anchor: m });
        });
        return m;
      });
    },
    focus(lat, lng, zoom = 14) {
      map.setCenter({ lat, lng });
      map.setZoom(zoom);
    },
    destroy() {
      markers.forEach((m) => m.setMap(null));
    },
  };
}

export default function MapView({ restaurants, height = '480px', single = false }: Props) {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { city } = useCity();
  const nodeRef = useRef<HTMLDivElement>(null);
  const adapterRef = useRef<Adapter | null>(null);
  const [failed, setFailed] = useState(false);
  const [ready, setReady] = useState(false);
  const [query, setQuery] = useState('');
  const [notFound, setNotFound] = useState(false);

  const center = useMemo(
    () => (single && restaurants[0] ? { lat: restaurants[0].lat, lng: restaurants[0].lng } : CITIES[city]),
    [single, restaurants, city],
  );

  const labels = useMemo(
    () => ({
      open: t('common.open'),
      closed: t('common.closed'),
      cta: t('restaurants.openDetails'),
      cuisine: '',
    }),
    [t],
  );

  const build = (r: Restaurant) =>
    popupNode(
      r,
      { ...labels, cuisine: r.cuisine.map((c) => t(`cuisines.${c}`)).join(', ') },
      (id) => navigate(`/restaurants/${id}`),
    );

  // Create the map once.
  useEffect(() => {
    const node = nodeRef.current;
    if (!node) return;
    let cancelled = false;
    (async () => {
      try {
        const adapter = config.googleMapsKey
          ? await googleAdapter(node, center, build)
          : leafletAdapter(node, center, build);
        if (cancelled) {
          adapter.destroy();
          return;
        }
        adapterRef.current = adapter;
        setReady(true);
      } catch {
        if (!cancelled) setFailed(true);
      }
    })();
    return () => {
      cancelled = true;
      adapterRef.current?.destroy();
      adapterRef.current = null;
      setReady(false);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Keep markers in sync with the list.
  useEffect(() => {
    if (!ready) return;
    adapterRef.current?.setMarkers(restaurants);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready, restaurants, t]);

  // Re-centre when the city changes.
  useEffect(() => {
    if (ready) adapterRef.current?.focus(center.lat, center.lng, single ? 15 : 13);
  }, [ready, center, single]);

  function search(e: React.FormEvent) {
    e.preventDefault();
    const q = query.trim().toLowerCase();
    if (!q) return;
    setNotFound(false);
    const r = restaurants.find((x) => x.name.toLowerCase().includes(q));
    if (r) return adapterRef.current?.focus(r.lat, r.lng, 16);
    const cityHit = (Object.keys(CITIES) as Array<keyof typeof CITIES>).find(
      (c) => c.includes(q) || t(`cities.${c}`).toLowerCase().includes(q),
    );
    if (cityHit) return adapterRef.current?.focus(CITIES[cityHit].lat, CITIES[cityHit].lng, 13);
    setNotFound(true);
  }

  return (
    <div>
      {!single && (
        <form onSubmit={search} className="mb-3 flex gap-2" role="search">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" aria-hidden />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t('restaurants.mapSearch')}
              aria-label={t('restaurants.mapSearch')}
              className="input pl-10"
            />
          </div>
          <button type="submit" className="btn-primary">
            {t('common.search')}
          </button>
        </form>
      )}
      {notFound && <p className="mb-2 text-sm text-muted">{t('restaurants.mapNotFound')}</p>}

      {failed ? (
        <div
          className="grid place-items-center rounded-2xl border border-line bg-surface p-6 text-center text-sm text-muted"
          style={{ height }}
        >
          {t('restaurants.mapError')}
        </div>
      ) : (
        <div
          ref={nodeRef}
          className="overflow-hidden rounded-2xl border border-line"
          style={{ height }}
          role="region"
          aria-label={t('restaurants.map')}
        />
      )}
      {!config.googleMapsKey && !single && (
        <p className="mt-2 text-xs text-muted">{t('restaurants.mapOsm')}</p>
      )}
    </div>
  );
}
