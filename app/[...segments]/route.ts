import { documents } from '@/content/documents';
import { CallRequestDialog, CallRequestPage } from '@/content/call-request';

type Context = { params: Promise<{ segments: string[] }> };

export async function GET(_request: Request, { params }: Context) {
  const { segments } = await params;
  const route = segments.join('/').replace(/\.html$/, '');
  const locale = segments[0] === 'fr' ? 'fr' : 'en';
  const load = documents.get(route);
  if (!load) return new Response('Page not found', { status: 404 });

  const isBookingPage = route === `${locale}/book`;
  const document = isBookingPage
    ? CallRequestPage({ locale }).html
    : (await load()).default().html
        .replace('</head>', '<link rel="stylesheet" href="/aimt-call-request.css"></head>')
        .replace('</body></html>', `${CallRequestDialog({ locale }).html}<script type="module" src="/aimt-call-request.js"></script></body></html>`);

  return new Response(`<!doctype html>${document}`, {
    headers: { 'Content-Type': 'text/html; charset=utf-8' },
  });
}

export function POST() {
  return new Response('Live services are unavailable in the local mirror', { status: 503 });
}
