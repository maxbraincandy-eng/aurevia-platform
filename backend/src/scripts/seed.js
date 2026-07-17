import mongoose from 'mongoose';
import { env } from '../config/env.js';
import { Artist } from '../models/artist.model.js';
import { Artwork } from '../models/artwork.model.js';
import { seedArtists, seedArtworks } from '../data/seed-data.js';
import { logger } from '../utils/logger.js';

const seed = async () => {
  await mongoose.connect(env.mongodbUri);
  logger.info('Connected — seeding AUREVIA collection');

  await Artwork.deleteMany({});
  await Artist.deleteMany({});

  const artists = await Artist.insertMany(seedArtists);
  const artistIdBySlug = new Map(artists.map((artist) => [artist.slug, artist._id]));

  const artworks = seedArtworks.map(({ artistSlug, ...artwork }) => ({
    ...artwork,
    artist: artistIdBySlug.get(artistSlug),
  }));
  await Artwork.insertMany(artworks);

  logger.info(`Seeded ${artists.length} artists and ${artworks.length} artworks`);
  await mongoose.disconnect();
};

seed().catch((error) => {
  logger.error('Seed failed', error);
  process.exit(1);
});
