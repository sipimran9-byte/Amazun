import { desc } from 'drizzle-orm';
import { getDatabase } from '../../db/index.js';
import { products, stores } from '../../db/schema.js';
import { isAdmin } from '../lib/admin-auth.js';

export default async function catalog(request: Request) {
  if (request.method !== 'GET') return new Response(null, { status: 405, headers: { Allow: 'GET' } });
  const privateView = new URL(request.url).searchParams.get('admin') === '1';
  const headers = { 'Cache-Control': privateView ? 'private, no-store' : 'no-cache' };
  if (privateView && !(await isAdmin())) return new Response(null, { status: 403, headers });

  try {
    const db = getDatabase();
    const [productRows, storeRows] = await Promise.all([
      db.select().from(products).orderBy(desc(products.updatedAt)),
      db.select().from(stores),
    ]);
    return Response.json({
      products: productRows.map(({ id, details, deleted }) => ({ ...details, id, deleted })),
      stores: storeRows.map(({ id, details }) => {
        const { phone, ...publicDetails } = details;
        return privateView ? { ...publicDetails, phone, id } : { ...publicDetails, id };
      }),
    }, { headers });
  } catch {
    return Response.json({ error: 'The shared catalog is temporarily unavailable.' }, { status: 503 });
  }
}

export const config = { path: '/api/catalog' };
