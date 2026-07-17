import mongoose from 'mongoose';

export const AUCTION_STATUSES = ['upcoming', 'live', 'ended'];

const bidSchema = new mongoose.Schema(
  {
    bidderKey: { type: String, required: true },
    amount: { type: Number, required: true, min: 0 },
    createdAt: { type: Date, default: Date.now },
  },
  { _id: false }
);

const auctionSchema = new mongoose.Schema(
  {
    artwork: { type: mongoose.Schema.Types.ObjectId, ref: 'Artwork', required: true },
    artworkSlug: { type: String, required: true, unique: true, index: true },
    startingBid: { type: Number, required: true, min: 0 },
    minIncrement: { type: Number, required: true, min: 1 },
    currency: { type: String, default: 'USD' },
    startsAt: { type: Date, required: true },
    endsAt: { type: Date, required: true },
    bids: { type: [bidSchema], default: [] },
  },
  {
    timestamps: true,
    toJSON: {
      virtuals: true,
      versionKey: false,
      transform: (_doc, ret) => {
        ret.id = ret._id.toString();
        delete ret._id;
        return ret;
      },
    },
  }
);

export const auctionStatusAt = (auction, now = new Date()) => {
  if (now < new Date(auction.startsAt)) return 'upcoming';
  if (now > new Date(auction.endsAt)) return 'ended';
  return 'live';
};

export const Auction = mongoose.model('Auction', auctionSchema);
