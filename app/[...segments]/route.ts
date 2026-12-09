import { documents } from '@/content/documents';

type Context = { params: Promise<{ segments: string[] }> };

export async function GET(_request: Request, { params }: Context) {
  const { segments } = await params;
  const route = segments.join('/').replace(/\.html$/, '');
  const load = documents.get(route);
  if (!load) return new Response('Page not found', { status: 404 });

  const { default: Page } = await load();
  return new Response(`<!doctype html>${Page().html}`, {
    headers: { 'Content-Type': 'text/html; charset=utf-8' },
  });
}

export function POST() {
  return new Response('Live services are unavailable in the local mirror', { status: 503 });
}
