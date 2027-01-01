export type SectionId =
  | 'entrance'
  | 'wonderland'
  | 'letter'
  | 'cuteness'
  | 'gifts'
  | 'newyear'
  | 'finale';

export interface NavItem {
  id: SectionId;
  label: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'wonderland', label: 'Деревня' },
  { id: 'letter', label: 'Письмо' },
  { id: 'cuteness', label: 'Уют' },
  { id: 'gifts', label: 'Подарки' },
  { id: 'newyear', label: '2027' },
];

export const ALL_SECTIONS: { id: SectionId; label: string }[] = [
  { id: 'entrance', label: 'Вступление' },
  { id: 'wonderland', label: 'Зимняя деревня' },
  { id: 'letter', label: 'Письмо для Арины' },
  { id: 'cuteness', label: 'Мир нежности' },
  { id: 'gifts', label: 'Мастерская подарков' },
  { id: 'newyear', label: 'Новый 2027 год' },
  { id: 'finale', label: 'Финал' },
];

export interface VillageWonder {
  id: string;
  kind:
    | 'snowman'
    | 'star'
    | 'present'
    | 'penguin'
    | 'polarBear'
    | 'gingerbread'
    | 'lantern'
    | 'reindeer'
    | 'candyCane'
    | 'stocking'
    | 'tree';
  title: string;
  category: string;
  message: string;
  xPercent: number;
  yPercent: number;
}

export const VILLAGE_WONDERS: VillageWonder[] = [
  {
    id: 'snowman',
    kind: 'snowman',
    title: 'Снеговик в шарфе',
    category: 'Смешная записка',
    message:
      'Официальное зимнее правило №1: если съесть мандаринку с закрытыми глазами, калории автоматически превращаются в праздничное настроение!',
    xPercent: 25,
    yPercent: 72,
  },
  {
    id: 'star',
    kind: 'star',
    title: 'Северная звезда',
    category: 'Тёплое пожелание',
    message:
      'Пусть самая яркая звезда этого неба всегда тихо освещает твой путь и бережёт самые заветные мечты.',
    xPercent: 39,
    yPercent: 21,
  },
  {
    id: 'present',
    kind: 'present',
    title: 'Секретный подарок',
    category: 'Сюрприз',
    message:
      'Внутри этой коробки — запас уютных вечеров, любимого чая, тёплых пледов и неожиданных поводов засмеяться вслух.',
    xPercent: 60,
    yPercent: 65,
  },
  {
    id: 'penguin',
    kind: 'penguin',
    title: 'Пингвинёнок',
    category: 'Улыбка дня',
    message:
      'Маленький пингвин просил передать, что сегодня разрешено идти к мечтам маленькими шажками — главное, с удовольствием и в красивом шарфе.',
    xPercent: 45,
    yPercent: 80,
  },
  {
    id: 'polarBear',
    kind: 'polarBear',
    title: 'Белый мишка',
    category: 'Объятие',
    message:
      'Полярный мишка шлёт тебе огромное пушистое объятие, которое согреет даже в самый морозный зимний вечер.',
    xPercent: 77,
    yPercent: 75,
  },
  {
    id: 'gingerbread',
    kind: 'gingerbread',
    title: 'Пряничный домик',
    category: 'Сладкая сказка',
    message:
      'Пусть в твоём доме всегда пахнет корицей, ванилью, свежей хвоей и тем особенным уютом, из которого не хочется уходить.',
    xPercent: 18,
    yPercent: 58,
  },
  {
    id: 'lantern',
    kind: 'lantern',
    title: 'Золотой фонарь',
    category: 'Свет в окне',
    message:
      'Даже в самый долгий вечер где-то совсем рядом горит тёплый огонёк — напоминание о том, как ты дорога тем, кто тебя ценит.',
    xPercent: 34,
    yPercent: 59,
  },
  {
    id: 'reindeer',
    kind: 'reindeer',
    title: 'Северный олень',
    category: 'Добрые вести',
    message:
      'Олень уже спешит через заснеженные холмы, чтобы принести тебе в новом году только хорошие новости и лёгкие решения.',
    xPercent: 70,
    yPercent: 46,
  },
  {
    id: 'candyCane',
    kind: 'candyCane',
    title: 'Карамельная трость',
    category: 'Немного сладости',
    message:
      'Маленькая карамельная радость: пусть каждая неделя дарит тебе хотя бы одно крошечное, но очень приятное чудо.',
    xPercent: 84,
    yPercent: 60,
  },
];

