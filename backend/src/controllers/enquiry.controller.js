import { asyncHandler } from '../utils/async-handler.js';
import { ApiError } from '../utils/api-error.js';
import * as enquiryService from '../services/enquiry.service.js';
import { ENQUIRY_SUBJECTS } from '../models/enquiry.model.js';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const createEnquiry = asyncHandler(async (req, res) => {
  const { artworkSlug, subject = 'acquisition', name, email, message } = req.body ?? {};

  if (typeof artworkSlug !== 'string' || artworkSlug.length === 0) {
    throw ApiError.badRequest('artworkSlug is required');
  }
  if (!ENQUIRY_SUBJECTS.includes(subject)) {
    throw ApiError.badRequest(`Invalid subject. Expected one of: ${ENQUIRY_SUBJECTS.join(', ')}`);
  }
  if (typeof name !== 'string' || name.trim().length < 2) {
    throw ApiError.badRequest('Name is required');
  }
  if (typeof email !== 'string' || !EMAIL_PATTERN.test(email)) {
    throw ApiError.badRequest('A valid email address is required');
  }
  if (typeof message !== 'string' || message.trim().length < 10) {
    throw ApiError.badRequest('Please include a brief message (at least 10 characters)');
  }

  const enquiry = await enquiryService.createEnquiry({
    artworkSlug,
    subject,
    name: name.trim(),
    email: email.toLowerCase().trim(),
    message: message.trim(),
  });

  res.status(201).json({ success: true, data: enquiry });
});
