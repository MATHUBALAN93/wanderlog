import { motion } from 'framer-motion'
import UserAvatar from '../components/UserAvatar'
import { mockPosts, users } from '../data/mockData'

export default function ProfilePage() {
  const user = users[0]

  return (
    <motion.section initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mx-auto max-w-6xl px-4 md:px-8">
      <div className="card-surface p-5">
        <div className="flex items-center gap-4">
          <UserAvatar name={user.name} avatar={user.avatar} size="lg" />
          <div>
            <h2 className="text-2xl font-semibold text-white">{user.name}</h2>
            <p className="text-sm text-slate-300">{user.bio}</p>
            <p className="mt-1 text-xs uppercase tracking-[0.25em] text-sky-200">{user.location}</p>
          </div>
        </div>
        <div className="mt-4 grid gap-3 text-sm text-slate-100 md:grid-cols-3">
          <div className="rounded-2xl border border-white/10 bg-slate-900/70 p-3">Trips planned: 12</div>
          <div className="rounded-2xl border border-white/10 bg-slate-900/70 p-3">Post count: {mockPosts.length}</div>
          <div className="rounded-2xl border border-white/10 bg-slate-900/70 p-3">Followers: 8.9k</div>
        </div>
      </div>
    </motion.section>
  )
}
