import { dishById } from './dishes';
import type { CityId, Cuisine, L, MenuEntry, Restaurant } from './types';

/**
 * ALL RESTAURANTS BELOW ARE FICTIONAL DEMONSTRATION LISTINGS.
 * Names, addresses, phone numbers, prices and ratings are sample data created for the MVP.
 */

export const CITIES: Record<CityId, { lat: number; lng: number }> = {
  samarkand: { lat: 39.6542, lng: 66.9597 },
  tashkent: { lat: 41.2995, lng: 69.2401 },
  bukhara: { lat: 39.7747, lng: 64.4286 },
};

const photo = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1400&q=70`;
const POOL = [
  'photo-1517248135467-4c7edcad34c4',
  'photo-1414235077428-338989a2e8c0',
  'photo-1555396273-367ea4eb4db5',
  'photo-1559339352-11d035aa65de',
  'photo-1552566626-52f8b828add9',
  'photo-1514933651103-005eec06c04b',
];

const CITY_NAME: Record<CityId, L> = {
  samarkand: { uz: 'Samarqand', ru: 'Самарканд', en: 'Samarkand' },
  tashkent: { uz: 'Toshkent', ru: 'Ташкент', en: 'Tashkent' },
  bukhara: { uz: 'Buxoro', ru: 'Бухара', en: 'Bukhara' },
};

const addr = (no: number, city: CityId): L => ({
  uz: `Namuna ko'chasi, ${no}-uy, ${CITY_NAME[city].uz}`,
  ru: `ул. Образцовая, ${no}, ${CITY_NAME[city].ru}`,
  en: `${no} Namuna Street, ${CITY_NAME[city].en}`,
});

interface Seed {
  id: string;
  name: string;
  city: CityId;
  cuisine: Cuisine[];
  description: L;
  dLat: number;
  dLng: number;
  no: number;
  rating: number;
  price: 1 | 2 | 3;
  open: string;
  close: string;
  deliveryFee: number;
  /** price multiplier applied to dish base prices */
  mult: number;
  dishes: string[];
  featured?: boolean;
  popular?: boolean;
}

