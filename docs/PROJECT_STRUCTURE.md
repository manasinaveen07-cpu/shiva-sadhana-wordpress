# Project Structure — Shiva Sadhana (React + Node.js)

```text
shiva-sadhana-wordpress/
│
├── frontend/
│   ├── public/
│   │   └── product-placeholder.svg
│   ├── src/
│   │   ├── assets/images/product-placeholder.svg
│   │   ├── components/
│   │   │   ├── forms/                  # All 6 booking & enquiry forms (incl. Shraddha Section A–G)
│   │   │   ├── FormField.jsx, PageHero.jsx, PlaceholderVisual.jsx, SocialIcons.jsx
│   │   ├── pages/                      # Home, Shop, Cart, Checkout, Travel, Shraddha, Accommodation, Retreat, Articles, Sadhana Squad, Legal, Admin
│   │   ├── layouts/                    # PromoBar, Header, Footer, MainLayout
│   │   ├── hooks/                      # useAsyncData, useFormSubmission
│   │   ├── services/                   # apiClient, catalogService, submissionService, orderService, adminService
│   │   ├── context/                    # CartContext (site config + cart + SHIVA10 coupon)
│   │   ├── utils/                      # formatters.js, validators.js
│   │   ├── styles/                     # tokens.css, main.css, forms.css, shop.css
│   │   ├── routes/                     # AppRoutes.jsx
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── vite.config.js
│   ├── .env.example
│   ├── package.json
│   └── README.md
│
├── backend/
│   ├── src/
│   │   ├── config/                     # env.js, constants.js
│   │   ├── controllers/                # healthController, catalogController, submissionController, orderController, adminController
│   │   ├── models/                     # submissionModel, catalogModel, orderModel
│   │   ├── routes/                     # index.js, catalogRoutes, submissionRoutes, orderRoutes, adminRoutes
│   │   ├── middleware/                 # security.js (honeypot + rate limit), adminAuth.js, errorHandler.js
│   │   ├── services/                   # pricingService, notificationService, csvService
│   │   ├── utils/                      # sanitizer.js, referenceCode.js
│   │   ├── validators/                 # submissionValidator.js
│   │   ├── database/                   # connection.js, migrate.js
│   │   ├── app.js
│   │   └── server.js
│   ├── uploads/shiva-sadhana-assets/
│   ├── tests/api.test.mjs
│   ├── .env.example
│   ├── package.json
│   └── README.md
│
├── database/
│   ├── migrations/001_create_ss_submissions_table.sql
│   ├── seeds/001_seed_data.sql
│   └── README.md
│
├── docs/
│   ├── API_DOCUMENTATION.md
│   ├── PROJECT_STRUCTURE.md
│   ├── DELIVERY-AND-DEPLOYMENT-CHECKLIST.md
│   └── RAZORPAY-INTEGRATION.md
│
├── .env.example
├── .gitignore
├── package.json
└── README.md
```
