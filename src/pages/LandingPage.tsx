import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

export default function LandingPage() {
  return (
    <motion.section initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="mx-auto flex min-h-[88vh] max-w-6xl flex-col justify-center px-4 md:px-8">
      <div className="grid gap-8 md:grid-cols-[1.1fr_0.9fr] md:items-center">
        <div>
          <p className="text-sm uppercase tracking-[0.35em] text-sky-200">Travel social, reimagined</p>
          <h1 className="mt-4 text-4xl font-black text-white md:text-6xl">WanderLog helps you plan, share, and relive every trip.</h1>
          <p className="mt-5 max-w-xl text-lg text-slate-200">A polished travel social web app inspired by Airbnb, Instagram, and Notion, built for responsive browsing on every device.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link to="/register" className="rounded-full bg-gradient-to-r from-sky-400 via-cyan-400 to-emerald-400 px-5 py-3 font-semibold text-slate-950">Start exploring</Link>
            <Link to="/home" className="rounded-full border border-white/15 bg-white/8 px-5 py-3 font-semibold text-slate-100">View feed</Link>
          </div>
        </div>
        <div className="card-surface p-5">
          <div className="grid gap-4">
            {['Curated destination boards', 'AI itinerary suggestions', 'Community-first travel posts'].map((item) => (
              <div key={item} className="rounded-2xl border border-white/10 bg-slate-900/70 p-4 text-slate-100">{item}</div>
            ))}
          </div>
        </div>
      </div>
    </motion.section>
  )
}
