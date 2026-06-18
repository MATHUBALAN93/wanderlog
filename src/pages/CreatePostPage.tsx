import { motion } from 'framer-motion'

export default function CreatePostPage() {
  return (
    <motion.section initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mx-auto max-w-3xl px-4 md:px-8">
      <div className="card-surface p-5">
        <h2 className="text-2xl font-semibold text-white">Create Post</h2>
        <p className="mt-1 text-sm text-slate-300">Share your next memory with a polished travel story.</p>
        <div className="mt-5 grid gap-3">
          <input className="rounded-2xl border border-white/10 bg-slate-900/70 px-4 py-3" placeholder="Location" />
          <input className="rounded-2xl border border-white/10 bg-slate-900/70 px-4 py-3" placeholder="Photo URL" />
          <textarea className="min-h-[120px] rounded-2xl border border-white/10 bg-slate-900/70 px-4 py-3" placeholder="Write your caption" />
          <button className="rounded-2xl bg-gradient-to-r from-sky-400 to-emerald-400 px-4 py-3 font-semibold text-slate-950">Publish post</button>
        </div>
      </div>
    </motion.section>
  )
}
