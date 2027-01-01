# Shiva Sadhana Website — Final Client Delivery & Deployment-Readiness Guide

**Site URL (LocalWP):** `http://shiva-sadhana.local/`  
**Active Theme:** `shiva-sadhana-child` (`1.1.1`, Astra parent unmodified)  
**Active Plugins:** `shiva-sadhana-core` (`1.0.0`), `woocommerce` (`11.3.1`)

---

## 1. Eight-Page Audit Against "WEBSITE STRUCTURE OVERVIEW"

| # | Page | Slug / Route | Status vs. Specification | Placeholder / Pending Client Items |
|---|---|---|---|---|
| 1 | **Home** | `/` | Intentionally blank content area (`front-page.php`); global promo bar, 8-item header, and footer active. | None (remains blank per client instruction). |
| 2 | **Shop** | `/shop/` | WooCommerce 3-column product grid, `SHIVA10` coupon (`10%`), Cart (`/cart/`), Checkout (`/checkout/`), and Product Booking/Enquiry Form active. | Replace 3 placeholder products (`#31`, `#32`, `#33`), `₹0` placeholder prices, descriptions, and `product-placeholder.svg`; enable Razorpay at launch. |
| 3 | **Travel** | `/travel/` | Varanasi featured first (`#34`), 3 international package cards (`#35`–`#37`), and Travel Enquiry Form with tentative-dates note active. | Replace Varanasi overview/price & image; supply official international country headings, descriptions, images, and prices. |
| 4 | **Shraddha Kriya** | `/shraddha-kriya/` | Sections A–F booking form, Section G live calculator (`Asthi Visarjan ₹1,500`, `5 Brahmin Bhojan ₹4,000`, `Gau Daan ₹1,500`, `Other`), DB save & emails active. | Supply official Shraddha Kriya editorial copy (Page ID `14`); confirm optional Food Arrangement / Pind Daan / accommodation rates under **Shiva Sadhana > Settings & Rates**. |
| 5 | **Accommodation** | `/accommodation/` | Shiva Sadhana Guest House with 4 room category cards (`#38`–`#41`) and Hotel Booking Form (`check_out > check_in` validated) active. | Supply official room category names, per-night rates, facilities lists, and room photos for Categories 1–4. |
| 6 | **Meditation Retreat Center** | `/meditation-retreat-center/` | Peaceful sanctuary split feature, 3 sanctuary space cards, and Retreat Enquiry Form active. | Supply official sanctuary overview, space descriptions, and Google Drive photography (Page ID `16`). |
| 7 | **Articles** | `/articles/` | Blog grid, category filter pills, pagination, and single-article template (`single.php`) active. | Replace default `Hello world!` post (`#1`) with official articles, categories, and featured images. |
| 8 | **Sadhana Squad** | `/sadhana-squad/` | Join CTA button and Influencer Contact Form (personal details, social handles, 6 content categories, notes) active. | Supply official Sadhana Squad overview copy (Page ID `18`). |

---

## 2. Global Components & Incomplete Integrations Inventory

| Component | Current State | Action Needed Before Launch |
|---|---|---|
| **Brand Logo** | Clean monogram + `Shiva Sadhana` serif wordmark fallback | Upload official logo in **Appearance > Customize > Site Identity > Logo**. |
| **Social Media Links** | Placeholder defaults (`instagram.com/`, `facebook.com/`, empty YouTube) | Set official URLs in **Appearance > Customize > Shiva Sadhana Settings > Social Media Links**. |
| **Footer About Us** | Placeholder paragraph in Customizer | Replace in **Appearance > Customize > Shiva Sadhana Settings > Footer About & Copyright**. |
| **Legal Pages** | `Refund Policy` (`#19`) & `Terms & Conditions` (`#20`) contain placeholder notices; `Privacy Policy` (`#3`) contains WordPress default sample text | Replace all three pages with client-approved legal policies. |
| **Razorpay Gateway** | Intentionally disabled (`Gateways enabled: NONE`); checkout displays readiness notice | Client team to install **Razorpay for WooCommerce**, add live Key ID/Secret & Webhook Secret (see `docs/RAZORPAY-INTEGRATION.md`), and remove `ss_checkout_razorpay_readiness_notice()` in `wp-content/themes/shiva-sadhana-child/inc/woocommerce.php`. |
| **Google Analytics / Site Kit** | GA4 Measurement ID blank; Google Site Kit not installed | Either enter `G-XXXXXXXXXX` in **Appearance > Customize > Shiva Sadhana Settings > Analytics** OR install/connect **Google Site Kit**. |
| **Google Drive Assets** | Organized folders ready in `wp-content/uploads/shiva-sadhana-assets/` (`branding/`, `products/`, `travel/`, `accommodation/`, `retreat/`, `articles/`) | Convert supplied Drive photos to optimized WebP with descriptive filenames & alt text, then upload to WP Media Library. |
| **Email Delivery (SMTP)** | Tested locally via LocalWP Mailpit (`wp_mail()`) | Configure production transactional SMTP (e.g., WP Mail SMTP / host SMTP) and verify `ss_admin_notification_email` under **Shiva Sadhana > Settings & Rates**. |
| **Caching & Optimization** | No page-cache plugin active locally (browser/lazy-load & script cleanup built in) | On production, configure a single caching plugin and **exclude** `/cart/`, `/checkout/`, `/my-account/`, and `wp-admin/admin-ajax.php`. |

