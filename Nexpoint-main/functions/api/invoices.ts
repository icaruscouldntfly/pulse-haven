import type { PagesFunction } from './$types';

interface OrderItem {
  name: string;
  strength: string;
  quantity: number;
}

interface OrderRequest {
  orderNumber: string;
  customerName: string;
  storeName: string;
  email: string;
  phone: string;
  items: OrderItem[];
  timestamp: string;
}

export const onRequest: PagesFunction = async ({ request, env }) => {
  try {
    if (request.method === 'POST') {
      const data: OrderRequest = await request.json();

      const {
        customerName,
        storeName,
        email,
        phone,
        items,
      } = data;

      // Create timestamp (integer)
      const timestamp = Math.floor(Date.now() / 1000);

      // Get next order number from counter and increment it
      // This ensures sequential, unique order numbers: ORD-100000000000, ORD-100000000001, etc.
      const counterResult = await env.DB.prepare(
        `SELECT next_order_num FROM order_counter WHERE id = 1`
      ).first();

      if (!counterResult) {
        return new Response(JSON.stringify({ success: false, error: 'Order counter not initialized' }), {
          status: 500,
          headers: { 'Content-Type': 'application/json' },
        });
      }

      const nextNum = (counterResult as any).next_order_num;
      const orderNumber = `ORD-${nextNum}`;

      // Update counter for next order
      await env.DB.prepare(
        `UPDATE order_counter SET next_order_num = next_order_num + 1 WHERE id = 1`
      ).run();

      // Insert into D1 database
      await env.DB.prepare(
        `INSERT INTO invoices 
          (order_number, customer_name, store_name, email, phone, items, status, created_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
      )
        .bind(orderNumber, customerName, storeName, email, phone, JSON.stringify(items), 'Pending', timestamp)
        .run();

      return new Response(JSON.stringify({ success: true, orderNumber }), {
        headers: { 'Content-Type': 'application/json' },
      });
    }

    if (request.method === 'GET') {
      const result = await env.DB.prepare(`SELECT * FROM invoices ORDER BY id DESC`).all();
      return new Response(JSON.stringify(result.results), {
        headers: { 'Content-Type': 'application/json' },
      });
    }

    return new Response('Method Not Allowed', { status: 405 });
  } catch (err) {
    console.error('Invoice API error:', err);
    return new Response(JSON.stringify({ success: false, error: String(err) }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};
