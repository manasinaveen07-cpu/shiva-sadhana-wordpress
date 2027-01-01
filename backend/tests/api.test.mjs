import test, { before, after } from 'node:test';
import assert from 'node:assert/strict';
import { getDb, closeDb } from '../src/database/connection.js';
import { createApp } from '../src/app.js';
import { env } from '../src/config/env.js';
import { resetRateLimiter } from '../src/middleware/security.js';

let server;
let baseUrl;

before(async () => {
  getDb(':memory:');
  const app = createApp();
  await new Promise((resolve) => {
    server = app.listen(0, () => {
      const { port } = server.address();
      baseUrl = `http://127.0.0.1:${port}/api`;
      resolve();
    });
  });
});

after(async () => {
  if (server) {
    await new Promise((resolve) => server.close(resolve));
  }
  closeDb();
});

test('GET /api/health returns database connected', async () => {
  const res = await fetch(`${baseUrl}/health`);
  assert.equal(res.status, 200);
  const json = await res.json();
  assert.equal(json.success, true);
  assert.equal(json.database, 'connected');
});

test('GET /api/catalog endpoints return seeded products, travel packages, rooms, articles & config', async () => {
  const [cfgRes, prodRes, travelRes, roomsRes, articlesRes] = await Promise.all([
    fetch(`${baseUrl}/catalog/config`),
    fetch(`${baseUrl}/catalog/products`),
    fetch(`${baseUrl}/catalog/travel-packages`),
    fetch(`${baseUrl}/catalog/room-categories`),
    fetch(`${baseUrl}/catalog/articles`),
  ]);

  assert.equal(cfgRes.status, 200);
  const cfg = await cfgRes.json();
  assert.equal(cfg.data.promo.coupon, 'SHIVA10');
  assert.equal(cfg.data.shraddhaRates.asthi_visarjan, 1500);

  const prods = await prodRes.json();
  assert.equal(prods.data.length, 3);
  assert.equal(prods.data[0].image_url, '/assets/rudraksha-1.jpg');
  assert.equal(prods.data[2].price, 499);
  assert.equal(prods.data[2].image_url, '/assets/mahakumbh-kit-contents.jpg');

  const travel = await travelRes.json();
  assert.equal(travel.data.varanasi.length, 1);
  assert.equal(travel.data.varanasi[0].image_url, '/assets/travel/varanasi.jpg');
  assert.equal(travel.data.international.length, 6);

  const rooms = await roomsRes.json();
  assert.equal(rooms.data.length, 9);
  assert.ok(rooms.data[0].gallery.length >= 5);

  const articles = await articlesRes.json();
  assert.ok(articles.data.items.length >= 2);
});

test('POST /api/submissions validates fields and calculates Shraddha Kriya total', async () => {
  resetRateLimiter();

  const badRes = await fetch(`${baseUrl}/submissions`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ submission_type: 'shraddha_kriya', full_name: '' }),
  });
  assert.equal(badRes.status, 400);
  const badJson = await badRes.json();
  assert.equal(badJson.success, false);
  assert.ok(badJson.fields.email);

  const goodRes = await fetch(`${baseUrl}/submissions`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      submission_type: 'shraddha_kriya',
      full_name: 'Aarav Sharma',
      phone: '+91 9876543210',
      email: 'aarav@example.com',
      city_state: 'Varanasi, UP',
      deceased_name: 'Ramesh Sharma',
      relation: 'Father',
      date_of_demise: '2026-01-10',
      preferred_date: '2026-02-01',
      services: ['asthi_visarjan', 'brahmin_bhojan_5', 'gau_daan'],
      food_arrangement: 'no',
    }),
  });
  assert.equal(goodRes.status, 201);
  const goodJson = await goodRes.json();
  assert.equal(goodJson.success, true);
  assert.match(goodJson.data.reference_code, /^SS-[A-F0-9]{8}$/);
  assert.equal(goodJson.data.calculated_total, 7000);

  const trackRes = await fetch(`${baseUrl}/submissions/track?ref=${goodJson.data.reference_code}`);
  assert.equal(trackRes.status, 200);
  const trackJson = await trackRes.json();
  assert.equal(trackJson.data.status, 'new');
  assert.equal(trackJson.data.email, undefined);
});

test('POST /api/submissions blocks honeypot spam', async () => {
  const res = await fetch(`${baseUrl}/submissions`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      submission_type: 'retreat_enquiry',
      full_name: 'Bot',
      phone: '1234567890',
      email: 'bot@example.com',
      ss_hp_website: 'http://spam.example.com',
    }),
  });
  assert.equal(res.status, 400);
});

test('POST /api/orders applies SHIVA10 coupon cleanly', async () => {
  const res = await fetch(`${baseUrl}/orders`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      customer_name: 'Meera Nair',
      customer_email: 'meera@example.com',
      customer_phone: '9876501234',
      shipping_address: '14 Dashashwamedh Road, Varanasi',
      coupon_code: 'SHIVA10',
      items: [{ id: 31, name: 'Sacred Item', price: 1000, quantity: 2 }],
    }),
  });
  assert.equal(res.status, 201);
  const json = await res.json();
  assert.equal(json.data.coupon_code, 'SHIVA10');
});

test('Admin endpoints require auth and support listing, updating, and CSV export', async () => {
  const unauthRes = await fetch(`${baseUrl}/admin/overview`);
  assert.equal(unauthRes.status, 401);

  const authHeaders = { 'x-admin-key': env.adminApiKey };
  const listRes = await fetch(`${baseUrl}/admin/submissions`, { headers: authHeaders });
  assert.equal(listRes.status, 200);
  const listJson = await listRes.json();
  assert.ok(listJson.data.total >= 1);

  const firstId = listJson.data.items[0].id;
  const patchRes = await fetch(`${baseUrl}/admin/submissions/${firstId}`, {
    method: 'PATCH',
    headers: { ...authHeaders, 'Content-Type': 'application/json' },
    body: JSON.stringify({ status: 'confirmed', admin_notes: 'Verified via test' }),
  });
  assert.equal(patchRes.status, 200);
  const patchJson = await patchRes.json();
  assert.equal(patchJson.data.status, 'confirmed');

  const csvRes = await fetch(`${baseUrl}/admin/submissions/export`, { headers: authHeaders });
  assert.equal(csvRes.status, 200);
  const csvText = await csvRes.text();
  assert.match(csvText, /Reference,Type,Full Name/);

  const artCreate = await fetch(`${baseUrl}/admin/articles`, {
    method: 'POST',
    headers: { ...authHeaders, 'Content-Type': 'application/json' },
    body: JSON.stringify({ title: 'Ganga Aarti Guide', category: 'Travel', content: 'Evening aarti at Dashashwamedh.' }),
  });
  assert.equal(artCreate.status, 201);
  const artJson = await artCreate.json();
  assert.equal(artJson.data.title, 'Ganga Aarti Guide');

  const artDelete = await fetch(`${baseUrl}/admin/articles/${artJson.data.id}`, {
    method: 'DELETE',
    headers: authHeaders,
  });
  assert.equal(artDelete.status, 200);
});
