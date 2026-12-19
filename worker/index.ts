/* Cloudflare Worker: statične stranice služi iz /dist, a /api/* obrađuje obrasce. */
import { onRequestPost as partner } from '../functions/api/partner';
import { onRequestPost as brandInquiry } from '../functions/api/brand-inquiry';
import type { Env as MailEnv } from '../functions/api/_shared';

interface Env extends MailEnv {
  ASSETS: { fetch: (req: Request) => Promise<Response> };
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const { pathname } = new URL(request.url);
    if (pathname === '/api/partner' || pathname === '/api/brand-inquiry') {
      if (request.method !== 'POST') return new Response('Method Not Allowed', { status: 405, headers: { Allow: 'POST' } });
      return pathname === '/api/partner' ? partner({ request, env }) : brandInquiry({ request, env });
    }
    return env.ASSETS.fetch(request);
  }
};
