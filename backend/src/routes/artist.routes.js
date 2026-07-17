import { Router } from 'express';
import { getArtists, getArtistBySlug } from '../controllers/artist.controller.js';

export const artistRouter = Router();

artistRouter.get('/', getArtists);
artistRouter.get('/:slug', getArtistBySlug);
