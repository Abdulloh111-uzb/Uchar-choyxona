import type { Lang } from '../i18n';

export type L = Record<Lang, string>;
export type CityId = 'samarkand' | 'tashkent' | 'bukhara';
export type Cuisine = 'national' | 'grill' | 'fastfood' | 'european' | 'dessert' | 'teahouse';
export type Section = 'mains' | 'grill' | 'soups' | 'snacks' | 'drinks' | 'desserts';

export interface Dish {
  id: string;
  name: string;
  emoji: string;
  section: Section;
  basePrice: number;
  desc: L;
  /** Optional remote photo used when no local file exists in /public/images/dishes/<id>.jpg */
  photo?: string;
}

export interface MenuEntry {
  dishId: string;
  price: number;
  popular?: boolean;
}

export interface Restaurant {
  id: string;
  name: string;
  city: CityId;
  cuisine: Cuisine[];
  description: L;
  address: L;
  lat: number;
  lng: number;
  rating: number;
  price: 1 | 2 | 3;
  open: string;
  close: string;
  phone: string;
  email: string;
  deliveryFee: number;
  featured?: boolean;
  popular?: boolean;
  cover: string[];
  gallery: string[][];
  menu: MenuEntry[];
}
