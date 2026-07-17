import { Artwork } from '../models/artwork.model.js';
import { Artist } from '../models/artist.model.js';
import { fallbackCatalog, shouldUseFallback } from './fallback-catalog.js';

const DEFAULT_LIMIT = 24;
const MAX_LIMIT = 60;

const paginate = (items, page, limit) => ({
  items: items.slice((page - 1) * limit, page * limit),
  total: items.length,
  page,
  pages: Math.max(1, Math.ceil(items.length / limit)),
});

export const listArtworks = async ({ medium, featured, artistSlug, status, page = 1, limit = DEFAULT_LIMIT }) => {
  const safeLimit = Math.min(Math.max(1, limit), MAX_LIMIT);
  const safePage = Math.max(1, page);

  if (shouldUseFallback()) {
    const items = fallbackCatalog.listArtworks({ medium, featured, artistSlug, status });
    return paginate(items, safePage, safeLimit);
  }

  const query = {};
  if (medium) query.medium = medium;
  if (featured !== undefined) query.featured = featured;
  if (status) query.status = status;
  if (artistSlug) {
    const artist = await Artist.findOne({ slug: artistSlug }).select('_id');
    if (!artist) return paginate([], safePage, safeLimit);
    query.artist = artist._id;
  }

  const [items, total] = await Promise.all([
    Artwork.find(query)
      .sort({ createdAt: -1 })
      .skip((safePage - 1) * safeLimit)
      .limit(safeLimit)
      .populate('artist'),
    Artwork.countDocuments(query),
  ]);

  return {
    items,
    total,
    page: safePage,
    pages: Math.max(1, Math.ceil(total / safeLimit)),
  };
};

export const getArtworkBySlug = async (slug) => {
  if (shouldUseFallback()) {
    return fallbackCatalog.getArtworkBySlug(slug);
  }
  return Artwork.findOne({ slug }).populate('artist');
};
