import mongoose from 'mongoose';
import { env } from '../config/env.js';
import { Artist } from '../models/artist.model.js';
import { Artwork } from '../models/artwork.model.js';
import { Auction } from '../models/auction.model.js';
import {
  seedArtists,
  seedArtworks,
  seedAuctions,
  buildSeedAuction,
} from '../data/seed-data.js';
import { logger } from '../utils/logger.js';

const seed = async () => {
  await mongoose.connect(env.mongodbUri);
  logger.info('Connected — seeding AUREVIA collection');

  await Auction.deleteMany({});
  await Artwork.deleteMany({});
  await Artist.deleteMany({});

  const artists = await Artist.insertMany(seedArtists);
  const artistIdBySlug = new Map(artists.map((artist) => [artist.slug, artist._id]));

  const artworks = seedArtworks.map(({ artistSlug, ...artwork }) => ({
    ...artwork,
    artist: artistIdBySlug.get(artistSlug),
  }));
  const insertedArtworks = await Artwork.insertMany(artworks);
  const artworkIdBySlug = new Map(
    insertedArtworks.map((artwork) => [artwork.slug, artwork._id])
  );

  const auctions = seedAuctions.map((seedAuction) => {
    const auction = buildSeedAuction(seedAuction);
    return { ...auction, artwork: artworkIdBySlug.get(auction.artworkSlug) };
  });
  await Auction.insertMany(auctions);

  logger.info(
    `Seeded ${artists.length} artists, ${artworks.length} artworks, and ${auctions.length} auctions`
  );
  await mongoose.disconnect();
};

seed().catch((error) => {
  logger.error('Seed failed', error);
  process.exit(1);
});
