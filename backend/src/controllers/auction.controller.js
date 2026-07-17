import { asyncHandler } from '../utils/async-handler.js';
import { ApiError } from '../utils/api-error.js';
import * as auctionService from '../services/auction.service.js';

export const getAuctions = asyncHandler(async (_req, res) => {
  const auctions = await auctionService.listAuctions();
  res.json({ success: true, data: { items: auctions, total: auctions.length } });
});

export const getAuctionBySlug = asyncHandler(async (req, res) => {
  const auction = await auctionService.getAuctionByArtworkSlug(req.params.slug);
  if (!auction) {
    throw ApiError.notFound('Auction not found');
  }
  res.json({ success: true, data: auction });
});

export const placeBid = asyncHandler(async (req, res) => {
  const amount = Number(req.body?.amount);
  if (!Number.isFinite(amount) || amount <= 0) {
    throw ApiError.badRequest('A positive bid amount is required');
  }

  const auction = await auctionService.placeBid({
    artworkSlug: req.params.slug,
    user: req.user,
    amount,
  });

  res.status(201).json({ success: true, data: auction });
});
