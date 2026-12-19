import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger, SplitText);

export const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = () => window.matchMedia('(pointer: fine)').matches;

declare global {
  interface Window { __lenis?: Lenis; __sip?: { progress: number; velocity: number; ready?: boolean } }
}

/* ---------- Smooth scroll ---------- */
function initLenis() {
  if (reduced()) return;
  const lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 0.95, touchMultiplier: 1.4 });
  window.__lenis = lenis;
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
  document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href')!;
      if (id.length < 2) return;
      const el = document.querySelector(id);
      if (el) { e.preventDefault(); lenis.scrollTo(el as HTMLElement, { offset: -80 }); }
    });
  });
}

/* ---------- Age gate ---------- */
const AGE_COOKIE = 'sip_age=1';
function initAgeGate(onDone: () => void) {
  const gate = document.getElementById('agegate');
  const isBot = /bot|crawl|spider|slurp|lighthouse|headless/i.test(navigator.userAgent);
  if (!gate || isBot || document.cookie.includes(AGE_COOKIE)) return onDone();
  gate.hidden = false;
  window.__lenis?.stop();
  document.documentElement.style.overflow = 'hidden';
  (gate.querySelector('[data-age="yes"]') as HTMLButtonElement)?.focus();
  gate.addEventListener('click', (e) => {
    const b = (e.target as HTMLElement).closest('[data-age]') as HTMLElement | null;
    if (!b) return;
    if (b.dataset.age === 'yes') {
      document.cookie = `${AGE_COOKIE}; max-age=${60 * 60 * 24 * 30}; path=/; SameSite=Lax`;
      gsap.to(gate, { autoAlpha: 0, duration: 0.6, ease: 'power2.inOut', onComplete: () => {
        gate.hidden = true; document.documentElement.style.overflow = ''; window.__lenis?.start(); onDone();
      } });
    } else {
      (gate.querySelector('[data-age-denied]') as HTMLElement).hidden = false;
    }
  });
}

/* ---------- Header ---------- */
function initHeader() {
  const hdr = document.getElementById('hdr');
  if (!hdr) return;
  const onScroll = () => hdr.classList.toggle('is-scrolled', window.scrollY > 90);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // mega menu
  const mega = document.querySelector<HTMLElement>('[data-hmega]');
  if (mega) {
    const btn = mega.querySelector('button')!;
    let timer: number | undefined;
    const open = (v: boolean) => { mega.classList.toggle('is-open', v); btn.setAttribute('aria-expanded', String(v)); };
    mega.addEventListener('mouseenter', () => { clearTimeout(timer); open(true); });
    mega.addEventListener('mouseleave', () => { timer = window.setTimeout(() => open(false), 160); });
    btn.addEventListener('click', () => open(!mega.classList.contains('is-open')));
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') open(false); });
  }

  // mobile menu
  const burger = document.querySelector<HTMLButtonElement>('[data-burger]');
  const mm = document.querySelector<HTMLElement>('[data-mmenu]');
  if (burger && mm) {
    burger.addEventListener('click', () => {
      const on = !mm.classList.contains('is-open');
      mm.classList.toggle('is-open', on);
      document.documentElement.classList.toggle('is-menu', on);
      burger.setAttribute('aria-expanded', String(on));
      mm.setAttribute('aria-hidden', String(!on));
      on ? window.__lenis?.stop() : window.__lenis?.start();
      if (on) gsap.fromTo(mm.querySelectorAll('li, .mmenu__brands, .mmenu__contact'), { y: 20, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.04, duration: 0.6, delay: 0.2, ease: 'power3.out' });
    });
  }
}

