import { motion } from 'framer-motion'
import type { Trip } from '../types'

export default function TripCard({ trip }: { trip: Trip }) {
  return (
    <motion.article layout initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="card-surface overflow-hidden p-0">
      <img src={trip.image} alt={trip.title} className="h-40 w-full object-cover" />
      <div className="p-4">
        <p className="text-xs uppercase tracking-[0.35em] text-sky-200">{trip.destination}</p>
        <h3 className="mt-1 text-xl font-semibold text-white">{trip.title}</h3>
        <p className="mt-2 text-sm text-slate-200">{trip.vibe}</p>
        <p className="mt-3 text-sm text-sky-100">{trip.dates}</p>
      </div>
    </motion.article>
  )
}
