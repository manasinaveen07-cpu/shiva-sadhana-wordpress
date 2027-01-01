import { getDb } from '../database/connection.js';
import { DEFAULT_SHRADDHA_RATES } from '../config/constants.js';

export const CatalogModel = {
  getProducts() {
    const db = getDb();
    const galleryById = {
      31: ['/assets/rudraksha-1.jpg', '/assets/rudraksha-2.jpg', '/assets/rudraksha-3.jpg'],
      32: ['/assets/rudraksha-2-front.jpg', '/assets/rudraksha-2-back.jpg'],
      33: [
        '/assets/mahakumbh-kit-contents.jpg',
        '/assets/mahakumbh-kit-front.jpg',
        '/assets/mahakumbh-kit-back.jpg',
        '/assets/mahakumbh-kit-outdoor.jpg',
      ],
    };
    return db
      .prepare('SELECT * FROM products ORDER BY sort_order ASC, id ASC')
      .all()
      .map((p) => ({
        ...p,
        gallery: galleryById[p.id] || (p.image_url ? [p.image_url] : []),
      }));
  },

  getProductById(id) {
    const db = getDb();
    return db.prepare('SELECT * FROM products WHERE id = ?').get(Number(id)) || null;
  },

  getTravelPackages() {
    const db = getDb();
    const galleryById = {
      34: ['/assets/travel/varanasi.jpg'],
      35: ['/assets/travel/dubai-1.jpg', '/assets/travel/dubai-2.jpg'],
      36: ['/assets/travel/malaysia-1.jpg'],
      37: ['/assets/travel/singapore-1.jpg'],
      42: ['/assets/travel/srilanka-1.jpg'],
      43: ['/assets/travel/thailand-1.jpg', '/assets/travel/thailand-2.jpg'],
      44: ['/assets/travel/philippines-1.jpg'],
    };
    const videoById = {
      36: '/assets/travel/malaysia-reel.mp4',
      37: '/assets/travel/singapore-reel.mp4',
      42: '/assets/travel/srilanka-reel.mp4',
    };
    return db
      .prepare('SELECT * FROM travel_packages ORDER BY sort_order ASC, id ASC')
      .all()
      .map((pkg) => ({
        ...pkg,
        gallery: galleryById[pkg.id] || (pkg.image_url ? [pkg.image_url] : []),
        video_url: videoById[pkg.id] || '',
      }));
  },

  getRoomCategories() {
    const db = getDb();
    const galleryById = {
      38: ['/assets/rooms/deluxe-ac/1.jpg', '/assets/rooms/deluxe-ac/2.jpg', '/assets/rooms/deluxe-ac/3.jpg', '/assets/rooms/deluxe-ac/4.jpg', '/assets/rooms/deluxe-ac/5.jpg'],
      39: ['/assets/rooms/modern-double/1.jpg', '/assets/rooms/modern-double/2.jpg', '/assets/rooms/modern-double/3.jpg', '/assets/rooms/modern-double/4.jpg', '/assets/rooms/modern-double/5.jpg', '/assets/rooms/modern-double/6.jpg'],
      40: ['/assets/rooms/modern-single/1.jpg', '/assets/rooms/modern-single/2.jpg'],
      41: ['/assets/rooms/non-ac/1.jpg', '/assets/rooms/non-ac/2.jpg', '/assets/rooms/non-ac/3.jpg', '/assets/rooms/non-ac/4.jpeg', '/assets/rooms/non-ac/5.jpg', '/assets/rooms/non-ac/6.jpg'],
      45: ['/assets/rooms/dormitory/1.jpg'],
      46: ['/assets/rooms/maharaja-suite/1.jpg', '/assets/rooms/maharaja-suite/2.jpg', '/assets/rooms/maharaja-suite/3.jpg', '/assets/rooms/maharaja-suite/4.jpg', '/assets/rooms/maharaja-suite/5.jpg', '/assets/rooms/maharaja-suite/6.jpg', '/assets/rooms/maharaja-suite/7.jpg'],
      47: ['/assets/rooms/palace-house/1.jpg', '/assets/rooms/palace-house/2.jpg', '/assets/rooms/palace-house/3.jpg', '/assets/rooms/palace-house/4.jpg', '/assets/rooms/palace-house/5.jpg'],
      48: ['/assets/rooms/village-house/1.avif', '/assets/rooms/village-house/2.avif', '/assets/rooms/village-house/3.jpeg', '/assets/rooms/village-house/4.avif', '/assets/rooms/village-house/5.avif', '/assets/rooms/village-house/6.webp'],
      49: ['/assets/rooms/pm-outdoor/1.avif', '/assets/rooms/pm-outdoor/2.avif', '/assets/rooms/pm-outdoor/3.avif'],
    };
    return db
      .prepare('SELECT * FROM room_categories ORDER BY sort_order ASC, id ASC')
      .all()
      .map((room) => ({
        ...room,
        facilities: safeJsonParse(room.facilities, []),
        gallery: galleryById[room.id] || (room.image_url ? [room.image_url] : []),
      }));
  },

  getArticles({ category = '' } = {}) {
    const db = getDb();
    if (category) {
      return db.prepare('SELECT * FROM articles WHERE category = ? ORDER BY published_at DESC, id DESC').all(category);
    }
    return db.prepare('SELECT * FROM articles ORDER BY published_at DESC, id DESC').all();
  },

  getArticleBySlug(slug) {
    const db = getDb();
    return db.prepare('SELECT * FROM articles WHERE slug = ?').get(slug) || null;
  },

  createArticle({ title, excerpt = '', content, category = 'Spirituality', imageUrl = '' }) {
    const db = getDb();
    const baseSlug = String(title || 'article')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '') || 'article';
    const slug = `${baseSlug}-${Date.now().toString(36)}`;
    const publishedAt = new Date().toISOString().slice(0, 10);
    const derivedExcerpt = excerpt.trim() || content.trim().slice(0, 160);

    const info = db
      .prepare(`
        INSERT INTO articles (slug, title, excerpt, content, category, image_url, published_at)
        VALUES (?, ?, ?, ?, ?, ?, ?)
      `)
      .run(slug, title.trim(), derivedExcerpt, content.trim(), category.trim() || 'Spirituality', imageUrl.trim(), publishedAt);

    return db.prepare('SELECT * FROM articles WHERE id = ?').get(Number(info.lastInsertRowid));
  },

  deleteArticle(id) {
    const db = getDb();
    const info = db.prepare('DELETE FROM articles WHERE id = ?').run(Number(id));
    return info.changes > 0;
  },

  getSetting(key, fallback = null) {
    const db = getDb();
    const row = db.prepare('SELECT value FROM settings WHERE key = ?').get(key);
    if (!row) return fallback;
    try {
      return JSON.parse(row.value);
    } catch {
      return row.value;
    }
  },

  setSetting(key, value) {
    const db = getDb();
    const serialized = typeof value === 'string' ? value : JSON.stringify(value);
    db.prepare(`
      INSERT INTO settings (key, value) VALUES (?, ?)
      ON CONFLICT(key) DO UPDATE SET value = excluded.value
    `).run(key, serialized);
  },

  getShraddhaRates() {
    const saved = this.getSetting('shraddha_rates', {});
    return { ...DEFAULT_SHRADDHA_RATES, ...(typeof saved === 'object' && saved ? saved : {}) };
  },

  getSiteConfig() {
    return {
      promo: this.getSetting('promo', {
        badge: 'A SPECIAL GIFT FOR YOU!',
        text: 'GET EXCLUSIVE SAVINGS ON PRODUCTS WITH CODE SHIVA10',
        coupon: 'SHIVA10',
        discountPercent: 10,
      }),
      socialLinks: this.getSetting('social_links', {
        instagram: 'https://www.instagram.com/',
        facebook: 'https://www.facebook.com/',
        youtube: '',
      }),
      footer: this.getSetting('footer', {
        aboutText:
          'Shiva Sadhana is a sacred sanctuary dedicated to authentic spiritual guidance, Varanasi & international pilgrimages, Shraddha Kriya rituals, serene guest house stays, and mindful living.',
        copyright: 'Shiva Sadhana. All rights reserved.',
      }),
      shraddhaRates: this.getShraddhaRates(),
    };
  },
};

function safeJsonParse(str, fallback) {
  try {
    return JSON.parse(str);
  } catch {
    return fallback;
  }
}
