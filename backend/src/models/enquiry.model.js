import mongoose from 'mongoose';

export const ENQUIRY_SUBJECTS = ['acquisition', 'provenance'];

const enquirySchema = new mongoose.Schema(
  {
    artwork: { type: mongoose.Schema.Types.ObjectId, ref: 'Artwork' },
    artworkSlug: { type: String, required: true, index: true },
    subject: { type: String, enum: ENQUIRY_SUBJECTS, default: 'acquisition' },
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, lowercase: true, trim: true },
    message: { type: String, required: true },
    status: { type: String, enum: ['new', 'answered'], default: 'new' },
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

export const Enquiry = mongoose.model('Enquiry', enquirySchema);
