import { motion } from 'framer-motion'
import AIPlannerForm from '../components/AIPlannerForm'
import LoadingSkeletons from '../components/LoadingSkeletons'

export default function AIPlannerPage() {
  return (
    <motion.section initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mx-auto max-w-6xl px-4 md:px-8">
      <div className="grid gap-6 md:grid-cols-[1fr_0.9fr]">
        <AIPlannerForm />
        <div className="card-surface p-5">
          <h2 className="text-xl font-semibold text-white">Suggested plan</h2>
          <p className="mt-1 text-sm text-slate-300">A quick preview of the smart itinerary flow.</p>
          <LoadingSkeletons />
        </div>
      </div>
    </motion.section>
  )
}