const seeds: Seed[] = [
  {
    id: 'chinor-choyxonasi', name: 'Chinor Choyxonasi', city: 'samarkand', cuisine: ['teahouse', 'national'],
    description: {
      en: 'A relaxed tea house with shaded seating, fragrant plov and charcoal-grilled skewers.',
      ru: 'Уютная чайхана с тенистой террасой, ароматным пловом и шашлыком на углях.',
      uz: "Soyali o'tirish joylari, xushbo'y osh va ko'mirda pishirilgan shashlik taklif qiladigan qulay choyxona.",
    },
    dLat: 0.012, dLng: 0.008, no: 12, rating: 4.7, price: 2, open: '08:00', close: '23:00', deliveryFee: 12000, mult: 1,
    dishes: ['plov', 'shashlik', 'lagman', 'samsa', 'achichuk', 'non', 'tea', 'chakchak'], featured: true, popular: true,
  },
  {
    id: 'sharq-lagman-house', name: 'Sharq Lagman House', city: 'samarkand', cuisine: ['national'],
    description: {
      en: 'Fresh hand-pulled noodles, dumplings and soups cooked the way families make them at home.',
      ru: 'Свежая тянутая лапша, пельмени и супы, приготовленные как дома.',
      uz: "Oilaviy uslubda tayyorlanadigan yangi cho'zma lag'mon, mantilar va sho'rvalar.",
    },
    dLat: -0.01, dLng: 0.015, no: 27, rating: 4.5, price: 1, open: '10:00', close: '22:00', deliveryFee: 10000, mult: 0.95,
    dishes: ['lagman', 'manti', 'shurpa', 'chuchvara', 'achichuk', 'non', 'kompot'], popular: true,
  },
  {
    id: 'bibi-non-samsa', name: 'Bibi Non & Samsa', city: 'samarkand', cuisine: ['dessert'],
    description: {
      en: 'A neighbourhood bakery with tandoor bread, crisp samsa and honey sweets.',
      ru: 'Районная пекарня с хлебом из тандыра, хрустящей самсой и сладостями на мёде.',
      uz: "Tandir noni, qarsildoq somsa va asalli shirinliklar tayyorlanadigan mahalla novvoyxonasi.",
    },
    dLat: 0.005, dLng: -0.012, no: 5, rating: 4.6, price: 1, open: '07:00', close: '20:00', deliveryFee: 8000, mult: 1,
    dishes: ['samsa', 'non', 'chakchak', 'pakhlava', 'tea', 'coffee'],
  },
  {
    id: 'olov-grill', name: 'Olov Grill', city: 'samarkand', cuisine: ['grill'],
    description: {
      en: 'Open-fire grill house serving skewers, kebabs and fresh salads late into the evening.',
      ru: 'Гриль-хаус на открытом огне: шашлыки, кебабы и свежие салаты допоздна.',
      uz: "Ochiq olovda shashlik, kabob va yangi salatlar taklif qiladigan kechgacha ochiq gril uyi.",
    },
    dLat: -0.015, dLng: -0.006, no: 41, rating: 4.4, price: 2, open: '11:00', close: '00:00', deliveryFee: 15000, mult: 1.1,
    dishes: ['shashlik', 'kebab', 'plov', 'achichuk', 'non', 'tea', 'kompot'],
  },
  {
    id: 'mozaika-cafe', name: 'Mozaika Café', city: 'tashkent', cuisine: ['european', 'dessert'],
    description: {
      en: 'A bright modern café with pasta, pizza, fresh salads, coffee and desserts.',
      ru: 'Светлое современное кафе: паста, пицца, свежие салаты, кофе и десерты.',
      uz: "Pasta, pitsa, yangi salatlar, qahva va shirinliklar taklif qiladigan zamonaviy kafe.",
    },
    dLat: 0.01, dLng: 0.01, no: 8, rating: 4.6, price: 3, open: '09:00', close: '23:00', deliveryFee: 15000, mult: 1.15,
    dishes: ['pasta', 'pizza', 'caesar', 'coffee', 'cheesecake', 'kompot'], featured: true, popular: true,
  },
  {
    id: 'dasturxon-milliy', name: 'Dasturxon Milliy', city: 'tashkent', cuisine: ['national'],
    description: {
      en: 'Generous national dishes — plov, norin, dimlama and more — served in a warm, family setting.',
      ru: 'Щедрые национальные блюда — плов, нарын, димлама и другие — в тёплой семейной атмосфере.',
      uz: "Osh, norin, dimlama va boshqa to'kin milliy taomlar iliq oilaviy muhitda.",
    },
    dLat: -0.012, dLng: -0.01, no: 19, rating: 4.8, price: 2, open: '10:00', close: '23:00', deliveryFee: 14000, mult: 1.1,
    dishes: ['plov', 'norin', 'dimlama', 'shurpa', 'manti', 'samsa', 'non', 'tea'], featured: true, popular: true,
  },
  {
    id: 'burger-bozor', name: 'Burger Bozor', city: 'tashkent', cuisine: ['fastfood'],
    description: {
      en: 'Quick, tasty burgers and pizza for busy days and late nights.',
      ru: 'Быстрые и вкусные бургеры и пицца для занятых дней и поздних вечеров.',
      uz: "Band kunlar va kechki payt uchun tez va mazali burger hamda pitsa.",
    },
    dLat: 0.02, dLng: -0.015, no: 63, rating: 4.2, price: 1, open: '10:00', close: '02:00', deliveryFee: 12000, mult: 1,
    dishes: ['burger', 'pizza', 'caesar', 'coffee', 'cheesecake', 'kompot'],
  },
  {
    id: 'qozon-osh-markazi', name: 'Qozon Osh Markazi', city: 'tashkent', cuisine: ['national'],
    description: {
      en: 'A plov centre cooking in big cast-iron pots every morning until the pot is empty.',
      ru: 'Плов-центр: готовим в больших казанах каждое утро, пока казан не опустеет.',
      uz: "Har ertalab katta qozonlarda osh damlaydigan osh markazi — qozon bo'shaguncha.",
    },
    dLat: -0.02, dLng: 0.018, no: 3, rating: 4.7, price: 1, open: '07:00', close: '15:00', deliveryFee: 10000, mult: 0.95,
    dishes: ['plov', 'achichuk', 'non', 'samsa', 'tea', 'kompot'], popular: true,
  },
  {
    id: 'ark-choyxonasi', name: 'Ark Choyxonasi', city: 'bukhara', cuisine: ['teahouse', 'national'],
    description: {
      en: 'A courtyard tea house with plov, skewers and sweets, perfect after a day of sightseeing.',
      ru: 'Чайхана во дворике с пловом, шашлыком и сладостями — отдых после дня прогулок.',
      uz: "Hovlisida osh, shashlik va shirinliklar tayyorlanadigan choyxona — sayohatdan keyin ajoyib dam.",
    },
    dLat: 0.008, dLng: 0.006, no: 14, rating: 4.6, price: 2, open: '09:00', close: '22:00', deliveryFee: 12000, mult: 1.05,
    dishes: ['plov', 'shashlik', 'samsa', 'non', 'tea', 'pakhlava', 'chakchak'], featured: true, popular: true,
  },
  {
    id: 'bukhoro-dimlama', name: 'Bukhoro Dimlama', city: 'bukhara', cuisine: ['national'],
    description: {
      en: 'Slow-stewed dimlama, plov and soups made from seasonal ingredients.',
      ru: 'Медленно тушёная димлама, плов и супы из сезонных продуктов.',
      uz: "Mavsumiy masalliqlardan sekin dimlangan dimlama, osh va sho'rvalar.",
    },
    dLat: -0.01, dLng: -0.012, no: 22, rating: 4.4, price: 2, open: '10:00', close: '22:00', deliveryFee: 12000, mult: 1,
    dishes: ['dimlama', 'plov', 'shurpa', 'manti', 'achichuk', 'kompot'],
  },
  {
    id: 'shirin-uy', name: 'Shirin Uy', city: 'bukhara', cuisine: ['dessert'],
    description: {
      en: 'A sweet house with pakhlava, chak-chak, cheesecake and good coffee.',
      ru: 'Кондитерская с пахлавой, чак-чаком, чизкейком и хорошим кофе.',
      uz: "Pahlava, chak-chak, chizkeyk va yaxshi qahva taklif qiladigan shirinliklar uyi.",
    },
    dLat: 0.012, dLng: -0.008, no: 9, rating: 4.5, price: 1, open: '08:00', close: '21:00', deliveryFee: 8000, mult: 1,
    dishes: ['chakchak', 'pakhlava', 'cheesecake', 'tea', 'coffee', 'samsa'],
  },
];

