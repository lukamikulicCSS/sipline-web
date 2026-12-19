import type { Lang } from './routes';

const hr = {
  meta: {
    title: 'Sipline — Pravi brendovi. Pouzdana distribucija.',
    description: 'Sipline d.o.o. iz Širokog Brijega uvozi i distribuira premium brendove pića za trgovine i ugostitelje diljem Bosne i Hercegovine.'
  },
  nav: { brands: 'Brendovi', about: 'O nama', forBrands: 'Za brendove', contact: 'Kontakt', partner: 'Postanite partner', menu: 'Izbornik', close: 'Zatvori', allBrands: 'Svi brendovi' },
  common: {
    call: 'Nazovite', whatsapp: 'WhatsApp', email: 'E-mail', catalog: 'Preuzmi katalog', viewBrands: 'Pogledajte brendove',
    more: 'Saznajte više', view: 'Pogledaj', skip: 'Preskoči na sadržaj', importer: 'Uvoznik za BiH: SIPLINE d.o.o.',
    responsible: 'Alkohol konzumirajte odgovorno. Zabranjena prodaja alkohola i nikotinskih proizvoda osobama mlađim od 18 godina.',
    rights: 'Sva prava pridržana.', privacy: 'Privatnost', address: 'Adresa', scroll: 'Skrolaj', prev: 'Prethodni brend', next: 'Sljedeći brend'
  },
  age: {
    title: 'Imate li 18 ili više godina?',
    text: 'Stranica sadrži alkoholna pića i nikotinske proizvode.',
    yes: 'Da, imam', no: 'Ne',
    denied: 'Nažalost, ova stranica namijenjena je samo punoljetnim osobama.'
  },
  home: {
    heroTitle: 'Pravi brendovi.<br><em>Pouzdana distribucija.</em>',
    heroSub: 'Povezujemo premium brendove pića s trgovinama i ugostiteljima diljem Bosne i Hercegovine.',
    pour: ['Od vinograda…', '…do police.', 'Svaki brend s pažnjom.'],
    brandsLabel: 'Portfelj', brandsTitle: 'Naši <em>brendovi</em>',
    brandsSub: 'Šest brendova. Jedan pouzdan partner.',
    howLabel: 'Kako radimo', howTitle: 'Od odabira <em>do police</em>',
    steps: [
      { t: 'Odabir brendova', d: 'Biramo provjerene, premium proizvode.' },
      { t: 'Organizirana distribucija', d: 'Dostava i podrška diljem BiH.' },
      { t: 'Prisutnost na polici', d: 'Pomažemo da proizvod bude viđen i kupljen.' }
    ],
    numbers: [
      { n: '[X]', l: 'brendova' }, { n: '[X]+', l: 'proizvoda' }, { n: '[X]', l: 'partnera' }, { n: 'BiH', l: 'cijela zemlja' }
    ],
    fbTitle: 'Tražite distributera <em>za BiH?</em>', fbSub: 'Predstavite nam svoj brend.', fbCta: 'Za brendove',
    ctaTitle: 'Postanimo <em>partneri.</em>', ctaSub: 'Trgovina, kafić, restoran ili hotel? Javite se i dogovorimo ponudu.'
  },
  brand: {
    storyLabel: 'Priča', productsLabel: 'Asortiman', productsTitle: 'Izdvojeni <em>proizvodi</em>',
    code: 'Šifra za narudžbu', pack: 'Pakiranje', ctaTitle: 'Želite {brand} u svojoj ponudi?',
    ctaSub: 'Pošaljite upit, a komercijalist će vam se javiti s ponudom.', boxesTitle: 'Poklon <em>kutije</em>',
    boxesSub: 'Drvene kutije za jednu, dvije, tri ili pet boca. Idealno za poslovne poklone.',
    grapesTitle: 'Autohtone <em>sorte</em>', producer: 'Proizvođač', origin: 'Porijeklo',
    drag: 'Povucite', products: 'proizvoda'
  },
  waka: {
    title: 'Upozorenje',
    text: 'Ovaj proizvod sadrži nikotin koji izaziva jaku ovisnost. Nije namijenjen osobama mlađim od 18 godina.',
    confirm: 'Imam 18+ i razumijem', back: 'Natrag na brendove'
  },
  about: {
    label: 'O nama', title: 'Distribucija koja se <em>temelji na povjerenju.</em>',
    p1: 'Sipline je distributerska tvrtka sa sjedištem u Širokom Brijegu. Povezujemo premium brendove s tržištem Bosne i Hercegovine.',
    p2: 'Svakom brendu pristupamo s jasnim ciljem: dobra dostupnost, kvalitetna prezentacija i pouzdana podrška na tržištu. Partnerima pružamo organiziranu distribuciju i predanost u svakom koraku, od predstavljanja proizvoda do njegove dostupnosti krajnjim kupcima.',
    valuesLabel: 'Vrijednosti', values: ['Povjerenje', 'Odgovornost', 'Zajednički rast'],
    mapLabel: 'Pokrivenost', mapTitle: 'Iz Širokog Brijega <em>za cijelu BiH.</em>'
  },
  forBrands: {
    label: 'Za proizvođače', title: 'Vaš brend. <em>Naše tržište.</em>',
    sub: 'Tražite pouzdanog distributera za Bosnu i Hercegovinu? Predstavite nam svoj proizvod.',
    offerTitle: 'Što nudimo',
    offer: [
      { t: 'Pokrivenost tržišta', d: 'Trgovine i HoReCa diljem BiH.' },
      { t: 'Organizirana logistika', d: 'Uvoz, skladištenje i dostava.' },
      { t: 'Prezentacija na polici', d: 'Brend vidljiv tamo gdje se kupuje.' },
      { t: 'Podrška u prodaji', d: 'Teren, komunikacija i praćenje.' }
    ],
    processTitle: 'Kako počinje suradnja',
    process: ['Upit', 'Upoznavanje', 'Plan za tržište', 'Prva isporuka'],
    formTitle: 'Predstavite <em>svoj brend</em>'
  },
  partner: {
    label: 'Postanite partner', title: 'Uvrstite naše brendove <em>u svoju ponudu.</em>',
    sub: 'Ispunite kratki obrazac. Komercijalist će vam se javiti s ponudom.',
    or: 'Radije razgovarate odmah?'
  },
  contact: { label: 'Kontakt', title: 'Razgovarajmo.', hours: 'Radno vrijeme', hoursVal: 'Pon–Pet 08:00–16:00 [potvrditi]', map: 'Prikaži kartu', mapNote: 'Karta se učitava s Google Maps tek nakon klika.' },
  form: {
    company: 'Naziv objekta / tvrtke', type: 'Tip objekta', types: ['Trgovina', 'Kafić / bar', 'Restoran', 'Hotel', 'Benzinska postaja', 'Veleprodaja', 'Ostalo'],
    city: 'Grad', person: 'Kontakt osoba', phone: 'Telefon', email: 'E-mail', brands: 'Brendovi koji vas zanimaju', message: 'Poruka (neobavezno)',
    country: 'Država', category: 'Kategorija proizvoda', web: 'Web stranica', brandName: 'Naziv brenda / tvrtke',
    consent: 'Slažem se s obradom podataka u svrhu odgovora na upit.', send: 'Pošalji upit', sending: 'Šaljem…',
    required: 'Obavezno polje', invalidEmail: 'Unesite ispravnu e-mail adresu', consentReq: 'Potrebna je privola',
    okTitle: 'Hvala!', okText: 'Upit je zaprimljen. Javit ćemo vam se unutar 1 radnog dana.',
    fail: 'Slanje trenutno nije uspjelo. Nazovite nas na +387 63 844-114 ili pišite na sipline@sipline.eu.'
  },
  privacy: {
    title: 'Politika privatnosti',
    body: [
      'Voditelj obrade: SIPLINE d.o.o., Trnopoljska 8, 88220 Široki Brijeg, Bosna i Hercegovina, sipline@sipline.eu.',
      'Podatke iz obrazaca (ime, naziv objekta, kontakt podaci, poruka) koristimo isključivo kako bismo odgovorili na vaš upit i pripremili poslovnu ponudu. Podatke ne prodajemo niti ustupamo trećim stranama osim pružatelju usluge slanja e-pošte.',
      'Stranica koristi samo nužni kolačić za pamćenje potvrde dobi (30 dana). Analitika se provodi bez kolačića.',
      'Možete zatražiti uvid, ispravak ili brisanje svojih podataka slanjem e-pošte na sipline@sipline.eu.',
      '[Pravni tekst potvrditi s klijentom prije objave.]'
    ]
  },
  notFound: { title: 'Ova boca je prazna.', text: 'Stranica koju tražite ne postoji.', back: 'Na početnu' }
};

