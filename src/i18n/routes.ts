export type Lang = 'hr' | 'en';
export const LANGS: Lang[] = ['hr', 'en'];

export type RouteKey =
  | 'home' | 'brands' | 'brand' | 'about' | 'forBrands' | 'partner' | 'contact' | 'privacy';

const map: Record<Exclude<RouteKey, 'brand'>, Record<Lang, string>> = {
  home: { hr: '/hr/', en: '/en/' },
  brands: { hr: '/hr/brendovi/', en: '/en/brands/' },
  about: { hr: '/hr/o-nama/', en: '/en/about/' },
  forBrands: { hr: '/hr/za-brendove/', en: '/en/for-brands/' },
  partner: { hr: '/hr/postanite-partner/', en: '/en/become-a-partner/' },
  contact: { hr: '/hr/kontakt/', en: '/en/contact/' },
  privacy: { hr: '/hr/privatnost/', en: '/en/privacy/' }
};

export function path(key: RouteKey, lang: Lang, slug?: string): string {
  if (key === 'brand') return `${map.brands[lang]}${slug}/`;
  return map[key][lang];
}

export const other = (lang: Lang): Lang => (lang === 'hr' ? 'en' : 'hr');
