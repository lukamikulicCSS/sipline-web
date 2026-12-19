import { PartnerSchema, json, sendMail, verifyTurnstile, type Env, type PagesFunction } from './_shared';

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  let body: unknown;
  try { body = await request.json(); } catch { return json({ ok: false, error: 'bad_json' }, 400); }
  const parsed = PartnerSchema.safeParse(body);
  if (!parsed.success) return json({ ok: false, error: 'validation' }, 422);
  const d = parsed.data;
  if (!(await verifyTurnstile(d.turnstile, request.headers.get('CF-Connecting-IP'), env.TURNSTILE_SECRET))) return json({ ok: false, error: 'captcha' }, 403);
  try {
    await sendMail(env, {
      subject: `Novi partner: ${d.company} (${d.city})`,
      replyTo: d.email, confirmTo: d.email, lang: d.lang,
      rows: [['Objekt', d.company], ['Tip', d.type], ['Grad', d.city], ['Kontakt osoba', d.person], ['Telefon', d.phone], ['E-mail', d.email], ['Brendovi', d.brands], ['Poruka', d.message], ['Jezik', d.lang]]
    });
    return json({ ok: true });
  } catch {
    return json({ ok: false, error: 'mail' }, 502);
  }
};
