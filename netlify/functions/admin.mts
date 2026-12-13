import { getDatabase } from '../../db/index.js';
import { products, stores } from '../../db/schema.js';
import { isAdmin } from '../lib/admin-auth.js';
import { adminTemplate } from '../lib/admin-template.js';
import { productDetails, storeDetails, validId } from '../lib/catalog-input.js';

export default async function admin(request: Request) {
  const headers = { 'Cache-Control': 'private, no-store', 'X-Content-Type-Options': 'nosniff' };
  const error = (message: string, status: number) => Response.json({ error: message }, { status, headers });

  if (!(await isAdmin())) return error('Sign in with the confirmed admin account.', 403);

  if (request.method === 'GET') {
    return new Response(adminTemplate, { headers: { ...headers, 'Content-Type': 'text/plain; charset=utf-8' } });
  }
  if (request.method !== 'POST') return error('Method not allowed.', 405);
  if (request.headers.get('origin') !== new URL(request.url).origin) return error('Invalid request origin.', 403);

  try {
    const input = await request.json();
    if (!input || !validId(input.id)) return error('Invalid catalog entry.', 400);

    if (input.action === 'product' || input.action === 'deleteProduct') {
      const deleted = input.action === 'deleteProduct';
      const details = deleted ? null : productDetails(input);
      const updatedAt = new Date();
      await getDatabase().insert(products).values({ id: input.id, details, deleted, updatedAt })
        .onConflictDoUpdate({ target: products.id, set: { details, deleted, updatedAt } });
      return Response.json({ ...details, id: input.id, deleted }, { headers });
    }
    if (input.action === 'store') {
      const details = storeDetails(input);
      await getDatabase().insert(stores).values({ id: input.id, details });
      return Response.json({ ...details, id: input.id }, { status: 201, headers });
    }
    return error('Unknown catalog action.', 400);
  } catch (err) {
    if (err instanceof RangeError) return error(err.message, 400);
    if (err instanceof SyntaxError) return error('Invalid catalog entry.', 400);
    return error('Could not save to the shared catalog. Please try again.', 503);
  }
}

export const config = { path: '/api/admin' };