export const LETTER_PARAGRAPHS: string[] = [
  'С наступившим Новым годом и Рождеством!',
  'Я просто хочу пожелать тебе чего-то по-настоящему прекрасного.',
  'Пусть впереди тебя ждёт множество счастливых моментов, неожиданных приятных сюрпризов и удивительных возможностей.',
  'Пусть даже самые обычные дни становятся особенными, рядом будут хорошие люди, а на душе всегда будет тепло и спокойно.',
  'Никогда не переставай улыбаться, мечтать, открывать для себя что-то новое и верить в маленькие чудеса.',
  'Я очень рад, что в моей жизни есть такой хороший друг, как ты.',
  'Пусть этот год принесёт тебе гораздо больше прекрасного, чем ты ожидаешь!',
];

export interface CutenessCard {
  id: string;
  illustration:
    | 'kitten'
    | 'rabbit'
    | 'penguin'
    | 'teddy'
    | 'fox'
    | 'star'
    | 'heart'
    | 'flower'
    | 'cloud'
    | 'gift';
  title: string;
  message: string;
  accent: string;
}

export const CUTENESS_CARDS: CutenessCard[] = [
  {
    id: 'kitten',
    illustration: 'kitten',
    title: 'Пушистый котёнок',
    message: 'Ты заслуживаешь самого прекрасного!',
    accent: '#F0C6D4',
  },
  {
    id: 'rabbit',
    illustration: 'rabbit',
    title: 'Снежный кролик',
    message: 'Пусть каждый день приносит повод улыбнуться!',
    accent: '#E8C98A',
  },
  {
    id: 'penguin',
    illustration: 'penguin',
    title: 'Малыш-пингвин',
    message: 'Пусть мечты находят дорогу к исполнению!',
    accent: '#BFD8F2',
  },
  {
    id: 'teddy',
    illustration: 'teddy',
    title: 'Плюшевый мишка',
    message: 'Побольше счастья, тепла и приятных неожиданностей!',
    accent: '#E8C98A',
  },
  {
    id: 'fox',
    illustration: 'fox',
    title: 'Спящий лисёнок',
    message: 'Ты замечательный человек!',
    accent: '#F0C6D4',
  },
  {
    id: 'flower',
    illustration: 'flower',
    title: 'Зимний цветок',
    message: 'Даже среди снега твоя доброта согревает всё вокруг.',
    accent: '#C7B8EA',
  },
  {
    id: 'star',
    illustration: 'star',
    title: 'Маленькая звезда',
    message: 'Пусть каждый вечер заканчивается спокойным и светлым настроением.',
    accent: '#E8C98A',
  },
  {
    id: 'heart',
    illustration: 'heart',
    title: 'Нежное сердце',
    message: 'Береги свою удивительную искренность и тёплую улыбку.',
    accent: '#F0C6D4',
  },
  {
    id: 'cloud',
    illustration: 'cloud',
    title: 'Лавандовое облако',
    message: 'Пусть мысли будут лёгкими, как первый декабрьский снег.',
    accent: '#C7B8EA',
  },
  {
    id: 'gift',
    illustration: 'gift',
    title: 'Крошечный подарок',
    message: 'Самые лучшие сюрпризы приходят тогда, когда их совсем не ждёшь.',
    accent: '#BFD8F2',
  },
];

export interface GiftItem {
  id: number;
  label: string;
  boxStyle: 'velvet-navy' | 'silk-blush' | 'frost-ice' | 'satin-lavender' | 'champagne-foil';
  ribbonLabel: string;
  title: string;
  message: string;
  imageUrl?: string;
  imageAlt?: string;
  customType?: 'teddy' | 'stars' | 'golden-heart';
  isSnowGlobe?: boolean;
}

