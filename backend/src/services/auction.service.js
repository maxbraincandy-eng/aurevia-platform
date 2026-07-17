import { Auction, auctionStatusAt } from '../models/auction.model.js';
import { ApiError } from '../utils/api-error.js';
import { fallbackCatalog, shouldUseFallback } from './fallback-catalog.js';

/**
 * Bidders are never exposed by name. Each unique bidder in an auction is
 * assigned an anonymous paddle label ("Bidder 1", "Bidder 2", …) in order
 * of first appearance — the convention of traditional houses.
 */
const toPublicAuction = (auction, now = new Date()) => {
  const raw = typeof auction.toJSON === 'function' ? auction.toJSON() : auction;

  const paddleByKey = new Map();
  const chronological = [...raw.bids].sort(
    (a, b) => new Date(a.createdAt) - new Date(b.createdAt)
  );
  for (const bid of chronological) {
    if (!paddleByKey.has(bid.bidderKey)) {
      paddleByKey.set(bid.bidderKey, `Bidder ${paddleByKey.size + 1}`);
    }
  }

  const highestBid = chronological.reduce(
    (highest, bid) => (highest === null || bid.amount > highest ? bid.amount : highest),
    null
  );

  return {
    id: raw.id,
    artworkSlug: raw.artworkSlug,
    artwork: raw.artwork ?? null,
    startingBid: raw.startingBid,
    minIncrement: raw.minIncrement,
    currency: raw.currency,
    startsAt: raw.startsAt,
    endsAt: raw.endsAt,
    status: auctionStatusAt(raw, now),
    currentBid: highestBid,
    nextMinimumBid: highestBid === null ? raw.startingBid : highestBid + raw.minIncrement,
    bidCount: chronological.length,
    bids: chronological
      .slice()
      .reverse()
      .map((bid) => ({
        amount: bid.amount,
        bidder: paddleByKey.get(bid.bidderKey),
        at: bid.createdAt,
      })),
  };
};

const STATUS_ORDER = { live: 0, upcoming: 1, ended: 2 };

export const listAuctions = async () => {
  const auctions = shouldUseFallback()
    ? fallbackCatalog.listAuctions()
    : await Auction.find().populate('artwork');

  return auctions
    .map((auction) => toPublicAuction(auction))
    .sort(
      (a, b) =>
        STATUS_ORDER[a.status] - STATUS_ORDER[b.status] ||
        new Date(a.endsAt) - new Date(b.endsAt)
    );
};

export const getAuctionByArtworkSlug = async (slug) => {
  const auction = shouldUseFallback()
    ? fallbackCatalog.getAuctionByArtworkSlug(slug)
    : await Auction.findOne({ artworkSlug: slug }).populate('artwork');

  return auction ? toPublicAuction(auction) : null;
};

export const placeBid = async ({ artworkSlug, user, amount }) => {
  const auction = shouldUseFallback()
    ? fallbackCatalog.getAuctionByArtworkSlug(artworkSlug)
    : await Auction.findOne({ artworkSlug }).populate('artwork');

  if (!auction) {
    throw ApiError.notFound('Auction not found');
  }

  const publicView = toPublicAuction(auction);

  if (publicView.status === 'upcoming') {
    throw ApiError.badRequest('Bidding has not opened for this auction yet');
  }
  if (publicView.status === 'ended') {
    throw ApiError.badRequest('Bidding has closed for this auction');
  }
  if (amount < publicView.nextMinimumBid) {
    throw ApiError.badRequest(
      `Bid must be at least ${publicView.nextMinimumBid} ${publicView.currency}`
    );
  }

  const bid = { bidderKey: String(user.id), amount, createdAt: new Date() };

  if (shouldUseFallback()) {
    auction.bids.push(bid);
    return toPublicAuction(auction);
  }

  auction.bids.push(bid);
  await auction.save();
  return toPublicAuction(auction);
};