/* ---------- Reveal animacije ---------- */
function initReveals() {
  if (reduced()) return;
  document.querySelectorAll<HTMLElement>('[data-split]').forEach((el) => {
    const split = SplitText.create(el, { type: 'lines', mask: 'lines', linesClass: 'split-line' });
    gsap.set(el, { visibility: 'visible' });
    const immediate = el.hasAttribute('data-split-now');
    gsap.from(split.lines, {
      yPercent: 110, duration: 1.15, ease: 'expo.out', stagger: 0.08, delay: immediate ? 0.15 : 0,
      scrollTrigger: immediate ? undefined : { trigger: el, start: 'top 88%' }
    });
  });
  gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
    gsap.to(el, { opacity: 1, y: 0, duration: 1, ease: 'power3.out', delay: Number(el.dataset.delay || 0),
      scrollTrigger: { trigger: el, start: 'top 90%' } });
  });
  gsap.utils.toArray<HTMLElement>('[data-reveal-img]').forEach((el) => {
    const img = el.querySelector('img, video');
    const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 85%' } });
    tl.to(el, { clipPath: 'inset(0% 0 0 0)', duration: 1.3, ease: 'expo.out' });
    if (img) tl.from(img, { scale: 1.15, duration: 1.6, ease: 'expo.out' }, 0);
  });
  gsap.utils.toArray<SVGSVGElement>('[data-wave-draw]').forEach((svg) => {
    gsap.fromTo(svg, { clipPath: 'inset(-50% 100% -50% 0)' }, { clipPath: 'inset(-50% 0% -50% 0)', ease: 'none', scrollTrigger: { trigger: svg, start: 'top 95%', end: 'top 45%', scrub: 1 } });
  });
  gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((el) => {
    const amt = Number(el.dataset.parallax || 12);
    gsap.fromTo(el, { yPercent: amt }, { yPercent: -amt, ease: 'none', scrollTrigger: { trigger: el.parentElement || el, start: 'top bottom', end: 'bottom top', scrub: true } });
  });
  gsap.utils.toArray<HTMLElement>('[data-count]').forEach((el) => {
    const end = Number(el.dataset.count); if (!end) return;
    const o = { v: 0 };
    gsap.to(o, { v: end, duration: 2, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 85%' }, onUpdate: () => { el.textContent = Math.round(o.v) + (el.dataset.suffix || ''); } });
  });
}

/* ---------- Magnetic gumbi ---------- */
function initMagnetic() {
  if (!finePointer() || reduced()) return;
  document.querySelectorAll<HTMLElement>('[data-magnetic]').forEach((el) => {
    const xTo = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'elastic.out(1, 0.4)' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'elastic.out(1, 0.4)' });
    el.addEventListener('mousemove', (e) => {
      const r = el.getBoundingClientRect();
      xTo(((e.clientX - r.left) / r.width - 0.5) * 16);
      yTo(((e.clientY - r.top) / r.height - 0.5) * 16);
    });
    el.addEventListener('mouseleave', () => { xTo(0); yTo(0); });
  });
}

/* ---------- Prijelazi stranica (val) ---------- */
const P_FLAT_BOTTOM = 'M0 100 L0 100 Q50 100 100 100 L100 100 Z';
const P_CURVE_UP = 'M0 100 L0 40 Q50 0 100 40 L100 100 Z';
const P_FULL = 'M0 100 L0 0 Q50 0 100 0 L100 100 Z';
const P_CURVE_DOWN = 'M0 0 L0 0 Q50 60 100 0 L100 0 Z';
const P_FLAT_TOP = 'M0 0 L0 0 Q50 0 100 0 L100 0 Z';

function morph(path: SVGPathElement, frames: string[], dur: number, ease: string) {
  // jednostavna interpolacija brojeva u pathu
  const parse = (d: string) => d.match(/-?\d+(\.\d+)?/g)!.map(Number);
  const tmpl = frames[0].replace(/-?\d+(\.\d+)?/g, '§');
  const tl = gsap.timeline();
  for (let i = 0; i < frames.length - 1; i++) {
    const a = parse(frames[i]), b = parse(frames[i + 1]);
    const o = { t: 0 };
    tl.to(o, { t: 1, duration: dur / (frames.length - 1), ease, onUpdate: () => {
      let k = 0; path.setAttribute('d', tmpl.replace(/§/g, () => String(a[k] + (b[k++] - a[k - 1]) * o.t)));
    } });
  }
  return tl;
}

