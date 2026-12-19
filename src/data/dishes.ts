import type { Dish } from './types';

const u = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=800&q=70`;

export const dishes: Dish[] = [
  {
    id: 'plov', name: 'Osh (Plov)', emoji: '🍚', section: 'mains', basePrice: 38000,
    desc: {
      en: "Slow-cooked rice with lamb, carrots and chickpeas — Uzbekistan's national dish.",
      ru: 'Рис, томлённый с бараниной, морковью и нутом — национальное блюдо Узбекистана.',
      uz: "Qo'y go'shti, sabzi va no'xat bilan damlangan guruch — O'zbekistonning milliy taomi.",
    },
  },
  {
    id: 'lagman', name: 'Lagman', emoji: '🍜', section: 'soups', basePrice: 32000,
    desc: {
      en: 'Hand-pulled noodles in a rich beef and vegetable sauce.',
      ru: 'Тянутая лапша в наваристом соусе из говядины и овощей.',
      uz: "Mol go'shti va sabzavotli quyuq sho'rvada cho'zma lag'mon.",
    },
  },
  {
    id: 'samsa', name: 'Samsa', emoji: '🥟', section: 'snacks', basePrice: 12000,
    desc: {
      en: 'Flaky baked pastry filled with spiced lamb and onion.',
      ru: 'Слоёная выпечка с пряной бараниной и луком.',
      uz: "Ziravorli qo'y go'shti va piyozli qatlamali pishiriq.",
    },
  },
  {
    id: 'manti', name: 'Manti', emoji: '🥟', section: 'mains', basePrice: 28000,
    desc: {
      en: 'Steamed dumplings with juicy minced meat and onion.',
      ru: 'Паровые пельмени с сочной мясной начинкой и луком.',
      uz: "Go'sht va piyozli bug'da pishirilgan mantilar.",
    },
  },
  {
    id: 'shashlik', name: 'Shashlik (lamb skewer)', emoji: '🍢', section: 'grill', basePrice: 25000,
    desc: {
      en: 'Charcoal-grilled lamb skewer served with onion and flatbread.',
      ru: 'Бараний шашлык на углях с луком и лепёшкой.',
      uz: "Ko'mirda pishirilgan qo'y go'shti shashlig'i, piyoz va non bilan.",
    },
  },
  {
    id: 'kebab', name: 'Lyulya kebab', emoji: '🍢', section: 'grill', basePrice: 24000,
    desc: {
      en: 'Minced lamb kebab grilled on a skewer.',
      ru: 'Люля-кебаб из рубленой баранины на мангале.',
      uz: "Qiyma qo'y go'shtidan mangalda pishirilgan lyulya-kabob.",
    },
  },
  {
    id: 'shurpa', name: 'Shurpa', emoji: '🍲', section: 'soups', basePrice: 35000,
    desc: {
      en: 'Hearty lamb and vegetable soup, a traditional comfort dish.',
      ru: 'Сытный суп из баранины и овощей — традиционное домашнее блюдо.',
      uz: "Qo'y go'shti va sabzavotli to'yimli sho'rva.",
    },
  },
  {
    id: 'norin', name: 'Norin', emoji: '🍝', section: 'mains', basePrice: 40000,
    desc: {
      en: 'Thin hand-cut noodles topped with sliced boiled meat and onion.',
      ru: 'Тонкая лапша ручной нарезки с варёным мясом и луком.',
      uz: "Qo'lda kesilgan yupqa lagan xamiri, qaynatilgan go'sht va piyoz bilan.",
    },
  },
  {
    id: 'dimlama', name: 'Dimlama', emoji: '🥘', section: 'mains', basePrice: 45000,
    desc: {
      en: 'Meat and seasonal vegetables slowly stewed in layers.',
      ru: 'Мясо и сезонные овощи, медленно тушённые слоями.',
      uz: "Go'sht va mavsumiy sabzavotlar qatlam-qatlam dimlab pishiriladi.",
    },
  },
  {
    id: 'chuchvara', name: 'Chuchvara', emoji: '🥟', section: 'soups', basePrice: 30000,
    desc: {
      en: 'Tiny dumplings served in a light broth.',
      ru: 'Маленькие пельмени в лёгком бульоне.',
      uz: "Yengil sho'rvada kichik chuchvaralar.",
    },
  },
  {
    id: 'achichuk', name: 'Achichuk salad', emoji: '🥗', section: 'snacks', basePrice: 12000,
    desc: {
      en: 'Fresh tomato, onion and herb salad.',
      ru: 'Свежий салат из помидоров, лука и зелени.',
      uz: "Pomidor, piyoz va ko'katlardan achchiq-chuchuk salat.",
    },
  },
  {
    id: 'non', name: 'Uzbek non (flatbread)', emoji: '🫓', section: 'snacks', basePrice: 6000,
    desc: {
      en: 'Tandoor-baked round bread, served warm.',
      ru: 'Лепёшка из тандыра, подаётся горячей.',
      uz: "Tandirda pishirilgan issiq non.",
    },
  },
  {
    id: 'tea', name: 'Green tea (choy)', emoji: '🍵', section: 'drinks', basePrice: 8000,
    desc: {
      en: 'A pot of freshly brewed green tea, served the traditional way.',
      ru: 'Чайник свежезаваренного зелёного чая по традиции.',
      uz: "An'anaviy tarzda damlangan yangi yashil choy.",
    },
  },
  {
    id: 'kompot', name: 'Compote', emoji: '🧃', section: 'drinks', basePrice: 10000,
    desc: {
      en: 'Homemade fruit compote, served chilled.',
      ru: 'Домашний фруктовый компот, подаётся охлаждённым.',
      uz: 'Uy sharoitida tayyorlangan sovuq mevali kompot.',
    },
  },
  {
    id: 'coffee', name: 'Cappuccino', emoji: '☕', section: 'drinks', basePrice: 20000,
    desc: {
      en: 'Fresh espresso with steamed milk foam.',
      ru: 'Свежий эспрессо с молочной пенкой.',
      uz: "Yangi espresso va sutli ko'pik.",
    },
  },
  {
    id: 'chakchak', name: 'Chak-chak', emoji: '🍯', section: 'desserts', basePrice: 18000,
    desc: {
      en: 'Crisp fried dough bites coated in honey.',
      ru: 'Хрустящие кусочки жареного теста в мёде.',
      uz: "Asalga bo'ktirilgan qarsildoq xamir bo'laklari.",
    },
  },
  {
    id: 'pakhlava', name: 'Pakhlava', emoji: '🍰', section: 'desserts', basePrice: 20000,
    desc: {
      en: 'Layered pastry with nuts and syrup.',
      ru: 'Слоёная выпечка с орехами и сиропом.',
      uz: "Yong'oq va sirop bilan qatlamli shirinlik.",
    },
  },
  {
    id: 'cheesecake', name: 'Cheesecake', emoji: '🍰', section: 'desserts', basePrice: 32000,
    desc: {
      en: 'Creamy baked cheesecake with a buttery base.',
      ru: 'Нежный запечённый чизкейк на песочной основе.',
      uz: "Yog'li asosdagi mayin pishirilgan chizkeyk.",
    },
  },
  {
    id: 'burger', name: 'Classic burger', emoji: '🍔', section: 'mains', basePrice: 45000,
    photo: u('photo-1568901346375-23c9450c58cd'),
    desc: {
      en: 'Juicy beef patty, cheese, fresh vegetables and house sauce.',
      ru: 'Сочная говяжья котлета, сыр, свежие овощи и фирменный соус.',
      uz: "Mazali mol go'shti kotleti, pishloq, yangi sabzavotlar va maxsus sous.",
    },
  },
  {
    id: 'pizza', name: 'Margherita pizza', emoji: '🍕', section: 'mains', basePrice: 70000,
    photo: u('photo-1565299624946-b28f40a0ae38'),
    desc: {
      en: 'Tomato, mozzarella and basil on a thin crust.',
      ru: 'Томаты, моцарелла и базилик на тонком тесте.',
      uz: "Yupqa xamirda pomidor, mozzarella va rayhon.",
    },
  },
  {
    id: 'pasta', name: 'Creamy pasta', emoji: '🍝', section: 'mains', basePrice: 55000,
    photo: u('photo-1621996346565-e3dbc646d9a9'),
    desc: {
      en: 'Pasta in a light cream sauce with herbs.',
      ru: 'Паста в нежном сливочном соусе с зеленью.',
      uz: "Ko'katlar qo'shilgan yengil qaymoqli sousdagi pasta.",
    },
  },
  {
    id: 'caesar', name: 'Caesar salad', emoji: '🥗', section: 'snacks', basePrice: 38000,
    photo: u('photo-1512621776951-a57141f2eefd'),
    desc: {
      en: 'Romaine, grilled chicken, parmesan and croutons.',
      ru: 'Романо, курица гриль, пармезан и гренки.',
      uz: "Romano, gril tovuq, parmezan va suxarilar.",
    },
  },
];

export const dishById = (id: string): Dish | undefined => dishes.find((d) => d.id === id);

export const dishImages = (d: Dish): string[] =>
  [`/images/dishes/${d.id}.jpg`, d.photo].filter((x): x is string => Boolean(x));
