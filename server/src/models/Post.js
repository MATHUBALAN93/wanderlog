import mongoose from 'mongoose'

const postSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    caption: { type: String, required: true },
    image: { type: String, default: '' },
    location: { type: String, default: '' },
    likes: { type: Number, default: 0 },
  },
  { timestamps: true },
)

export default mongoose.model('Post', postSchema)
