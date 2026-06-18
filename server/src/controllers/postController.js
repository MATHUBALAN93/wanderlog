import Post from '../models/Post.js'

export const getPosts = async (req, res) => {
  try {
    const posts = await Post.find().populate('user', 'name email bio location').sort('-createdAt')
    res.json(posts)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

export const createPost = async (req, res) => {
  try {
    const post = await Post.create({ ...req.body, user: req.user._id })
    res.status(201).json(post)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}
