import { CatalogModel } from '../models/catalogModel.js';

export function getSiteConfig(_req, res) {
  res.json({
    success: true,
    data: CatalogModel.getSiteConfig(),
  });
}

export function getProducts(_req, res) {
  res.json({
    success: true,
    data: CatalogModel.getProducts(),
  });
}

export function getTravelPackages(_req, res) {
  const packages = CatalogModel.getTravelPackages();
  res.json({
    success: true,
    data: {
      varanasi: packages.filter((p) => p.scope === 'varanasi'),
      international: packages.filter((p) => p.scope === 'international'),
      all: packages,
    },
  });
}

export function getRoomCategories(_req, res) {
  res.json({
    success: true,
    data: CatalogModel.getRoomCategories(),
  });
}

export function getArticles(req, res) {
  const category = typeof req.query.category === 'string' ? req.query.category.trim() : '';
  const all = CatalogModel.getArticles();
  const categories = [...new Set(all.map((a) => a.category))];
  const items = category ? all.filter((a) => a.category === category) : all;

  res.json({
    success: true,
    data: {
      items,
      categories,
    },
  });
}

export function getArticleBySlug(req, res) {
  const article = CatalogModel.getArticleBySlug(req.params.slug);
  if (!article) {
    return res.status(404).json({
      success: false,
      message: 'Article not found.',
    });
  }
  return res.json({
    success: true,
    data: article,
  });
}
