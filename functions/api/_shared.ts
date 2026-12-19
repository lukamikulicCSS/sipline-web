import { z } from 'zod';

export type PagesFunction<E> = (ctx: { request: Request; env: E }) => Promise<Response>;

export interface Env {
  RESEND_API_KEY: string;          // Resend API ključ
  TURNSTILE_SECRET?: string;       // Cloudflare Turnstile secret (preporučeno)
  MAIL_TO?: string;                // default: sipline@sipline.eu
  MAIL_FROM?: string;              // npr. "Sipline web <web@sipline.eu>" (domena verificirana u Resendu)
}

export const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json; charset=utf-8' } });

const esc = (s: unknown) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]!));

export async function verifyTurnstile(token: string, ip: string | null, secret?: string) {
  if (!secret) return true; // nije konfigurirano → preskoči (honeypot i dalje radi)
  if (!token) return false;
  const fd = new FormData();
  fd.append('secret', secret); fd.append('response', token); if (ip) fd.append('remoteip', ip);
  const r = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body: fd });
  const d = (await r.json()) as { success: boolean };
  return d.success;
}

export async function sendMail(env: Env, opts: { subject: string; rows: [string, unknown][]; replyTo: string; confirmTo: string; lang: 'hr' | 'en' }) {
  const to = env.MAIL_TO || 'sipline@sipline.eu';
  const from = env.MAIL_FROM || 'Sipline web <onboarding@resend.dev>';
  const table = opts.rows.map(([k, v]) => `<tr><td style="padding:6px 14px 6px 0;color:#5A514B;vertical-align:top">${esc(k)}</td><td style="padding:6px 0;color:#2A2522"><b>${esc(Array.isArray(v) ? v.join(', ') : v) || '—'}</b></td></tr>`).join('');
  const html = `<div style="font-family:Arial,sans-serif;background:#F2EADF;padding:28px"><h2 style="font-family:Georgia,serif;color:#5B0F1F;font-weight:400">${esc(opts.subject)}</h2><table>${table}</table></div>`;
  const send = (payload: Record<string, unknown>) => fetch('https://api.resend.com/emails', {
    method: 'POST', headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'content-type': 'application/json' }, body: JSON.stringify(payload)
  });
  const r = await send({ from, to: [to], reply_to: opts.replyTo, subject: opts.subject, html });
  if (!r.ok) throw new Error(`resend ${r.status}`);
  // potvrda pošiljatelju
  const conf = opts.lang === 'hr'
    ? { s: 'Zaprimili smo vaš upit — Sipline', b: 'Hvala na upitu. Javit ćemo vam se unutar 1 radnog dana.<br><br>Sipline d.o.o.<br>Trnopoljska 8, 88220 Široki Brijeg<br>+387 63 844-114' }
    : { s: 'We received your enquiry — Sipline', b: 'Thank you for your enquiry. We will get back to you within 1 working day.<br><br>Sipline d.o.o.<br>Trnopoljska 8, 88220 Široki Brijeg, BiH<br>+387 63 844-114' };
  await send({ from, to: [opts.confirmTo], subject: conf.s, html: `<div style="font-family:Arial,sans-serif;background:#F2EADF;padding:28px;color:#2A2522">${conf.b}</div>` }).catch(() => {});
}

const base = {
  lang: z.enum(['hr', 'en']).default('hr'),
  website_url: z.string().max(0).optional().or(z.literal('')), // honeypot mora biti prazan
  consent: z.literal('1'),
  turnstile: z.string().optional().default(''),
  person: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(160),
  message: z.string().trim().max(3000).optional().default('')
};

export const PartnerSchema = z.object({
  ...base,
  company: z.string().trim().min(2).max(160),
  type: z.string().trim().min(2).max(60),
  city: z.string().trim().min(2).max(80),
  phone: z.string().trim().min(6).max(40),
  brands: z.array(z.string().max(40)).max(10).optional().default([])
});

export const BrandSchema = z.object({
  ...base,
  company: z.string().trim().min(2).max(160),
  country: z.string().trim().min(2).max(80),
  category: z.string().trim().min(2).max(80),
  phone: z.string().trim().max(40).optional().default(''),
  web: z.string().trim().max(200).optional().default('')
});
