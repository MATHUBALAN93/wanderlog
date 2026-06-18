import { Link, NavLink } from 'react-router-dom'

const navItems = [
  { to: '/home', label: 'Home' },
  { to: '/trips', label: 'Trips' },
  { to: '/ai-planner', label: 'AI Planner' },
  { to: '/profile', label: 'Profile' },
]

export default function ResponsiveNavbar() {
  return (
    <header className="sticky top-0 z-20 border-b border-white/10 bg-slate-950/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 md:px-8">
        <Link to="/" className="text-xl font-black tracking-[0.25em] text-sky-100">WANDERLOG</Link>
        <nav className="hidden gap-6 md:flex">
          {navItems.map((item) => (
            <NavLink key={item.to} to={item.to} className={({ isActive }) => `text-sm font-medium ${isActive ? 'text-sky-200' : 'text-slate-300 hover:text-white'}`}>
              {item.label}
            </NavLink>
          ))}
        </nav>
        <Link to="/login" className="rounded-full border border-sky-400/40 bg-sky-400/10 px-4 py-2 text-sm font-semibold text-sky-100">Sign in</Link>
      </div>
    </header>
  )
}
