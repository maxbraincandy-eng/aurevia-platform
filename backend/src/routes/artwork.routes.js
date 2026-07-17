import { Router } from 'express';
import { getArtworks, getArtworkBySlug } from '../controllers/artwork.controller.js';

export const artworkRouter = Router();

artworkRouter.get('/', getArtworks);
artworkRouter.get('/:slug', getArtworkBySlug);
