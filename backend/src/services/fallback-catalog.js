import mongoose from 'mongoose';
import { env } from '../config/env.js';
import {
  seedArtists,
  seedArtworks,
  seedAuctions,
  buildSeedAuction,
} from '../data/seed-data.js';

/**
 * Read-only in-memory catalog mirroring the API shape of the Mongo models.
 * Served ONLY in non-production environments when the database is
 * unreachable, so local development never shows an empty gallery.
 */

const artists = seedArtists.map((artist, index) => ({
  id: `fallback-artist-${index + 1}`,
  ...artist,
}));

const artistBySlug = new Map(artists.map((artist) => [artist.slug, artist]));

const artworks = seedArtworks.map(({ artistSlug, ...artwork }, index) => ({
  id: `fallback-artwork-${index + 1}`,
  ...artwork,
  artist: artistBySlug.get(artistSlug) ?? null,
}));

const auctions = seedAuctions.map((seedAuction, index) => ({
  id: `fallback-auction-${index + 1}`,
  ...buildSeedAuction(seedAuction),
  artwork:
    artworks.find((artwork) => artwork.slug === seedAuction.artworkSlug) ?? null,
}));

export const isDatabaseConnected = () => mongoose.connection.readyState === 1;

export const shouldUseFallback = () =>
  !isDatabaseConnected() && env.nodeEnv !== 'production';

export const fallbackCatalog = {
  listArtists({ featured } = {}) {
    return artists.filter((artist) =>
      featured === undefined ? true : artist.featured === featured
    );
  },

  getArtistBySlug(slug) {
    return artistBySlug.get(slug) ?? null;
  },

  listArtworks({ medium, featured, artistSlug, status } = {}) {
    return artworks.filter(
      (artwork) =>
        (medium === undefined || artwork.medium === medium) &&
        (featured === undefined || artwork.featured === featured) &&
        (status === undefined || artwork.status === status) &&
        (artistSlug === undefined || artwork.artist?.slug === artistSlug)
    );
  },

  getArtworkBySlug(slug) {
    return artworks.find((artwork) => artwork.slug === slug) ?? null;
  },

  listAuctions() {
    return auctions;
  },

  getAuctionByArtworkSlug(slug) {
    return auctions.find((auction) => auction.artworkSlug === slug) ?? null;
  },
};
