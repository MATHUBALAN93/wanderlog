import mongoose from 'mongoose'

const tripSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    title: { type: String, required: true },
    destination: { type: String, required: true },
    dates: { type: String, required: true },
    vibe: { type: String, default: '' },
    image: { type: String, default: '' },
  },
  { timestamps: true },
)

export default mongoose.model('Trip', tripSchema)
