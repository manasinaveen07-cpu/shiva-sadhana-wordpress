# Database — Shiva Sadhana (SQLite via Node.js `node:sqlite`)

This project uses Node.js 25's built-in **SQLite** engine (`node:sqlite`), stored locally at `database/shiva_sadhana.db` (excluded from Git via `.gitignore`). No separate MySQL or XAMPP installation is required.

## Files
- `migrations/001_create_ss_submissions_table.sql` — Creates `submissions`, `products`, `travel_packages`, `room_categories`, `articles`, `orders`, and `settings` tables.
- `seeds/001_default_options.sql` — Seeds default Shraddha Kriya rates (`Asthi Visarjan ₹1,500`, `5 Brahmin Bhojan ₹4,000`, `Gau Daan ₹1,500`), `SHIVA10` coupon (`10%`), 3 placeholder products, Varanasi + 3 international travel packages, 4 Guest House room categories, and initial articles.

## How Initialization Works
When the backend starts (`npm start` in `backend/`), `backend/src/database/connection.js` automatically opens `DB_PATH` (default: `../database/shiva_sadhana.db`), applies `001_create_ss_submissions_table.sql`, and applies `001_default_options.sql` idempotently (`INSERT OR IGNORE`).
