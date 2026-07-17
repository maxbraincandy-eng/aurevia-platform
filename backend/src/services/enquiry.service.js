import { Enquiry } from '../models/enquiry.model.js';
import { ApiError } from '../utils/api-error.js';
import { getArtworkBySlug } from './artwork.service.js';
import { shouldUseFallback } from './fallback-catalog.js';
import { fallbackEnquiries } from './fallback-store.js';

export const createEnquiry = async ({ artworkSlug, subject, name, email, message }) => {
  const artwork = await getArtworkBySlug(artworkSlug);
  if (!artwork) {
    throw ApiError.notFound('Artwork not found');
  }

  if (shouldUseFallback()) {
    return fallbackEnquiries.create({ artworkSlug, subject, name, email, message });
  }

  return Enquiry.create({
    artwork: artwork.id,
    artworkSlug,
    subject,
    name,
    email,
    message,
  });
};
