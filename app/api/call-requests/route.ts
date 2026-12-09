import { randomUUID } from 'node:crypto';
import { mkdir, writeFile } from 'node:fs/promises';
import { resolve, join } from 'node:path';

const fieldLimits = { fullName: 120, email: 254, company: 160, website: 300, details: 2000 };
const maxRequestBytes = 16_384;

async function readRequest(request: Request): Promise<unknown> {
  const reader = request.body?.getReader();
  if (!reader) throw new SyntaxError('Missing request body');

  const chunks: Uint8Array[] = [];
  let size = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > maxRequestBytes) {
      await reader.cancel();
      throw new RangeError('Request body is too large');
    }
    chunks.push(value);
  }
  return JSON.parse(Buffer.concat(chunks).toString('utf8'));
}

export async function POST(request: Request) {
  if (request.headers.get('content-type')?.split(';')[0].trim() !== 'application/json') {
    return Response.json({ error: 'Expected a JSON request.' }, { status: 415 });
  }

  let input: unknown;
  try {
    input = await readRequest(request);
  } catch (error) {
    return Response.json({ error: 'Invalid call request.' }, { status: error instanceof RangeError ? 413 : 400 });
  }

  if (input === null || typeof input !== 'object' || Array.isArray(input)) {
    return Response.json({ error: 'Invalid call request.' }, { status: 400 });
  }

  const source = input as Record<string, unknown>;
  const fields: Record<string, string> = {};
  for (const [name, limit] of Object.entries(fieldLimits)) {
    const value = source[name] ?? '';
    if (typeof value !== 'string' || value.length > limit) {
      return Response.json({ error: 'Invalid call request fields.' }, { status: 400 });
    }
    fields[name] = value.trim();
  }
  if (!fields.fullName || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) {
    return Response.json({ error: 'A name and valid email address are required.' }, { status: 400 });
  }

  const directory = resolve(/* turbopackIgnore: true */ process.env.AIMT_CALL_REQUESTS_DIR || '.data/call-requests');
  const id = randomUUID();
  const lead = {
    id,
    receivedAt: new Date().toISOString(),
    locale: source.locale === 'fr' ? 'fr' : 'en',
    ...fields,
  };

  try {
    await mkdir(directory, { recursive: true, mode: 0o700 });
    await writeFile(join(directory, `${id}.json`), JSON.stringify(lead, null, 2) + '\n', {
      flag: 'wx',
      mode: 0o600,
    });
  } catch (error) {
    console.error('Could not save the call request', error);
    return Response.json({ error: 'Call request could not be saved.' }, { status: 503 });
  }

  return Response.json({ accepted: true }, { status: 201 });
}
