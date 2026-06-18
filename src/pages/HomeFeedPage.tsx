import { motion } from 'framer-motion'
import { mockPosts } from '../data/mockData'
import PostCard from '../components/PostCard'

export default function HomeFeedPage() {
  return (
    <motion.section initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mx-auto flex max-w-6xl flex-col gap-6 px-4 md:px-8">
      <div className="card-surface p-5">
        <h2 className="text-2xl font-semibold text-white">Home Feed</h2>
        <p className="text-sm text-slate-300">See the latest travel moments from your community.</p>
      </div>
      {mockPosts.map((post) => <PostCard key={post.id} post={post} />)}
    </motion.section>
  )
}
