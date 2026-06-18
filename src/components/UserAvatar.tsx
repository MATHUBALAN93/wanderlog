import { motion } from 'framer-motion'

export default function UserAvatar({ name, avatar, size = 'md' }: { name: string; avatar: string; size?: 'sm' | 'md' | 'lg' }) {
  const sizes = { sm: 'h-10 w-10', md: 'h-14 w-14', lg: 'h-20 w-20' }

  return (
    <motion.div layout whileHover={{ scale: 1.04 }} className={`${sizes[size]} rounded-full border border-white/15 bg-slate-900/50 p-0.5 shadow-xl`}>
      <img src={avatar} alt={name} className="h-full w-full rounded-full object-cover" />
    </motion.div>
  )
}