type Strings = typeof hr;

const en: Strings = {
  meta: {
    title: 'Sipline — Real brands. Reliable distribution.',
    description: 'Sipline d.o.o. from Široki Brijeg imports and distributes premium beverage brands to retailers and hospitality across Bosnia and Herzegovina.'
  },
  nav: { brands: 'Brands', about: 'About', forBrands: 'For brands', contact: 'Contact', partner: 'Become a partner', menu: 'Menu', close: 'Close', allBrands: 'All brands' },
  common: {
    call: 'Call us', whatsapp: 'WhatsApp', email: 'E-mail', catalog: 'Download catalogue', viewBrands: 'Explore our brands',
    more: 'Learn more', view: 'View', skip: 'Skip to content', importer: 'Importer for BiH: SIPLINE d.o.o.',
    responsible: 'Please drink responsibly. Sale of alcohol and nicotine products to persons under 18 is prohibited.',
    rights: 'All rights reserved.', privacy: 'Privacy', address: 'Address', scroll: 'Scroll', prev: 'Previous brand', next: 'Next brand'
  },
  age: {
    title: 'Are you 18 or older?',
    text: 'This site features alcoholic beverages and nicotine products.',
    yes: 'Yes, I am', no: 'No',
    denied: 'Sorry, this website is intended for adults only.'
  },
  home: {
    heroTitle: 'Real brands.<br><em>Reliable distribution.</em>',
    heroSub: 'We connect premium beverage brands with retailers and hospitality across Bosnia and Herzegovina.',
    pour: ['From the vineyard…', '…to the shelf.', 'Every brand, with care.'],
    brandsLabel: 'Portfolio', brandsTitle: 'Our <em>brands</em>',
    brandsSub: 'Six brands. One reliable partner.',
    howLabel: 'How we work', howTitle: 'From selection <em>to shelf</em>',
    steps: [
      { t: 'Brand selection', d: 'We choose proven, premium products.' },
      { t: 'Organised distribution', d: 'Delivery and support across BiH.' },
      { t: 'Shelf presence', d: 'We help products get seen and bought.' }
    ],
    numbers: [
      { n: '[X]', l: 'brands' }, { n: '[X]+', l: 'products' }, { n: '[X]', l: 'partners' }, { n: 'BiH', l: 'nationwide' }
    ],
    fbTitle: 'Looking for a distributor <em>in BiH?</em>', fbSub: 'Introduce us to your brand.', fbCta: 'For brands',
    ctaTitle: 'Let’s work <em>together.</em>', ctaSub: 'Shop, bar, restaurant or hotel? Get in touch and we’ll prepare an offer.'
  },
  brand: {
    storyLabel: 'Story', productsLabel: 'Range', productsTitle: 'Featured <em>products</em>',
    code: 'Order code', pack: 'Pack size', ctaTitle: 'Want {brand} in your range?',
    ctaSub: 'Send an enquiry and our sales team will get back to you with an offer.', boxesTitle: 'Gift <em>boxes</em>',
    boxesSub: 'Wooden boxes for one, two, three or five bottles. Ideal for corporate gifts.',
    grapesTitle: 'Native <em>varieties</em>', producer: 'Producer', origin: 'Origin',
    drag: 'Drag', products: 'products'
  },
  waka: {
    title: 'Warning',
    text: 'This product contains nicotine, which is a highly addictive substance. Not for persons under 18.',
    confirm: 'I am 18+ and understand', back: 'Back to brands'
  },
  about: {
    label: 'About us', title: 'Distribution built <em>on trust.</em>',
    p1: 'Sipline is a distribution company based in Široki Brijeg. We connect premium brands with the market of Bosnia and Herzegovina.',
    p2: 'We approach every brand with a clear goal: strong availability, quality presentation and reliable market support. We give our partners organised distribution and commitment at every step, from introducing a product to making it available to end customers.',
    valuesLabel: 'Values', values: ['Trust', 'Responsibility', 'Shared growth'],
    mapLabel: 'Coverage', mapTitle: 'From Široki Brijeg <em>to all of BiH.</em>'
  },
  forBrands: {
    label: 'For producers', title: 'Your brand. <em>Our market.</em>',
    sub: 'Looking for a reliable distributor for Bosnia and Herzegovina? Introduce us to your product.',
    offerTitle: 'What we offer',
    offer: [
      { t: 'Market coverage', d: 'Retail and HoReCa across BiH.' },
      { t: 'Organised logistics', d: 'Import, warehousing and delivery.' },
      { t: 'Shelf presentation', d: 'Your brand visible where people buy.' },
      { t: 'Sales support', d: 'Field work, communication and tracking.' }
    ],
    processTitle: 'How a partnership starts',
    process: ['Enquiry', 'Introduction', 'Market plan', 'First delivery'],
    formTitle: 'Introduce <em>your brand</em>'
  },
  partner: {
    label: 'Become a partner', title: 'Add our brands <em>to your range.</em>',
    sub: 'Fill in a short form. Our sales team will get back to you with an offer.',
    or: 'Prefer to talk right away?'
  },
  contact: { label: 'Contact', title: 'Let’s talk.', hours: 'Working hours', hoursVal: 'Mon–Fri 08:00–16:00 [to confirm]', map: 'Show map', mapNote: 'The map loads from Google Maps only after you click.' },
  form: {
    company: 'Business / company name', type: 'Business type', types: ['Shop', 'Café / bar', 'Restaurant', 'Hotel', 'Petrol station', 'Wholesale', 'Other'],
    city: 'City', person: 'Contact person', phone: 'Phone', email: 'E-mail', brands: 'Brands you are interested in', message: 'Message (optional)',
    country: 'Country', category: 'Product category', web: 'Website', brandName: 'Brand / company name',
    consent: 'I agree to my data being processed to answer this enquiry.', send: 'Send enquiry', sending: 'Sending…',
    required: 'Required field', invalidEmail: 'Enter a valid e-mail address', consentReq: 'Consent is required',
    okTitle: 'Thank you!', okText: 'Your enquiry has been received. We will get back to you within 1 working day.',
    fail: 'Sending failed. Call us on +387 63 844-114 or write to sipline@sipline.eu.'
  },
  privacy: {
    title: 'Privacy policy',
    body: [
      'Data controller: SIPLINE d.o.o., Trnopoljska 8, 88220 Široki Brijeg, Bosnia and Herzegovina, sipline@sipline.eu.',
      'We use form data (name, business name, contact details, message) only to answer your enquiry and prepare a business offer. We do not sell or share data with third parties other than our e-mail delivery provider.',
      'The site uses a single essential cookie to remember age confirmation (30 days). Analytics run without cookies.',
      'You can request access to, correction or deletion of your data by writing to sipline@sipline.eu.',
      '[Legal text to be confirmed with the client before launch.]'
    ]
  },
  notFound: { title: 'This bottle is empty.', text: 'The page you are looking for does not exist.', back: 'Back home' }
};

export const strings: Record<Lang, Strings> = { hr, en };
export const t = (lang: Lang) => strings[lang];

export const COMPANY = {
  name: 'SIPLINE d.o.o.',
  street: 'Trnopoljska 8',
  city: '88220 Široki Brijeg',
  country: { hr: 'Bosna i Hercegovina', en: 'Bosnia and Herzegovina' },
  email: 'sipline@sipline.eu',
  phone: '+387 63 844-114',
  tel: '+38763844114',
  whatsapp: 'https://wa.me/38763844114',
  catalog: '/catalog/Sipline-katalog.pdf'
};
