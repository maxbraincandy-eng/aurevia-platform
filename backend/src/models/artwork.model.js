import mongoose from 'mongoose';

export const ARTWORK_MEDIUMS = ['painting', 'digital'];
export const ARTWORK_STATUSES = ['available', 'sold', 'auction'];

const artworkSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, index: true },
    artist: { type: mongoose.Schema.Types.ObjectId, ref: 'Artist', required: true },
    medium: { type: String, enum: ARTWORK_MEDIUMS, required: true, index: true },
    description: { type: String, default: '' },
    price: {
      amount: { type: Number, required: true, min: 0 },
      currency: { type: String, default: 'USD' },
    },
    imageUrl: { type: String, required: true },
    widthCm: { type: Number },
    heightCm: { type: Number },
    year: { type: Number },
    status: { type: String, enum: ARTWORK_STATUSES, default: 'available', index: true },
    featured: { type: Boolean, default: false },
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

export const Artwork = mongoose.model('Artwork', artworkSchema);
