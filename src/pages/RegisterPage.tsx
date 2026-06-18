import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

export default function RegisterPage() {
  return (
    <motion.section initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mx-auto flex min-h-[88vh] max-w-md items-center px-4">
      <div className="card-surface w-full p-6">
        <h2 className="text-2xl font-bold text-white">Create your account</h2>
        <p className="mt-2 text-sm text-slate-300">Join fellow explorers and start posting your next route.</p>
        <div className="mt-5 grid gap-3">
          <input className="rounded-2xl border border-white/10 bg-slate-900/70 px-4 py-3" placeholder="Full name" />
          <input className="rounded-2xl border border-white/10 bg-slate-900/70 px-4 py-3" placeholder="Email" />
          <input className="rounded-2xl border border-white/10 bg-slate-900/70 px-4 py-3" placeholder="Password" type="password" />
          <Link to="/home" className="rounded-2xl bg-gradient-to-r from-sky-400 to-emerald-400 px-4 py-3 text-center font-semibold text-slate-950">Create account</Link>
          <p className="text-center text-sm text-slate-300">Already a member? <Link className="text-sky-200" to="/login">Log in</Link></p>
        </div>
      </div>
    </motion.section>
  )
}