---

## 3. Client-Materials Checklist

- [ ] **Brand Identity**: Official Shiva Sadhana logo (transparent PNG/SVG/WebP) + confirm Instagram, Facebook, and optional YouTube URLs.
- [ ] **Shop (3 Products)**: Official product names, short & full descriptions, high-resolution images, INR prices, SKU/stock details (if tracked), and confirmation of `SHIVA10` coupon rules (min spend, exclusions, expiry).
- [ ] **Travel**: Varanasi trip itinerary/copy, pricing label/rate, and high-res photos; International destination names, descriptions, photos, and package rates (confirming how many international packages should appear).
- [ ] **Shraddha Kriya**: Official introductory copy; confirmation of whether optional Food Arrangement, Pind Daan, or accommodation add-on rates should be enabled in Section G calculator.
- [ ] **Accommodation (Guest House)**: Official names, per-night INR rates, facility bullet points, and room photography for all 4 room categories.
- [ ] **Meditation Retreat Center**: Official sanctuary copy, section details, and retreat photography.
- [ ] **Articles**: Initial blog articles (title, body copy, category, featured image, publication date).
- [ ] **Sadhana Squad**: Official partnership/program copy.
- [ ] **Footer & Legal**: Official `About Us` blurb, `Refund Policy`, `Terms & Conditions`, and `Privacy Policy`.
- [ ] **Credentials & Accounts**: Razorpay Live Key ID, Key Secret & Webhook Secret (handled by client team); Google Analytics 4 ID or Google Search Console/Site Kit account; production Admin notification email & SMTP credentials.

---

## 4. Final Deployment-Readiness Checklist

### Pre-Launch Content & Configuration
- [ ] Upload official logo and all WebP-optimized Google Drive images with descriptive alt text.
- [ ] Update the 3 WooCommerce products (`#31`–`#33`) with official names, descriptions, images, and prices; test `SHIVA10` discount calculation on non-zero prices.
- [ ] Update `ss_travel_package` (`#34`–`#37`) and `ss_room_category` (`#38`–`#41`) posts in WP Admin.
- [ ] Publish official copy on Shraddha Kriya, Meditation Retreat Center, Sadhana Squad, Articles, and legal pages; unpublish or trash unused `Sample Page` (`#2`) and draft `Refund and Returns Policy` (`#10`) if not needed.
- [ ] Configure live **Razorpay for WooCommerce** with client credentials, test a sandbox/live ₹1 order end-to-end, and remove the checkout readiness notice.

### Production Infrastructure, Security & Performance
- [ ] Point domain DNS, install SSL/HTTPS, and run WordPress URL search-replace (`http://shiva-sadhana.local` -> `https://yourdomain.com`) if migrating from LocalWP.
- [ ] Verify `WP_DEBUG` is `false` and `WP_ENVIRONMENT_TYPE` is `'production'` in `wp-config.php`.
- [ ] Configure production SMTP so `wp_mail()` admin notifications and customer confirmations pass SPF/DKIM/DMARC.
- [ ] Enable Google Analytics 4 (Customizer or Google Site Kit).
- [ ] Configure production page/browser caching (single plugin only) with explicit exclusions for WooCommerce `/cart/`, `/checkout/`, `/my-account/`, and AJAX form endpoints.
- [ ] Verify `wp_ss_submissions` backup policy and confirm non-technical admins can view/export entries under **Shiva Sadhana** in WP Admin.
