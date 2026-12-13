import { randomUUID } from 'node:crypto';
import { getStore } from '@netlify/blobs';
import type { Context } from '@netlify/functions';
import { isAdmin } from '../lib/admin-auth.js';

const maxUploadBytes = 4 * 1024 * 1024;
const mediaTypes = ['image/jpeg', 'image/png', 'image/webp', 'video/mp4', 'video/webm'];

function mediaType(bytes: Uint8Array) {
  const view = Buffer.from(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  if (view.subarray(0, 3).toString('hex') === 'ffd8ff') return 'image/jpeg';
  if (view.subarray(0, 8).toString('hex') === '89504e470d0a1a0a') return 'image/png';
  if (view.toString('ascii', 0, 4) === 'RIFF' && view.toString('ascii', 8, 12) === 'WEBP') return 'image/webp';
  if (view.toString('ascii', 4, 8) === 'ftyp') return 'video/mp4';
  if (view.subarray(0, 4).toString('hex') === '1a45dfa3') return 'video/webm';
  return '';
}

function parseRange(range: string, size: number) {
  const match = /^bytes=(\d*)-(\d*)$/i.exec(range);
  if (!match || (!match[1] && !match[2])) return null;
  const start = match[1] ? Number(match[1]) : Math.max(0, size - Number(match[2]));
  const end = match[1] && match[2] ? Math.min(Number(match[2]), size - 1) : size - 1;
  if (!Number.isSafeInteger(start) || !Number.isSafeInteger(end) || start >= size || end < start) return null;
  return { start, end };
}

export default async function productMedia(request: Request, context: Context) {
  const { key } = context.params;
  const error = (message: string, status: number) => Response.json({ error: message }, { status });

  try {
    if (key === 'upload' && request.method === 'POST') {
      if (!(await isAdmin()) || request.headers.get('origin') !== new URL(request.url).origin) {
        return error('Sign in with the confirmed admin account.', 403);
      }
      const declared = request.headers.get('content-type') || '';
      if (!mediaTypes.includes(declared)) return error('Choose a JPEG, PNG, WebP, MP4 or WebM file.', 415);
      if (Number(request.headers.get('content-length')) > maxUploadBytes) return error('Files must be 4 MB or smaller.', 413);
      const data = await request.arrayBuffer();
      if (!data.byteLength || data.byteLength > maxUploadBytes) return error('Files must be 4 MB or smaller.', 413);
      if (mediaType(new Uint8Array(data)) !== declared) return error('The file format does not match its extension.', 415);
      const id = randomUUID();
      const store = getStore({ name: 'product-media', consistency: 'strong' });
      await store.set(id, data, { metadata: { contentType: declared } });
      return Response.json({ url: `/api/product-media/${id}` }, { status: 201 });
    }

    if (!['GET', 'HEAD'].includes(request.method)) return new Response(null, { status: 405, headers: { Allow: 'GET, HEAD' } });
    if (!/^[0-9a-f-]{36}$/.test(key)) return new Response(null, { status: 404 });

    const store = getStore({ name: 'product-media', consistency: 'strong' });
    const blob = await store.getWithMetadata(key, { type: 'arrayBuffer' });
    if (!blob?.data || !mediaTypes.includes(String(blob.metadata.contentType))) return new Response(null, { status: 404 });
    const size = blob.data.byteLength;
    const headers = new Headers({
      'Content-Type': String(blob.metadata.contentType),
      'Content-Length': String(size),
      'Cache-Control': 'public, max-age=86400',
      'Accept-Ranges': 'bytes',
      'X-Content-Type-Options': 'nosniff',
    });
    const rangeHeader = request.headers.get('range');
    if (rangeHeader && request.method === 'GET') {
      const range = parseRange(rangeHeader, size);
      if (!range) return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${size}` } });
      headers.set('Content-Range', `bytes ${range.start}-${range.end}/${size}`);
      headers.set('Content-Length', String(range.end - range.start + 1));
      return new Response(blob.data.slice(range.start, range.end + 1), { status: 206, headers });
    }
    return new Response(request.method === 'HEAD' ? null : blob.data, { headers });
  } catch {
    return error('Product media is temporarily unavailable. Please try again.', 503);
  }
}

export const config = { path: '/api/product-media/:key' };
