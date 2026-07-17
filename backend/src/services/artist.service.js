import { Artist } from '../models/artist.model.js';
import { fallbackCatalog, shouldUseFallback } from './fallback-catalog.js';
import { listArtworks } from './artwork.service.js';

export const listArtists = async ({ featured } = {}) => {
  if (shouldUseFallback()) {
    return fallbackCatalog.listArtists({ featured });
  }

  const query = {};
  if (featured !== undefined) query.featured = featured;
  return Artist.find(query).sort({ name: 1 });
};

export const getArtistBySlug = async (slug) => {
  if (shouldUseFallback()) {
    return fallbackCatalog.getArtistBySlug(slug);
  }
  return Artist.findOne({ slug });
};

/** Artist profile plus their catalogued works. */
export const getArtistProfile = async (slug) => {
  const artist = await getArtistBySlug(slug);
  if (!artist) return null;

  const artworks = await listArtworks({ artistSlug: slug, limit: 60 });
  return { artist, artworks: artworks.items };
};