export const GIFTS: GiftItem[] = [
  {
    id: 1,
    label: 'Подарок I',
    boxStyle: 'velvet-navy',
    ribbonLabel: 'Бархатный бант',
    title: 'Плюшевый мишка',
    message: 'Маленький мишка для больших улыбок!',
    customType: 'teddy',
  },
  {
    id: 2,
    label: 'Подарок II',
    boxStyle: 'silk-blush',
    ribbonLabel: 'Шёлковая лента',
    title: 'Букет зимних цветов',
    message: 'Пусть твоя жизнь расцветает самыми прекрасными моментами!',
    imageUrl: '/src/assets/images/gift_winter_bouquet_1798793898410.jpg',
    imageAlt: 'Букет белых зимних роз, нежно-розовых ранункулюсов, хлопка и лаванды в шёлковой ленте',
  },
  {
    id: 3,
    label: 'Подарок III',
    boxStyle: 'frost-ice',
    ribbonLabel: 'Ледяное кружево',
    title: 'Волшебный снежный шар',
    message: 'Пусть в твоём мире всегда живёт немного волшебства!',
    imageUrl: '/src/assets/images/gift_snow_globe_1798793899697.jpg',
    imageAlt: 'Хрустальный снежный шар с маленькой зимней деревней и золотыми фонариками',
    isSnowGlobe: true,
  },
  {
    id: 4,
    label: 'Подарок IV',
    boxStyle: 'satin-lavender',
    ribbonLabel: 'Лавандовый атлас',
    title: 'Шкатулка со звёздами',
    message: 'Пусть даже самые смелые мечты однажды станут реальностью!',
    customType: 'stars',
  },
  {
    id: 5,
    label: 'Подарок V',
    boxStyle: 'champagne-foil',
    ribbonLabel: 'Золотая печать',
    title: 'Золотое сердце',
    message: 'И самое главное — никогда не забывай, насколько ты замечательный человек!',
    customType: 'golden-heart',
  },
];

export interface Wish2027 {
  id: string;
  symbol: string;
  text: string;
  note: string;
}

export const WISHES_2027: Wish2027[] = [
  {
    id: 'happiness',
    symbol: '✨',
    text: 'Счастья.',
    note: 'Тихого и звонкого, большого и из маленьких деталей.',
  },
  {
    id: 'love',
    symbol: '🌸',
    text: 'Любви и доброты.',
    note: 'В каждом взгляде, слове и тёплой встрече.',
  },
  {
    id: 'dreams',
    symbol: '🎀',
    text: 'Исполнения желаний.',
    note: 'Пусть даже самые смелые мечты сбываются легко.',
  },
  {
    id: 'peace',
    symbol: '🌙',
    text: 'Спокойствия и гармонии.',
    note: 'Светлого равновесия в душе и уютной тишины вечерами.',
  },
  {
    id: 'opportunities',
    symbol: '⭐',
    text: 'Новых возможностей.',
    note: 'Дверей, за которыми ждут вдохновение и радость.',
  },
  {
    id: 'cute',
    symbol: '🧸',
    text: 'Множества милых моментов.',
    note: 'Которые захочется бережно сохранить в памяти.',
  },
  {
    id: 'adventures',
    symbol: '❄️',
    text: 'Волшебных приключений.',
    note: 'Ярких дорог, красивых мест и счастливых историй.',
  },
];

export const ASSETS = {
  entrance: '/src/assets/images/entrance_winter_scene_1798793898205.jpg',
  wonderland: '/src/assets/images/wonderland_village_1798793897963.jpg',
  cuteness: '/src/assets/images/cuteness_cozy_nursery_1798793900898.jpg',
  snowGlobe: '/src/assets/images/gift_snow_globe_1798793899697.jpg',
  bouquet: '/src/assets/images/gift_winter_bouquet_1798793898410.jpg',
  finale: '/src/assets/images/finale_cottage_night_1798793900339.jpg',
} as const;
