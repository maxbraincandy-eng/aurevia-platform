import { Router } from 'express';
import { healthRouter } from './health.routes.js';
import { artworkRouter } from './artwork.routes.js';
import { artistRouter } from './artist.routes.js';
import { authRouter } from './auth.routes.js';
import { enquiryRouter } from './enquiry.routes.js';
import { auctionRouter } from './auction.routes.js';

export const apiRouter = Router();

apiRouter.use('/health', healthRouter);
apiRouter.use('/artworks', artworkRouter);
apiRouter.use('/artists', artistRouter);
apiRouter.use('/auth', authRouter);
apiRouter.use('/enquiries', enquiryRouter);
apiRouter.use('/auctions', auctionRouter);

// Future domains mount here as the platform grows:
// apiRouter.use('/collections', collectionRouter);
// apiRouter.use('/exhibitions', exhibitionRouter);
