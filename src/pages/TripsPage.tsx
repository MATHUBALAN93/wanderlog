import { motion } from 'framer-motion'
import { mockTrips } from '../data/mockData'
import TripCard from '../components/TripCard'

export default function TripsPage() {
  return (
    <motion.section initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mx-auto max-w-6xl px-4 md:px-8">
      <div className="card-surface p-5">
        <h2 className="text-2xl font-semibold text-white">Trips</h2>
        <p className="text-sm text-slate-300">Save, compare, and build your next travel capsule.</p>
      </div>
      <div className="mt-6 grid gap-6 md:grid-cols-2 xl:grid-cols-3">{mockTrips.map((trip) => <TripCard key={trip.id} trip={trip} />)}</div>
    </motion.section>
  )
}
