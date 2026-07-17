import { Router } from 'express';
import { healthRouter } from './health.routes.js';

export const apiRouter = Router();

apiRouter.use('/health', healthRouter);

// Future domains mount here as the platform grows:
// apiRouter.use('/artworks', artworkRouter);
// apiRouter.use('/artists', artistRouter);
// apiRouter.use('/collections', collectionRouter);
// apiRouter.use('/auctions', auctionRouter);
// apiRouter.use('/exhibitions', exhibitionRouter);
// apiRouter.use('/auth', authRouter);