const round1000 = (n: number) => Math.round(n / 1000) * 1000;

export const restaurants: Restaurant[] = seeds.map((s, i) => {
  const c = CITIES[s.city];
  const menu: MenuEntry[] = s.dishes.map((id, idx) => {
    const d = dishById(id);
    return { dishId: id, price: round1000((d?.basePrice ?? 20000) * s.mult), popular: idx < 2 };
  });
  return {
    id: s.id,
    name: s.name,
    city: s.city,
    cuisine: s.cuisine,
    description: s.description,
    address: addr(s.no, s.city),
    lat: c.lat + s.dLat,
    lng: c.lng + s.dLng,
    rating: s.rating,
    price: s.price,
    open: s.open,
    close: s.close,
    phone: `+998 90 000 ${String(10 + i).padStart(2, '0')} ${String(20 + i).padStart(2, '0')}`,
    email: `${s.id}@example.com`,
    deliveryFee: s.deliveryFee,
    featured: s.featured,
    popular: s.popular,
    cover: [`/images/restaurants/${s.id}/cover.jpg`, photo(POOL[i % POOL.length])],
    gallery: [1, 2, 3].map((n) => [
      `/images/restaurants/${s.id}/${n}.jpg`,
      photo(POOL[(i + n) % POOL.length]),
    ]),
    menu,
  };
});

export const restaurantById = (id: string | undefined): Restaurant | undefined =>
  restaurants.find((r) => r.id === id);
