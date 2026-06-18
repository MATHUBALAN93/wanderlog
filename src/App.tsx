import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import LandingPage from './pages/LandingPage'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import HomeFeedPage from './pages/HomeFeedPage'
import CreatePostPage from './pages/CreatePostPage'
import TripsPage from './pages/TripsPage'
import AIPlannerPage from './pages/AIPlannerPage'
import ProfilePage from './pages/ProfilePage'
import ResponsiveNavbar from './components/ResponsiveNavbar'
import BottomNavigation from './components/BottomNavigation'

export default function App() {
  const location = useLocation()
  const showNav = !['/', '/login', '/register'].includes(location.pathname)

  return (
    <div className="min-h-screen bg-[linear-gradient(135deg,#020617_0%,#111827_45%,#172554_100%)] text-slate-100">
      <ResponsiveNavbar />
      <main className="pb-24 pt-6 md:pt-8">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/home" element={<HomeFeedPage />} />
            <Route path="/create" element={<CreatePostPage />} />
            <Route path="/trips" element={<TripsPage />} />
            <Route path="/ai-planner" element={<AIPlannerPage />} />
            <Route path="/profile" element={<ProfilePage />} />
          </Routes>
        </AnimatePresence>
      </main>
      {showNav && <BottomNavigation />}
    </div>
  )
}
