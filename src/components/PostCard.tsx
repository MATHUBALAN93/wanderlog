import { motion } from 'framer-motion'
import type { Post } from '../types'
import UserAvatar from './UserAvatar'

export default function PostCard({ post }: { post: Post }) {
  return (
    <motion.article layout initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="card-surface overflow-hidden p-0">
      <img src={post.image} alt={post.caption} className="h-52 w-full object-cover" />
      <div className="p-4">
        <div className="mb-3 flex items-center gap-3">
          <UserAvatar name={post.user.name} avatar={post.user.avatar} size="sm" />
          <div>
            <p className="text-sm font-semibold text-white">{post.user.name}</p>
            <p className="text-xs text-slate-300">{post.location}</p>
          </div>
        </div>
        <p className="text-sm text-slate-200">{post.caption}</p>
        <div className="mt-4 flex items-center justify-between text-xs text-slate-300">
          <span>❤️ {post.likes} likes</span>
          <span>💬 {post.comments} comments</span>
          <span>{post.createdAt}</span>
        </div>
      </div>
    </motion.article>
  )
}
