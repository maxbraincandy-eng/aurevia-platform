import { Router } from 'express';
import { getAuctions, getAuctionBySlug, placeBid } from '../controllers/auction.controller.js';
import { authenticate } from '../middleware/authenticate.js';

export const auctionRouter = Router();

auctionRouter.get('/', getAuctions);
auctionRouter.get('/:slug', getAuctionBySlug);
auctionRouter.post('/:slug/bids', authenticate, placeBid);
