# API Documentation — Shiva Sadhana Node.js REST API

Base URL (local): `http://localhost:5000/api`

---

## 1. Health Check
- **`GET /api/health`**
  - Returns `{ success: true, status: "ok", database: "connected", timestamp }`.

## 2. Catalog & Site Config
- **`GET /api/catalog/config`** — Promo bar, social links, footer copy, and active Shraddha Kriya INR rates.
- **`GET /api/catalog/products`** — Storefront products.
- **`GET /api/catalog/travel-packages`** — `{ varanasi, international, all }`.
- **`GET /api/catalog/room-categories`** — 4 Guest House room categories with facilities arrays.
- **`GET /api/catalog/articles?category=...`** — Articles list + available categories.
- **`GET /api/catalog/articles/:slug`** — Single article by slug.

## 3. Public Form Submissions & Tracking
- **`POST /api/submissions`**
  - Security middleware ([security.js](../backend/src/middleware/security.js)): honeypot (`ss_hp_website` must be empty) + salted SHA-256 IP rate limiter (12 requests / 10 min).
  - Required `submission_type`: `product_enquiry`, `travel_enquiry`, `shraddha_kriya`, `accommodation`, `sadhana_squad`, or `retreat_enquiry`.
  - Returns `201 Created` with `{ id, reference_code: "SS-XXXXXXXX", calculated_total, message, notification }`.
  - Returns `400 Bad Request` with `{ success: false, message, fields }` on validation errors.
- **`GET /api/submissions/track?ref=SS-XXXXXXXX`**
  - Public status lookup returning non-PII booking status (`reference_code`, `submission_type`, `type_label`, `status`, `calculated_total`, `created_at`, `updated_at`).

## 4. Orders & Coupon (`SHIVA10`)
- **`POST /api/orders`**
  - Validates customer details + cart items, applies `SHIVA10` (`10%` discount) server-side, stores order (`payment_status: "pending_gateway"`), and returns `ORD-XXXXXXXX`.

## 5. Admin Operations (Header: `x-admin-key`)
- **`GET /api/admin/overview`** — Submission counts by type, Shraddha rates, orders count.
- **`GET /api/admin/submissions?type=&status=&search=&page=`** — Paginated list.
- **`GET /api/admin/submissions/:id`** — Single submission detail.
- **`PATCH /api/admin/submissions/:id`** — Update `status` (`new|contacted|confirmed|completed|cancelled`) and `admin_notes`.
- **`GET /api/admin/submissions/export?type=`** — Streams UTF-8 CSV download.
- **`PUT /api/admin/settings`** — Updates `adminNotificationEmail` and `shraddhaRates`.
- **`POST /api/admin/articles`** — Publishes a new article (`title`, `content`, `category`, `excerpt`, `image_url`).
- **`DELETE /api/admin/articles/:id`** — Removes an article by ID.