function initTransitions() {
  const path = document.getElementById('ptrans-path') as SVGPathElement | null;
  if (!path || reduced()) { document.documentElement.classList.remove('is-entering'); return; }
  // ulaz: ako smo došli prijelazom, otkrij stranicu
  let came = false;
  try { came = sessionStorage.getItem('sip-trans') === '1'; sessionStorage.removeItem('sip-trans'); } catch {}
  if (came) {
    // gornji oblik: puno → val prema dolje → prazno
    path.setAttribute('d', 'M0 0 L0 100 Q50 100 100 100 L100 0 Z');
    document.documentElement.classList.remove('is-entering');
    morph(path, ['M0 0 L0 100 Q50 100 100 100 L100 0 Z', 'M0 0 L0 50 Q50 100 100 50 L100 0 Z', P_FLAT_TOP], 0.9, 'power2.inOut');
  }
  document.addEventListener('click', (e) => {
    const a = (e.target as HTMLElement).closest('a') as HTMLAnchorElement | null;
    if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || a.target === '_blank' || a.hasAttribute('download')) return;
    const url = new URL(a.href, location.href);
    if (url.origin !== location.origin || url.pathname === location.pathname || a.getAttribute('href')!.startsWith('#') || /\.(pdf|jpg|png|webp)$/i.test(url.pathname)) return;
    e.preventDefault();
    try { sessionStorage.setItem('sip-trans', '1'); } catch {}
    path.setAttribute('d', P_FLAT_BOTTOM);
    morph(path, [P_FLAT_BOTTOM, P_CURVE_UP, P_FULL], 0.75, 'power2.in').eventCallback('onComplete', () => { location.href = url.href; });
  });
  window.addEventListener('pageshow', (e) => { if ((e as PageTransitionEvent).persisted) path.setAttribute('d', P_FLAT_BOTTOM); });
  void P_CURVE_DOWN;
}

/* ---------- Loader (prvi posjet) ---------- */
function runLoader(): Promise<void> {
  return new Promise((res) => {
    const el = document.getElementById('loader');
    if (!el || reduced() || !document.documentElement.classList.contains('first-visit')) return res();
    try { sessionStorage.setItem('sip-loaded', '1'); } catch {}
    el.hidden = false;
    const word = el.querySelector('.logo-word');
    const wave = el.querySelector('.logo-wave');
    const tl = gsap.timeline({ onComplete: () => { el.hidden = true; res(); } });
    tl.from(word, { opacity: 0, y: 20, duration: 0.6, ease: 'power3.out' })
      .from(wave, { clipPath: 'inset(0 100% 0 0)', duration: 0.7, ease: 'power2.inOut' }, '-=0.2')
      .to(el, { clipPath: 'inset(0 0 100% 0)', duration: 0.8, ease: 'expo.inOut' }, '+=0.15');
  });
}

/* ---------- Sticky kontakt ---------- */
function initSticky() {
  const sc = document.querySelector<HTMLElement>('[data-sticky-contact]');
  if (!sc) return;
  const f = () => sc.classList.toggle('is-on', window.scrollY > window.innerHeight * 0.6);
  window.addEventListener('scroll', f, { passive: true }); f();
}

/* ---------- Boot ---------- */
const hooks: Array<() => void> = [];
export const onReady = (fn: () => void) => hooks.push(fn);

export async function boot() {
  initLenis();
  initHeader();
  initTransitions();
  initSticky();
  await runLoader();
  initAgeGate(() => {});
  initReveals();
  hooks.forEach((h) => h());
  document.fonts?.ready.then(() => ScrollTrigger.refresh());
  window.addEventListener('load', () => ScrollTrigger.refresh());
}

export { gsap, ScrollTrigger, SplitText };
