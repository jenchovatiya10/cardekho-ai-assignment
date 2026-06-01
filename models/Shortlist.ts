import mongoose, { type Document, type Model } from 'mongoose'

export interface ShortlistEntry {
  sessionId: string
  carId: string
  addedAt: Date
}

export interface ShortlistDocument extends ShortlistEntry, Document {}

const shortlistSchema = new mongoose.Schema<ShortlistDocument>(
  {
    sessionId: { type: String, required: true, index: true },
    carId: { type: String, required: true },
    addedAt: { type: Date, default: Date.now },
  },
  { timestamps: false }
)

shortlistSchema.index({ sessionId: 1, carId: 1 }, { unique: true })

export const Shortlist: Model<ShortlistDocument> =
  mongoose.models.Shortlist ??
  mongoose.model<ShortlistDocument>('Shortlist', shortlistSchema)
