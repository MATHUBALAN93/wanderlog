export default function AIPlannerForm() {
  return (
    <section className="card-surface p-5">
      <h2 className="text-xl font-semibold text-white">AI Planner</h2>
      <p className="mt-1 text-sm text-slate-300">Tell WanderLog your style, season, budget, and it will sketch a dream itinerary.</p>
      <div className="mt-4 grid gap-3 text-sm text-slate-100">
        <input className="rounded-2xl border border-white/10 bg-slate-900/70 px-4 py-3 outline-none" placeholder="City, region, or vibes" />
        <input className="rounded-2xl border border-white/10 bg-slate-900/70 px-4 py-3 outline-none" placeholder="Budget range" />
        <textarea className="min-h-[90px] rounded-2xl border border-white/10 bg-slate-900/70 px-4 py-3 outline-none" placeholder="Add must-see spots, food, and pace" />
        <button className="rounded-2xl bg-gradient-to-r from-sky-400 via-cyan-400 to-emerald-400 px-4 py-3 font-semibold text-slate-950">Generate itinerary</button>
      </div>
    </section>
  )
}
