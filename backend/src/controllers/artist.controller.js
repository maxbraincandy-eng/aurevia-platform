import { asyncHandler } from '../utils/async-handler.js';
import { ApiError } from '../utils/api-error.js';
import * as artistService from '../services/artist.service.js';

const parseBoolean = (value) =>
  value === undefined ? undefined : value === 'true';

export const getArtists = asyncHandler(async (req, res) => {
  const artists = await artistService.listArtists({
    featured: parseBoolean(req.query.featured),
  });
  res.json({ success: true, data: { items: artists, total: artists.length } });
});

export const getArtistBySlug = asyncHandler(async (req, res) => {
  const profile = await artistService.getArtistProfile(req.params.slug);
  if (!profile) {
    throw ApiError.notFound('Artist not found');
  }
  res.json({ success: true, data: profile });
});
