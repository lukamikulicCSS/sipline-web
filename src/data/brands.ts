import type { Lang } from '../i18n/routes';

export type Product = {
  name: string;
  pack: string;
  ean?: string;
  img: string;
  cat?: Record<Lang, string>;
};

export type Brand = {
  slug: string;
  name: string;
  group?: string;
  accent: string;
  accent2?: string;
  tint: string;
  deep: string;      // tamna pozadina stack kartice
  glow: string;      // svjetlo iza proizvoda
  logo?: string;
  logoText?: string;
  hero: string[];
  video?: string;
  producer: Record<Lang, string>;
  origin: Record<Lang, string>;
  tagline: Record<Lang, string>;
  short: Record<Lang, string>;
  story: Record<Lang, string>;
  products: Product[];
  restricted?: boolean;
  needsApproval?: boolean;
};

const P = (n: number) => `/images/products/p${String(n).padStart(2, '0')}.webp`;

const wine = { hr: 'Vino', en: 'Wine' };
const spirit = { hr: 'Rakija i liker', en: 'Spirits and liqueurs' };

export const brands: Brand[] = [
  {
    slug: 'emporia',
    deep: '#3A0A14', glow: '#B7334A',
    name: 'Emporia',
    group: 'Carski vinogradi',
    accent: '#5B0F1F', tint: '#EBDDD6',
    logo: '/images/logos/emporia.png',
    hero: [P(17), P(15), P(4)],
    producer: { hr: 'Carski vinogradi, Mostar', en: 'Imperial Vineyards, Mostar' },
    origin: { hr: 'Hercegovina, BiH', en: 'Herzegovina, BiH' },
    tagline: { hr: 'Hercegovačka vinska baština u modernom ruhu.', en: 'Herzegovina’s wine heritage, in a modern guise.' },
    short: { hr: 'Žilavka i Blatina iz mostarskog vinogorja.', en: 'Žilavka and Blatina from the Mostar wine region.' },
    story: {
      hr: 'Emporia – Carski Vinogradi predstavljaju spoj bogate hercegovačke vinogradarske tradicije, vrhunske kvalitete i suvremenog pristupa proizvodnji vina. Smješteni u Mostaru, vinogradi njeguju autohtone hercegovačke sorte poput Žilavke i Blatine, stvarajući vina prepoznatljivog karaktera i autentičnog podrijetla. Inspirirani poviješću mostarskog vinogorja i tradicijom koja seže u vrijeme Austro-Ugarske Monarhije, Carski Vinogradi čuvaju vinsku baštinu Hercegovine i predstavljaju je u modernom ruhu.',
      en: 'Emporia – Imperial Vineyards bring together Herzegovina’s rich winegrowing tradition, premium quality and a contemporary approach to winemaking. Located in Mostar, the vineyards nurture native Herzegovinian varieties such as Žilavka and Blatina, creating wines of distinctive character and authentic origin. Inspired by the history of the Mostar wine region and a tradition dating back to the Austro-Hungarian Monarchy, Imperial Vineyards preserve Herzegovina’s wine heritage and present it in a modern guise.'
    },
    products: [
      { name: 'Emporia Deep Red Cuvée', pack: '0,75 l · 6×1', ean: '3873144000321', img: P(17), cat: wine },
      { name: 'Blatina Limited Edition', pack: '0,75 l · 6×1', ean: '3873144000116', img: P(15), cat: wine },
      { name: 'Žilavka Limited Edition', pack: '0,75 l · 6×1', ean: '3873144000123', img: P(8), cat: wine },
      { name: 'Emporia Aria', pack: '0,75 l · 6×1', ean: '3873144000161', img: P(6), cat: wine },
      { name: 'Emporia White Selection', pack: '0,75 l · 6×1', ean: '3873144000130', img: P(7), cat: wine },
      { name: 'Emporia White Mist Cuvée', pack: '0,75 l · 6×1', ean: '3873144000475', img: P(9), cat: wine },
      { name: 'Emporia Rosé Saumon', pack: '0,75 l · 6×1', ean: '3873144000185', img: P(10), cat: wine },
      { name: 'Emporia Vranac', pack: '0,75 l · 6×1', ean: '3873144000284', img: P(16), cat: wine },
      { name: 'Emporia Sonata', pack: '0,75 l · 6×1', ean: '3873144000154', img: P(14), cat: wine },
      { name: 'Žilavka – kvalitetna', pack: '0,187 l · 0,75 l · 1 l', ean: '3873144000291', img: P(4), cat: wine },
      { name: 'Blatina – kvalitetna', pack: '0,187 l · 0,75 l · 1 l', ean: '3873144000307', img: P(12), cat: wine },
      { name: 'Emporia Cherry', pack: '0,7 l · 1×1', ean: '3873144000352', img: P(18), cat: spirit },
      { name: 'Loza Special', pack: '0,7 l · 1×1', ean: '3873144000444', img: P(19), cat: spirit },
      { name: 'Emporia Nar', pack: '0,7 l · 1×1', ean: '3873144000536', img: P(20), cat: spirit },
      { name: 'Emporia Fig (Smokva)', pack: '0,7 l · 1×1', ean: '3873144000543', img: P(21), cat: spirit },
      { name: 'Emporia Herb (Travarica)', pack: '0,7 l · 1×1', ean: '3873144000505', img: P(22), cat: spirit }
    ]
  },
  {
    slug: 'rio',
    deep: '#7E1A2E', glow: '#FF7A6B',
    name: 'Rio',
    group: 'McCarter',
    accent: '#C8364F', tint: '#F4DCDD',
    logo: '/images/logos/rio.png',
    hero: [P(38), P(30), P(45)],
    producer: { hr: 'McCarter', en: 'McCarter' },
    origin: { hr: 'Slovačka', en: 'Slovakia' },
    tagline: { hr: 'Voćno osvježenje za svaki dan.', en: 'Fruity refreshment for every day.' },
    short: { hr: 'Voćni sokovi, aloe vera i vitaminske vode.', en: 'Fruit juices, aloe vera and vitamin waters.' },
    story: {
      hr: 'RIO, brend tvrtke McCarter, donosi široku paletu osvježavajućih voćnih sokova i napitaka, osmišljenih za ljubitelje bogatih voćnih okusa. Spoj pažljivo odabranih sastojaka, raznovrsnih aroma i dugogodišnjeg iskustva u proizvodnji pića čini RIO prepoznatljivim izborom za svakodnevno osvježenje. Svojom ponudom RIO spaja kvalitetu, svježinu i uživanje u svakom gutljaju.',
      en: 'RIO, a McCarter brand, offers a wide range of refreshing fruit juices and drinks made for lovers of rich fruit flavours. Carefully selected ingredients, a variety of flavours and years of beverage-making experience make RIO a recognisable choice for everyday refreshment. RIO brings together quality, freshness and enjoyment in every sip.'
    },
    products: [
      { name: 'Rio Aloe Vera Original', pack: '0,4 l PET', ean: '8588009377696', img: P(30) },
      { name: 'Rio Aloe Vera Mango', pack: '0,4 l PET', ean: '8588009377719', img: P(31) },
      { name: 'Rio H2O Limun', pack: '0,4 l PET', ean: '8588008965009', img: P(38) },
      { name: 'Rio H2O Grapefruit', pack: '0,4 l PET', ean: '8588008965016', img: P(39) },
      { name: 'Rio H2O Crvena naranča – hibiskus', pack: '0,4 l PET', ean: '8588008965368', img: P(41) },
      { name: 'Rio Jasmin zeleni čaj', pack: '0,4 l PET', ean: '8588009911609', img: P(32) },
      { name: 'Rio Nata de Coco Liči', pack: '0,4 l PET', ean: '8588009377733', img: P(36) },
      { name: 'Rio Nata de Coco Mango', pack: '0,4 l PET', ean: '8588009377986', img: P(48) },
      { name: 'Rio Fruitmix', pack: '0,2 l · 24 pack TWA', ean: '8588009911548', img: P(45) },
      { name: 'Rio Multivitamin', pack: '0,2 l · 24 pack TWA', ean: '8588009911562', img: P(46) },
      { name: 'Rio Redmix', pack: '0,2 l · 24 pack TWA', ean: '8588009911586', img: P(47) },
      { name: 'Aloe Vera Original', pack: '0,5 l PET', ean: '8588009377573', img: P(28) },
      { name: 'Aloe Vera Jagoda', pack: '0,5 l PET', ean: '8588009377535', img: P(29) }
    ]
  },
  {
    slug: 'body-and-future',
    deep: '#173012', glow: '#7BC44E',
    name: 'Body&Future',
    group: 'McCarter',
    accent: '#4E9A2E', tint: '#E1EBD3',
    logo: '/images/logos/body-and-future.png',
    hero: [P(40), P(42), P(34)],
    producer: { hr: 'McCarter', en: 'McCarter' },
    origin: { hr: 'Slovačka', en: 'Slovakia' },
    tagline: { hr: 'Inovacija za zdraviji način života.', en: 'Innovation for a healthier lifestyle.' },
    short: { hr: 'Biljni i proteinski napici.', en: 'Plant-based and protein drinks.' },
    story: {
      hr: 'BODY&FUTURE je inovativni slovački brend u vlasništvu tvrtke McCarter, usmjeren na razvoj modernih biljnih i funkcionalnih napitaka. Njegova ponuda obuhvaća biljne alternative mlijeku, proteinske napitke i nutritivno bogate proizvode obogaćene pažljivo odabranim sastojcima. Kombinirajući prirodne sirovine, superhranu i suvremene proizvodne tehnologije, BODY&FUTURE donosi praktična i ukusna rješenja za sve koji žele uravnoteženiji i aktivniji način života.',
      en: 'BODY&FUTURE is an innovative Slovak brand owned by McCarter, focused on modern plant-based and functional drinks. Its range includes plant-based milk alternatives, protein drinks and nutrient-rich products enriched with carefully selected ingredients. Combining natural raw materials, superfoods and modern production technology, BODY&FUTURE offers practical, tasty choices for anyone who wants a more balanced and active lifestyle.'
    },
    products: [
      { name: 'Body&Future Oat Barista', pack: '1 l TPA', ean: '8588008231494', img: P(40) },
      { name: 'Body&Future Almond', pack: '1 l TPA', ean: '8588008231043', img: P(34) },
      { name: 'Body&Future Coconut', pack: '1 l TPA', ean: '8588008231067', img: P(35) },
      { name: 'Body&Future Cacao', pack: '1 l TPA', ean: '8588008231852', img: P(33) },
      { name: 'Body&Future Soya', pack: '1 l TPA', ean: '8588008231081', img: P(37) },
      { name: '100% Complete Food Choco', pack: '0,4 l PET', ean: '8588009911142', img: P(42) },
      { name: '100% Complete Food Vanilla', pack: '0,4 l PET', ean: '8588009911128', img: P(43) },
      { name: '100% Complete Food Blueberry', pack: '0,4 l PET', ean: '8588009911678', img: P(44) }
    ]
  },
  {
    slug: 'mindo',
    deep: '#2B1910', glow: '#E9A21B',
    name: 'Mindo',
    group: 'Ice Coffee To Go',
    accent: '#3B2418', accent2: '#E9A21B', tint: '#EFE0C6',
    logo: '/images/logos/mindo.png',
    hero: [P(51), P(49), P(55)],
    producer: { hr: 'Mindo', en: 'Mindo' },
    origin: { hr: 'Austrija', en: 'Austria' },
    tagline: { hr: 'Kvaliteta u svakom gutljaju.', en: 'Quality in every sip.' },
    short: { hr: 'Ledena kava od 100 % Arabice i alpskog mlijeka.', en: 'Iced coffee from 100% Arabica and Alpine milk.' },
    story: {
      hr: 'MINDO Coffee donosi spoj vrhunske kave, pažljivo odabranih sastojaka i austrijske kvalitete. Proizveden od 100 % Arabica kave i mlijeka iz austrijskih Alpa, MINDO nudi bogat okus i kremastu teksturu u kojoj možete uživati u svakom trenutku. Zahvaljujući raznovrsnim okusima i praktičnom pakiranju, idealan je izbor za sve ljubitelje ledene kave koji traže osvježenje i kvalitetu.',
      en: 'MINDO Coffee combines premium coffee, carefully selected ingredients and Austrian quality. Made from 100% Arabica coffee and milk from the Austrian Alps, MINDO offers a rich taste and creamy texture to enjoy at any moment. With a variety of flavours and practical packaging, it is the ideal choice for iced-coffee lovers looking for refreshment and quality.'
    },
    products: [
      { name: 'Mindo Cappuccino', pack: 'To-Go Cup 230 ml · 10/1', ean: '9004380227706', img: P(49) },
      { name: 'Mindo Latte Macchiato', pack: 'To-Go Cup 230 ml · 10/1', ean: '9004380227607', img: P(50) },
      { name: 'Mindo Espresso', pack: 'To-Go Cup 230 ml · 10/1', ean: '9004380227805', img: P(51) },
      { name: 'Mindo Vanilla', pack: 'To-Go Cup 230 ml · 10/1', ean: '9004380237101', img: P(52) },
      { name: 'Mindo Espresso Carton Can', pack: 'Carton Can 235 ml · 12/1', img: P(53) },
      { name: 'Mindo Cappuccino Carton Can', pack: 'Carton Can 235 ml · 12/1', img: P(54) },
      { name: 'Mindo Spanish Latte Carton Can', pack: 'Carton Can 235 ml · 12/1', img: P(55) },
      { name: 'Mindo Caramel Frappé Carton Can', pack: 'Carton Can 235 ml · 12/1', img: P(56) }
    ]
  },
  {
    slug: 'rodeo',
    deep: '#4A1A08', glow: '#FF6A1F',
    name: 'Rodeo',
    group: 'Energy drink',
    accent: '#D9531E', tint: '#F3DCCB',
    logoText: 'RODEO',
    hero: ['/images/products/rodeo-original.webp'],
    needsApproval: true,
    producer: { hr: '[potvrditi]', en: '[to confirm]' },
    origin: { hr: '[potvrditi]', en: '[to confirm]' },
    tagline: { hr: 'Energija kad je treba.', en: 'Energy when you need it.' },
    short: { hr: 'Energetsko piće u limenci od 250 ml.', en: 'Energy drink in a 250 ml can.' },
    story: {
      hr: 'Rodeo je energetsko piće u praktičnoj limenci od 250 ml, za brzu dozu energije tijekom dana. [Opis potvrditi s klijentom.]',
      en: 'Rodeo is an energy drink in a handy 250 ml can, for a quick boost during the day. [Description to be confirmed with the client.]'
    },
    products: [
      { name: 'Rodeo Original', pack: '250 ml limenka · 24/1', ean: '3879000076301', img: '/images/products/rodeo-original.webp' }
    ]
  },
  {
    slug: 'waka',
    deep: '#211C1A', glow: '#6E6460',
    name: 'Waka',
    group: '18+',
    accent: '#2A2522', tint: '#E6D9C6',
    logoText: 'WAKA',
    hero: [P(58)],
    restricted: true,
    needsApproval: true,
    producer: { hr: 'RELX (brend WAKA)', en: 'RELX (WAKA brand)' },
    origin: { hr: 'Kina', en: 'China' },
    tagline: { hr: 'Jednokratne e-cigarete. Samo za punoljetne.', en: 'Disposable e-cigarettes. Adults only.' },
    short: { hr: 'Jednokratne e-cigarete, 600 udaha.', en: 'Disposable e-cigarettes, 600 puffs.' },
    story: {
      hr: 'WAKA je brend jednokratnih e-cigareta tvrtke RELX. Partnerima je dostupan model od 600 udaha u šest okusa, u pakiranju 10/1. Proizvod sadrži nikotin i namijenjen je isključivo punoljetnim osobama.',
      en: 'WAKA is a disposable e-cigarette brand by RELX. Partners can order the 600-puff model in six flavours, packed 10/1. The product contains nicotine and is intended for adults only.'
    },
    products: [
      { name: 'Waka Pink Lemonade', pack: '600 puffs · 10/1', ean: '6942108409108', img: P(58) },
      { name: 'Waka Triple Mango', pack: '600 puffs · 10/1', ean: '6942108409085', img: P(59) },
      { name: 'Waka Watermelon Chill', pack: '600 puffs · 10/1', ean: '6942108409078', img: P(60) },
      { name: 'Waka Strawberry Burst', pack: '600 puffs · 10/1', ean: '6942108412870', img: P(61) },
      { name: 'Waka Blueberry Raspberry', pack: '600 puffs · 10/1', ean: '6942108412863', img: P(62) },
      // EAN u katalogu (6912108412931) ima neispravnu kontrolnu znamenku; 6942108412931 je ispravan i odgovara ostalim Waka kodovima — potvrditi s klijentom
      { name: 'Waka Fresh Peach', pack: '600 puffs · 10/1', ean: '6942108412931', img: P(63) }
    ]
  }
];

export const giftBoxes = [
  { name: 'Drvena kutija 1/1', img: P(23) },
  { name: 'Drvena kutija 1/1', img: P(24) },
  { name: 'Drvena kutija 2/1', img: P(25) },
  { name: 'Drvena kutija 3/1', img: P(26) },
  { name: 'Drvena kutija 5/1', img: P(27) }
];

export const getBrand = (slug: string) => brands.find((b) => b.slug === slug)!;
