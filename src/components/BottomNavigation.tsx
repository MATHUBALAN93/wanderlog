import { NavLink } from 'react-router-dom'

const navItems = [
  { to: '/home', label: 'Home', icon: '🏠' },
  { to: '/create', label: 'Create', icon: '➕' },
  { to: '/trips', label: 'Trips', icon: '🗺️' },
  { to: '/profile', label: 'Profile', icon: '👤' },
]

export default function BottomNavigation() {
  return (
    <nav className="fixed bottom-3 left-1/2 z-30 w-[95%] max-w-md -translate-x-1/2 rounded-3xl border border-white/10 bg-slate-950/90 p-2 shadow-2xl shadow-slate-950/60 backdrop-blur-xl md:hidden">
      <div className="flex items-center justify-around">
        {navItems.map((item) => (
          <NavLink key={item.to} to={item.to} className={({ isActive }) => `flex flex-1 flex-col items-center gap-1 rounded-2xl px-2 py-2 text-[11px] ${isActive ? 'bg-sky-400/10 text-sky-100' : 'text-slate-300'}`}>
            <span className="text-base">{item.icon}</span>
            <span>{item.label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  )
}
