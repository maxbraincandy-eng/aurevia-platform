import { asyncHandler } from '../utils/async-handler.js';
import { ApiError } from '../utils/api-error.js';
import * as artworkService from '../services/artwork.service.js';
import { ARTWORK_MEDIUMS, ARTWORK_STATUSES } from '../models/artwork.model.js';

const parseBoolean = (value) =>
  value === undefined ? undefined : value === 'true';

export const getArtworks = asyncHandler(async (req, res) => {
  const { medium, featured, artist, status, page, limit } = req.query;

  if (medium && !ARTWORK_MEDIUMS.includes(medium)) {
    throw ApiError.badRequest(`Invalid medium. Expected one of: ${ARTWORK_MEDIUMS.join(', ')}`);
  }
  if (status && !ARTWORK_STATUSES.includes(status)) {
    throw ApiError.badRequest(`Invalid status. Expected one of: ${ARTWORK_STATUSES.join(', ')}`);
  }

  const result = await artworkService.listArtworks({
    medium,
    status,
    featured: parseBoolean(featured),
    artistSlug: artist,
    page: page ? Number.parseInt(page, 10) : 1,
    limit: limit ? Number.parseInt(limit, 10) : undefined,
  });

  res.json({ success: true, data: result });
});

export const getArtworkBySlug = asyncHandler(async (req, res) => {
  const artwork = await artworkService.getArtworkBySlug(req.params.slug);
  if (!artwork) {
    throw ApiError.notFound('Artwork not found');
  }
  res.json({ success: true, data: artwork });
});
